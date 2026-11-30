import { createContext } from 'react';
import type { DateFormat } from '@/localization/constants/DateFormat';
import type { TimeFormat } from '@/localization/constants/TimeFormat';

export type UserContextType = {
  dateFormat: DateFormat;
  timeFormat: TimeFormat;
  timeZone: string;
};

export const UserContext = createContext<UserContextType>(
  {} as UserContextType,
);
