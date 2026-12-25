
import Resume from "../models/Resume.js";
import { parseResume } from "../services/resumeParser.js";
import fs from "fs/promises";

// 1. Upload Resume
export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a resume to upload.",
      });
    }

    const resume = await Resume.create({
      user: req.user.id,
      originalName: req.file.originalname,
      fileName: req.file.filename,
      filePath: req.file.path,
      fileType: req.file.mimetype,
      fileSize: req.file.size,
    });

    return res.status(201).json({
      success: true,
      message: "Resume uploaded successfully!",
      resume: {
        id: resume._id,
        originalName: resume.originalName,
        fileType: resume.fileType,
        fileSize: resume.fileSize,
        uploadedAt: resume.createdAt,
      },
    });
  } catch (error) {
    if (req.file?.path) {
      await fs.unlink(req.file.path).catch(() => {});
    }

    console.error("Resume upload error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save resume. Please try again.",
    });
  }
};

// 2. Parse Uploaded Resume
export const parseUploadedResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    if (resume.fileType !== "application/pdf") {
      return res.status(400).json({
        success: false,
        message: "Currently, only PDF resumes can be parsed.",
      });
    }

    const result = await parseResume(
      resume.filePath,
      resume.fileType
    );

    if (!result.text.trim()) {
      return res.status(422).json({
        success: false,
        message: "No readable text found in this PDF.",
      });
    }

    resume.parsedText = result.text;
    resume.totalPages = result.pages;

    await resume.save();

    return res.status(200).json({
      success: true,
      message: "Resume parsed successfully!",
      extractedData: {
        text: result.text,
        totalPages: result.pages,
      },
    });
  } catch (error) {
    console.error("Resume parsing error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to parse resume.",
    });
  }
};
