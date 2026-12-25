
import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    originalName: {
      type: String,
      required: true,
    },

    fileName: {
      type: String,
      required: true,
    },

    filePath: {
      type: String,
      required: true,
    },

    fileType: {
      type: String,
      required: true,
    },

    fileSize: {
      type: Number,
      required: true,
    },
    parsedText: {
  type: String,
  default: "",
},
totalPages: {
  type: Number,
  default: 0,
},
extractedSkills: {
  type: mongoose.Schema.Types.Mixed,
  default: {},
},
atsScore: {
  type: Number,
  default: 0,
},
atsBreakdown: {
  type: mongoose.Schema.Types.Mixed,
  default: {},
},
  },
  {
    timestamps: true,
  }
);

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;
