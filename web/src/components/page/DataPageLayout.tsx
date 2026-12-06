import { type ReactNode } from "react";
import { Filter } from "./Filter";
import { Pagination } from "./Pagination";
import type { HookData } from "@/types/base.type";

interface DataPageLayoutProps<T, Q> {
  children: ReactNode;
  hook: HookData<T, Q>;
}

export const DataPageLayout = <
  T,
  Q extends { limit?: number; search?: string; page?: number },
>({
  children,
  hook,
}: DataPageLayoutProps<T, Q>) => {
  return (
    <div className="data-page">
      <Filter
        setQuery={hook.setQuery}
        limit={hook.query.limit || 0}
        total={hook.total}
        refetch={hook.refetch}
        loading={hook.isLoading}
      />
      {children}
      <Pagination
        setQuery={hook.setQuery}
        setPage={hook.setPage}
        limit={hook.query.limit}
        page={hook.query.page}
        total={hook.total}
      />
    </div>
  );
};
