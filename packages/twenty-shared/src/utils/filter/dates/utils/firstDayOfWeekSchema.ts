import z from 'zod';
import { FirstDayOfTheWeek } from '@/types';

export const firstDayOfWeekSchema = z.enum([
  FirstDayOfTheWeek.MONDAY,
  FirstDayOfTheWeek.SATURDAY,
  FirstDayOfTheWeek.SUNDAY,
]);

export type FirstDayOfTheWeekSchema = z.infer<typeof firstDayOfWeekSchema>;
