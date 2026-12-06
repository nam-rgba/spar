import { Table, type TableProps } from "antd";
import type { TableRowSelection } from "antd/es/table/interface";

export interface DataTableProps<
  RecordType = any,
> extends TableProps<RecordType> {
  selected: React.Key[];
  onSelectedChange: (s: React.Key[]) => void;
}

export const DataTable = <RecordType extends object = any>(
  props: DataTableProps<RecordType>,
) => {
  const rowSelection: TableRowSelection<RecordType> = {
    selectedRowKeys: props.selected,
    onChange: props.onSelectedChange,
    selections: [
      Table.SELECTION_ALL,
      Table.SELECTION_INVERT,
      Table.SELECTION_NONE,
    ],
  };

  return (
    <Table<RecordType>
      pagination={false}
      rowSelection={rowSelection}
      bordered
      rowKey={"id"}
      {...props}
    />
  );
};
