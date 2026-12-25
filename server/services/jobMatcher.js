export const matchResumeToJob = (resumeSkills, requiredSkills) => {
  const userSkills = Object.values(resumeSkills || {})
    .flat()
    .map((skill) => skill.toLowerCase());

  const required = requiredSkills.map((skill) =>
    skill.toLowerCase()
  );

  const matchedSkills = required.filter((skill) =>
    userSkills.includes(skill)
  );

  const missingSkills = required.filter(
    (skill) => !userSkills.includes(skill)
  );

  const matchPercentage =
    required.length === 0
      ? 0
      : Math.round(
          (matchedSkills.length / required.length) * 100
        );

  let recommendation = "Needs Improvement";

  if (matchPercentage >= 80) {
    recommendation = "Excellent Match";
  } else if (matchPercentage >= 60) {
    recommendation = "Good Match";
  } else if (matchPercentage >= 40) {
    recommendation = "Moderate Match";
  }

  return {
    matchPercentage,
    matchedSkills,
    missingSkills,
    recommendation,
  };
};