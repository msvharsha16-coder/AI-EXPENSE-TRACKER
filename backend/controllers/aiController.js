const OpenAI = require("openai"); 
const Expense = require("../models/Expense");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

exports.getInsights = async (req, res) => {
  try {
    // Fetch all expenses from DB
    const expenses = await Expense.find();

    // Build improved prompt
    const prompt = `
You are a professional financial advisor. Analyze the following expenses and provide a detailed report in INR. 
Give insights in a clear, structured format with headings.

1. Total spent per category (INR)
2. Percentage of total spending by category
3. Highlight the top 3 highest spending categories
4. Identify any unusual or irregular expenses
5. Provide actionable saving tips for each category
6. Suggest a monthly budget plan for next month

Expenses: ${JSON.stringify(expenses, null, 2)}

Format your response as bullet points or numbered list, easy to read.
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 500, // optional: limit token usage
    });

    res.json({ insights: completion.choices[0].message.content });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI analysis failed" });
  }
};
