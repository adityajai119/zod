import { expect, test } from "vitest";
import * as z from "zod/v4";

test("length and size checks skip values whose length or size is not a number", () => {
  const nonNumericLength = { length: { toString: 1, valueOf: 1 } };
  const nonNumericSize = { size: { toString: 1, valueOf: 1 } };
  const cases: [z.ZodType, unknown][] = [
    [z.string().min(1), nonNumericLength],
    [z.string().max(1), nonNumericLength],
    [z.string().length(1), nonNumericLength],
    [z.array(z.string()).min(1), nonNumericLength],
    [z.array(z.string()).max(1), nonNumericLength],
    [z.array(z.string()).length(1), nonNumericLength],
    [z.set(z.string()).min(1), nonNumericSize],
    [z.set(z.string()).max(1), nonNumericSize],
    [z.set(z.string()).size(1), nonNumericSize],
    [z.map(z.string(), z.string()).min(1), nonNumericSize],
    [z.map(z.string(), z.string()).max(1), nonNumericSize],
    [z.map(z.string(), z.string()).size(1), nonNumericSize],
    [z.file().min(1), nonNumericSize],
    [z.file().max(1), nonNumericSize],
  ];
  for (const [schema, value] of cases) {
    const result = schema.safeParse(value);
    expect(result.success).toEqual(false);
    expect(result.error!.issues[0].code).toEqual("invalid_type");
  }
});
