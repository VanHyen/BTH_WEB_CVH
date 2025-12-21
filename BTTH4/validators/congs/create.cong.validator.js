import { z } from "zod";

export const createCongSchema = z.object({
  MaCT: z.string().min(1, "Project code is required").max(10, "Project code must be at most 10 characters"),
  MaNV: z.string().min(1, "Employee code is required").max(10, "Employee code must be at most 10 characters"),
  SLNgayCong: z.coerce.number().min(0, "Work days cannot be negative").optional().nullable(),
});

export function validateCreateCong(data) {
  return createCongSchema.parse(data);
}