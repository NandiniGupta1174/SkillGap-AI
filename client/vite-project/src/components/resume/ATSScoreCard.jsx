
function ATSScoreCard({ data }) {
  const score = data?.score ?? 0;

  const getMessage = () => {
    if (score >= 80) return "Excellent! Your resume has a strong ATS score.";
    if (score >= 60) return "Good progress! A few improvements can help.";
    if (score >= 40) return "Your resume needs some improvements.";
    return "Keep improving your resume to increase your score.";
  };

  return (
    <div
      className="rounded-3xl p-6 shadow-lg"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
      }}
    >
      <h2 className="text-2xl font-bold" style={{ color: "var(--text)" }}>
        ATS Score
      </h2>

      <div className="mt-6 flex items-center justify-center">
        <div
          className="w-40 h-40 rounded-full flex items-center justify-center text-4xl font-bold"
          style={{
            border: "8px solid var(--primary)",
            color: "var(--primary)",
          }}
        >
          {score}%
        </div>
      </div>

      <p className="mt-6 text-center" style={{ color: "var(--text-secondary)" }}>
        {data ? getMessage() : "Upload your resume to calculate your ATS score."}
      </p>

      {data?.breakdown && (
        <div className="mt-6 space-y-3">
          {Object.entries(data.breakdown).map(([category, value]) => (
            <div key={category}>
              <div className="flex justify-between text-sm mb-1">
                <span className="capitalize" style={{ color: "var(--text)" }}>
                  {category.replace(/([A-Z])/g, " $1")}
                </span>
                <strong>{value}</strong>
              </div>

              <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-purple-600"
                  style={{
                    width: `${Math.min(Number(value) || 0, 100)}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ATSScoreCard;
