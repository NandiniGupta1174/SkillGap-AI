
import skillList from "../utils/skillList.js";

export const extractSkills = (resumeText) => {
  const normalizedText = resumeText.toLowerCase();

  const extractedSkills = {};

  for (const [category, skills] of Object.entries(skillList)) {
    extractedSkills[category] = skills.filter((skill) => {
      const escapedSkill = skill.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      const regex = new RegExp(
        `(^|[^a-z0-9+#.])${escapedSkill}(?=$|[^a-z0-9+#.])`,
        "i"
      );

      return regex.test(normalizedText);
    });
  }

  return extractedSkills;
};
