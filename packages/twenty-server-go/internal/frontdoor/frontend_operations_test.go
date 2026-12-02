package frontdoor

import (
	"io/fs"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"strings"
	"testing"

	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/model"
)

const (
	frontEndSource = "../../../twenty-front/src"
	pendingFile    = "testdata/pending-operations.txt"
)

var (
	operationSyntax    = regexp.MustCompile(`(?m)^\s*(?:query|mutation|subscription)\s+([A-Za-z_][A-Za-z0-9_]*)\s*[({]`)
	skippedDirectories = []string{"__tests__", "__mocks__", "__stories__", "generated", "generated-metadata", "testing"}
)

func frontEndOperations(t *testing.T) []string {
	t.Helper()
	found := map[string]bool{}
	err := filepath.WalkDir(frontEndSource, func(path string, entry fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		if entry.IsDir() {
			if slices.Contains(skippedDirectories, entry.Name()) {
				return filepath.SkipDir
			}
			return nil
		}
		name := entry.Name()
		if strings.Contains(name, ".test.") || strings.Contains(name, ".stories.") || !(strings.HasSuffix(name, ".ts") || strings.HasSuffix(name, ".tsx")) {
			return nil
		}
		source, err := os.ReadFile(path)
		if err != nil {
			return err
		}
		for _, match := range operationSyntax.FindAllSubmatch(source, -1) {
			found[string(match[1])] = true
		}
		return nil
	})
	if err != nil {
		t.Fatalf("scan front end operations: %v", err)
	}
	if len(found) == 0 {
		t.Fatalf("no operations found under %s", frontEndSource)
	}
	operations := make([]string, 0, len(found))
	for operation := range found {
		operations = append(operations, operation)
	}
	slices.Sort(operations)
	return operations
}

func routedOperations() []string {
	routed := slices.Concat(
		SkillOperations, ChatOperations, WorkflowOperations, TimelineOperations, []string{AnswerToolCallOperation, EventSubscriptionOperation}, ObjectOperations, RecordQueryOperations,
		viewOperations, WorkflowAuthoringOperations, agentOperations, MessagingOperations, GeoOperations,
		EventStreamOperations, LoginOperations, AccessOperations, TwoFactorOperations, SessionOperations,
		SessionManagementOperations, InvitationOperations, UserOperations, OnboardingOperations, PageLayoutOperations,
		CommandMenuOperations, NavigationOperations, ChartOperations, ApplicationOperations, FileOperations, PasswordLoginOperations,
		AccountOperations, PublicWorkspaceOperations, WorkspaceDataOperations, WorkspaceSettingsOperations,
	)
	for _, singular := range RuntimeBuiltObjects {
		index := slices.IndexFunc(model.Objects, func(object model.Object) bool { return object.NameSingular == singular })
		routed = append(routed, RecordOperations(model.Objects[index])...)
	}
	return routed
}

func readPending(t *testing.T) []string {
	t.Helper()
	content, err := os.ReadFile(pendingFile)
	if err != nil {
		t.Fatalf("read %s: %v", pendingFile, err)
	}
	var pending []string
	for _, line := range strings.Split(string(content), "\n") {
		if line = strings.TrimSpace(line); line != "" && !strings.HasPrefix(line, "#") {
			pending = append(pending, line)
		}
	}
	return pending
}

func TestFrontEndOperations(t *testing.T) {
	routed := slices.Concat(routedOperations(), blockedMetadataOperations)
	pending := readPending(t)
	operations := frontEndOperations(t)

	t.Run("every operation is routed, cut or pending", func(t *testing.T) {
		for _, operation := range operations {
			if !slices.Contains(routed, operation) && !slices.Contains(pending, operation) {
				t.Errorf("%s is neither routed in operations.go nor listed in %s: route it, cut it, or list it as pending", operation, pendingFile)
			}
		}
	})
	t.Run("every pending operation is still unrouted", func(t *testing.T) {
		for _, operation := range pending {
			if slices.Contains(routed, operation) {
				t.Errorf("%s is listed in %s but is now routed: remove it from the list", operation, pendingFile)
			}
			if !slices.Contains(operations, operation) {
				t.Errorf("%s is listed in %s but the front end no longer sends it: remove it from the list", operation, pendingFile)
			}
		}
	})
}
