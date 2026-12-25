
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HiOutlineArrowLeft,
  HiOutlineArrowRightOnRectangle,
  HiOutlineSparkles,
  HiOutlineDocumentMagnifyingGlass,
} from "react-icons/hi2";

import UploadBox from "../components/resume/UploadBox";
import ATSScoreCard from "../components/resume/ATSScoreCard";
import SkillGapCard from "../components/resume/SkillGapCard";
import JobMatchCard from "../components/resume/JobMatchCard";
import LearningRoadmap from "../components/resume/LearningRoadmap";

import { useAuth } from "../context/AuthContext";

function ResumeAnalyzer() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [analysis, setAnalysis] = useState(null);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div
      className="min-h-screen px-6 py-10"
      style={{
        background: "var(--bg)",
        color: "var(--text)",
      }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div>
            <Link to="/" className="text-2xl font-bold">
              <span className="text-purple-500">SkillGap</span>
              <span className="text-cyan-500"> AI</span>
            </Link>

            <p
              className="text-sm mt-1"
              style={{ color: "var(--text-secondary)" }}
            >
              AI-powered career development platform
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/dashboard"
              className="flex items-center gap-2 px-4 py-2 rounded-xl border hover:opacity-80 transition"
              style={{ borderColor: "var(--border)" }}
            >
              <HiOutlineArrowLeft size={20} />
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 transition"
            >
              <HiOutlineArrowRightOnRectangle size={20} />
              Logout
            </button>
          </div>
        </header>

        {/* Heading */}
        <section className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
              style={{
                background: "linear-gradient(135deg,#7C3AED,#06B6D4)",
              }}
            >
              <HiOutlineDocumentMagnifyingGlass size={28} />
            </div>

            <div>
              <h1 className="text-3xl md:text-4xl font-bold">
                Resume Analyzer
              </h1>

              <p
                className="text-sm mt-1"
                style={{ color: "var(--text-secondary)" }}
              >
                Understand your skills and discover career opportunities.
              </p>
            </div>
          </div>

          <div
            className="rounded-2xl p-6 border"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <HiOutlineSparkles size={22} className="text-purple-500" />

              <h2 className="text-xl font-semibold">
                Discover Your Career Potential
              </h2>
            </div>

            <p style={{ color: "var(--text-secondary)" }}>
              Upload your resume to understand your ATS score,
              identify missing skills, explore job matches,
              and create a learning roadmap.
            </p>
          </div>
        </section>

        {/* Upload */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-5">
            1. Upload Your Resume
          </h2>

          <UploadBox onAnalysisComplete={setAnalysis} />
        </section>

        {/* Results */}
        <section>
          <h2 className="text-2xl font-bold mb-2">
            2. Your Resume Analysis
          </h2>

          <p
            className="mb-6"
            style={{ color: "var(--text-secondary)" }}
          >
            Review your resume insights and career recommendations.
          </p>

          {!analysis ? (
            <div
              className="rounded-2xl border p-8 text-center"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <HiOutlineSparkles className="mx-auto text-4xl text-purple-500 mb-3" />

              <h3 className="text-lg font-semibold">
                No Analysis Available Yet
              </h3>

              <p
                className="mt-2"
                style={{ color: "var(--text-secondary)" }}
              >
                Upload your resume and click Analyze Resume
                to see your results here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ATSScoreCard
                data={analysis.ats}
              />

              <SkillGapCard
                data={analysis.skillGap}
              />

              <JobMatchCard
                data={analysis.jobMatch}
              />

              <LearningRoadmap
                data={analysis.roadmap}
              />
            </div>
          )}
        </section>

        {/* Footer */}
        <footer
          className="text-center mt-16 text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          © 2026 SkillGap AI. Build your skills. Shape your future.
        </footer>

      </div>
    </div>
  );
}

export default ResumeAnalyzer;
