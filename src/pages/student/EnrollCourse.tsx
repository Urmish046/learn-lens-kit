import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { CourseCard } from "@/components/CourseCard";
import { useAuth } from "@/contexts/AuthContext";
import { courses, students as initialStudents } from "@/data/dummyData";
import { GraduationCap } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const EnrollCourse = () => {
  const { user } = useAuth();
  const [students, setStudents] = useState(initialStudents);

  const student = students.find((s) => s.id === user?.id);
  const availableCourses = courses.filter((c) => !student?.enrolledCourses.includes(c.id));

  const handleEnroll = (courseId: string) => {
    if (student) {
      setStudents(
        students.map((s) =>
          s.id === student.id
            ? { ...s, enrolledCourses: [...s.enrolledCourses, courseId] }
            : s
        )
      );
      const course = courses.find((c) => c.id === courseId);
      toast({
        title: "Enrolled Successfully!",
        description: `You have been enrolled in ${course?.title}.`,
      });
    }
  };

  return (
    <DashboardLayout role="student">
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
            <GraduationCap className="w-10 h-10 text-accent" />
            Enroll in Course
          </h1>
          <p className="text-muted-foreground mt-2">Browse and enroll in available courses</p>
        </div>

        {availableCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableCourses.map((course) => (
              <CourseCard
                key={course.id}
                title={course.title}
                description={course.description}
                teacherName={course.teacherName}
                studentCount={course.studentIds.length}
                onAction={() => handleEnroll(course.id)}
                actionLabel="Enroll"
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              You are already enrolled in all available courses!
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default EnrollCourse;
