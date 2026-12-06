import { InputNumber, type InputNumberProps } from "antd";
import { formatterNumber, parserNumber } from "./input";

interface IPNumberProps extends InputNumberProps {}

export const IPNumber = (props: IPNumberProps) => {
  return (
    <InputNumber
      {...props}
      formatter={(value) => formatterNumber(value)}
      parser={(value) => parserNumber(value)}
      style={{
        width: "100%",
      }}
    />
  );
};
