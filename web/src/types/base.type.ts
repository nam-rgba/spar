export interface EnumOption<T> {
  value: T;
  label: string;
  color?: string;
  bgColor?: string;
}

export interface FindAllBaseRespone {
  total: number;
}

export interface HookData<T, Q> {
  data: T[];
  total: number;
  query: Q;
  setQuery: (query: any) => void;
  setPage: (page: number) => void;
  setSearch: (search: string) => void;
  isLoading: boolean;
  isFetching: boolean;
  isPlaceholderData: boolean;
  error: Error | null;
  refetch: () => void;
}

export type FilterType = "enum" | "ref" | "bool";

export interface Filter<T, Q> {
  type: FilterType;
  plaveholder: string;
  multile?: boolean;
  default?: any;
  // for enum select
  opts?: EnumOption<T>[];
  // for api select
  api?: (param?: any, signal?: any) => Promise<any>;
  dataField: string;
  valueField: string;
  query?: Q;
}

export type ModalMode = "create" | "update" | "view";

export interface ModalOpenConfig<T> {
  mode: ModalMode;
  data?: T;
  id?: number;
}
