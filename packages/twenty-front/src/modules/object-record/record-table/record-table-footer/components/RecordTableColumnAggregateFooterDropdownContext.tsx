import { createContext } from 'react';
import type { RecordTableColumnAggregateFooterDropdownContextValue } from '@/object-record/record-table/record-table-footer/types/RecordTableColumnAggregateFooterDropdownContextValue';

export const RecordTableColumnAggregateFooterDropdownContext =
  createContext<RecordTableColumnAggregateFooterDropdownContextValue>(
    {} as RecordTableColumnAggregateFooterDropdownContextValue,
  );
