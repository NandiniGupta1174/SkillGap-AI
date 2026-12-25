
import { useState } from "react";
import {
  HiOutlineCloudArrowUp,
  HiOutlineDocumentCheck,
} from "react-icons/hi2";
import API from "../../services/api";

function UploadBox() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];

    setError("");
    setMessage("");
    setResult(null);

    if (!selectedFile) return;

    const extension = selectedFile.name.split(".").pop().toLowerCase();

    if (!["pdf", "doc", "docx"].includes(extension)) {
      setError("Please select a PDF, DOC, or DOCX file.");
      setFile(null);
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      setFile(null);
      return;
    }

    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a resume first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");
      setResult(null);

      // 1. Upload resume
      const formData = new FormData();
      formData.append("resume", file);

      const uploadResponse = await API.post(
        "/resumes/upload",
        formData
      );

      const resume = uploadResponse.data.resume;
      const resumeId = resume?._id || resume?.id;

      if (!resumeId) {
        throw new Error("Resume uploaded, but its ID was not returned. Check the upload API response.");
      }

      // 2. Parse resume
      await API.post(`/resumes/${resumeId}/parse`);

      // 3. Extract skills
      const skillsResponse = await API.post(
        `/resumes/${resumeId}/skills`
      );

      // 4. Calculate ATS score
      const atsResponse = await API.post(
        `/resumes/${resumeId}/ats`
      );

      setResult({
        ...atsResponse.data.atsResult,
        skills: skillsResponse.data.skills,
      });

      setMessage("Resume analyzed successfully!");
      setFile(null);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Resume analysis failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 p-8 text-center shadow-sm">
      <HiOutlineCloudArrowUp className="mx-auto text-5xl text-purple-600" />

      <h2 className="mt-4 text-2xl font-bold">
        Upload Your Resume
      </h2>

      <p className="mt-2 text-gray-500">
        Upload PDF, DOC, or DOCX (maximum 5 MB).
      </p>

      <input
        type="file"
        id="resume-upload"
        accept=".pdf,.doc,.docx"
        onChange={handleFileChange}
        className="hidden"
      />

      <label
        htmlFor="resume-upload"
        className="mt-6 inline-block cursor-pointer rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700"
      >
        Choose Resume
      </label>

      {file && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <HiOutlineDocumentCheck className="text-xl text-green-600" />
          <span>{file.name}</span>
        </div>
      )}

      {error && (
        <p className="mt-4 text-red-600">{error}</p>
      )}

      {message && (
        <p className="mt-4 text-green-600">{message}</p>
      )}

      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="mt-6 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-8 py-3 font-semibold text-white disabled:opacity-50"
      >
        {loading ? "Analyzing Resume..." : "Analyze Resume"}
      </button>

      {result && (
        <div className="mt-8 rounded-xl bg-purple-50 p-6 text-left">
          <h3 className="text-xl font-bold text-purple-800">
            ATS Analysis Result
          </h3>

          <p className="mt-3 text-4xl font-bold text-purple-600">
            {result.score ?? 0}/100
          </p>

          <h4 className="mt-5 font-semibold">Score Breakdown</h4>

          {Object.entries(result.breakdown || {}).map(
            ([category, score]) => (
              <div
                key={category}
                className="mt-2 flex justify-between gap-4"
              >
                <span className="capitalize">
                  {category.replace(/([A-Z])/g, " $1")}
                </span>
                <strong>{score}</strong>
              </div>
            )
          )}

          <h4 className="mt-5 font-semibold">Improvement Suggestions</h4>

          {result.feedback?.length ? (
            <ul className="mt-2 list-disc pl-5">
              {result.feedback.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-2">Great job! No suggestions available.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default UploadBox;
