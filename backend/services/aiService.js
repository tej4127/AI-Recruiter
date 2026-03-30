const { Groq } = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const evaluateCandidate = async (jobDescription, resumeText) => {
  try {
    const prompt = `
You are an AI hiring assistant.

Job Description:
${jobDescription}

Candidate Resume:
${resumeText}

Tasks:
1. Extract key skills
2. Score candidate out of 100
3. Explain WHY this score was given
4. List strengths
5. List weaknesses
6. Generate 5 interview questions
7. Recommend whether to Shortlist or Reject

Return JSON:
{
  "skills": [],
  "score": number,
  "explanation": "",
  "strengths": [],
  "weaknesses": [],
  "questions": [],
  "recommendation": ""
}
`;

    const response = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "moonshotai/kimi-k2-instruct-0905",
      temperature: 0.3
    });

    return response.choices[0].message.content;

  } catch (error) {
    console.error("AI ERROR:", error);
    throw error;
  }
};

module.exports = evaluateCandidate;