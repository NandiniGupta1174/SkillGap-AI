
function SkillGapCard({ data }) {
  const missingSkills = data?.missingSkills || [];
  const matchedSkills = data?.matchedSkills || [];

  return (
    <div
      className="rounded-3xl p-6 shadow-lg"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
      }}
    >
      <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>
        Skill Gap Analysis
      </h2>

      <div className="mb-5">
        <p className="text-sm mb-2" style={{ color: "var(--text-secondary)" }}>
          Matched Skills
        </p>

        <div className="flex flex-wrap gap-3">
          {matchedSkills.length > 0 ? (
            matchedSkills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full text-sm font-semibold"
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
      </div>

      <div>
        <p className="text-sm mb-2" style={{ color: "var(--text-secondary)" }}>
          Missing Skills
        </p>

        <div className="flex flex-wrap gap-3">
          {missingSkills.length > 0 ? (
            missingSkills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full text-sm font-semibold"
                style={{
                  background: "rgba(124,58,237,0.15)",
                  color: "var(--primary)",
                  border: "1px solid rgba(124,58,237,0.3)",
                }}
              >
                {skill}
              </span>
            ))
          ) : (
            <p className="text-sm">No missing skills found!</p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <p className="font-bold text-lg" style={{ color: "var(--primary)" }}>
          Skill Match: {data?.matchPercentage ?? 0}%
        </p>
      </div>
    </div>
  );
}

export default SkillGapCard;
