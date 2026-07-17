# Chatbot Pipeline: Seren and Nova

This document explains what happens after a user sends a message to a chatbot, using Seren as the main example.

## Chatbot Roles

**Seren** is an empathetic listener. She comforts the user, validates feelings, and helps the user feel heard.

**Nova** is a practical wellness guide. She gives coping tips, clear steps, and helpful advice.

## Example

User sends this message to Seren:

```text
hi
```

The frontend sends that message to the backend. The backend builds Seren's prompt, calls Gemini, receives an AI response, and sends it back to the frontend. The frontend then displays Seren's reply in the chat window.

Example Seren response:

```text
Hi there! I'm glad you're here. How have you been feeling today?
```

## Pipeline Diagram

```mermaid
sequenceDiagram
    participant User
    participant SerenPage as Frontend: Seren Page
    participant API as Backend: /api/ElenaAI
    participant ElenaAI as ElenaAi.js
    participant Gemini as Gemini API
    participant DB as MongoDB

    User->>SerenPage: Types "hi" and clicks send
    SerenPage->>SerenPage: Adds user message to chat UI
    SerenPage->>DB: Saves user message if logged in
    SerenPage->>API: POST /api/ElenaAI with message
    API->>ElenaAI: Calls getElenaReply(message, token)
    ElenaAI->>DB: Fetches user profile/history if token exists
    ElenaAI->>ElenaAI: Builds Seren-specific prompt
    ElenaAI->>Gemini: Sends prompt + user message
    Gemini-->>ElenaAI: Returns generated reply
    ElenaAI->>DB: Saves Seren reply if logged in
    ElenaAI-->>API: Returns reply
    API-->>SerenPage: Sends JSON response
    SerenPage->>SerenPage: Displays Seren reply
```

## Step-by-Step Flow

1. The user types a message in the Seren chat page.

   File:

   ```text
   frontend/src/app/pages/Elena/page.jsx
   ```

2. The frontend adds the user's message to the chat UI immediately.

3. If the user is logged in, the frontend tries to save the user message to the conversation database.

   Endpoint:

   ```text
   POST /api/conversations
   ```

4. The frontend sends the user's message to the Seren AI endpoint.

   Endpoint:

   ```text
   POST /api/ElenaAI
   ```

   Example request body:

   ```json
   {
     "message": "hi"
   }
   ```

5. The backend route receives the message.

   File:

   ```text
   backend/routes/ChatbotRoutes.js
   ```

6. The route calls Seren's AI function.

   File:

   ```text
   backend/models/utils/ElenaAi.js
   ```

7. Seren AI helper optionally fetches user details and past conversation history if a valid token is available.

8. ElenaAi.js builds a prompt that tells Gemini to behave like Seren:

   ```text
   Be warm, empathetic, validating, and supportive.
   Do not focus on advice or solutions.
   Help the user feel heard and safe.
   ```

9. The backend sends the prompt and current user message to Gemini.

   Required `.env` values:

   ```env
   GEMINI_API_KEY_SEREN=your_key_here
   MODEL=gemini-flash-latest
   ```

10. Gemini returns a generated response.

11. If the user is logged in, the backend saves Seren's reply to MongoDB.

12. The backend sends the reply back to the frontend.

   Example response:

   ```json
   {
     "reply": "Hi there! I'm glad you're here. How have you been feeling today?"
   }
   ```

13. The frontend displays Seren's reply in the chat window.

## Seren vs Nova Pipeline Difference

The technical pipeline is almost the same for Seren and Nova. The main difference is the prompt and endpoint.

| Bot | Frontend Page | Backend Endpoint | AI Utility File | Behavior |
| --- | --- | --- | --- | --- |
| Seren | `frontend/src/app/pages/Elena/page.jsx` | `/api/ElenaAI` | `backend/models/utils/ElenaAi.js` | Comforts and validates |
| Nova | `frontend/src/app/pages/Jess/page.jsx` | `/api/JessAI` | `backend/models/utils/JessAi.js` | Gives steps and coping tips |

## Example Difference

User message:

```text
I feel overwhelmed with my studies.
```

Seren should reply like:

```text
That sounds really heavy, and it makes sense that you feel overwhelmed. I'm here with you, and you do not have to handle all of this alone.
```

Nova should reply like:

```text
That sounds stressful. Try writing down your tasks, choosing the top 2 priorities, and taking a 10-minute break before starting. One small step can make it feel more manageable.
```

## Common Failure Points

1. Backend server is not running.

   Fix:

   ```bash
   cd backend
   npm start
   ```

2. Frontend is pointing to the wrong backend URL.

   Check:

   ```env
   NEXT_PUBLIC_BACKEND_URL=http://localhost:3001
   ```

3. Gemini model is invalid.

   Recommended:

   ```env
   MODEL=gemini-flash-latest
   ```

4. Gemini API key is missing or invalid.

   Check:

   ```env
   GEMINI_API_KEY_SEREN=your_key_here
   GEMINI_API_KEY_NOVA=your_key_here
   ```

5. Backend was changed but not restarted.

   Fix: stop the old backend process and run `npm start` again.
