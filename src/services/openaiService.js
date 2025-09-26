// src/services/openaiService.js
const OPENAI_API_KEY = process.env.REACT_APP_OPENAI_API_KEY;
const API_URL = 'https://api.openai.com/v1/chat/completions';

export const generateInterviewQuestions = async () => {
  const prompt = `Generate 6 technical interview questions for a Full Stack Developer (React/Node.js) role:
  - 2 Easy questions (20 seconds each)
  - 2 Medium questions (60 seconds each) 
  - 2 Hard questions (120 seconds each)
  
  Return as JSON array with format:
  [{"question": "...", "difficulty": "easy", "timeLimit": 20}, ...]`;
  
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 1000,
        temperature: 0.7
      })
    });
    
    const data = await response.json();
    return JSON.parse(data.choices[0].message.content);
  } catch (error) {
    console.error('Error generating questions:', error);
    // Fallback questions
    return [
      { question: "What is the difference between let, const, and var in JavaScript?", difficulty: "easy", timeLimit: 20 },
      { question: "Explain React hooks and give examples of useState and useEffect.", difficulty: "easy", timeLimit: 20 },
      { question: "How would you optimize a React application for performance?", difficulty: "medium", timeLimit: 60 },
      { question: "Explain the event loop in Node.js and how it handles asynchronous operations.", difficulty: "medium", timeLimit: 60 },
      { question: "Design a scalable architecture for a real-time chat application using React and Node.js.", difficulty: "hard", timeLimit: 120 },
      { question: "Implement a custom React hook for debouncing API calls with error handling.", difficulty: "hard", timeLimit: 120 }
    ];
  }
};

export const evaluateAnswer = async (question, answer, difficulty) => {
  const prompt = `Evaluate this interview answer on a scale of 0-10:
  Question: ${question}
  Answer: ${answer}
  Difficulty: ${difficulty}
  
  Provide score and brief feedback in JSON format:
  {"score": number, "feedback": "brief feedback"}`;
  
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 200
      })
    });
    
    const data = await response.json();
    return JSON.parse(data.choices[0].message.content);
  } catch (error) {
    console.error('Error evaluating answer:', error);
    return { score: 5, feedback: "Unable to evaluate at this time" };
  }
};
