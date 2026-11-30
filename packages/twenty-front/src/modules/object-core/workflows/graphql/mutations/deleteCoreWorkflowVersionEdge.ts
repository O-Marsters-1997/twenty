import { gql } from '@apollo/client';
import { WORKFLOW_DIFF_FRAGMENT } from '@/workflow/graphql/fragments/workflowDiffFragment';

export const DELETE_CORE_WORKFLOW_VERSION_EDGE = gql`
  mutation DeleteCoreWorkflowVersionEdge(
    $input: DeleteCoreWorkflowVersionEdgeInput!
  ) {
    deleteWorkflowVersionEdge: deleteCoreWorkflowVersionEdge(input: $input) {
      ...WorkflowDiffFragment
    }
  }

  ${WORKFLOW_DIFF_FRAGMENT}
`;
