import { NavLink } from "@/components/NavLink";
import { Home, User, BookOpen, PlusCircle, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  role: "teacher" | "student";
}

export const Sidebar = ({ role }: SidebarProps) => {
  const { logout } = useAuth();

  const teacherLinks = [
    { to: "/teacher/dashboard", icon: Home, label: "Dashboard" },
    { to: "/teacher/profile", icon: User, label: "Profile" },
    { to: "/teacher/courses", icon: BookOpen, label: "My Courses" },
    { to: "/teacher/add-course", icon: PlusCircle, label: "Add Course" },
  ];

  const studentLinks = [
    { to: "/student/dashboard", icon: Home, label: "Dashboard" },
    { to: "/student/profile", icon: User, label: "Profile" },
    { to: "/student/courses", icon: BookOpen, label: "My Courses" },
    { to: "/student/enroll", icon: PlusCircle, label: "Enroll in Course" },
  ];

  const links = role === "teacher" ? teacherLinks : studentLinks;

  return (
    <aside className="w-64 min-h-screen bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-xl font-bold text-sidebar-foreground">
          📚 Course Manager
        </h1>
        <p className="text-sm text-sidebar-foreground/70 mt-1 capitalize">
          {role} Portal
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground/80 hover:bg-sidebar-accent transition-colors"
              activeClassName="bg-sidebar-accent text-sidebar-foreground font-medium"
            >
              <Icon className="w-5 h-5" />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <Button
          onClick={logout}
          variant="outline"
          className="w-full justify-start gap-3 border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </Button>
      </div>
    </aside>
  );
};
