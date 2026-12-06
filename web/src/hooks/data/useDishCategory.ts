import { dishCategoryApi } from "@/api/dish-category.api";
import type { HookData } from "@/types/base.type";
import type {
  DishCateQuery,
  DishCategory,
} from "@/types/dish-category.dto";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useCallback, useState, useTransition } from "react";

export const dishCategoryKeys = {
  all: ["dish-categories"] as const,
  list: (query: DishCateQuery) =>
    [...dishCategoryKeys.all, "list", query] as const,
};

export function useDishCategory(
  initialQuery: Partial<DishCateQuery> = {},
): HookData<DishCategory, DishCateQuery> {
  const [query, setQuery] = useState<DishCateQuery>({
    page: 1,
    limit: 10,
    ...initialQuery,
  });
  const [, startTransition] = useTransition();

  const { data, error, isLoading, isFetching, isPlaceholderData, refetch } =
    useQuery({
      queryKey: dishCategoryKeys.list(query),
      queryFn: ({ signal }) => dishCategoryApi.findAll(query, signal),
      placeholderData: keepPreviousData,
      staleTime: 1000 * 60 * 2,
    });

  const updateQuery = useCallback((newQuery: Partial<DishCateQuery>) => {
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
    data: data?.dishCategories ?? [],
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
