import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { courses, students } from "@/data/dummyData";
import { User, Mail, BookOpen } from "lucide-react";

const StudentProfile = () => {
  const { user } = useAuth();
  const student = students.find((s) => s.id === user?.id);
  const enrolledCourses = courses.filter((c) => student?.enrolledCourses.includes(c.id));

  return (
    <DashboardLayout role="student">
      <div className="max-w-4xl space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">My Profile</h1>
          <p className="text-muted-foreground mt-2">View your personal information and enrolled courses</p>
        </div>

        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                <p className="text-lg font-semibold text-foreground mt-1">{user?.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                <p className="text-lg font-semibold text-foreground mt-1 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  {user?.email}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Role</label>
                <p className="text-lg font-semibold text-foreground mt-1 capitalize">{user?.role}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Student ID</label>
                <p className="text-lg font-semibold text-foreground mt-1">{user?.id}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Enrolled Courses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {enrolledCourses.length > 0 ? (
                enrolledCourses.map((course) => (
                  <div
                    key={course.id}
                    className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <h3 className="font-semibold text-foreground">{course.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">By {course.teacherName}</p>
                    <p className="text-sm text-muted-foreground mt-2">{course.description}</p>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground text-center py-8">No enrolled courses yet</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default StudentProfile;
