const express = require('express');
const router = express.Router();

const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

let chatSession;

// POST /api/start
router.post('/start', async (req, res) => {
  const { subject, difficulty, description } = req.body;

  console.log('--- New Interview Started ---');
  console.log('Subject:', subject);
  console.log('Difficulty:', difficulty);
  console.log('Description:', description);

  const prompt = `You're an expert interviewer. Start a ${difficulty} level mock interview on ${subject} and ${description} . Ask the first main question and wait for the candidate's response.`;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    chatSession = model.startChat({ history: [] });

    const result = await chatSession.sendMessage(prompt);
    const response = await result.response;
    const question = response.text();

    console.log('Gemini First Question:', question); // 🟢 Print Gemini's response to terminal

    res.json({ question });
  } catch (error) {
    console.error('❌ Start error:', error);
    res.status(500).json({ error: 'Could not start interview' });
  }
});

// POST /api/reply
router.post('/reply', async (req, res) => {
  const { answer } = req.body;

  const prompt = `Candidate replied: "${answer}". Please ask a relevant follow-up question. Keep it short and focused.`;

  try {
    const result = await chatSession.sendMessage(prompt);
    const response = await result.response;
    const nextQuestion = response.text();

    console.log('Candidate Answer:', answer);
    console.log('Gemini Follow-up Question:', nextQuestion); // 🟢 Print follow-up question

    res.json({ question: nextQuestion });
  } catch (error) {
    console.error('❌ Follow-up error:', error);
    res.status(500).json({ error: 'Could not continue interview' });
  }
});

module.exports = router;
