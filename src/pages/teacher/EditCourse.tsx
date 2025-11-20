import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Edit } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { courses } from "@/data/dummyData";
import { toast } from "@/hooks/use-toast";

const EditCourse = () => {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const course = courses.find((c) => c.id === courseId);

  const [title, setTitle] = useState(course?.title || "");
  const [description, setDescription] = useState(course?.description || "");

  if (!course) {
    return (
      <DashboardLayout role="teacher">
        <div className="text-center py-12">
          <p className="text-muted-foreground">Course not found</p>
        </div>
      </DashboardLayout>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Course Updated!",
      description: `${title} has been successfully updated.`,
    });
    navigate("/teacher/courses");
  };

  return (
    <DashboardLayout role="teacher">
      <div className="max-w-3xl space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
            <Edit className="w-10 h-10 text-primary" />
            Edit Course
          </h1>
          <p className="text-muted-foreground mt-2">Update course information</p>
        </div>

        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle>Course Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Course Title *</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Web Development Fundamentals"
                  className="border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Course Description *</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide a detailed description of what students will learn in this course..."
                  rows={6}
                  className="border-border resize-none"
                />
              </div>

              <div className="flex gap-4">
                <Button
                  type="submit"
                  className="bg-gradient-primary hover:opacity-90"
                >
                  Update Course
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/teacher/courses")}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default EditCourse;
