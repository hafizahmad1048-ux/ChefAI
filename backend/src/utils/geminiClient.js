const GEMINI_API_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models';

export const generateContentWithGemini = async (prompt) => {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is missing from environment variables');
  }

  const response = await fetch(`${GEMINI_API_BASE_URL}/${model}:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [
          {
            text: 'You are ChefAI, a helpful recipe assistant. Always respond with valid JSON only and no markdown.'
          }
        ]
      },
      contents: [
        {
          role: 'user',
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        responseMimeType: 'application/json'
      }
    })
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.error?.message || 'Gemini API request failed.');
    error.status = response.status;
    error.code = data?.error?.status;
    throw error;
  }

  const text = data?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text)
    ?.filter(Boolean)
    ?.join('\n')
    ?.trim();

  if (!text) {
    throw new Error('Gemini returned an empty response.');
  }

  return text;
};
