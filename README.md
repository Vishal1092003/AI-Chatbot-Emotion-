# EMORA AI

EMORA AI is a full-stack mental wellness web application that gives users a safe place to reflect, talk with AI wellness chatbots, write journal entries, take self-assessments, and access calming resources from one dashboard.

This README is written to help explain the project clearly during an interview.

## 1. Goal Of The Project

The goal of EMORA AI is to make emotional wellness support more accessible and interactive.

Many people may not always have someone available to listen, guide, or help them reflect. EMORA AI provides a private digital space where users can:

- Share how they feel with supportive AI chatbots.
- Receive comfort, validation, and practical coping guidance.
- Track their wellness through journals and assessments.
- Use calming music and motivational content to support emotional regulation.

The project is not a replacement for professional therapy. It is designed as a supportive wellness companion that helps users pause, reflect, and take small positive steps.

## 2. Main Features

### AI Powered ChatBot

### Seren Chatbot

Seren is the emotional support chatbot.

Its purpose is to comfort and validate the user. Seren focuses on listening, acknowledging feelings, and creating a safe space.

Example use case:

> User: I feel overwhelmed and tired today.
>
> Seren: That sounds really heavy, and it makes sense that you feel drained. I am here with you, and you do not have to carry all of it alone.

### Nova Chatbot

Nova is the practical wellness chatbot.

Its purpose is to provide coping tips, small steps, and actionable suggestions. Nova still responds with empathy, but it is more solution-oriented than Seren.

Example use case:

> User: I am anxious before my exam.
>
> Nova: I understand why that feels stressful. Try taking one minute to breathe slowly, then write down the first small topic you can revise. Starting small can help your mind feel less crowded.

### Journal

The journal feature lets users write and save personal reflections. It helps users record emotions, thoughts, and daily experiences.

### Self-Assessment

The self-assessment feature asks wellness-related questions, calculates scores, stores the result, and shows users a dashboard view of their latest assessment.

### Music Section

The music section uses embedded YouTube videos/playlists so users can play calming content directly inside the app instead of being redirected away.

### Motivational Quotes And Books

The app includes quotes and wellness-related book recommendations to support reflection and emotional growth.

## 3. How The Features Are Implemented

### Frontend Flow

The frontend is built with React and Vite. React Router handles navigation between pages such as login, signup, dashboard, journal, chatbots, and assessment pages.

When a user sends a message to Seren or Nova:

1. The React chatbot page stores the user message in local UI state.
2. The frontend sends the message to the backend using Axios.
3. The request includes the JWT token in the Authorization header.
4. The backend generates an AI response.
5. The response is returned to the frontend.
6. The chatbot page displays the bot reply in the chat interface.

### Backend Flow

The backend is built with Node.js and Express.js. It exposes REST APIs for:

- Authentication
- User profile
- Chatbots
- Conversations
- Journal entries
- Assessments

MongoDB is used as the database, with Mongoose models for structured access to users, conversations, journals, and assessments.

## 4. Tech Stack

### Frontend

| Technology | Use |
|---|---|
| React.js | Building UI components |
| Vite | Frontend dev server and bundling |
| React Router DOM | Client-side routing |
| Tailwind CSS | Styling and responsive layout |
| Axios | API requests |
| Lucide React | Icons |
| HTML React Parser / Markdown | Rendering chatbot markdown responses |

### Backend

| Technology | Use |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API server |
| MongoDB | Database |
| Mongoose | Database models and queries |
| JWT | Authentication tokens |
| bcrypt | Password hashing |
| dotenv | Environment variable management |
| CORS | Frontend-backend communication |
| Google Generative AI SDK | Gemini chatbot integration |

### APIs And Integrations

| Integration | Use |
|---|---|
| Gemini API | AI responses for Seren and Nova |
| YouTube Embed URLs | In-app calming music/video playback |


