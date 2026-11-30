import type { StyleXStyles } from '@stylexjs/stylex';
import type { motion } from 'framer-motion';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import type { DialogButtonOptions } from './DialogButtonOptions';

export type DialogProps = ComponentPropsWithoutRef<typeof motion.div> & {
  title?: string;
  message?: string;
  buttons?: DialogButtonOptions[];
  children?: ReactNode;
  xstyle?: StyleXStyles;
  onClose?: () => void;
};
