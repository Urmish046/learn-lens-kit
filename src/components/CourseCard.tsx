import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Users } from "lucide-react";

interface CourseCardProps {
  title: string;
  description: string;
  teacherName?: string;
  studentCount: number;
  onAction: () => void;
  actionLabel: string;
  actionVariant?: "default" | "destructive" | "outline";
}

export const CourseCard = ({
  title,
  description,
  teacherName,
  studentCount,
  onAction,
  actionLabel,
  actionVariant = "default",
}: CourseCardProps) => {
  return (
    <Card className="border-border shadow-md hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-lg font-bold text-foreground flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              {title}
            </CardTitle>
            {teacherName && (
              <p className="text-sm text-muted-foreground mt-1">
                By {teacherName}
              </p>
            )}
          </div>
        </div>
        <CardDescription className="mt-2 line-clamp-2">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="w-4 h-4" />
            <span>{studentCount} students</span>
          </div>
          <Button onClick={onAction} variant={actionVariant} size="sm">
            {actionLabel}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
