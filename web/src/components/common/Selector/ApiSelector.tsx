import { Select } from "antd";
import { useQuery } from "@tanstack/react-query";

interface ApiSelectorProps<Q> {
  api: (params: Q) => Promise<any>;
  dataField: string;
  valueField: string;
  query: Q;
  labelField: string;
  value?: any;
  onChange?: (value: any, option: any) => void;
}

export const ApiSelector = <Q,>(props: ApiSelectorProps<Q>) => {
  const { api, dataField, valueField, query, labelField, value, onChange } =
    props;

  const { data, isLoading } = useQuery({
    queryKey: ["api-selector", dataField, query],
    queryFn: () => api({ ...query }),
  });

  return (
    <Select
      loading={isLoading}
      value={value}
      onChange={onChange}
      options={(data?.[dataField] || []).map((item: any) => ({
        label: item[labelField] || item?.["name"] || "Unknown",
        value: item[valueField] || item?.["id"] || null,
      }))}
    />
  );
};
