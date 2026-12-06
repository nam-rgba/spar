import { Button } from "antd";
import { ShortInputSearch } from "../common/SearchInput";

interface FilterProps {
  setQuery: (query: any) => void;
  limit?: number;
  total?: number;
  refetch: () => void;
  loading: boolean;
}

export const Filter = ({
  setQuery,
  limit,
  total,
  refetch,
  loading,
}: FilterProps) => {
  return (
    <div className="py-3 px-4 flex items-center justify-end">
      <div className="text-[13px] font-semibold">
        Hiển thị {limit || 0} của {total || 0} dòng.
      </div>
      <div className="flex-1 flex justify-end items-center gap-3">
        <Button className="btn--secondary" onClick={refetch} loading={loading}>
          Tìm kiếm
        </Button>
        <ShortInputSearch
          placeholder="Tìm kiếm"
          onChange={(value) =>
            setQuery((prev: any) => ({
              ...prev,
              search: value,
              page: 1,
              limit: 10,
            }))
          }
        />
      </div>
    </div>
  );
};
