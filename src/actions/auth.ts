"use server";
import { loginSchema } from "@/lib/schema/login";
import { registerSchema } from "@/lib/schema/register";
import axios from "axios";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

type LoginState = {
  error: string;
};

type RegisterState = {
  error: string;
  fieldErrors?: Record<string, string[]>;
};

export async function loginAction(
  prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const loginData = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const result = loginSchema.safeParse(loginData);

  if (!result.success) {
    return {
      error: result.error.issues[0]?.message ?? "Invalid data",
    };
  }
  let token: string;
  let roles: string[0];

  try {
    const response = await axios.post(
      "http://localhost:8090/api/auth/login",
      result.data,
      { headers: { "Content-Type": "Application/json" } },
    );

    token = response.data.data.token;
    roles = response.data.data.roles;

    if (!token) {
      return { error: "Token not found" };
    }

    if (!roles) {
      return { error: "Roles not found" };
    }


    console.log("login successful: ", response.data);
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return {
        error: error.response?.data?.message || error.message,
      };
    }

    return { error: "Something went wrong" };
  }

  const cookieStore = await cookies();
  cookieStore.set("auth_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  cookieStore.set("auth_roles", JSON.stringify(roles), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  redirect("/");
}

export async function registerAction(
  prevState: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  // get data from user input
  const userData = {
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
    address: formData.get("address"),
    phoneNumber: formData.get("phoneNumber"),
  };

  // validate data

  const result = registerSchema.safeParse(userData);

  if (!result.success) {
    return {
      error: "",
      fieldErrors: z.flattenError(result.error).fieldErrors,
    };
  }

  const {confirmPassword, ...registerData} = result.data;

  try {
    const response = await axios.post(
      "http://localhost:8090/api/auth/register",
      registerData,
      {
        headers: { "Content-Type": "Application/json" },
      },
    );

    console.log("register success", response.data);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      return {
        error: error.response?.data?.message || "Register failed!",
      };
    }

    return { error: "Something went wrong!" };
  }

  redirect("/login");
}

export async function logoutAction(){
  const cookie = await cookies();
  cookie.delete("auth_token");
  cookie.delete("auth_roles");
  redirect("/");
}
export async function getToken(){
  const cookie = await cookies();
  return cookie.get("auth_token")?.value;
}