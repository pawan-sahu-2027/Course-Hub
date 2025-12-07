import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useGetCreatorCoursesQuery } from "@/features/api/courseApi";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useParams } from "react-router-dom";

import React from "react";

import { Input } from "@/components/ui/input";


export function CourseTable() {
  const navigate = useNavigate();
  // const { data, error, isLoading } = useGetCreatorCoursesQuery();
  const { data, error, isLoading } = useGetCreatorCoursesQuery();
  // console.log("Courses Data:", data);

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  return (
    <div>
      <Button onClick={() => navigate("/admin/course/create")}>
        Create a new course
      </Button>
      <Table>
        <TableCaption>A list of your recent courses.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Title</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data?.courses.map((course) => (
            // <TableRow key={course._id}>
            //   <TableCell className="font-medium">
            //     {course.coursePrice || "NA"}
            //   </TableCell>
            //   <TableCell>
            //     <Badge>
            //     {course.isPublished ? "Published" : "Unpublished"}
            //     </Badge>
            //   </TableCell>

            //   <TableCell>{course.courseTitle}</TableCell>
            //   <TableCell className="text-right">{course.action}</TableCell>
            //   <Button size='sm' variant='ghost' onClick={() => navigate(`${course._id}`)} >
            //     <Edit />
            //   </Button>
            // </TableRow>
            <TableRow key={course._id}>
              <TableCell>{course.coursePrice}</TableCell>
              <TableCell>{course.status}</TableCell>
              <TableCell>{course.courseTitle}</TableCell>
              <TableCell className="text-right">{course.action}</TableCell>
             <TableCell className="text-right">
              <Button size="sm" variant="ghost" onClick={() => navigate(`/admin/course/${course._id}`)}>
                <Edit />
              </Button>
            </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
export default CourseTable;
