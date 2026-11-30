import { ConnectedAccountProvider } from 'twenty-shared/types';
import { isDefined } from 'twenty-shared/utils';
import type { ConnectedAccount } from '@/accounts/types/ConnectedAccount';

export const isConnectedAccountEligibleForProviderReconnect = (
  account: ConnectedAccount,
): boolean =>
  account.provider === ConnectedAccountProvider.GOOGLE &&
  (isDefined(account.authFailedAt) || isDefined(account.archivedAt));
