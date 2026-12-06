import type { EnumOption } from "@/types/base.type";
import { Select } from "antd";

export interface EnumSelectorProps<T> {
  opts: EnumOption<T>[];
  placeholder: string;
  multiple: boolean;
}

export const EnumSelector = <T,>({ opts }: EnumSelectorProps<T>) => {
  return (
    <Select
      options={opts.map((opt) => {
        return {
          value: opt.value,
          label: opt.label,
        };
      })}
    />
  );
};
