
import Resume from "../models/Resume.js";
import { parseResume } from "../services/resumeParser.js";
import { extractSkills } from "../services/skillExtractor.js";
import { calculateATSScore } from "../services/atsScorer.js";
import { analyzeSkillGap } from "../services/skillGapAnalyzer.js";
import { matchResumeToJob } from "../services/jobMatcher.js";
import { generateRoadmap } from "../services/roadmapGenerator.js";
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

export const extractResumeSkills = async (req, res) => {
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

    if (!resume.parsedText || !resume.parsedText.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please parse your resume before extracting skills.",
      });
    }

    const skills = extractSkills(resume.parsedText);

    resume.extractedSkills = skills;
    await resume.save();

    return res.status(200).json({
      success: true,
      message: "Skills extracted successfully!",
      extractedSkills: skills,
    });

  } catch (error) {
    console.error("Skill extraction error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to extract skills.",
    });
  }
};

export const calculateResumeATS = async (req, res) => {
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

    if (!resume.parsedText) {
      return res.status(400).json({
        success: false,
        message: "Please parse your resume first.",
      });
    }

    const result = calculateATSScore(
      resume.parsedText,
      resume.extractedSkills
    );

    resume.atsScore = result.score;
    resume.atsBreakdown = result.breakdown;

    await resume.save();

    return res.status(200).json({
      success: true,
      message: "ATS score calculated successfully!",
      atsResult: result,
    });
  } catch (error) {
    console.error("ATS calculation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to calculate ATS score.",
    });
  }
};
export const calculateSkillGap = async (req, res) => {
  try {
    const { id } = req.params;
    const { requiredSkills } = req.body;

    if (!Array.isArray(requiredSkills) || requiredSkills.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide required skills.",
      });
    }

    const resume = await Resume.findOne({
      _id: id,
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    if (!resume.extractedSkills) {
      return res.status(400).json({
        success: false,
        message: "Please extract resume skills first.",
      });
    }

    const result = analyzeSkillGap(
      resume.extractedSkills,
      requiredSkills
    );

    return res.status(200).json({
      success: true,
      skillGap: result,
    });
  } catch (error) {
    console.error("Skill gap error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to calculate skill gap.",
    });
  }
};
export const matchJob = async (req, res) => {
  try {
    const { id } = req.params;
    const { requiredSkills } = req.body;

    if (!Array.isArray(requiredSkills) || requiredSkills.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide job required skills.",
      });
    }

    const resume = await Resume.findOne({
      _id: id,
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    if (!resume.extractedSkills) {
      return res.status(400).json({
        success: false,
        message: "Please extract resume skills first.",
      });
    }

    const result = matchResumeToJob(
      resume.extractedSkills,
      requiredSkills
    );

    return res.status(200).json({
      success: true,
      jobMatch: result,
    });
  } catch (error) {
    console.error("Job matching error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to match resume with job.",
    });
  }
};
export const createLearningRoadmap = async (req, res) => {
  try {
    const { missingSkills } = req.body;

    if (!Array.isArray(missingSkills) || missingSkills.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide missing skills.",
      });
    }

    const roadmap = generateRoadmap(missingSkills);

    return res.status(200).json({
      success: true,
      roadmap,
    });
  } catch (error) {
    console.error("Roadmap generation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to generate learning roadmap.",
    });
  }
};


