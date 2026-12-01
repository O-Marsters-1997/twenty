package user

import (
	"context"
	"errors"
	"fmt"

	"github.com/jackc/pgx/v5"
)

type UserWorkspace struct {
	ID              string
	WorkspaceID     string
	IsImpersonating bool
}

type ObjectPermission struct {
	ObjectMetadataID                  string
	CanReadObjectRecords              *bool
	CanUpdateObjectRecords            *bool
	CanSoftDeleteObjectRecords        *bool
	CanDestroyObjectRecords           *bool
	RestrictedFields                  any
	RowLevelPermissionPredicates      []*RowLevelPermissionPredicate
	RowLevelPermissionPredicateGroups []*RowLevelPermissionPredicateGroup
}

type RowLevelPermissionPredicate struct {
	ID                                         string
	FieldMetadataID                            string
	ObjectMetadataID                           string
	Operand                                    string
	SubFieldName                               *string
	WorkspaceMemberFieldMetadataID             *string
	WorkspaceMemberSubFieldName                *string
	RowLevelPermissionPredicateGroupID         *string
	PositionInRowLevelPermissionPredicateGroup *float64
	RoleID                                     string
	Value                                      any
}

type RowLevelPermissionPredicateGroup struct {
	ID                                         string
	ParentRowLevelPermissionPredicateGroupID   *string
	LogicalOperator                            string
	PositionInRowLevelPermissionPredicateGroup *float64
	RoleID                                     string
	ObjectMetadataID                           string
}

type TwoFactorMethodSummary struct {
	TwoFactorAuthenticationMethodID string
	Status                          string
	Strategy                        string
}

func (s *Store) UserWorkspace(ctx context.Context, userID, workspaceID string) (*UserWorkspace, error) {
	found := UserWorkspace{WorkspaceID: workspaceID}
	err := s.pool.QueryRow(ctx, `SELECT id::text FROM core."userWorkspace"
		WHERE "userId" = $1::uuid AND "workspaceId" = $2::uuid AND "deletedAt" IS NULL`, userID, workspaceID).Scan(&found.ID)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, nil
	}
	if err != nil {
		return nil, fmt.Errorf("look up user workspace: %w", err)
	}
	return &found, nil
}

func (s *Store) PermissionFlags(ctx context.Context, userWorkspace *UserWorkspace) ([]string, error) {
	rows, err := s.pool.Query(ctx, `SELECT pf.key FROM core."permissionFlag" pf
		WHERE pf."workspaceId" = $1::uuid AND EXISTS (
			SELECT 1 FROM core.role r JOIN core."roleTarget" rt ON rt."roleId" = r.id
			WHERE rt."userWorkspaceId" = $2::uuid AND r."workspaceId" = $1::uuid AND (r."canUpdateAllSettings" OR EXISTS (
				SELECT 1 FROM core."rolePermissionFlag" rpf WHERE rpf."roleId" = r.id AND rpf."permissionFlagId" = pf.id)))
		ORDER BY pf."createdAt", pf.id`, userWorkspace.WorkspaceID, userWorkspace.ID)
	if err != nil {
		return nil, fmt.Errorf("query permission flags: %w", err)
	}
	keys, err := pgx.CollectRows(rows, pgx.RowTo[string])
	if err != nil {
		return nil, fmt.Errorf("read permission flags: %w", err)
	}
	return keys, nil
}

func (s *Store) TwoFactorMethodSummaries(ctx context.Context, userWorkspace *UserWorkspace) ([]*TwoFactorMethodSummary, error) {
	rows, err := s.pool.Query(ctx, `SELECT id::text, status::text, strategy::text FROM core."twoFactorAuthenticationMethod"
		WHERE "userWorkspaceId" = $1::uuid AND "deletedAt" IS NULL ORDER BY "createdAt", id`, userWorkspace.ID)
	if err != nil {
		return nil, fmt.Errorf("query two-factor methods: %w", err)
	}
	summaries, err := pgx.CollectRows(rows, func(row pgx.CollectableRow) (*TwoFactorMethodSummary, error) {
		var summary TwoFactorMethodSummary
		err := row.Scan(&summary.TwoFactorAuthenticationMethodID, &summary.Status, &summary.Strategy)
		return &summary, err
	})
	if err != nil {
		return nil, fmt.Errorf("read two-factor methods: %w", err)
	}
	return summaries, nil
}

func (s *Store) ObjectsPermissions(ctx context.Context, userWorkspace *UserWorkspace) ([]*ObjectPermission, error) {
	roleIDs, err := s.roleIDs(ctx, userWorkspace)
	if err != nil || len(roleIDs) == 0 {
		return nil, err
	}
	permissions, err := s.objectGrants(ctx, userWorkspace.WorkspaceID, roleIDs)
	if err != nil {
		return nil, err
	}
	byObject := make(map[string]*ObjectPermission, len(permissions))
	for _, permission := range permissions {
		byObject[permission.ObjectMetadataID] = permission
	}
	if err := s.restrictFields(ctx, userWorkspace.WorkspaceID, roleIDs, byObject); err != nil {
		return nil, err
	}
	if err := s.attachPredicates(ctx, userWorkspace.WorkspaceID, roleIDs, byObject); err != nil {
		return nil, err
	}
	return permissions, nil
}

func (s *Store) roleIDs(ctx context.Context, userWorkspace *UserWorkspace) ([]string, error) {
	rows, err := s.pool.Query(ctx, `SELECT "roleId"::text FROM core."roleTarget"
		WHERE "workspaceId" = $1::uuid AND "userWorkspaceId" = $2::uuid ORDER BY "createdAt", id`, userWorkspace.WorkspaceID, userWorkspace.ID)
	if err != nil {
		return nil, fmt.Errorf("query user roles: %w", err)
	}
	roleIDs, err := pgx.CollectRows(rows, pgx.RowTo[string])
	if err != nil {
		return nil, fmt.Errorf("read user roles: %w", err)
	}
	return roleIDs, nil
}

func (s *Store) objectGrants(ctx context.Context, workspaceID string, roleIDs []string) ([]*ObjectPermission, error) {
	rows, err := s.pool.Query(ctx, `SELECT o.id::text,
			bool_or(COALESCE(op."canReadObjectRecords", r."canReadAllObjectRecords")),
			bool_or(COALESCE(op."canUpdateObjectRecords", r."canUpdateAllObjectRecords")),
			bool_or(COALESCE(op."canSoftDeleteObjectRecords", r."canSoftDeleteAllObjectRecords")),
			bool_or(COALESCE(op."canDestroyObjectRecords", r."canDestroyAllObjectRecords"))
		FROM core."objectMetadata" o
		CROSS JOIN core.role r
		LEFT JOIN core."objectPermission" op ON op."objectMetadataId" = o.id AND op."roleId" = r.id
		WHERE o."workspaceId" = $1::uuid AND r.id = ANY($2::uuid[])
		GROUP BY o.id, o."createdAt" ORDER BY o."createdAt", o.id`, workspaceID, roleIDs)
	if err != nil {
		return nil, fmt.Errorf("query object permissions: %w", err)
	}
	permissions, err := pgx.CollectRows(rows, func(row pgx.CollectableRow) (*ObjectPermission, error) {
		permission := ObjectPermission{
			RestrictedFields:                  map[string]any{},
			RowLevelPermissionPredicates:      []*RowLevelPermissionPredicate{},
			RowLevelPermissionPredicateGroups: []*RowLevelPermissionPredicateGroup{},
		}
		err := row.Scan(&permission.ObjectMetadataID, &permission.CanReadObjectRecords, &permission.CanUpdateObjectRecords,
			&permission.CanSoftDeleteObjectRecords, &permission.CanDestroyObjectRecords)
		return &permission, err
	})
	if err != nil {
		return nil, fmt.Errorf("read object permissions: %w", err)
	}
	return permissions, nil
}

func (s *Store) restrictFields(ctx context.Context, workspaceID string, roleIDs []string, byObject map[string]*ObjectPermission) error {
	rows, err := s.pool.Query(ctx, `SELECT "objectMetadataId"::text, "fieldMetadataId"::text, "canReadFieldValue", "canUpdateFieldValue"
		FROM core."fieldPermission"
		WHERE "workspaceId" = $1::uuid AND "roleId" = ANY($2::uuid[]) AND ("canReadFieldValue" = false OR "canUpdateFieldValue" = false)
		ORDER BY "createdAt", id`, workspaceID, roleIDs)
	if err != nil {
		return fmt.Errorf("query field permissions: %w", err)
	}
	defer rows.Close()
	restricted := map[string]map[string]any{}
	for rows.Next() {
		var objectID, fieldID string
		var canRead, canUpdate *bool
		if err := rows.Scan(&objectID, &fieldID, &canRead, &canUpdate); err != nil {
			return fmt.Errorf("scan field permission: %w", err)
		}
		if restricted[objectID] == nil {
			restricted[objectID] = map[string]any{}
		}
		restricted[objectID][fieldID] = map[string]any{"canRead": canRead, "canUpdate": canUpdate}
	}
	if err := rows.Err(); err != nil {
		return fmt.Errorf("read field permissions: %w", err)
	}
	for objectID, fields := range restricted {
		if permission, ok := byObject[objectID]; ok {
			permission.RestrictedFields = fields
		}
	}
	return nil
}

func (s *Store) attachPredicates(ctx context.Context, workspaceID string, roleIDs []string, byObject map[string]*ObjectPermission) error {
	predicateRows, err := s.pool.Query(ctx, `SELECT id::text, "fieldMetadataId"::text, "objectMetadataId"::text, operand::text, "subFieldName",
			"workspaceMemberFieldMetadataId"::text, "workspaceMemberSubFieldName", "rowLevelPermissionPredicateGroupId"::text,
			"positionInRowLevelPermissionPredicateGroup", "roleId"::text, value
		FROM core."rowLevelPermissionPredicate"
		WHERE "workspaceId" = $1::uuid AND "roleId" = ANY($2::uuid[]) AND "deletedAt" IS NULL ORDER BY "createdAt", id`, workspaceID, roleIDs)
	if err != nil {
		return fmt.Errorf("query row-level predicates: %w", err)
	}
	predicates, err := pgx.CollectRows(predicateRows, func(row pgx.CollectableRow) (*RowLevelPermissionPredicate, error) {
		var predicate RowLevelPermissionPredicate
		err := row.Scan(&predicate.ID, &predicate.FieldMetadataID, &predicate.ObjectMetadataID, &predicate.Operand, &predicate.SubFieldName,
			&predicate.WorkspaceMemberFieldMetadataID, &predicate.WorkspaceMemberSubFieldName, &predicate.RowLevelPermissionPredicateGroupID,
			&predicate.PositionInRowLevelPermissionPredicateGroup, &predicate.RoleID, &predicate.Value)
		return &predicate, err
	})
	if err != nil {
		return fmt.Errorf("read row-level predicates: %w", err)
	}
	groupRows, err := s.pool.Query(ctx, `SELECT id::text, "parentRowLevelPermissionPredicateGroupId"::text, "logicalOperator"::text,
			"positionInRowLevelPermissionPredicateGroup", "roleId"::text, "objectMetadataId"::text
		FROM core."rowLevelPermissionPredicateGroup"
		WHERE "workspaceId" = $1::uuid AND "roleId" = ANY($2::uuid[]) AND "deletedAt" IS NULL ORDER BY "createdAt", id`, workspaceID, roleIDs)
	if err != nil {
		return fmt.Errorf("query row-level predicate groups: %w", err)
	}
	groups, err := pgx.CollectRows(groupRows, func(row pgx.CollectableRow) (*RowLevelPermissionPredicateGroup, error) {
		var group RowLevelPermissionPredicateGroup
		err := row.Scan(&group.ID, &group.ParentRowLevelPermissionPredicateGroupID, &group.LogicalOperator,
			&group.PositionInRowLevelPermissionPredicateGroup, &group.RoleID, &group.ObjectMetadataID)
		return &group, err
	})
	if err != nil {
		return fmt.Errorf("read row-level predicate groups: %w", err)
	}
	for _, predicate := range predicates {
		if permission, ok := byObject[predicate.ObjectMetadataID]; ok {
			permission.RowLevelPermissionPredicates = append(permission.RowLevelPermissionPredicates, predicate)
		}
	}
	for _, group := range groups {
		if permission, ok := byObject[group.ObjectMetadataID]; ok {
			permission.RowLevelPermissionPredicateGroups = append(permission.RowLevelPermissionPredicateGroups, group)
		}
	}
	return nil
}
