import type { FindAllBaseRespone } from "./base.type";

export interface Table {
  id: number;
  name: string;
  capacity: number;
  floor?: string;
}

export type TableForm = Omit<Table, "id">;

export interface TableQuery {
  page: number;
  limit: number;
  search?: string;
}

export interface TableCreate {
  table: TableForm;
}

export interface FindAllTableResponse extends FindAllBaseRespone {
  tables: Table[];
}
