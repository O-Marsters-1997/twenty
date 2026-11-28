package chart

import (
	"context"
	"fmt"
	"slices"

	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/metadata"
	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/model"
	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/records"
)

type prepared struct {
	config         chartConfiguration
	grouper        Grouper
	primary        axis
	secondary      *axis
	base           records.GroupByQuery
	aggregateField metadata.FieldMetadata
	operation      records.AggregateOperation
	scale          float64
}

func (s *Service) prepare(ctx context.Context, objectMetadataID string, configuration map[string]any) (prepared, error) {
	config, err := decodeConfiguration(configuration)
	if err != nil {
		return prepared{}, err
	}
	objects, err := s.Metadata.Objects(ctx)
	if err != nil {
		return prepared{}, fmt.Errorf("read object metadata: %w", err)
	}
	index := slices.IndexFunc(objects, func(object metadata.ObjectMetadata) bool { return object.ID == objectMetadataID })
	if index < 0 {
		return prepared{}, ErrNotFound
	}
	object := objects[index]
	modelObject, ok := modelObjectNamed(object.NameSingular)
	if !ok {
		return prepared{}, fmt.Errorf("%w: no table for %s", ErrNotFound, object.NameSingular)
	}

	fields := make([]records.FieldMetadata, 0, len(object.Fields))
	for _, field := range object.Fields {
		converted := records.FieldMetadata{ID: field.ID, Name: field.Name}
		if field.Relation != nil && field.Relation.Type == "MANY_TO_ONE" {
			target := slices.IndexFunc(objects, func(other metadata.ObjectMetadata) bool { return other.ID == field.Relation.TargetObjectMetadataID })
			targetModel, found := model.Object{}, false
			if target >= 0 {
				targetModel, found = modelObjectNamed(objects[target].NameSingular)
			}
			column := modelColumns(modelObject, field.Name)
			if found && len(column) > 0 {
				converted.Relation = &records.RelationMetadata{Target: targetModel, JoinColumn: column[0].Name}
			}
		}
		fields = append(fields, converted)
	}
	byID := map[string]metadata.FieldMetadata{}
	for _, field := range object.Fields {
		byID[field.ID] = field
	}

	primary, err := newAxis(byID, fields, modelObject, objects, config.PrimaryAxisGroupByFieldMetadataID, config.PrimaryAxisGroupBySubFieldName,
		config.PrimaryAxisDateGranularity, config.PrimaryAxisOrderBy, config.PrimaryAxisManualSortOrder)
	if err != nil {
		return prepared{}, err
	}
	var secondary *axis
	if config.SecondaryAxisGroupByFieldMetadataID != "" {
		built, err := newAxis(byID, fields, modelObject, objects, config.SecondaryAxisGroupByFieldMetadataID, config.SecondaryAxisGroupBySubFieldName,
			config.SecondaryAxisGroupByDateGranularity, config.SecondaryAxisOrderBy, config.SecondaryAxisManualSortOrder)
		if err != nil {
			return prepared{}, err
		}
		secondary = &built
	}

	aggregateField, ok := byID[config.AggregateFieldMetadataID]
	operation, known := aggregateOperations[config.AggregateOperation]
	if !ok || !known {
		return prepared{}, fmt.Errorf("%w: aggregate %s of field %s", ErrInvalidConfiguration, config.AggregateOperation, config.AggregateFieldMetadataID)
	}
	filter, err := recordsFilter(modelObject, config.Filter)
	if err != nil {
		return prepared{}, err
	}
	scale := 1.0
	if aggregateField.Type == model.TypeCurrency && slices.Contains([]records.AggregateOperation{"min", "max", "avg", "sum"}, operation) {
		scale = microsPerOne
	}
	return prepared{
		config:    config,
		grouper:   s.NewGrouper(modelObject, fields),
		primary:   primary,
		secondary: secondary,
		base: records.GroupByQuery{
			Filter:            filter,
			Aggregate:         records.GroupAggregate{FieldID: aggregateField.ID, Operation: operation},
			TimeZone:          config.Timezone,
			FirstDayOfTheWeek: weekdays[min(max(derefInt(config.FirstDayOfTheWeek, 1), 0), 6)],
		},
		aggregateField: aggregateField,
		operation:      operation,
		scale:          scale,
	}, nil
}
