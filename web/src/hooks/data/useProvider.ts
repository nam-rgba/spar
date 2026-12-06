import { providerApi } from "@/api/provider.api";
import type { HookData } from "@/types/base.type";
import type {
  Provider,
  ProviderQuery,
} from "@/types/provider.dto";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useCallback, useState, useTransition } from "react";

export const providerKeys = {
  all: ["providers"] as const,
  list: (query: ProviderQuery) =>
    [...providerKeys.all, "list", query] as const,
};

export function useProvider(
  initialQuery: Partial<ProviderQuery> = {},
): HookData<Provider, ProviderQuery> {
  const [query, setQuery] = useState<ProviderQuery>({
    page: 1,
    limit: 10,
    search: "",
    ...initialQuery,
  });
  const [, startTransition] = useTransition();

  const { data, error, isLoading, isFetching, isPlaceholderData, refetch } =
    useQuery({
      queryKey: providerKeys.list(query),
      queryFn: ({ signal }) => providerApi.findAll(query, signal),
      placeholderData: keepPreviousData,
      staleTime: 1000 * 60 * 2,
    });

  const updateQuery = useCallback((newQuery: Partial<ProviderQuery>) => {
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
    data: data?.providers ?? [],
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
