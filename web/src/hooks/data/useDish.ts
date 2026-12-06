import { useState, useTransition, useCallback } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { dishApi } from "@/api/dish.api";
import type { HookData } from "@/types/base.type";
import type { Dish } from "@/types/dish.type";

export const dishKeys = {
  all: ["dishs"] as const,
  list: (query: any) => [...dishKeys.all, "list", query] as const,
};

export function useDish(initialQuery: Partial<any> = {}): HookData<Dish, any> {
  const [query, setQuery] = useState<any>({
    page: 1,
    limit: 10,
    search: "",
    ...initialQuery,
  });

  const [, startTransition] = useTransition();

  const { data, error, isLoading, isFetching, isPlaceholderData, refetch } =
    useQuery({
      queryKey: dishKeys.list(query),
      queryFn: async ({ signal }) => dishApi.findAll(query, signal),
      placeholderData: keepPreviousData,
      staleTime: 1000 * 60 * 2,
    });

  console.log(data);

  const dishs: Dish[] = data?.dishes ?? [];
  const total = data?.total || 0;

  const updateQuery = useCallback((newQuery: Partial<any>) => {
    startTransition(() => {
      setQuery((prev: any) => {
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
    data: dishs,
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
