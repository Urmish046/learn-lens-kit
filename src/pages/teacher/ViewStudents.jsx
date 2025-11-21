import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useParams, useNavigate } from "react-router-dom";
import { courses, students } from "@/data/dummyData";
import { Users, ArrowLeft, Mail } from "lucide-react";

const ViewStudents = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <DashboardLayout role="teacher">
        <div className="text-center py-12">
          <p className="text-muted-foreground">Course not found</p>
        </div>
      </DashboardLayout>
    );
  }

  const enrolledStudents = students.filter((s) => course.studentIds.includes(s.id));

  return (
    <DashboardLayout role="teacher">
      <div className="space-y-8">
        <div className="flex items-center gap-4">
          <Button
            onClick={() => navigate("/teacher/courses")}
            variant="outline"
            size="icon"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <Users className="w-10 h-10 text-primary" />
              Enrolled Students
            </h1>
            <p className="text-muted-foreground mt-2">{course.title}</p>
          </div>
        </div>

        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Students in this course</span>
              <span className="text-sm font-normal text-muted-foreground">
                {enrolledStudents.length} total
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-semibold">Student Name</TableHead>
                    <TableHead className="font-semibold">Email</TableHead>
                    <TableHead className="font-semibold">Student ID</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {enrolledStudents.length > 0 ? (
                    enrolledStudents.map((student) => (
                      <TableRow key={student.id} className="hover:bg-muted/50">
                        <TableCell className="font-medium">{student.name}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Mail className="w-4 h-4" />
                            {student.email}
                          </div>
                        </TableCell>
                        <TableCell>{student.id}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center py-12 text-muted-foreground">
                        No students enrolled in this course yet
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ViewStudents;
