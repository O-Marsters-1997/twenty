import type { ReactNode } from 'react';
import { safeUrl } from 'src/utils/email-renderer/utils/safe-url';
import type { LinkMarkAttributes, TipTapMark } from 'twenty-shared/utils';

export const link = (mark: TipTapMark, children: ReactNode): ReactNode => {
  const {
    href,
    target = '_blank',
    rel = 'noopener noreferrer',
  } = (mark.attrs as LinkMarkAttributes) || {};

  return (
    <a href={safeUrl(href)} target={target} rel={rel} className="underline">
      {children}
    </a>
  );
};
