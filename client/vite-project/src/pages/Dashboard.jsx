
import { Link, useNavigate } from "react-router-dom";
import {
  HiOutlineDocumentText,
  HiOutlineChartBar,
  HiOutlineAcademicCap,
  HiOutlineUserCircle,
  HiOutlineArrowRight,
  HiOutlineArrowUpTray,
  HiOutlineArrowRightOnRectangle,
} from "react-icons/hi2";

import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const userName = user?.name || "User";

  const dashboardCards = [
    {
      title: "Resume Analyzer",
      description: "Upload your resume and get an AI-powered analysis.",
      icon: <HiOutlineDocumentText size={30} />,
      link: "/resume-analyzer",
      button: "Analyze Resume",
    },
    {
      title: "Skill Gap Analysis",
      description: "Identify the skills you need to improve for your target role.",
      icon: <HiOutlineChartBar size={30} />,
      link: "/resume-analyzer",
      button: "Explore Skills",
    },
    {
      title: "Learning Roadmap",
      description: "Discover a learning path to achieve your career goals.",
      icon: <HiOutlineAcademicCap size={30} />,
      link: "/resume-analyzer",
      button: "View Roadmap",
    },
  ];

  return (
    <div
      className="min-h-screen px-6 py-8"
      style={{ background: "var(--bg)", color: "var(--text)" }}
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
              className="mt-1 text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              Your personal career development space
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/profile"
              className="flex items-center gap-2 px-4 py-2 rounded-xl border"
              style={{ borderColor: "var(--border)" }}
            >
              <HiOutlineUserCircle size={22} />
              Profile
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

        {/* Welcome Section */}
        <section
          className="rounded-3xl p-8 md:p-12 mb-10"
          style={{
            background: "linear-gradient(135deg,#7C3AED,#06B6D4)",
          }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Welcome back, {userName}! 👋
          </h1>

          <p className="mt-4 text-white/90 text-lg max-w-2xl">
            Ready to take the next step in your career?
            Analyze your resume, discover skill gaps, and build
            a personalized learning roadmap.
          </p>

          <Link
            to="/resume-analyzer"
            className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-xl bg-white text-purple-700 font-semibold hover:scale-105 transition"
          >
            <HiOutlineArrowUpTray size={21} />
            Upload Your Resume
            <HiOutlineArrowRight size={20} />
          </Link>
        </section>

        {/* Dashboard Cards */}
        <section>
          <h2 className="text-2xl font-bold mb-6">
            Your Career Tools
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dashboardCards.map((card, index) => (
              <div
                key={index}
                className="rounded-2xl p-7 border hover:-translate-y-1 transition duration-300"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-white"
                  style={{
                    background: "linear-gradient(135deg,#7C3AED,#06B6D4)",
                  }}
                >
                  {card.icon}
                </div>

                <h3 className="text-xl font-semibold mt-6">
                  {card.title}
                </h3>

                <p
                  className="mt-3 mb-6"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {card.description}
                </p>

                <Link
                  to={card.link}
                  className="inline-flex items-center gap-2 text-purple-500 font-semibold hover:gap-3 transition-all"
                >
                  {card.button}
                  <HiOutlineArrowRight />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Getting Started */}
        <section
          className="mt-10 rounded-2xl p-8 border"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <h2 className="text-2xl font-bold">
            Get Started
          </h2>

          <p
            className="mt-3"
            style={{ color: "var(--text-secondary)" }}
          >
            Your career journey starts with your resume.
            Upload it to begin your skill gap analysis.
          </p>

          <Link
            to="/resume-analyzer"
            className="inline-flex items-center gap-2 mt-5 px-5 py-3 rounded-xl text-white font-semibold"
            style={{
              background: "linear-gradient(135deg,#7C3AED,#06B6D4)",
            }}
          >
            Start Resume Analysis
            <HiOutlineArrowRight />
          </Link>
        </section>

        <footer
          className="text-center mt-12 text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          © 2026 SkillGap AI. Build your skills. Shape your future.
        </footer>

      </div>
    </div>
  );
}

export default Dashboard;
