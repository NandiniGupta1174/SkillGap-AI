
import { createRequire } from "module";
import fs from "fs/promises";

const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");

export const parseResume = async (filePath, fileType) => {
  try {
    if (fileType !== "application/pdf") {
      throw new Error("Currently, only PDF parsing is supported.");
    }

    const fileBuffer = await fs.readFile(filePath);
    const pdfData = await pdf(fileBuffer);

    return {
      text: pdfData.text,
      pages: pdfData.numpages,
    };
  } catch (error) {
    console.error("Resume parsing error:", error);
    throw new Error("Unable to extract text from this resume.");
  }
};
