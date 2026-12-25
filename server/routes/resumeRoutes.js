import express from "express";

import authMiddleware from "../middlewares/authMiddleware.js";
import { uploadResumeFile } from "../middlewares/uploadMiddleware.js";

import {
  uploadResume,
  parseUploadedResume,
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

export default router;