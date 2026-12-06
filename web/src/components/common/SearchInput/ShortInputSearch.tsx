import { Input, type InputRef, type InputProps } from "antd";
import type { SizeType } from "antd/es/config-provider/SizeContext";
import { CiSearch } from "react-icons/ci";
import { useKeyDo } from "@/hooks/logic/useKeyDo";

interface ShortSearchInputProps {
  onChange: (value: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
  size?: SizeType;
  [props: string]: InputProps[keyof InputProps] | undefined;
}

export const ShortInputSearch = ({
  onChange,
  placeholder,
  autoFocus,
  size,
  ...props
}: ShortSearchInputProps) => {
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
      prefix={<CiSearch size={20} className="mt-px" />}
      ref={ref}
      className="ip-short"
      {...props}
    />
  );
};
