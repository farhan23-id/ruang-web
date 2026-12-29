import { z } from "zod";

// Pesan = kunci terjemahan di namespace "validation"
const email = z.email("emailInvalid");
const password = z.string().min(8, "passwordMin");

export const loginSchema = z.object({ email, password });

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, "fullNameMin"),
    email,
    password,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "passwordMismatch",
    path: ["confirmPassword"], // error muncul di field ini
  });

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
