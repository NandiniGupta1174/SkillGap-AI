
export const calculateATSScore = (resumeText, extractedSkills) => {
  const text = resumeText.toLowerCase();

  const breakdown = {
    contactInformation: 0,
    skills: 0,
    education: 0,
    projects: 0,
    experience: 0,
    contentQuality: 0,
  };

  // 1. Contact Information (10 points)
  if (/\b[\w.+-]+@[\w-]+\.[\w.-]+\b/.test(text)) {
    breakdown.contactInformation += 5;
  }

  if (/\b\d{10}\b/.test(text)) {
    breakdown.contactInformation += 5;
  }

  // 2. Skills (25 points)
  const allSkills = Object.values(extractedSkills || {}).flat();
  const skillCount = allSkills.length;

  breakdown.skills = Math.min(skillCount * 2, 25);

  // 3. Education (15 points)
  if (/education|academic|qualification|university|college/i.test(text)) {
    breakdown.education += 10;
  }

  if (/bachelor|master|b\.tech|b\.e\.|degree|diploma/i.test(text)) {
    breakdown.education += 5;
  }

  // 4. Projects (15 points)
  if (/projects|project experience/i.test(text)) {
    breakdown.projects += 10;
  }

  if (/github|deployed|developed|built|implemented/i.test(text)) {
    breakdown.projects += 5;
  }

  // 5. Experience (15 points)
  if (/experience|internship|employment|professional experience/i.test(text)) {
    breakdown.experience += 10;
  }

  if (/intern|developer|engineer|worked|responsibilities/i.test(text)) {
    breakdown.experience += 5;
  }

  // 6. Content Quality (20 points)
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;

  if (wordCount >= 100) breakdown.contentQuality += 5;
  if (wordCount >= 250) breakdown.contentQuality += 5;
  if (wordCount >= 400) breakdown.contentQuality += 5;

  if (/achieved|improved|increased|reduced|managed|created/i.test(text)) {
    breakdown.contentQuality += 5;
  }

  const totalScore = Object.values(breakdown).reduce(
    (total, value) => total + value,
    0
  );

  return {
    score: Math.min(totalScore, 100),
    breakdown,
    feedback: getFeedback(breakdown),
  };
};

const getFeedback = (breakdown) => {
  const feedback = [];

  if (breakdown.contactInformation < 10) {
    feedback.push("Add complete contact information.");
  }

  if (breakdown.skills < 15) {
    feedback.push("Include more relevant technical skills.");
  }

  if (breakdown.education < 15) {
    feedback.push("Improve your education section.");
  }

  if (breakdown.projects < 15) {
    feedback.push("Add detailed projects and achievements.");
  }

  if (breakdown.experience < 15) {
    feedback.push("Add relevant work experience or internships.");
  }

  if (breakdown.contentQuality < 15) {
    feedback.push("Improve resume content with measurable achievements.");
  }

  return feedback;
};
