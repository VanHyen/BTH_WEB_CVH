import { z } from "zod";

export const updateCongSchema = z.object({
  SLNgayCong: z.coerce.number().min(0, "Work days cannot be negative").optional().nullable(),
});

export function validateUpdateCong(data) {
  return updateCongSchema.parse(data);
}