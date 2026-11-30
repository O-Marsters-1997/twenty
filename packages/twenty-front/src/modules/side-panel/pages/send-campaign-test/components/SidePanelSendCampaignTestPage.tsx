import { t } from '@lingui/core/macro';
import { isNonEmptyString } from '@sniptt/guards';
import * as stylex from '@stylexjs/stylex';
import { useState } from 'react';
import { CoreObjectNameSingular } from 'twenty-shared/types';
import { isDefined } from 'twenty-shared/utils';
import { IconSend } from 'twenty-ui/icon';
import { Button } from 'twenty-ui/primitives/input';
import { spacing } from 'twenty-ui/theme/tokens.stylex';
import { useSendMessageCampaignTest } from '@/activities/emails/hooks/useSendMessageCampaignTest';
import { isValidEmailRecipientAddress } from '@/activities/emails/recipients/utils/isValidEmailRecipientAddress';
import type { MessageCampaign } from '@/activities/emails/types/MessageCampaign';
import { useFindOneRecord } from '@/object-record/hooks/useFindOneRecord';
import { FormTextFieldInput } from '@/object-record/record-field/ui/form-types/components/FormTextFieldInput';
import { useSidePanelHistory } from '@/side-panel/hooks/useSidePanelHistory';
import { sendCampaignTestCampaignIdComponentState } from '@/side-panel/pages/send-campaign-test/states/sendCampaignTestCampaignIdComponentState';
import { SidePanelFooter } from '@/ui/layout/side-panel/components/SidePanelFooter';
import { useAtomComponentStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateValue';

const styles = stylex.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  content: {
    flex: '1',
    gap: spacing['--t-spacing-4'],
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    paddingBottom: spacing['--t-spacing-4'],
    paddingLeft: spacing['--t-spacing-4'],
    paddingRight: spacing['--t-spacing-4'],
    paddingTop: spacing['--t-spacing-4'],
  },
});

export const SidePanelSendCampaignTestPage = () => {
  const sendCampaignTestCampaignId = useAtomComponentStateValue(
    sendCampaignTestCampaignIdComponentState,
  );

  const { goBackFromSidePanel } = useSidePanelHistory();
  const { sendMessageCampaignTest, loading } = useSendMessageCampaignTest();

  const [toAddress, setToAddress] = useState('');

  const { record: campaign } = useFindOneRecord<MessageCampaign>({
    objectNameSingular: CoreObjectNameSingular.MessageCampaign,
    objectRecordId: sendCampaignTestCampaignId ?? '',
    skip: !isDefined(sendCampaignTestCampaignId),
  });

  const canSend =
    isValidEmailRecipientAddress(toAddress) &&
    isDefined(campaign) &&
    isNonEmptyString(campaign.fromAddress?.primaryEmail) &&
    isNonEmptyString(campaign.subject) &&
    isNonEmptyString(campaign.bodyTemplate);

  const handleSend = async () => {
    if (!canSend) {
      return;
    }

    const sent = await sendMessageCampaignTest({
      toAddress,
      subject: campaign.subject ?? '',
      body: campaign.bodyTemplate ?? '',
      fromAddress: campaign.fromAddress?.primaryEmail ?? '',
      unsubscribeTopicId: campaign.unsubscribeTopicId ?? undefined,
    });

    if (sent) {
      goBackFromSidePanel();
    }
  };

  return (
    <div {...stylex.props(styles.container)}>
      <div {...stylex.props(styles.content)}>
        <FormTextFieldInput
          label={t`Recipient`}
          placeholder={t`recipient@example.com`}
          defaultValue={toAddress}
          onChange={setToAddress}
        />
      </div>
      <SidePanelFooter
        actions={[
          <Button
            key="send-test"
            startIcon={<IconSend />}
            size="sm"
            disabled={!canSend || loading}
            onClick={handleSend}
            variant="solid"
            color="accent"
          >{t`Send test email`}</Button>,
        ]}
      />
    </div>
  );
};
