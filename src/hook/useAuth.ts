"use client"
import { createUserQueryOptions } from "@/queries/user-query-options";
import { useQuery } from "@tanstack/react-query";
type Role = {
    id:number,
    name:string
}

export function useAuth(){
    const { data, error, isPending } = useQuery(createUserQueryOptions());
    const user = data?.data ?? null;
    console.log("user data", data)
    console.log("user error", error)
    console.log("user isPending", isPending)
    const isUserAdmin = user?.roles.some((role:Role) => role.name === "ADMIN") ?? false;
    const isAuthenticated = user !== null;

    return {
        user,
        isUserAdmin,
        isAuthenticated
    }
}

