package chart

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"fmt"

	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/records"
)

const maxSeries = 50

type LineChartDataPoint struct {
	X string
	Y float64
}

type LineChartSeries struct {
	Key   string
	Label string
	Data  []*LineChartDataPoint
}

type LineChartData struct {
	Series               []*LineChartSeries
	XAxisLabel           string
	YAxisLabel           string
	ShowLegend           bool
	ShowDataLabels       bool
	HasTooManyGroups     bool
	FormattedToRawLookup map[string]any
}

func (s *Service) LineChartData(ctx context.Context, objectMetadataID string, configuration map[string]any) (LineChartData, error) {
	config, err := decodeConfiguration[barChartConfiguration](configuration)
	if err != nil {
		return LineChartData{}, err
	}
	p, err := s.prepare(ctx, objectMetadataID, config)
	if err != nil {
		return LineChartData{}, err
	}
	encoded, err := json.Marshal(configuration)
	if err != nil {
		return LineChartData{}, fmt.Errorf("%w: %w", ErrInvalidConfiguration, err)
	}
	digest := sha256.Sum256([]byte(objectMetadataID + ":" + string(encoded)))
	seriesIDPrefix := "lc_" + hex.EncodeToString(digest[:])[:16] + ":"

	xs, hasTooManyGroups, err := orderedGroups(ctx, p.grouper, p.base, p.primary, p.config.OmitNullValues)
	if err != nil {
		return LineChartData{}, err
	}
	result := LineChartData{
		Series:               []*LineChartSeries{},
		XAxisLabel:           p.primary.label,
		YAxisLabel:           aggregateLabels[p.operation] + " of " + p.aggregateField.Label,
		ShowLegend:           p.config.DisplayLegend == nil || *p.config.DisplayLegend,
		ShowDataLabels:       p.config.DisplayDataLabel,
		FormattedToRawLookup: map[string]any{},
	}
	for _, x := range xs {
		result.FormattedToRawLookup[x.label] = x.raw
	}

	cells := map[[2]string]float64{}
	ys := []group{{label: p.aggregateField.Label}}
	keys := []string{seriesIDPrefix + p.aggregateField.Name}
	query := p.base
	if p.secondary == nil {
		query.Dimensions = []records.GroupDimension{p.primary.dimension}
		rows, err := p.grouper.GroupBy(ctx, query)
		if err != nil {
			return LineChartData{}, fmt.Errorf("group line chart: %w", err)
		}
		for _, row := range rows {
			cells[[2]string{describe(p.primary, row.Keys[0]).rawString, ""}], err = number(row.Value, p.scale)
			if err != nil {
				return LineChartData{}, err
			}
		}
	} else {
		var tooManySeries bool
		if ys, tooManySeries, err = orderedGroups(ctx, p.grouper, p.base, *p.secondary, p.config.OmitNullValues); err != nil {
			return LineChartData{}, err
		}
		if len(ys) > maxSeries {
			ys, tooManySeries = ys[:maxSeries], true
		}
		hasTooManyGroups = hasTooManyGroups || tooManySeries
		query.Dimensions = []records.GroupDimension{p.primary.dimension, p.secondary.dimension}
		rows, err := p.grouper.GroupBy(ctx, query)
		if err != nil {
			return LineChartData{}, fmt.Errorf("group line chart: %w", err)
		}
		for _, row := range rows {
			value, err := number(row.Value, p.scale)
			if err != nil {
				return LineChartData{}, err
			}
			cells[[2]string{describe(p.primary, row.Keys[0]).rawString, describe(*p.secondary, row.Keys[1]).rawString}] = value
		}
		keys = keys[:0]
		for _, y := range ys {
			keys = append(keys, seriesIDPrefix+y.label)
			result.FormattedToRawLookup[seriesIDPrefix+y.label] = y.raw
		}
	}

	for i, y := range ys {
		series := &LineChartSeries{Key: keys[i], Label: y.label, Data: make([]*LineChartDataPoint, 0, len(xs))}
		running := 0.0
		for _, x := range xs {
			value := cells[[2]string{x.rawString, yID(p.secondary, y)}]
			if p.config.IsCumulative {
				running += value
				value = running
			}
			series.Data = append(series.Data, &LineChartDataPoint{X: x.label, Y: value})
		}
		result.Series = append(result.Series, series)
	}
	result.HasTooManyGroups = hasTooManyGroups
	return result, nil
}
