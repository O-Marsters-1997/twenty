package navigationgql

import (
	"context"

	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/auth"
	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/navigation"
)

type Resolver struct {
	Items *navigation.Items
}

func (r *queryResolver) NavigationMenuItems(ctx context.Context) ([]*navigation.Item, error) {
	principal, ok := auth.PrincipalFrom(ctx)
	if !ok {
		return nil, auth.ErrUnauthenticated
	}
	items, err := r.Items.List(ctx, principal.UserWorkspaceID)
	if err != nil {
		return nil, err
	}
	result := make([]*navigation.Item, len(items))
	for i := range items {
		result[i] = &items[i]
	}
	return result, nil
}

func (r *itemResolver) TargetRecordIdentifier(context.Context, *navigation.Item) (*navigation.RecordIdentifier, error) {
	return nil, nil
}

func (r *Resolver) NavigationMenuItem() NavigationMenuItemResolver { return &itemResolver{r} }
func (r *Resolver) Query() QueryResolver                           { return &queryResolver{r} }

type itemResolver struct{ *Resolver }
type queryResolver struct{ *Resolver }
