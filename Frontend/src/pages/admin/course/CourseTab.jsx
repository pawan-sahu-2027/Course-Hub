// import RichTextEditor from "@/components/RichTextEditor";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Label } from "@/components/ui/label";
// import {
//     Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectLabel,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Loader2 } from "lucide-react";
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { Input } from "@/components/ui/input";
// import { useState } from "react";

// function CourseTab() {
//   const isPublished = false;
//   const isLoading = false;
//   const navigate = useNavigate();
//   const [input, setInput] = React.useState({
//     courseTitle: "",
//     subtitle: "",
//     description: "",
//     courseLevel: "",
//     coursePrice: "",

//     courseThumbnail: "",
//   });
//   const [previewThumbnail, setPreviewThumbnail] = useState("");

//   const changeEventHandler = (e) => {
//     const { name, value } = e.target;
//     setInput({ ...input, [name]: value });
//   };
//   const selectCatagory = (value) => {
//     setInput({ ...input, category: value });
//   };
//   const selectCourseLevel = (value) => {
//     setInput({ ...input, courseLevel: value });
//   }
//   const selectThumbnail = (value) => {
//     const file = value.target.files[0];
//     if (file) {
//       setInput({ ...input, courseThumbnail: file });
//        const fileReader = new FileReader();
//       fileReader.onloadend = () => setPreviewThumbnail(fileReader.result);
//       fileReader.readAsDataURL(file);
//     }
//   };
//   return (
//     <Card>
//       <CardHeader className="flex flex-row justify-between">
//         <div>
//           <CardTitle>Basic Course Information</CardTitle>
//           <CardDescription>
//             Make changes to your courses here click save when you're done.
//           </CardDescription>
//         </div>
//         <div className=" space-x-2">
//           <Button variant="outline">
//             {isPublished ? "Unpublished" : "Published"}
//           </Button>
//           <Button className="ml-2">Remove course</Button>
//         </div>
//       </CardHeader>

//       <CardContent>
//         <div className="space-y-4 mt-5">
//           <Label> Title</Label>
//           <Input
//             type="text"
//             value={input.courseTitle}
//             onChange={changeEventHandler}
//             placeholder="Ex Full Stack Development"
//             name="courseTitle"
//           ></Input>
//         </div>

//         <div className="space-y-4 mt-5">
//           <Label>Subtitle</Label>
//           <Input
//             value={input.subtitle}
//             onChange={changeEventHandler}
//             type="text"
//             placeholder="Ex become Stack developer in 2 months"
//             name="subtitle"
//           ></Input>
//         </div>
//         <div className="mt-4">
//           <Label className="mb-3">Description</Label>
//           <RichTextEditor input={input} setInput={setInput} />
//         </div>
//         <div className="flex item-center mt-4 ">
//           <div>
//             <Label>Category</Label>
//             <Select onValueChange={selectCatagory}>
//               <SelectTrigger className="w-[180px]">
//                 <SelectValue placeholder="Select a category" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectGroup>
//                   <SelectLabel>Category</SelectLabel>
//                   <SelectItem value="Next js">Next js</SelectItem>
//                   <SelectItem value="Data Science">Data Science</SelectItem>
//                   <SelectItem value="Frontend Development">
//                     Frontend Development
//                   </SelectItem>
//                   <SelectItem value="Fullstack Development">
//                     Fullstack Development
//                   </SelectItem>
//                   <SelectItem value="MERN stack Development">
//                     MERN stack Development
//                   </SelectItem>
//                   <SelectItem value="Javascript">Javascript</SelectItem>
//                   <SelectItem value="Python">Python</SelectItem>
//                   <SelectItem value="Docker">Docker</SelectItem>
//                   <SelectItem value="MongoDB">MongoDB</SelectItem>
//                 </SelectGroup>
//               </SelectContent>
//             </Select>
//           </div>
//           </div>
//           <div className="mt-4">
//             <Label>Course Level</Label>
//             <Select onValueChange={selectCourseLevel}>
//               <SelectTrigger className="w-[180px]">
//                 <SelectValue placeholder="Select a course Level" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectGroup >
//                   <SelectLabel>Category Level</SelectLabel>

//                   <SelectItem value="Beginner">Beginner</SelectItem>
//                   <SelectItem value="Medium">Medium</SelectItem>
//                   <SelectItem value="Advance">Advance</SelectItem>
//                 </SelectGroup>
//               </SelectContent>
//             </Select>
//             <div>
//               <Label>Price in (INR)</Label>
//               <Input
//                 type="number"
//                 name="courseprice"
//                 value={input.price}
//                 onChange={changeEventHandler}
//                 placeholder="199"
//                 className="w-full"
//               ></Input>
//                <Label>Course Thumbnail</Label>
//               <Input
//                 type="file"
//                 accept="image/*"
//                 className="w-full"
//                 name="courseThumbnail"
//                 onChange={selectThumbnail}
//                 value={input.courseThumbnail}
//               ></Input>{
//                 previewThumbnail && (<img src={previewThumbnail} alt="Course Thumbnail" className="mt-2 h-40 w-60 object-cover"/>
//                 )
//               }
//             </div>
//             <div>
//                 <Button variant="outline" onClick={() => {
//                       navigate("/admin/course")
//                 }}>Cancel</Button>
//                <Button disabled={isLoading} className="ml-2">
//                 {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 Please wait...
//                 </> : "Save"}
//                </Button>
//             </div>
//           </div>
        
//       </CardContent>
//     </Card>
//   );
// }

// export default CourseTab;

// // 7:48
import React, { use, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import RichTextEditor from "@/components/RichTextEditor";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useEditCourseMutation, useGetCourseByIdQuery } from "@/features/api/courseApi";
import { toast } from "sonner";

function CourseTab() {
  const params = useParams();   
  const courseId = params.courseId;
  const navigate = useNavigate();
  const { data: courseByIdData  , isLoading: courseByIdLoading} =
   useGetCourseByIdQuery(courseId , {refetchOnMountOrArgChange: true});
  const course = courseByIdData?.data;
  useEffect(() => {
    if (course) {
      setInput({
        courseTitle: course.courseTitle || "",
        subtitle: course.subtitle || "",
        description: course.description || "",
        category: course.category || "",
        courseLevel: course.courseLevel || "",
        coursePrice: course.coursePrice || "",
        // courseThumbnail: course.courseThumbnail || "",
      });
    }
  },[course]); 
  
  const isPublished = false;

  const [editCourse, { data , isLoading, isSuccess, error }] = useEditCourseMutation();
  const [input, setInput] = useState({
    courseTitle: "",
    subtitle: "",
    description: "",
    category: "",
    courseLevel: "",
    coursePrice: "",
    courseThumbnail: "",
  });

  const [previewThumbnail, setPreviewThumbnail] = useState("");

  // Handle text/number input fields
  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  // Select Category
  const selectCategory = (value) => {
    setInput({ ...input, category: value });
  };

  // Select Course Level
  const selectCourseLevel = (value) => {
    setInput({ ...input, courseLevel: value });
  };

  // Thumbnail Upload + Preview
  const selectThumbnail = (e) => {
    const file = e.target.files[0];
    if (file) {
      setInput({ ...input, courseThumbnail: file });

      const reader = new FileReader();
      reader.onloadend = () => setPreviewThumbnail(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const updateCourseHandler = async () => {
    const formData = new FormData();
    formData.append("courseTitle", input.courseTitle);
    formData.append("subtitle", input.subtitle);
    formData.append("description", input.description);
    formData.append("category", input.category);
    formData.append("courseLevel", input.courseLevel);
    formData.append("coursePrice", input.coursePrice);
    formData.append("courseThumbnail", input.courseThumbnail);
     await editCourse({ courseId: courseId, formData });
  }

  useEffect (() => {
    if (isSuccess){
      toast.success(data.message || "Course updated successfully");


    }
    if (error){
      toast.error(error.data.message || "Failed to update course");
    }
  }, [isSuccess, error]);

    if (courseByIdLoading) {  
      return <div>Loading...</div>;
  
    }
  return (
    <Card>
      {/* Header */}
      <CardHeader className="flex flex-row justify-between">
        <div>
          <CardTitle>Basic Course Information</CardTitle>
          <CardDescription>
            Make changes to your course here. Click save when you're done.
          </CardDescription>
        </div>

        <div className="space-x-2">
          <Button variant="outline">
            {isPublished ? "Unpublish" : "Publish"}
          </Button>
          <Button variant="destructive" className="ml-2">
            Remove Course
          </Button>
        </div>
      </CardHeader>

      {/* Main Content */}
      <CardContent>
        {/* Title */}
        <div className="space-y-2 mt-4">
          <Label>Title</Label>
          <Input
            type="text"
            name="courseTitle"
            placeholder="Ex: Full Stack Development"
            value={input.courseTitle}
            onChange={changeEventHandler}
          />
        </div>

        {/* Subtitle */}
        <div className="space-y-2 mt-4">
          <Label>Subtitle</Label>
          <Input
            type="text"
            name="subtitle"
            placeholder="Ex: Become a full stack developer in 2 months"
            value={input.subtitle}
            onChange={changeEventHandler}
          />
        </div>

        {/* Description */}
        <div className="mt-4">
          <Label>Description</Label>
          <RichTextEditor input={input} setInput={setInput} />
        </div>

        {/* Category */}
        <div className="mt-6">
          <Label>Category</Label>
          <Select onValueChange={selectCategory}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Categories</SelectLabel>
                <SelectItem value="Next js">Next.js</SelectItem>
                <SelectItem value="Data Science">Data Science</SelectItem>
                <SelectItem value="Frontend Development">
                  Frontend Development
                </SelectItem>
                <SelectItem value="Fullstack Development">
                  Fullstack Development
                </SelectItem>
                <SelectItem value="MERN stack Development">
                  MERN Stack Development
                </SelectItem>
                <SelectItem value="Javascript">JavaScript</SelectItem>
                <SelectItem value="Python">Python</SelectItem>
                <SelectItem value="Docker">Docker</SelectItem>
                <SelectItem value="MongoDB">MongoDB</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        {/* Course Level */}
        <div className="mt-6">
          <Label>Course Level</Label>
          <Select onValueChange={selectCourseLevel}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select course level" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Levels</SelectLabel>
                <SelectItem value="Beginner">Beginner</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Advance">Advance</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        {/* Price */}
        <div className="mt-6">
          <Label>Price (INR)</Label>
          <Input
            type="number"
            name="coursePrice"
            placeholder="199"
            value={input.coursePrice}
            onChange={changeEventHandler}
            className="w-full"
          />
        </div>

        {/* Thumbnail */}
        <div className="mt-6">
          <Label>Course Thumbnail</Label>
          <Input
            type="file"
            accept="image/*"
            name="courseThumbnail"
            onChange={selectThumbnail}
            className="w-full"
          />

          {previewThumbnail && (
            <img
              src={previewThumbnail}
              alt="Course Thumbnail"
              className="mt-3 h-40 w-60 object-cover rounded-md border"
            />
          )}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-4">
          <Button variant="outline" onClick={() => navigate("/admin/course")}>
            Cancel
          </Button>

          <Button disabled={isLoading} onClick={() => updateCourseHandler(input)}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait...
              </>
            ) : (
              "Save"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default CourseTab;
