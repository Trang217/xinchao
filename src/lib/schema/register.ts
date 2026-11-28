import { z } from "zod";

export const registerSchema = z.object ({
    name: z.string().min(1, "Name is required"),
    email: z.email("Invalid email address"),
    password: z.string()
    .min(8, "Password must be 8 characters")
    .regex(/[A-Z]/, "Must contain an uppercase letter")
    .regex(/[a-z]/, "Must contain a lowercase letter")
    .regex(/[0-9]/, "Must contain a number")
    .regex(/[^A-Za-z0-9]/, "Must contain a special character"),
    confirmPassword: z.string(),
    address: z.string(),
    phoneNumber: z.string(),
    roles:z.array(z.string()).optional()
})
.refine((data) => data.password === data.confirmPassword,{
    message: "Passwords do not match!",
    path: ["confirmPassword"]
});

export type registerData = z.infer<typeof registerSchema>;
