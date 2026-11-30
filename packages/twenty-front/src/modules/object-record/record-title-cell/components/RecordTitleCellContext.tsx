import { createContext, type ReactElement } from 'react';
import type { RecordTitleCellContainerType } from '@/object-record/record-title-cell/types/RecordTitleCellContainerType';

export type RecordTitleCellContextProps = {
  editModeContent?: ReactElement;
  editModeContentOnly?: boolean;
  displayModeContent?: ReactElement;
  loading?: boolean;
  isReadOnly?: boolean;
  containerType: RecordTitleCellContainerType;
};

export const RecordTitleCellContext =
  createContext<RecordTitleCellContextProps>({} as RecordTitleCellContextProps);
