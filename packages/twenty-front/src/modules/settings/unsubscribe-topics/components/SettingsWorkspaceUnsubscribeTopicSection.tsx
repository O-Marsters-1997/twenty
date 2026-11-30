import { useLingui } from '@lingui/react/macro';
import * as stylex from '@stylexjs/stylex';
import { SettingsPath } from 'twenty-shared/types';
import { Status } from 'twenty-ui/primitives/data-display';
import { fontColor } from 'twenty-ui/theme/tokens.stylex';
import { useUnsubscribeTopics } from '@/activities/emails/hooks/useUnsubscribeTopics';
import { SettingsTableListSection } from '@/settings/components/SettingsTableListSection';
import {
  type UnsubscribeTopicsQuery,
  UnsubscribeTopicVisibility,
} from '~/generated-metadata/graphql';
import { useNavigateSettings } from '~/hooks/useNavigateSettings';

const styles = stylex.create({
  topicName: {
    color: fontColor['--t-font-color-primary'],
  },
});

type UnsubscribeTopic = UnsubscribeTopicsQuery['unsubscribeTopics'][number];

export const SettingsWorkspaceUnsubscribeTopicSection = () => {
  const { t } = useLingui();
  const navigateSettings = useNavigateSettings();
  const { unsubscribeTopics } = useUnsubscribeTopics();

  const title = t`Unsubscribe topics`;
  const description = t`Email categories recipients can opt out of`;

  return (
    <SettingsTableListSection<UnsubscribeTopic>
      title={title}
      description={description}
      items={unsubscribeTopics}
      columns={[
        {
          label: t`Topic`,
          Cell: ({ item }) => (
            <span {...stylex.props(styles.topicName)}>
              {item.name ?? t`Untitled topic`}
            </span>
          ),
        },
        {
          label: t`Visibility`,
          align: 'right',
          Cell: ({ item }) =>
            item.visibility === UnsubscribeTopicVisibility.PUBLIC ? (
              <Status color="blue">{t`Public`}</Status>
            ) : (
              <Status color="gray">{t`Private`}</Status>
            ),
        },
      ]}
      gridAutoColumns="1fr 1fr"
      showRowChevron
      onRowClick={(topic) =>
        navigateSettings(SettingsPath.UnsubscribeTopicDetail, {
          unsubscribeTopicId: topic.id,
        })
      }
      footerButtonLabel={t`Add topic`}
      onFooterButtonClick={() =>
        navigateSettings(SettingsPath.NewUnsubscribeTopic)
      }
    />
  );
};
