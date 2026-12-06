import { tableApi } from "@/api/table.api";
import type { HookData } from "@/types/base.type";
import type { Table, TableQuery } from "@/types/table.type";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useCallback, useState, useTransition } from "react";

export const tableKeys = {
  all: ["tables"] as const,
  list: (query: TableQuery) => [...tableKeys.all, "list", query] as const,
};

export function useTable(
  initialQuery: Partial<TableQuery> = {},
): HookData<Table, TableQuery> {
  const [query, setQuery] = useState<TableQuery>({
    page: 1,
    limit: 10,
    search: "",
    ...initialQuery,
  });
  const [, startTransition] = useTransition();

  const { data, error, isLoading, isFetching, isPlaceholderData, refetch } =
    useQuery({
      queryKey: tableKeys.list(query),
      queryFn: ({ signal }) => tableApi.findAll(query, signal),
      placeholderData: keepPreviousData,
      staleTime: 1000 * 60 * 2,
    });

  const updateQuery = useCallback((newQuery: Partial<TableQuery>) => {
    startTransition(() => {
      setQuery((previous) => {
        const searchChanged =
          newQuery.search !== undefined &&
          newQuery.search !== previous.search;

        return {
          ...previous,
          ...newQuery,
          page: searchChanged ? 1 : (newQuery.page ?? previous.page),
        };
      });
    });
  }, []);

  const setPage = useCallback(
    (page: number) => updateQuery({ page }),
    [updateQuery],
  );
  const setSearch = useCallback(
    (search: string) => updateQuery({ search }),
    [updateQuery],
  );

  return {
    data: data?.tables ?? [],
    total: data?.total ?? 0,
    query,
    setQuery: updateQuery,
    setPage,
    setSearch,
    isLoading,
    isFetching,
    isPlaceholderData,
    error: error as Error | null,
    refetch,
  };
}
