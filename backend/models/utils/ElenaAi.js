import dotenv from "dotenv";
import axios from "axios";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { saveBotConversation } from "../../controllers/conversationController.js";
import { buildElenaPrompt } from "./prompts/ElenaAiPrompt.js";

dotenv.config();

const userSessionFlags = new Map();

const getGeminiModel = () => {
  const apiKey = process.env.GEMINI_API_KEY_SEREN || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing GEMINI_API_KEY_SEREN in backend .env");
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

const formatConversationContext = (pastConversations) => {
  if (!Array.isArray(pastConversations) || pastConversations.length === 0) {
    return "No past conversation context available.";
  }

  return pastConversations
    .slice(-10)
    .map((message) => {
      const speaker = message.sender === "elena" ? "Seren" : "User";
      return `${speaker}: ${message.message}`;
    })
    .join("\n");
};

export async function getElenaReply(userPrompt, token) {
  let userInfo = null;

  try {
    const response = await axios.get(`${process.env.BACKEND_URL}/api/user`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    userInfo = response.data;
  } catch (error) {
    console.error("Failed to fetch user info for Seren context:", error.message);
  }

  let pastConversations = [];
  if (userInfo?._id) {
    try {
      const response = await axios.get(
        `${process.env.BACKEND_URL}/api/conversations/${userInfo._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      pastConversations = response.data?.data || [];
    } catch (error) {
      console.error("Failed to fetch past conversations for Seren:", error.message);
    }
  }

  const userId = userInfo?._id || "guest";
  const isFirstReply = !userSessionFlags.get(userId);
  const prompt = buildElenaPrompt({
    userSummary: buildUserSummary(userInfo),
    formattedConversations: formatConversationContext(pastConversations),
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
      throw new Error("Gemini returned an empty Seren reply");
    }

    userSessionFlags.set(userId, true);

    if (userInfo?._id) {
      await saveBotConversation(userInfo._id, "elena", reply);
    }

    return reply;
  } catch (error) {
    console.error("Seren Gemini error:", error.message || error);
    throw error;
  }
}
