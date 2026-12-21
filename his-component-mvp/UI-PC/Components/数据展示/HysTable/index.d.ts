import type { ReactElement } from 'react';
import type { PrimaryTableProps, TableRowData } from 'tdesign-react';

export type TableProps<T extends TableRowData = TableRowData> = PrimaryTableProps<T>;

/** HIS themed table with the TDesign React Table API. */
export declare const Table: <T extends TableRowData = TableRowData>(props: TableProps<T>) => ReactElement;
