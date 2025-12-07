import { populate } from "dotenv";
import { Course } from "../models/course.model.js";
import { Lecture } from "../models/lecture.model.js";
// import { deletMediaFromCloudinary, uploadMedia } from "../utils/cloudinary.js";
import {   uploadMedia , deleteMediaFromCloudinary, deleteVideoFromCloudinary } from "../utils/cloudinary.js";

export const createCourse = async (req, res) => {
  try {
    // const course = await Course.create({

    const { courseTitle, category } = req.body;
    if (!courseTitle || !category) {
      return res
        .status(400)
        .json({ message: "course title and category are required" });
    }
    const course = await Course.create({
      courseTitle,
      category,
      creator: req.id,
    });

    return res.status(201).json({
      course,
      message: "course created successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to create course" });
  }
};

export const getCreatorCourses = async (req, res) => {
  try {
    const userId = req.id;

    // const courses = await Course.find({creator: userId});
    //  const courses = await Course.find({ creator: userId });
    const courses = await Course.find({ creator: userId });
    return res.status(200).json({
      success: true,
      courses,
      message: "Courses fetched successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to create course" });
  }
};
export const editCourse = async (req, res) => {
  try {
    const {
      courseTitle,
      subtitle,
      description,
      category,
      courseLevel,
      coursePrice,
    } = req.body;

    const thumbnail = req.file;

    let course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    let courseThumbnail = course.courseThumbnail;

    // If new thumbnail uploaded
    if (thumbnail) {
      // delete previous image from cloudinary
      if (course.courseThumbnail) {
        const publicId = course.courseThumbnail.split("/").pop().split(".")[0];

        await deleteMediaFromCloudinary(publicId);
      }

      // Upload new thumbnail
      const uploaded = await uploadMedia(thumbnail.path);
      courseThumbnail = uploaded.secure_url;
    }

    // Updated data
    const updatedData = {
      courseTitle,
      subtitle,
      description,
      category,
      courseLevel,
      coursePrice,
      courseThumbnail,
    };

    course = await Course.findByIdAndUpdate(req.params.courseId, updatedData, {
      new: true,
    });

    return res.status(200).json({
      success: true,
      course,
      message: "Course updated successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to update course" });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const {courseId} = req.params;
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    return res.status(200).json({
      success: true,
      data :course,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to get course by id" });
  }
};


export const createLecture =async(req, res) =>{
  try{
       const {lectureTitle} = req.body;
       const {courseId} = req.params;

       if (!lectureTitle || !courseId){
        return res.status(400).json({
          message:"Lecture title is required"
        })
       };
       const lecture = await Lecture.create({lectureTitle });
       const course = await Course.findById(courseId);
      if (!course) {
        // Destroy the lecture we just created since we can't link it
        // await Lecture.findByIdAndDelete(lecture._id); 
        return res.status(404).json({
            success: false,
            message: "Course not found for this ID"
        });
    }
       if (course){
        course.lectures.push(lecture._id);
        await course.save();
       }
       return res.status(201).json({
        success:true,
        lecture,
        message:"Lecture created successfully"
       });


  }
  catch(error){
    console.log(error);
    // Check for Mongoose CastError (invalid ID format)
    if (error.name === 'CastError' && error.kind === 'ObjectId') {
        return res.status(400).json({
            success: false,
            message: "Invalid Course ID format"
        });
    }
    return res.status(500).json({
      success:false,
      message:"failed to create lecture"
    })
  }
}

export const getCourseLecture = async(req,res) =>{
     try{
         const {courseId} = req.params;
         const  course = await Course.findById(courseId).populate("lectures");
       if (!course){
            return res.status(404).json({
              success:false,
              message:"Course not found"
            })
          }
            return res.status(200).json({
              success:true,
              data:course.lectures
            })
     }
     catch(error){
      console.log(error);
      return res.status(500).json({
        success:false,
        message:"failed to get Lecture"
      })
     }
}


export const editLacture = async(req , res) =>{


  try{ 
    const {lectureId} = req.params;
    const {LectureBody} = req.body;
    const lect = Lecture.findById(lectureId);
    lect.lectureTitle = LectureBody.title;
    lect.videoUrl = LectureBody.videoUrl;
    await lect.save();
    return res.status(200).json({
      success:true,
      lect,
      message:"Lecture updated successfully "
    })

  }
  catch(error){
    console.log(error);
    return res.status(500).json({
      success:false,
      message:"filed to create Lecture"
    })
  }
}



export const editLecture = async (req,res) =>{
  try{
       const {lectureTitle , videoInfo , isPreviewFree} = req.body;
       const {courseId , lectureId} = req.params;
       const lecture = await Lecture.findById(lectureId);
       if (!lecture){
           res.status(500).json({
            message:"failed to find lecture",
            success:false,
           })
       }
      //  lets update lecture

      if (lectureTitle){
        lecture.lectureTitle = lectureTitle;
      }
      if (videoInfo.videoUrl){
          lecture.videoInfo.videoUrl = videoInfo.videoUrl
      }
      if (videoInfo.publicId){
        
      }
      if (isPreviewFree){
        lecture.isPreviewFree  = isPreviewFree
      }         
        
      // Ensure the course still has the lacture id if was not already added 
      const course = await Course.findById(courseId);
      if (course && course.lectures.include(lecture._id)){
         course.lectures.push(lecture._id);
         await course.save();
      }
      return res.status(200).json({
        lecture,
        message:"Lecture updated successfully."
      })

  }
  catch(error){
    console.log(error);
    res.status(500).json({
      success:false,
      message:"failed to get lectures"
    })
  }
}

export const removeLecture = async (req,res) =>{
  try{
     const {lectureId} = req.params;
     const lecture = await Lecture.findByIdAndDelete(lectureId);
    // delete the lectue from cloudinary 
     if (lecture.publicId){
         await deleteVideoFromCloudinary(lecture.publicId);
     }

    // delete lecture reference from course
      
     await Course.updateOne(
       {lecture:lectureId} ,//find the course that contains the lecture
     {$pull:{lectures:lectureId}} // remove the lecture id from lectures array

      )
  }

  catch(error){
    console.log(error);
    res.status(500).json({
      success:false,
      message:"failed to get lectures"
    })

  }
}

export const getLectureById = async(req, res) =>{


    try{
          
        const [lectureId] = req.params;
        const lecture = await Lecture.findById(lectureId);
         if (!lecture) {
          res.status(404).json({
            message:"lectue not found",
            success:false
          })
         }
         return res.status(200).json({
          message:"lecture received successfully",
          success:true,
          lecture
         })
      }
    catch(error){
      console.log(error);
      return res.status(500).json({
        message:"failed to get lecture ",
        success:false
      })
    }
}