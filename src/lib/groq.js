const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export const generateAIResponse = async (prompt) => {
  if (!GROQ_API_KEY) {
    console.warn("Groq API key not found. Returning mock data.");
    return null; // Return null so callers can fall back to mock or handle empty state
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.4,
        response_format: { type: "json_object" } 
      })
    });

    if (!response.ok) {
      throw new Error(`Groq API error: ${response.status}`);
    }

    const data = await response.json();
    return JSON.parse(data.choices[0].message.content);
  } catch (error) {
    console.error("AI Generation failed:", error);
    return null;
  }
};

export const getWeeklyInsightsPrompt = (expenses, salary, personType, budgets) => `
You are a personal finance assistant for SpendWise.
Expenses last 30 days: ${JSON.stringify(expenses)}
Salary: ${salary}, Person type: ${personType}
Budgets: ${JSON.stringify(budgets)}
Generate 3 to 5 weekly insights in plain language.
Return JSON ONLY in this format: { "insights": [{ "insight": "..." }] }
`;

export const getSuggestionsPrompt = (personType, salary, totalSpent, savings, topCategories) => `
You are a finance coach for SpendWise.
Person type: ${personType}, Salary: ${salary}
Total spent: ${totalSpent}, Savings: ${savings}
Top categories: ${JSON.stringify(topCategories)}
Generate 3 to 5 actionable suggestions.
Return JSON ONLY in this format: 
{ "suggestions": [{ "suggestion": "...", "tag": "Saving|Spending|Habit" }] }
`;

export const getWarningsPrompt = (expenses, salary, budgets, personType) => `
You are a financial risk monitor for SpendWise.
Expenses: ${JSON.stringify(expenses)}, Salary: ${salary}
Budgets: ${JSON.stringify(budgets)}, Person type: ${personType}
Detect irregular or excessive spending based on budgets.
Return JSON ONLY in this format: 
{ "warnings": [{ "warning": "...", "severity": "low|medium|high", "category": "..." }] }
`;

export const getPredictiveWarningPrompt = (currentDay, totalDays, expenses, budgets, salary) => `
You are a predictive finance analyst for SpendWise.
Expenses so far this month (day ${currentDay} of ${totalDays}): 
${JSON.stringify(expenses)}
Budgets: ${JSON.stringify(budgets)}, Salary: ${salary}
Predict which categories will exceed budget before month end.
Return JSON ONLY in this format: 
{ "predictions": [{ "prediction": "...", "category": "...", "risk_level": "low|medium|high" }] }
`;

export const getPersonTypePrompt = (expenses, salary) => `
You are a behavioral finance classifier for SpendWise.
Expenses last 90 days: ${JSON.stringify(expenses)}, Salary: ${salary}
Classify into exactly one of: Impulsive Spender, Emotional Buyer, Mindful Spender, Over-Committed, Goal-Oriented, Strategic Saver.
Use the following logic as a guideline:
- Impulsive Spender: Shopping + Entertainment > 40% of total spend
- Emotional Buyer: high week-over-week variance with Shopping spikes
- Mindful Spender: Needs > 60%, Wants < 25%, consistent saving
- Over-Committed: EMI > 35% of salary
- Goal-Oriented: active goal with consistent monthly progress
- Strategic Saver: saving rate consistently above 30%
Return JSON ONLY in this format: { "person_type": "...", "reason": "..." }
`;
