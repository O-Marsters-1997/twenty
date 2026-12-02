package recordsgql

import (
	"slices"
	"testing"

	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/model"
)

func hasBackReference(object, target model.Object) bool {
	return slices.ContainsFunc(target.Fields, func(back model.Field) bool {
		owner, ok := relationTarget(target, back.Name)
		isReference := back.Type == model.TypeRelation || back.Type == model.TypeMorph
		return ok && owner.NameSingular == object.NameSingular && isReference && isScalarField(&back)
	})
}

func TestIsChildRelation(t *testing.T) {
	unserved := map[string]bool{"messageCampaign.recipients": true}
	for _, object := range model.Objects {
		for _, field := range object.Fields {
			if field.Type != model.TypeRelation || len(field.Columns) != 0 {
				continue
			}
			name := object.NameSingular + "." + field.Name
			served := slices.ContainsFunc(model.Objects, func(target model.Object) bool {
				return isChildRelation(object, field.Name, target) && hasBackReference(object, target)
			})
			if !served && !unserved[name] {
				t.Errorf("%s has no child object, so selecting it fails the whole query", name)
			}
		}
	}
}
