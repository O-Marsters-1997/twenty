import type { Mock } from 'vitest';
import { useQuery } from '@apollo/client/react';
import { renderHook } from '@testing-library/react';

import { useReplyConnectedAccount } from '@/activities/emails/hooks/useReplyConnectedAccount';
import {
  MyConnectedAccountsDocument,
  MyMessageChannelsDocument,
} from '~/generated-metadata/graphql';
import { ConnectedAccountProvider } from 'twenty-shared/types';

const mockUseQuery = useQuery as unknown as Mock;

vi.mock('@apollo/client/react', async () => ({
  ...(await vi.importActual('@apollo/client/react')),
  useQuery: vi.fn(),
}));

const stubQueries = (
  channels: { id: string; connectedAccountId: string }[],
  accounts: {
    id: string;
    handle: string;
    provider: ConnectedAccountProvider;
  }[],
) => {
  mockUseQuery.mockImplementation((query: unknown) => {
    if (query === MyConnectedAccountsDocument) {
      return { data: { myConnectedAccounts: accounts }, loading: false };
    }
    if (query === MyMessageChannelsDocument) {
      return { data: { myMessageChannels: channels }, loading: false };
    }
    return { data: undefined, loading: false };
  });
};

describe('useReplyConnectedAccount', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns the account that owns the given channel, not the first connected account', () => {
    stubQueries(
      [
        { id: 'channel-google', connectedAccountId: 'account-google' },
        { id: 'channel-second', connectedAccountId: 'account-second' },
      ],
      [
        {
          id: 'account-google',
          handle: 'google@example.com',
          provider: ConnectedAccountProvider.GOOGLE,
        },
        {
          id: 'account-second',
          handle: 'second@example.com',
          provider: ConnectedAccountProvider.EMAIL_GROUP,
        },
      ],
    );

    const { result } = renderHook(() =>
      useReplyConnectedAccount('channel-second'),
    );

    expect(result.current).toEqual({
      connectedAccountId: 'account-second',
      connectedAccountHandle: 'second@example.com',
      connectedAccountProvider: ConnectedAccountProvider.EMAIL_GROUP,
      loading: false,
    });
  });

  it('returns a workspace-shared mailbox the caller does not own', () => {
    stubQueries(
      [{ id: 'channel-group', connectedAccountId: 'account-group' }],
      [
        {
          id: 'account-group',
          handle: 'support@example.com',
          provider: ConnectedAccountProvider.EMAIL_GROUP,
        },
      ],
    );

    const { result } = renderHook(() =>
      useReplyConnectedAccount('channel-group'),
    );

    expect(result.current.connectedAccountId).toBe('account-group');
    expect(result.current.connectedAccountHandle).toBe('support@example.com');
  });

  it('returns null when the thread channel is not accessible to the current user', () => {
    stubQueries(
      [{ id: 'channel-google', connectedAccountId: 'account-google' }],
      [
        {
          id: 'account-google',
          handle: 'google@example.com',
          provider: ConnectedAccountProvider.GOOGLE,
        },
      ],
    );

    const { result } = renderHook(() =>
      useReplyConnectedAccount('channel-not-mine'),
    );

    expect(result.current.connectedAccountId).toBeNull();
    expect(result.current.connectedAccountHandle).toBeNull();
    expect(result.current.connectedAccountProvider).toBeNull();
  });
});
