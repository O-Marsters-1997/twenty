package user

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"

	"github.com/jackc/pgx/v5"

	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/workspace"
)

const keyOnboardingStepHistory = "ONBOARDING_REVERSIBLE_STEP_HISTORY"

type FullName struct {
	FirstName string
	LastName  string
}

type WorkspaceMember struct {
	ID               string
	Name             FullName
	ColorScheme      string
	UIScale          string
	OpenRecordIn     string
	AvatarURL        *string
	Locale           *string
	UserEmail        string
	UserID           string
	UserWorkspaceID  *string
	TimeZone         *string
	DateFormat       *string
	TimeFormat       *string
	CalendarStartDay *int
	NumberFormat     *string
}

var selectMembers = `SELECT wm.id::text, COALESCE(wm."nameFirstName", ''), COALESCE(wm."nameLastName", ''), wm."colorScheme", wm."uiScale",
		wm."openRecordIn", wm."avatarUrl", wm.locale, COALESCE(wm."userEmail", ''), wm."userId"::text, uw.id::text, wm."timeZone",
		wm."dateFormat"::text, wm."timeFormat"::text, wm."calendarStartDay"::int, wm."numberFormat"::text
	FROM ` + workspace.SchemaName() + `."workspaceMember" wm
	LEFT JOIN core."userWorkspace" uw ON uw."userId" = wm."userId" AND uw."workspaceId" = $1::uuid AND uw."deletedAt" IS NULL`

func (s *Store) members(ctx context.Context, condition string, args ...any) ([]*WorkspaceMember, error) {
	rows, err := s.pool.Query(ctx, selectMembers+` WHERE `+condition+` ORDER BY wm."createdAt", wm.id`, args...)
	if err != nil {
		return nil, fmt.Errorf("query workspace members: %w", err)
	}
	members, err := pgx.CollectRows(rows, func(row pgx.CollectableRow) (*WorkspaceMember, error) {
		var member WorkspaceMember
		err := row.Scan(&member.ID, &member.Name.FirstName, &member.Name.LastName, &member.ColorScheme, &member.UIScale,
			&member.OpenRecordIn, &member.AvatarURL, &member.Locale, &member.UserEmail, &member.UserID, &member.UserWorkspaceID,
			&member.TimeZone, &member.DateFormat, &member.TimeFormat, &member.CalendarStartDay, &member.NumberFormat)
		return &member, err
	})
	if err != nil {
		return nil, fmt.Errorf("read workspace members: %w", err)
	}
	return members, nil
}

func (s *Store) WorkspaceMember(ctx context.Context, workspaceID, userID string) (*WorkspaceMember, error) {
	found, err := s.members(ctx, `wm."deletedAt" IS NULL AND wm."userId" = $2::uuid`, workspaceID, userID)
	if err != nil || len(found) == 0 {
		return nil, err
	}
	return found[0], nil
}

func (s *Store) WorkspaceMembers(ctx context.Context, workspaceID string) ([]*WorkspaceMember, error) {
	return s.members(ctx, `wm."deletedAt" IS NULL`, workspaceID)
}

func (s *Store) DeletedWorkspaceMembers(ctx context.Context, workspaceID string) ([]*WorkspaceMember, error) {
	return s.members(ctx, `wm."deletedAt" IS NOT NULL`, workspaceID)
}

func (s *Store) PreviousOnboardingStatus(ctx context.Context, userID, workspaceID string) (*string, error) {
	var raw []byte
	err := s.pool.QueryRow(ctx, `SELECT value FROM core."keyValuePair" WHERE type = 'USER_VARIABLE' AND "applicationId" IS NULL
		AND "deletedAt" IS NULL AND "userId" = $1::uuid AND "workspaceId" = $2::uuid AND key = $3`,
		userID, workspaceID, keyOnboardingStepHistory).Scan(&raw)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, nil
	}
	if err != nil {
		return nil, fmt.Errorf("read step history: %w", err)
	}
	var history []string
	if json.Unmarshal(raw, &history) != nil || len(history) == 0 {
		return nil, nil
	}
	return &history[len(history)-1], nil
}

func (s *Store) IsWorkspaceCreator(ctx context.Context, userID, workspaceID string) (bool, error) {
	var creator bool
	err := s.pool.QueryRow(ctx, `SELECT "userId" = $1::uuid FROM core."userWorkspace"
		WHERE "workspaceId" = $2::uuid AND "deletedAt" IS NULL ORDER BY "createdAt", id LIMIT 1`, userID, workspaceID).Scan(&creator)
	if errors.Is(err, pgx.ErrNoRows) {
		return false, nil
	}
	if err != nil {
		return false, fmt.Errorf("look up workspace creator: %w", err)
	}
	return creator, nil
}
