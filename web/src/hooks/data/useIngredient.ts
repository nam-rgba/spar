import { useState, useTransition, useCallback } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import type { Ingredient, IngredientQuery } from "@/types/ingredient.dto";
import { ingredientApi } from "@/api/ingredient.api";
import type { HookData } from "@/types/base.type";

export const ingredientKeys = {
  all: ["ingredients"] as const,
  list: (query: IngredientQuery) =>
    [...ingredientKeys.all, "list", query] as const,
};

export function useIngredient(
  initialQuery: Partial<IngredientQuery> = {},
): HookData<Ingredient, IngredientQuery> {
  const [query, setQuery] = useState<IngredientQuery>({
    page: 1,
    limit: 10,
    search: "",
    ...initialQuery,
  });

  const [, startTransition] = useTransition();

  const { data, error, isLoading, isFetching, isPlaceholderData, refetch } =
    useQuery({
      queryKey: ingredientKeys.list(query),
      queryFn: async ({ signal }) => ingredientApi.findAll(query, signal),
      placeholderData: keepPreviousData,
      staleTime: 1000 * 60 * 2,
    });

  console.log(data);

  const ingredients: Ingredient[] = data?.ingredients ?? [];
  const total = data?.total || 0;

  const updateQuery = useCallback((newQuery: Partial<IngredientQuery>) => {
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
    data: ingredients,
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
