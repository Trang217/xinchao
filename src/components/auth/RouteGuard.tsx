"use client";
import ApiUserService from "@/services/user";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";

interface RouteGuardProps {
  children: ReactNode;
  role: "ADMIN" | "CUSTOMER";
}

function RouteGuard({ children, role }: RouteGuardProps) {
  const router = useRouter();
  const allowed =
    ApiUserService.isAuthenticated() && ApiUserService.hadRole(role);

  return <div>{children}</div>;
}

export default RouteGuard;
