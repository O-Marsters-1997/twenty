import { CurrencyCode } from 'twenty-shared/constants';
import { z } from 'zod';

export const currencyCodeSchema = z.enum(CurrencyCode);
