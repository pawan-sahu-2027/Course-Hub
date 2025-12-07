import express, { Router } from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { createCourse , getCreatorCourses, editCourse, getCourseById , createLecture , getCourseLecture, editLacture, removeLecture, getLectureById } from "../controller/Course.controller.js";
import upload from "../utils/multer.js";
const router = express.Router();

router.route('/').post(isAuthenticated, createCourse);
router.route('/').get(isAuthenticated, getCreatorCourses);
router.route('/:courseId').put(isAuthenticated, upload.single("courseThumbnail"),editCourse);

router.route('/:courseId').get(isAuthenticated, getCourseById);
router.route('/:courseId/lecture').post(isAuthenticated , createLecture);
router.route('/:courseId/lecture').get(isAuthenticated , getCourseLecture);
router.route('/:courseId/lecture/:lectureId').post(isAuthenticated , editLacture);
router.route('/lecture/:lectureId').post(isAuthenticated , removeLecture);
router.route('/lecture/lectureId').get(isAuthenticated ,getLectureById);
export default router;