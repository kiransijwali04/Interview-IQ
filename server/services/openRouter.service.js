import axios from "axios"

export const askAi = async (messages) => {
    try {
        if(!messages || !Array.isArray(messages) || messages.length === 0) {
            throw new Error("Messages array is empty.");
        }

        const apiKey = process.env.OPENROUTER_API_KEY;
        const isPlaceholderKey = !apiKey || apiKey.includes("add your") || apiKey.trim() === "";

        // Local Development Mock AI Fallback when OpenRouter API Key is missing or default
        if (isPlaceholderKey && process.env.NODE_ENV !== "production") {
            console.warn("OpenRouter API Key not populated. Activating local mock AI fallback.");
            
            const systemMessage = messages.find(m => m.role === "system")?.content || "";
            const userMessage = messages.find(m => m.role === "user")?.content || "";

            // 1. Resume Parsing Mock
            if (systemMessage.includes("Extract structured data from resume")) {
                return JSON.stringify({
                    role: "Frontend Developer",
                    experience: "2 years",
                    projects: ["E-Commerce React Portal", "Collaborative Team Workspace"],
                    skills: ["React", "TypeScript", "Tailwind CSS", "Redux Toolkit"]
                });
            }

            // 2. Question Generation Mock
            if (systemMessage.includes("Generate exactly 5 interview questions")) {
                return [
                    `What are the core styling differences in React when comparing Tailwind CSS v4 to standard CSS modules?`,
                    `How do you optimize a slow React application using rendering optimization tools like useMemo and useCallback?`,
                    `Can you explain the architectural difference between Redux Toolkit slice stores and standard React Context?`,
                    `How would you design a highly scalable dynamic search input with debouncing to prevent API throttling?`,
                    `What are the security implications of dangerouslySetInnerHTML and how do you protect a MERN app from XSS?`
                ].join("\n");
            }

            // 3. Answer Evaluation Mock
            if (systemMessage.includes("Evaluate naturally and fairly, like a real person would")) {
                return JSON.stringify({
                    confidence: 8,
                    communication: 9,
                    correctness: 8,
                    finalScore: 8,
                    feedback: "Solid technical explanation of React hooks with practical engineering terminology."
                });
            }

            // Generic Fallback
            return "Mock AI response for local development testing.";
        }

        const response = await axios.post("https://openrouter.ai/api/v1/chat/completions",
            {
                model: "openai/gpt-4o-mini",
                messages: messages

            },
            {
            headers: {
            Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
        },});

        const content = response?.data?.choices?.[0]?.message?.content;

        if (!content || !content.trim()) {
      throw new Error("AI returned empty response.");
    }

    return content
    } catch (error) {
            console.error("OpenRouter Error:", error.response?.data || error.message);
    throw new Error("OpenRouter API Error");

    }
}