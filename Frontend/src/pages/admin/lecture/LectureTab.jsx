import React, { useEffect, useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import axios from "axios";
import toast from "react-hot-toast";
import { Progress } from "@/components/ui/progress";
import { useEditCourseMutation, useRemoveLectureQuery } from "@/features/api/courseApi";
import { useParams } from "react-router-dom";

const MEDIA_API = "http://localhost:8080/api/v1/media";
const LectureTab = () => {
  const [lectureTitle, setLectureTitle] = useState("");
  const [uploadVideoInfo, setUploadVideoInfo] = useState(null);
  const [isFree, setIsFree] = useState(false);
  const [mediaProgress, setMediaProgress] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [btnDisable, setBtnDisable] = useState(true);
  const [editLecture ,{data , isLoading , error , isSuccess}] = useEditCourseMutation
 const params  = useParams;
 const {courseId , lectureId} = params;
  const fileChangeHandle = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      //   SVGMetadataElement.append("file", file);
      setMediaProgress(true);
      try {
        const res = await axios.post(`${MEDIA_API}/upload-video`, formData, {
          onUploadProgress: ({ loaded, total }) => {
            setUploadProgress(Math.round((loaded * 100) / total));
          },
        });

        
        if (res.data.success) {
            console.log("Cloudinary response:", res.data);
          setUploadVideoInfo({
            videoUrl: res.data.data.secure_url,
            publicID: res.data.data.public_id,
          });
          setBtnDisable(false);
          toast.success(res.data.message);
        } else {
          toast.error(res.data.message || "upload failed");
        }
      } catch (error) {
        console.error(error);
        toast.error("video upload failed");
      } finally {
        setMediaProgress(false);
      }
    }
  };
  const editLectureHandler = async () =>{
       await editLecture({lectureTitle ,videoInfo:uploadVideoInfo , isPreviewFree:isFree, courseId , lectureId })
  }
  const {isLoading:RemoveLoading , isSuccess:removeSuccess} = useRemoveLectureQuery();
  const removeLectureHandler =async () =>{
       await
  }

  useEffect (() =>{
    if(isSuccess){
      toast.success(data.message)
    }
    if(error){
      toast.error(error.message)
    }
  },[isSuccess ,error])

  return (
    <Card>
      <CardHeader className={"flex justify-between"}>
        <div>
          <CardTitle>Edit Lecture</CardTitle>
          <CardDescription>
            Make changes and click save when done.
          </CardDescription>

          <div className=" flex items-center gap-2">
            <Button variant="destructive" onClick={removeLectureHandler}>Remove Lecture</Button>
          </div>
          <CardContent>
            <div>
              <Label>Title</Label>
              <Input value= {lectureTitle} onChange={(e) =>setLectureTitle(e.target.value)} type="text" placeholder="Ex : Introduction to React " />
            </div>
            <div className="my-5">
              <Label>
                Video <span className="text-red-500">*</span>
              </Label>
              <Input
                type="file"
                accept="video/*"
                placeholder="Ex : Introduction to React "
                className="w-fit"
                onChange={fileChangeHandle}
              />
            </div>
            <div className="flex items-center space-x-2 my-5">
              <Switch id="airplane-mode" />
              <Label htmlFor="airplane-mode">is this video Free </Label>
            </div>
            {mediaProgress && (
              <div className="my-4">
                <Progress value={uploadProgress}></Progress>
                <p>{uploadProgress}% uploaded</p>
              </div>
            )}
            <div className="mt-4 ">
              <Button onClick={editLectureHandler}>update Lecture</Button>
            </div>
          </CardContent>
        </div>
      </CardHeader>
    </Card>
  );
};

export default LectureTab;
