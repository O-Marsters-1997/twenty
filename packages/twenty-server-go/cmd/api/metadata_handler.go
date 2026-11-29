package main

import (
	"bytes"
	"encoding/json"
	"io"
	"net/http"
	"slices"

	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/frontdoor"
)

var objectOperations = []string{"ObjectMetadataItems", "GetToolIndex", "GetToolInputSchema", "ObjectRecordCounts", "MostlyEmptyFieldMetadataIds", "FindMinimalMetadata"}

func metadataHandler(objects, chat, skills, views, agents, messaging, access, twoFactor, workspace, invitations, pageLayouts, applications, geo, eventStream, files, onboarding, charts, commandMenu, users http.Handler, agentOperations []string) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		body, err := io.ReadAll(r.Body)
		if err != nil {
			http.Error(w, "read body", http.StatusBadRequest)
			return
		}
		r.Body = io.NopCloser(bytes.NewReader(body))
		var request struct {
			OperationName string `json:"operationName"`
		}
		if err := json.Unmarshal(body, &request); err != nil {
			views.ServeHTTP(w, r)
			return
		}
		switch {
		case slices.Contains(objectOperations, request.OperationName):
			objects.ServeHTTP(w, r)
		case slices.Contains(agentOperations, request.OperationName):
			agents.ServeHTTP(w, r)
		case slices.Contains(frontdoor.MessagingOperations, request.OperationName):
			messaging.ServeHTTP(w, r)
		case slices.Contains(frontdoor.AccessOperations, request.OperationName):
			access.ServeHTTP(w, r)
		case slices.Contains(frontdoor.WorkspaceSettingsOperations, request.OperationName):
			workspace.ServeHTTP(w, r)
		case slices.Contains(frontdoor.TwoFactorOperations, request.OperationName),
			slices.Contains(frontdoor.SessionOperations, request.OperationName),
			slices.Contains(frontdoor.PasswordLoginOperations, request.OperationName),
			slices.Contains(frontdoor.AccountOperations, request.OperationName),
			slices.Contains(frontdoor.PublicWorkspaceOperations, request.OperationName),
			slices.Contains(frontdoor.WorkspaceDataOperations, request.OperationName):
			twoFactor.ServeHTTP(w, r)
		case slices.Contains(frontdoor.PageLayoutOperations, request.OperationName):
			pageLayouts.ServeHTTP(w, r)
		case slices.Contains(frontdoor.InvitationOperations, request.OperationName):
			invitations.ServeHTTP(w, r)
		case slices.Contains(frontdoor.OnboardingOperations, request.OperationName):
			onboarding.ServeHTTP(w, r)
		case slices.Contains(frontdoor.UserOperations, request.OperationName):
			users.ServeHTTP(w, r)
		case slices.Contains(frontdoor.ChartOperations, request.OperationName):
			charts.ServeHTTP(w, r)
		case slices.Contains(frontdoor.CommandMenuOperations, request.OperationName):
			commandMenu.ServeHTTP(w, r)
		case slices.Contains(frontdoor.ApplicationOperations, request.OperationName):
			applications.ServeHTTP(w, r)
		case slices.Contains(frontdoor.GeoOperations, request.OperationName):
			geo.ServeHTTP(w, r)
		case slices.Contains(frontdoor.EventStreamOperations, request.OperationName):
			eventStream.ServeHTTP(w, r)
		case slices.Contains(frontdoor.FileOperations, request.OperationName):
			files.ServeHTTP(w, r)
		case slices.Contains(frontdoor.ChatOperations, request.OperationName):
			chat.ServeHTTP(w, r)
		case slices.Contains(frontdoor.SkillOperations, request.OperationName):
			skills.ServeHTTP(w, r)
		default:
			views.ServeHTTP(w, r)
		}
	})
}
