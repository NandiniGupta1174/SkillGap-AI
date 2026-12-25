
import { useState } from "react";
import { HiOutlineCloudArrowUp, HiOutlineDocumentCheck, HiOutlineXMark } from "react-icons/hi2";

function UploadBox() {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    const extension = selectedFile.name.split(".").pop().toLowerCase();

    if (!["pdf", "doc", "docx"].includes(extension) ||
        !allowedTypes.includes(selectedFile.type)) {
      setError("Please select a valid PDF, DOC, or DOCX file.");
      setFile(null);
      event.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      setFile(null);
      event.target.value = "";
      return;
    }

    setError("");
    setFile(selectedFile);
  };

  const removeFile = () => {
    setFile(null);
    setError("");

    const input = document.getElementById("resume-upload");
    if (input) input.value = "";
  };

  return (
    <div
      className="rounded-3xl p-10 border-2 border-dashed transition-all duration-300 hover:scale-[1.01]"
      style={{
        background: "var(--surface)",
        borderColor: "var(--primary)",
      }}
    >
      <div className="flex flex-col items-center justify-center text-center">

        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
          style={{
            background: "linear-gradient(135deg,#7C3AED,#06B6D4)",
            color: "white",
          }}
        >
          <HiOutlineCloudArrowUp size={40} />
        </div>

        <h2 className="text-3xl font-bold" style={{ color: "var(--text)" }}>
          Upload Your Resume
        </h2>

        <p className="mt-3" style={{ color: "var(--text-secondary)" }}>
          Select your resume to begin your career analysis.
          <br />
          Supported formats: PDF, DOC, DOCX (Maximum 5 MB)
        </p>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          id="resume-upload"
          onChange={handleFileChange}
        />

        <label
          htmlFor="resume-upload"
          className="mt-8 px-8 py-4 rounded-2xl cursor-pointer font-semibold text-white transition-transform hover:scale-105"
          style={{
            background: "linear-gradient(135deg,#7C3AED,#06B6D4)",
          }}
        >
          Choose Resume
        </label>

        {error && (
          <p className="mt-5 text-red-500 font-medium" role="alert">
            {error}
          </p>
        )}

        {file && (
          <div
            className="mt-6 p-4 rounded-xl border flex items-center gap-3 w-full max-w-md text-left"
            style={{
              background: "var(--bg)",
              borderColor: "var(--border)",
            }}
          >
            <HiOutlineDocumentCheck size={28} className="text-green-500" />

            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate">{file.name}</p>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>

            <button
              type="button"
              onClick={removeFile}
              aria-label="Remove selected resume"
              className="text-red-500"
            >
              <HiOutlineXMark size={23} />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default UploadBox;
