import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import React from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "react-hot-toast";
// import { useCreateLectureMutation } from '@/../../../features/api/courseApi';
import {
  useCreateLectureMutation,
  useGetCourseByIdQuery

} from "../../../features/api/courseApi";
import { useGetCourseLectureQuery } from "@/features/api/courseApi";
import Lecture from "../lecture/Lecture"; 
function CreateLecture() {
  const navigate = useNavigate();
  const params = useParams();
  const courseId = params.courseId;
  const [lectureTitle, setLectureTitle] = useState("");
  const [createLecture, { data, isLoading, isSuccess, error }] =
    useCreateLectureMutation();
  const {
    data: lectureData,
    isLoading: lectureLoading,
    isError: lectureError,
    refetch,
  } = useGetCourseLectureQuery(courseId);
  const createLectureHandler = async () => {
    await createLecture({ lectureTitle, courseId });
  };
  // const { data: LectureData ,isLoading:lectureLoading} = useGetCourseLectureQuery(courseId);
  useEffect(() => {
    if (isSuccess && data) {
      refetch();  
      toast.success(data.message || "Lecture created successfully");
    }
    if (error) {
      toast.error(error?.data?.message || "Error in creating lecture");
    }
  }, [isSuccess, error]);

  // console.log("Lecture data", lectureData);
  return (
    <div className="flex-1 mx-10 ">
      <div className="mb-4">
        <h1 className="font-bold text-xl">
          Let's add a lecture, add some details for your new lecture
        </h1>
        <p className="text-sm">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ratione,
          debitis.
        </p>
      </div>
      <div className="space-y-4">
        <div>
          <Label>Title</Label>
          <Input
            type="text"
            name="LectureTitle"
            value={lectureTitle}
            onChange={(e) => setLectureTitle(e.target.value)}
            placeholder="Enter lecture Name"
            className=""
          />
        </div>
      </div>
      <div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => navigate(`/admin/course/${courseId}`)}
          >
            Back to course
          </Button>
          <Button disabled={isLoading} onClick={createLectureHandler}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait...
              </>
            ) : (
              "Create lecture"
            )}
          </Button>
        </div>
        <div className="mt-10">
          {lectureLoading ? (
            <p>Loading lectures...</p>
          ) : lectureError ? (
            <p>Failed to load lectures</p>
          ) : lectureData.data.length === 0 ? (
            <p>No lectures available</p>
          ) : (
            lectureData.data.map((lecture , index) =>(
              <Lecture key={lecture._id}  lecture={lecture} courseId ={courseId} index={index} />
            )) 
          )}
        </div>
      </div>
    </div>
  );
}

export default CreateLecture;
