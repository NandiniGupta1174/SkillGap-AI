
function LearningRoadmap({ data }) {
  const roadmap = data || [];

  return (
    <div
      className="rounded-3xl p-6 shadow-lg"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
      }}
    >
      <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>
        Learning Roadmap
      </h2>

      {roadmap.length > 0 ? (
        <div className="space-y-5">
          {roadmap.map((item, index) => (
            <div key={`${item.skill}-${index}`} className="flex gap-3">
              <span
                className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center font-bold"
                style={{
                  background: "var(--primary)",
                  color: "white",
                }}
              >
                {index + 1}
              </span>

              <div>
                <h3 className="font-semibold" style={{ color: "var(--text)" }}>
                  {item.skill}
                </h3>

                <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
                  Duration: {item.duration}
                </p>

                <ul className="mt-2 list-disc pl-5 text-sm" style={{ color: "var(--text-secondary)" }}>
                  {item.topics?.map((topic, topicIndex) => (
                    <li key={topicIndex}>{topic}</li>
                  ))}
                </ul>

                <p className="mt-2 text-sm">
                  <strong>Resource:</strong> {item.resource}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ color: "var(--text-secondary)" }}>
          No learning roadmap available yet. Upload your resume to get recommendations.
        </p>
      )}
    </div>
  );
}

export default LearningRoadmap;
