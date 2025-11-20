export interface Teacher {
  id: string;
  name: string;
  email: string;
  courses: string[];
}

export interface Student {
  id: string;
  name: string;
  email: string;
  enrolledCourses: string[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  teacherId: string;
  teacherName: string;
  studentIds: string[];
}

export const teachers: Teacher[] = [
  {
    id: "t1",
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@university.edu",
    courses: ["c1", "c2"],
  },
  {
    id: "t2",
    name: "Prof. Michael Chen",
    email: "michael.chen@university.edu",
    courses: ["c3", "c4"],
  },
];

export const students: Student[] = [
  {
    id: "s1",
    name: "Emma Williams",
    email: "emma.w@student.edu",
    enrolledCourses: ["c1", "c3"],
  },
  {
    id: "s2",
    name: "James Brown",
    email: "james.b@student.edu",
    enrolledCourses: ["c1", "c2"],
  },
  {
    id: "s3",
    name: "Sophia Davis",
    email: "sophia.d@student.edu",
    enrolledCourses: ["c2", "c4"],
  },
  {
    id: "s4",
    name: "Oliver Martinez",
    email: "oliver.m@student.edu",
    enrolledCourses: ["c3"],
  },
  {
    id: "s5",
    name: "Ava Taylor",
    email: "ava.t@student.edu",
    enrolledCourses: ["c1", "c4"],
  },
];

export const courses: Course[] = [
  {
    id: "c1",
    title: "Web Development Fundamentals",
    description: "Learn HTML, CSS, JavaScript and modern web development practices",
    teacherId: "t1",
    teacherName: "Dr. Sarah Johnson",
    studentIds: ["s1", "s2", "s5"],
  },
  {
    id: "c2",
    title: "Data Structures & Algorithms",
    description: "Master fundamental data structures and algorithm design patterns",
    teacherId: "t1",
    teacherName: "Dr. Sarah Johnson",
    studentIds: ["s2", "s3"],
  },
  {
    id: "c3",
    title: "Machine Learning Basics",
    description: "Introduction to ML concepts, supervised and unsupervised learning",
    teacherId: "t2",
    teacherName: "Prof. Michael Chen",
    studentIds: ["s1", "s4"],
  },
  {
    id: "c4",
    title: "Database Management Systems",
    description: "Relational databases, SQL, normalization and database design",
    teacherId: "t2",
    teacherName: "Prof. Michael Chen",
    studentIds: ["s3", "s5"],
  },
];
