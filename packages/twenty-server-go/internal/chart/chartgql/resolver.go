package chartgql

import (
	"context"
	"fmt"

	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/auth"
	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/chart"
)

type Resolver struct {
	Charts *chart.Service
}

func (r *queryResolver) BarChartData(ctx context.Context, input BarChartDataInput) (*chart.BarChartData, error) {
	if principal, ok := auth.PrincipalFrom(ctx); !ok || principal.WorkspaceID == "" {
		return nil, auth.ErrUnauthenticated
	}
	configuration, ok := input.Configuration.(map[string]any)
	if !ok {
		return nil, fmt.Errorf("%w: configuration must be an object", chart.ErrInvalidConfiguration)
	}
	data, err := r.Charts.BarChartData(ctx, input.ObjectMetadataID, configuration)
	if err != nil {
		return nil, err
	}
	return &data, nil
}

func (r *queryResolver) LineChartData(ctx context.Context, input LineChartDataInput) (*chart.LineChartData, error) {
	if principal, ok := auth.PrincipalFrom(ctx); !ok || principal.WorkspaceID == "" {
		return nil, auth.ErrUnauthenticated
	}
	configuration, ok := input.Configuration.(map[string]any)
	if !ok {
		return nil, fmt.Errorf("%w: configuration must be an object", chart.ErrInvalidConfiguration)
	}
	data, err := r.Charts.LineChartData(ctx, input.ObjectMetadataID, configuration)
	if err != nil {
		return nil, err
	}
	return &data, nil
}

func (r *queryResolver) PieChartData(ctx context.Context, input PieChartDataInput) (*chart.PieChartData, error) {
	if principal, ok := auth.PrincipalFrom(ctx); !ok || principal.WorkspaceID == "" {
		return nil, auth.ErrUnauthenticated
	}
	configuration, ok := input.Configuration.(map[string]any)
	if !ok {
		return nil, fmt.Errorf("%w: configuration must be an object", chart.ErrInvalidConfiguration)
	}
	data, err := r.Charts.PieChartData(ctx, input.ObjectMetadataID, configuration)
	if err != nil {
		return nil, err
	}
	return &data, nil
}

func (r *lineChartDataResolver) FormattedToRawLookup(_ context.Context, obj *chart.LineChartData) (any, error) {
	return obj.FormattedToRawLookup, nil
}

func (r *Resolver) LineChartData() LineChartDataResolver { return &lineChartDataResolver{r} }

type lineChartDataResolver struct{ *Resolver }

func (r *pieChartDataResolver) FormattedToRawLookup(_ context.Context, obj *chart.PieChartData) (any, error) {
	return obj.FormattedToRawLookup, nil
}

func (r *Resolver) PieChartData() PieChartDataResolver { return &pieChartDataResolver{r} }

type pieChartDataResolver struct{ *Resolver }

func (r *Resolver) Query() QueryResolver { return &queryResolver{r} }

type queryResolver struct{ *Resolver }

func (r *barChartDataResolver) FormattedToRawLookup(_ context.Context, obj *chart.BarChartData) (any, error) {
	return obj.FormattedToRawLookup, nil
}

func (r *Resolver) BarChartData() BarChartDataResolver { return &barChartDataResolver{r} }

type barChartDataResolver struct{ *Resolver }
