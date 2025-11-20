import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";

interface DashboardLayoutProps {
  children: ReactNode;
  role: "teacher" | "student";
}

export const DashboardLayout = ({ children, role }: DashboardLayoutProps) => {
  const { user } = useAuth();

  if (!user || user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar role={role} />
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
};
