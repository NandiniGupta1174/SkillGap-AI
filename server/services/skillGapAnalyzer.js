export const analyzeSkillGap = (resumeSkills, requiredSkills) => {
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
      : Math.round((matchedSkills.length / required.length) * 100);

  return {
    matchedSkills,
    missingSkills,
    matchPercentage,
  };
};