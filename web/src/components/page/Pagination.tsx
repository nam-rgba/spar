import { Select, Pagination as AntP } from "antd";

const PageSize = [5, 10, 20, 50, 100];
interface PaginationProps {
  limit?: number;
  page?: number;
  total?: number;
  setQuery: (query: any) => void;
  setPage: (page: number) => void;
}

export const Pagination = ({
  limit = 0,
  total = 0,
  page = 0,
  setQuery,
  setPage,
}: PaginationProps) => {
  const start = limit * (page - 1) + 1;
  let end = page * limit;
  end = end > total ? total : end;

  return (
    <div className="flex justify-between items-center py-3 px-4">
      <div className="text-[13px] font-semibold flex gap-2 items-center">
        Hiển thị
        <Select
          options={PageSize.map((s) => ({
            value: s,
            label: s,
          }))}
          defaultValue={limit}
          size="small"
          style={{
            width: "60px",
          }}
          onChange={(v) => {
            setQuery({
              page: 1,
              limit: v,
            });
          }}
        />
        dòng mỗi trang
      </div>
      <div className="text-[13px] font-semibold flex gap-2 items-center">
        <span>
          {start} - {end} của {total}
        </span>
        <AntP
          current={page}
          total={total || 0}
          onChange={(page: number) => {
            setPage(page);
          }}
        />
      </div>
    </div>
  );
};
