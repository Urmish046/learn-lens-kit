import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { courses, students } from "@/data/dummyData";
import { BookOpen, Users, User as UserIcon, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";

const TeacherDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const teacherCourses = courses.filter((c) => c.teacherId === user?.id);
  const totalStudents = teacherCourses.reduce((acc, course) => acc + course.studentIds.length, 0);

  return (
    <DashboardLayout role="teacher">
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Welcome back, {user?.name}! 👋</h1>
          <p className="text-muted-foreground mt-2">Here's what's happening with your courses today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard title="Total Courses" value={teacherCourses.length} icon={BookOpen} />
          <StatCard title="Total Students" value={totalStudents} icon={Users} iconColor="text-accent" />
          <StatCard title="Active Courses" value={teacherCourses.length} icon={FileText} iconColor="text-success" />
        </div>

        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserIcon className="w-5 h-5 text-primary" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              onClick={() => navigate("/teacher/profile")}
              variant="outline"
              className="h-auto py-6 flex-col gap-2"
            >
              <UserIcon className="w-6 h-6 text-primary" />
              <span>View Profile</span>
            </Button>
            <Button
              onClick={() => navigate("/teacher/courses")}
              variant="outline"
              className="h-auto py-6 flex-col gap-2"
            >
              <BookOpen className="w-6 h-6 text-primary" />
              <span>My Courses</span>
            </Button>
            <Button
              onClick={() => navigate("/teacher/add-course")}
              className="h-auto py-6 flex-col gap-2 bg-gradient-primary hover:opacity-90"
            >
              <FileText className="w-6 h-6" />
              <span>Add New Course</span>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Recent Courses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teacherCourses.slice(0, 3).map((course) => (
                <div
                  key={course.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div>
                    <h3 className="font-semibold text-foreground">{course.title}</h3>
                    <p className="text-sm text-muted-foreground">{course.studentIds.length} students enrolled</p>
                  </div>
                  <Button
                    onClick={() => navigate("/teacher/courses")}
                    variant="outline"
                    size="sm"
                  >
                    View Details
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default TeacherDashboard;
