import dotenv from "dotenv";
import axios from "axios";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { saveBotConversation } from "../../controllers/conversationController.js";
import { buildJessPrompt } from "./prompts/JessAiPrompt.js";

dotenv.config();

const userSessionFlags = new Map();

const getGeminiModel = () => {
  const apiKey = process.env.GEMINI_API_KEY_NOVA || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing GEMINI_API_KEY_NOVA in backend .env");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || process.env.MODEL || "gemini-1.5-flash",
  });
};

const buildUserSummary = (userInfo) => {
  if (!userInfo) return "";

  const contacts =
    Array.isArray(userInfo.trustedContacts) && userInfo.trustedContacts.length > 0
      ? userInfo.trustedContacts
          .map(
            (contact, index) =>
              `Contact ${index + 1}: ${contact.name || "N/A"} (${contact.relationship || "N/A"}), Phone: ${contact.phone || "N/A"}`
          )
          .join("\n")
      : "No trusted contacts added.";

  return `
Name: ${userInfo.name || "N/A"}
Age: ${userInfo.age || "N/A"}
Gender: ${userInfo.gender || "N/A"}
Occupation: ${userInfo.occupation || "N/A"}
Physical Activity: ${userInfo.Physical_Activity || "N/A"}
Current Medication: ${userInfo.Current_Medication || "N/A"}
Description: ${userInfo.description || "N/A"}
Trusted Contacts:
${contacts}
`;
};

export async function getJessReply(userPrompt, token) {
  let userInfo = null;

  try {
    const response = await axios.get(`${process.env.BACKEND_URL}/api/user`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    userInfo = response.data;
  } catch (error) {
    console.error("Failed to fetch user info for Nova context:", error.message);
  }

  const userId = userInfo?._id || "guest";
  const isFirstReply = !userSessionFlags.get(userId);
  const prompt = buildJessPrompt({
    userSummary: buildUserSummary(userInfo),
    isFirstReply,
  });

  try {
    const model = getGeminiModel();
    const result = await model.generateContent(`
${prompt}

Current user message:
${userPrompt}
`);
    const reply = result.response.text().trim();

    if (!reply) {
      throw new Error("Gemini returned an empty Nova reply");
    }

    userSessionFlags.set(userId, true);

    if (userInfo?._id) {
      await saveBotConversation(userInfo._id, "jess", reply);
    }

    return reply;
  } catch (error) {
    console.error("Nova Gemini error:", error.message || error);
    throw error;
  }
}
