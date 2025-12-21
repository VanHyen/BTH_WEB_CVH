import { z } from "zod";

export const createNhanvienSchema = z.object({
  MaNV: z.string().min(1, "Employee code is required").max(10, "Employee code must be at most 10 characters"),
  HoTen: z.string().min(1, "Full name is required").max(100, "Full name must be at most 100 characters"),
  NgaySinh: z.string().or(z.date()).optional().nullable(),
  Phai: z.string().max(5, "Gender must be at most 5 characters").optional().nullable(),
  DiaChi: z.string().max(200, "Address must be at most 200 characters").optional().nullable(),
  MaPB: z.string().max(10, "Department code must be at most 10 characters").optional().nullable(),
});

export function validateCreateNhanvien(data) {
  return createNhanvienSchema.parse(data);
}