import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { courses, students } from "@/data/dummyData";
import { BookOpen, GraduationCap, User as UserIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const student = students.find((s) => s.id === user?.id);
  const enrolledCourses = courses.filter((c) => student?.enrolledCourses.includes(c.id));

  return (
    <DashboardLayout role="student">
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Welcome back, {user?.name}! 👋</h1>
          <p className="text-muted-foreground mt-2">Continue your learning journey today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard title="Enrolled Courses" value={enrolledCourses.length} icon={BookOpen} />
          <StatCard title="Active Learning" value={enrolledCourses.length} icon={GraduationCap} iconColor="text-accent" />
          <StatCard title="Available Courses" value={courses.length} icon={BookOpen} iconColor="text-success" />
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
              onClick={() => navigate("/student/profile")}
              variant="outline"
              className="h-auto py-6 flex-col gap-2"
            >
              <UserIcon className="w-6 h-6 text-primary" />
              <span>View Profile</span>
            </Button>
            <Button
              onClick={() => navigate("/student/courses")}
              variant="outline"
              className="h-auto py-6 flex-col gap-2"
            >
              <BookOpen className="w-6 h-6 text-primary" />
              <span>My Courses</span>
            </Button>
            <Button
              onClick={() => navigate("/student/enroll")}
              className="h-auto py-6 flex-col gap-2 bg-gradient-accent hover:opacity-90"
            >
              <GraduationCap className="w-6 h-6" />
              <span>Enroll in Course</span>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              My Enrolled Courses
            </CardTitle>
          </CardHeader>
          <CardContent>
            {enrolledCourses.length > 0 ? (
              <div className="space-y-4">
                {enrolledCourses.map((course) => (
                  <div
                    key={course.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div>
                      <h3 className="font-semibold text-foreground">{course.title}</h3>
                      <p className="text-sm text-muted-foreground">By {course.teacherName}</p>
                    </div>
                    <Button
                      onClick={() => navigate("/student/courses")}
                      variant="outline"
                      size="sm"
                    >
                      View Details
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                You haven't enrolled in any courses yet.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
