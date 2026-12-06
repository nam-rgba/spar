import type { Rule, RuleObject } from "antd/es/form";
import z from "zod";

const EmailSchema = z.object({
  email: z.email("Email không hợp lệ"),
});

export const emailValidate = (_: RuleObject, val: any) => {
  const result = EmailSchema.safeParse({ email: val });

  if (!result.success) {
    return Promise.reject(
      z.treeifyError(result.error).properties?.email?.errors?.[0],
    );
  }

  return Promise.resolve();
};

export const requiredRule: Rule[] = [
  {
    required: true,
  },
];
