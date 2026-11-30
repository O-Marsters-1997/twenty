import { gql } from '@apollo/client';
import { COMMAND_MENU_ITEM_FRAGMENT } from '@/command-menu-item/graphql/fragments/commandMenuItemFragment';

export const UPDATE_COMMAND_MENU_ITEM = gql`
  ${COMMAND_MENU_ITEM_FRAGMENT}
  mutation UpdateCommandMenuItem($input: UpdateCommandMenuItemInput!) {
    updateCommandMenuItem(input: $input) {
      ...CommandMenuItemFields
    }
  }
`;
