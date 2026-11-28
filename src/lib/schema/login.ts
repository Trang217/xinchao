
import { z } from "zod";

export const loginSchema = z.object ({
    email: z.email("Invalid email address"),
    password: z.string().min(8, "Password must be 8 characters")});

export type loginData = z.infer<typeof loginSchema>;
