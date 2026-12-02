"server-only"

import { cookies } from "next/headers"
import { redirect } from "next/navigation";

export async function getRoles(): Promise<string[]>{
    const cookie = await cookies();
    const token = cookie.get("auth_token")?.value; 
    const rolesData = cookie.get("auth_roles")?.value;

    if(!token || !rolesData) return [];

    try {
        const roles: string[] = JSON.parse(rolesData);
        return roles;
        
    } catch (error) {
        console.log(error);
        return [];
    }
}

export async function isLogin():Promise<boolean>{
    const cookie = await cookies();
    const token = cookie.get("auth_token")?.value;
    return !!token;
}

export async function isAdmin():Promise<boolean>{
    const isloggedUser = await isLogin();
    if(!isloggedUser)return false;

    const roles: string[] = await getRoles();
    console.log("roles", roles);
    return roles.includes("ADMIN"); 
}

export async function isCustomer():Promise<boolean>{
     const isloggedUser = await isLogin();
    if(!isloggedUser)return false;
    const roles: string[] = await getRoles();
    return roles.includes("CUSTOMER"); 
}

export async function requireLogin(){
     const isloggedUser = await isLogin();
    if(!isloggedUser){
        redirect("/login");
    }
}

export async function requireAdmin(){
    const isloggedAdmin = await isAdmin();
    if(!isloggedAdmin){
        redirect("/login");
    }
}