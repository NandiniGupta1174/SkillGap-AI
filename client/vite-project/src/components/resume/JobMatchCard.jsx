
function JobMatchCard({ data }) {
  const percentage = data?.matchPercentage ?? 0;

  return (
    <div
      className="rounded-3xl p-6 shadow-lg"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
      }}
    >
      <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>
        Job Match Analysis
      </h2>

      <div className="text-center mb-6">
        <p className="text-5xl font-bold" style={{ color: "var(--primary)" }}>
          {percentage}%
        </p>

        <p className="mt-2" style={{ color: "var(--text-secondary)" }}>
          Overall Job Match
        </p>

        <p className="mt-3 font-semibold">
          {data?.recommendation || "Upload your resume to get a job match."}
        </p>
      </div>

      <h3 className="font-semibold mb-3">Matched Skills</h3>

      <div className="flex flex-wrap gap-2">
        {data?.matchedSkills?.length > 0 ? (
          data.matchedSkills.map((skill) => (
            <span
              key={skill}
              className="rounded-full px-3 py-2 text-sm"
              style={{
                background: "rgba(34,197,94,0.15)",
                color: "#16a34a",
              }}
            >
              {skill}
            </span>
          ))
        ) : (
          <p className="text-sm">No matched skills available.</p>
        )}
      </div>

      <h3 className="font-semibold mt-5 mb-3">Skills to Improve</h3>

      <div className="flex flex-wrap gap-2">
        {data?.missingSkills?.length > 0 ? (
          data.missingSkills.map((skill) => (
            <span
              key={skill}
              className="rounded-full px-3 py-2 text-sm"
              style={{
                background: "rgba(239,68,68,0.12)",
                color: "#dc2626",
              }}
            >
              {skill}
            </span>
          ))
        ) : (
          <p className="text-sm">No missing skills available.</p>
        )}
      </div>
    </div>
  );
}

export default JobMatchCard;
