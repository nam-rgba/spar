import { Input, type InputRef } from "antd";
import type { SizeType } from "antd/es/config-provider/SizeContext";
import { CiSearch } from "react-icons/ci";
import { ShortCutPrefix } from "./ShortCutPrefix";
import { useKeyDo } from "@/hooks/logic/useKeyDo";

interface FullSearchInputProps {
  onChange: (value: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
  size?: SizeType;
}

export const FullInputSearch = ({
  onChange,
  placeholder,
  autoFocus,
  size,
}: FullSearchInputProps) => {
  const { ref } = useKeyDo<InputRef>({
    shortcut: "k",
    onKey: () => {
      ref.current?.focus();
    },
  });

  return (
    <Input
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      autoFocus={autoFocus}
      size={size}
      prefix={<CiSearch />}
      ref={ref}
      suffix={<ShortCutPrefix shortcut="Ctrl K" />}
    />
  );
};
