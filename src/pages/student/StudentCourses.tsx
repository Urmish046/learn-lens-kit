import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useAuth } from "@/contexts/AuthContext";
import { courses, students as initialStudents } from "@/data/dummyData";
import { BookOpen, Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const StudentCourses = () => {
  const { user } = useAuth();
  const [students, setStudents] = useState(initialStudents);
  const [dropDialogOpen, setDropDialogOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  const student = students.find((s) => s.id === user?.id);
  const enrolledCourses = courses.filter((c) => student?.enrolledCourses.includes(c.id));

  const handleDrop = () => {
    if (selectedCourse && student) {
      setStudents(
        students.map((s) =>
          s.id === student.id
            ? { ...s, enrolledCourses: s.enrolledCourses.filter((id) => id !== selectedCourse) }
            : s
        )
      );
      toast({
        title: "Course Dropped",
        description: "You have successfully dropped the course.",
      });
      setDropDialogOpen(false);
      setSelectedCourse(null);
    }
  };

  return (
    <DashboardLayout role="student">
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
            <BookOpen className="w-10 h-10 text-primary" />
            My Courses
          </h1>
          <p className="text-muted-foreground mt-2">View and manage your enrolled courses</p>
        </div>

        <Card className="border-border shadow-md">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-semibold">Course Title</TableHead>
                    <TableHead className="font-semibold">Teacher Name</TableHead>
                    <TableHead className="font-semibold">Description</TableHead>
                    <TableHead className="font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {enrolledCourses.length > 0 ? (
                    enrolledCourses.map((course) => (
                      <TableRow key={course.id} className="hover:bg-muted/50">
                        <TableCell className="font-medium">{course.title}</TableCell>
                        <TableCell>{course.teacherName}</TableCell>
                        <TableCell className="max-w-md">
                          <p className="line-clamp-2 text-muted-foreground">{course.description}</p>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            onClick={() => {
                              setSelectedCourse(course.id);
                              setDropDialogOpen(true);
                            }}
                            variant="destructive"
                            size="sm"
                            className="gap-2"
                          >
                            <Trash2 className="w-4 h-4" />
                            Drop
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-12 text-muted-foreground">
                        You haven't enrolled in any courses yet. Browse available courses to get started!
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      <AlertDialog open={dropDialogOpen} onOpenChange={setDropDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Drop Course?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to drop this course? You can re-enroll later if needed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDrop} className="bg-destructive text-destructive-foreground">
              Drop Course
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  );
};

export default StudentCourses;
