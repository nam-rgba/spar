import { materialApi } from "@/api/material.api";
import type { HookData } from "@/types/base.type";
import type { Material, MaterialQuery } from "@/types/material.dto";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useCallback, useState, useTransition } from "react";

export const materialKeys = {
  all: ["materials"] as const,
  list: (query: MaterialQuery) => [...materialKeys.all, "list", query] as const,
};

export function useMaterial(
  initialQuery: Partial<MaterialQuery> = {},
): HookData<Material, MaterialQuery> {
  const [query, setQuery] = useState<MaterialQuery>({
    page: 1,
    limit: 10,
    search: "",
    ...initialQuery,
  });
  const [, startTransition] = useTransition();

  const { data, error, isLoading, isFetching, isPlaceholderData, refetch } =
    useQuery({
      queryKey: materialKeys.list(query),
      queryFn: ({ signal }) => materialApi.findAll(query, signal),
      placeholderData: keepPreviousData,
      staleTime: 1000 * 60 * 2,
    });

  const updateQuery = useCallback((newQuery: Partial<MaterialQuery>) => {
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
    data: data?.materials ?? [],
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
