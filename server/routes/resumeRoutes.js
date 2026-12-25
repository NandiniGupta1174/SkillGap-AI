import express from "express";

import authMiddleware from "../middlewares/authMiddleware.js";
import { uploadResumeFile } from "../middlewares/uploadMiddleware.js";
import {
  uploadResume,
  parseUploadedResume,
  extractResumeSkills,
  calculateResumeATS,
   calculateSkillGap,
    matchJob,
    createLearningRoadmap,
} from "../controllers/resumeController.js";

const router = express.Router();

router.post(
  "/upload",
  authMiddleware,
  uploadResumeFile,
  uploadResume
);

router.post(
  "/:id/parse",
  authMiddleware,
  parseUploadedResume
);
router.post(
  "/:id/skills",
  authMiddleware,
  extractResumeSkills
);
router.post(
  "/:id/ats",
  authMiddleware,
  calculateResumeATS
);
router.post("/:id/skill-gap", authMiddleware, calculateSkillGap);
router.post("/:id/job-match", authMiddleware, matchJob);
router.post("/learning-roadmap", authMiddleware, createLearningRoadmap);

export default router;