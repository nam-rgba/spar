import { useState, useTransition, useCallback } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import type { Store, StoreQuery } from "@/types/store.dto";
import { storeApi } from "@/api/store.api";
import type { HookData } from "@/types/base.type";

export const storeKeys = {
  all: ["stores"] as const,
  list: (query: StoreQuery) => [...storeKeys.all, "list", query] as const,
};

export function useStore(
  initialQuery: Partial<StoreQuery> = {},
): HookData<Store, StoreQuery> {
  const [query, setQuery] = useState<StoreQuery>({
    page: 1,
    limit: 10,
    search: "",
    ...initialQuery,
  });

  const [, startTransition] = useTransition();

  const { data, error, isLoading, isFetching, isPlaceholderData, refetch } =
    useQuery({
      queryKey: storeKeys.list(query),
      queryFn: async ({ signal }) => storeApi.findAll(query, signal),
      placeholderData: keepPreviousData,
      staleTime: 1000 * 60 * 2,
    });

  console.log(data);

  const stores: Store[] = data?.stores ?? [];
  const total = data?.total || 0;

  const updateQuery = useCallback((newQuery: Partial<StoreQuery>) => {
    startTransition(() => {
      setQuery((prev) => {
        const hasFilterChanged =
          newQuery.search !== undefined && newQuery.search !== prev.search;

        return {
          ...prev,
          ...newQuery,
          page: hasFilterChanged ? 1 : (newQuery.page ?? prev.page),
        };
      });
    });
  }, []);

  const setPage = useCallback(
    (page: number) => {
      updateQuery({ page });
    },
    [updateQuery],
  );

  const setSearch = useCallback(
    (search: string) => {
      updateQuery({ search });
    },
    [updateQuery],
  );

  return {
    data: stores,
    total,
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
