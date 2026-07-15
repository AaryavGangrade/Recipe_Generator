# Chef AI - Recipe Generator

Chef AI is a React application that suggests delicious recipes based on a list of ingredients you have on hand. It interacts with the Hugging Face Inference API using the latest open-source models (such as `Qwen/Qwen2.5-72B-Instruct`) to generate the recipes.

This project was built as part of the **Scrimba React Course**, transitioning the app from Scrimba's environment to a fully configured local Vite setup.

---

## 🚀 Getting Started

### 1. Install Dependencies
Because of package requirements (such as React 19 pre-release peer dependencies), run the installation with:
```bash
npm install --legacy-peer-deps
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory (or copy `.env.example`):
```env
HF_ACCESS_TOKEN=your_hugging_face_access_token
```

### 3. Run the Development Server
Start the local server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to try it out!

---

## 💜 Acknowledgement & Scrimba

A huge thank you to **[Scrimba](https://scrimba.com/)**! 🚀 This application was developed as part of their hands-on React course. 

Scrimba's unique interactive learning platform made it extremely engaging to learn modern React concepts, handle state, manage form submissions, and integrate external AI APIs. 

*   [Check out Scrimba Courses](https://scrimba.com/courses)
*   [The Frontend Developer Career Path](https://scrimba.com/fullstack-path-c0fullstack)

Happy Coding! 🎉