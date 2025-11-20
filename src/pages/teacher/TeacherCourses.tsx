import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { courses as initialCourses } from "@/data/dummyData";
import { BookOpen, Eye, Edit, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

const TeacherCourses = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState(initialCourses);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  const teacherCourses = courses.filter((c) => c.teacherId === user?.id);

  const handleDelete = () => {
    if (selectedCourse) {
      setCourses(courses.filter((c) => c.id !== selectedCourse));
      toast({
        title: "Course Deleted",
        description: "The course has been successfully deleted.",
      });
      setDeleteDialogOpen(false);
      setSelectedCourse(null);
    }
  };

  return (
    <DashboardLayout role="teacher">
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <BookOpen className="w-10 h-10 text-primary" />
              My Courses
            </h1>
            <p className="text-muted-foreground mt-2">Manage and track all your courses</p>
          </div>
          <Button
            onClick={() => navigate("/teacher/add-course")}
            className="bg-gradient-primary hover:opacity-90"
          >
            Add New Course
          </Button>
        </div>

        <Card className="border-border shadow-md">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-semibold">Course Title</TableHead>
                    <TableHead className="font-semibold">Description</TableHead>
                    <TableHead className="font-semibold text-center">Total Students</TableHead>
                    <TableHead className="font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teacherCourses.length > 0 ? (
                    teacherCourses.map((course) => (
                      <TableRow key={course.id} className="hover:bg-muted/50">
                        <TableCell className="font-medium">{course.title}</TableCell>
                        <TableCell className="max-w-md">
                          <p className="line-clamp-2 text-muted-foreground">{course.description}</p>
                        </TableCell>
                        <TableCell className="text-center">{course.studentIds.length}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              onClick={() => navigate(`/teacher/courses/${course.id}/students`)}
                              variant="outline"
                              size="sm"
                              className="gap-2"
                            >
                              <Eye className="w-4 h-4" />
                              Students
                            </Button>
                            <Button
                              onClick={() => navigate(`/teacher/courses/${course.id}/edit`)}
                              variant="outline"
                              size="sm"
                              className="gap-2"
                            >
                              <Edit className="w-4 h-4" />
                              Edit
                            </Button>
                            <Button
                              onClick={() => {
                                setSelectedCourse(course.id);
                                setDeleteDialogOpen(true);
                              }}
                              variant="destructive"
                              size="sm"
                              className="gap-2"
                            >
                              <Trash2 className="w-4 h-4" />
                              Delete
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-12 text-muted-foreground">
                        No courses yet. Create your first course to get started!
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the course and remove all student enrollments.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
              Delete Course
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  );
};

export default TeacherCourses;
