import { render } from '@testing-library/react';

import { TwoFactorAuthenticationRecoveryCodeExpiryEffect } from '@/settings/two-factor-authentication/components/TwoFactorAuthenticationRecoveryCodeExpiryEffect';

const ONE_HOUR_MS = 60 * 60 * 1000;
const FIVE_MINUTES_MS = 5 * 60 * 1000;
const FORTY_DAYS_MS = 40 * 24 * ONE_HOUR_MS;

const inOneHour = () => new Date(Date.now() + ONE_HOUR_MS).toISOString();

describe('TwoFactorAuthenticationRecoveryCodeExpiryEffect', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('calls onExpire once the code expires', () => {
    const onExpire = vi.fn();

    render(
      <TwoFactorAuthenticationRecoveryCodeExpiryEffect
        expiresAt={inOneHour()}
        onExpire={onExpire}
      />,
    );

    vi.advanceTimersByTime(ONE_HOUR_MS - 1000);
    expect(onExpire).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1000);
    expect(onExpire).toHaveBeenCalledTimes(1);
  });

  it('waits for the newer expiry when a new code replaces the old one', () => {
    const onExpire = vi.fn();
    const { rerender } = render(
      <TwoFactorAuthenticationRecoveryCodeExpiryEffect
        expiresAt={inOneHour()}
        onExpire={onExpire}
      />,
    );

    vi.advanceTimersByTime(ONE_HOUR_MS / 2);
    rerender(
      <TwoFactorAuthenticationRecoveryCodeExpiryEffect
        expiresAt={inOneHour()}
        onExpire={onExpire}
      />,
    );
    vi.advanceTimersByTime(ONE_HOUR_MS / 2);

    expect(onExpire).not.toHaveBeenCalled();
  });

  it('keeps the code visible for a while when the browser clock is ahead of the server', () => {
    const onExpire = vi.fn();

    render(
      <TwoFactorAuthenticationRecoveryCodeExpiryEffect
        expiresAt={new Date(Date.now() - ONE_HOUR_MS).toISOString()}
        onExpire={onExpire}
      />,
    );

    vi.advanceTimersByTime(FIVE_MINUTES_MS - 1000);
    expect(onExpire).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1000);
    expect(onExpire).toHaveBeenCalledTimes(1);
  });

  it('keeps the code visible when the expiry is beyond the longest timer delay', () => {
    const onExpire = vi.fn();

    render(
      <TwoFactorAuthenticationRecoveryCodeExpiryEffect
        expiresAt={new Date(Date.now() + FORTY_DAYS_MS).toISOString()}
        onExpire={onExpire}
      />,
    );

    vi.advanceTimersByTime(ONE_HOUR_MS);

    expect(onExpire).not.toHaveBeenCalled();
  });

  it('does not call onExpire after unmounting', () => {
    const onExpire = vi.fn();
    const { unmount } = render(
      <TwoFactorAuthenticationRecoveryCodeExpiryEffect
        expiresAt={inOneHour()}
        onExpire={onExpire}
      />,
    );

    unmount();
    vi.advanceTimersByTime(ONE_HOUR_MS);

    expect(onExpire).not.toHaveBeenCalled();
  });
});
