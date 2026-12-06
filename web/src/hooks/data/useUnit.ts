import { unitApi } from "@/api/unit.api";
import type { HookData } from "@/types/base.type";
import type { Unit, UnitQuery } from "@/types/unit";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useCallback, useState, useTransition } from "react";

export const unitKeys = {
  all: ["units"] as const,
  list: (query: UnitQuery) => [...unitKeys.all, "list", query] as const,
};

export function useUnit(
  initialQuery: Partial<UnitQuery> = {},
): HookData<Unit, UnitQuery> {
  const [query, setQuery] = useState<UnitQuery>({
    page: 1,
    limit: 10,
    search: "",
    ...initialQuery,
  });
  const [, startTransition] = useTransition();

  const { data, error, isLoading, isFetching, isPlaceholderData, refetch } =
    useQuery({
      queryKey: unitKeys.list(query),
      queryFn: ({ signal }) => unitApi.findAll(query, signal),
      placeholderData: keepPreviousData,
      staleTime: 1000 * 60 * 2,
    });

  const updateQuery = useCallback((newQuery: Partial<UnitQuery>) => {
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
    data: data?.units ?? [],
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
