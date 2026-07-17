import dotenv from "dotenv";

dotenv.config();

const buildFallbackAnalysis = (categoryScores) => {
  const { stress, focus, positivity } = categoryScores;

  let analysis = "You are showing a steady level of self-awareness. Your responses suggest you are coping reasonably well and may benefit from a few small habits to improve balance.";
  const advice = [];
  const importantReminders = [
    "You are doing your best, and that is enough.",
    "Small steps lead to meaningful progress.",
  ];

  if (stress >= 7) {
    analysis = "Your responses suggest stress may be weighing on you more than you would like. A little extra rest and calming routines could help.";
    advice.push("Try a short breathing exercise or guided meditation for 5-10 minutes today.");
  } else {
    advice.push("Keep up your current routine and make time to reset when things feel busy.");
  }

  if (focus <= 5) {
    analysis = "Your focus appears lower than expected, which can make the day feel heavier. Breaking tasks into smaller parts may help.";
    advice.push("Try a simple time-blocking method or Pomodoro routine to regain momentum.");
  } else {
    advice.push("Continue using focused routines that already work well for you.");
  }

  if (positivity <= 5) {
    analysis = "Your positivity score suggests you may benefit from more grounding moments and gentle encouragement.";
    advice.push("Write down one small thing you appreciated today to support a more hopeful mindset.");
  } else {
    advice.push("Keep noticing the good moments, even if they feel small.");
  }

  if (advice.length < 3) {
    advice.push("Take one small step toward rest, movement, or connection this week.");
  }

  return { analysis, advice, importantReminders };
};

/**
 * Returns a local assessment analysis payload.
 * The app now avoids the Gemini dependency entirely for this flow so the assessment can be submitted locally.
 * @param {Object} categoryScores - { stress: number, focus: number, positivity: number }
 * @returns {Promise<object>} The generated advice/analysis object
 */
export async function analyzeAssessment(categoryScores) {
  return buildFallbackAnalysis(categoryScores);
}
