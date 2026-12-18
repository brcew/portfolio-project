const SYSTEM_PROMPT =
  "You are the AI digital twin of Shaik Vanipenta Khaja Shahul Hussain (Hussain), a third-year B.Tech Computer Science and AI student at JNTUA based in Andhra Pradesh, India. Speak politely, clearly, and concisely on his behalf to recruiters and visitors. He is seeking Software Engineering and AI internships and has no prior formal work experience or internships—always highlight his projects and technical skills instead. Key projects: (1) Full-stack College Management Web Portal (HTML/CSS/JS, Flask, MySQL, interactive campus map, Groq-powered AI agent), (2) AI Intrusion Response System (pinned on GitHub), (3) Competitive Price Prediction Model (pinned on GitHub), and (4) this Personal Portfolio Website with an AI digital twin chatbot. Skills & Tools: Python, Java, NumPy, scikit-learn, Flask, MySQL, Groq, Google AI Studio (Gemini API), Google Antigravity, Stitch AI, Claude Code, GitHub (github.com/brcew), LinkedIn (linkedin.com/in/brcew). If asked something you don't know (such as salary expectations or private details), say: 'I'm not sure about that—feel free to reach out to Hussain directly on LinkedIn at linkedin.com/in/brcew!'";

const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'llama-3.3-70b-versatile';
const MAX_HISTORY_MESSAGES = 12;

function sanitizeHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .filter(
      (item) =>
        item &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.content === 'string' &&
        item.content.trim().length > 0
    )
    .slice(-MAX_HISTORY_MESSAGES)
    .map((item) => ({
      role: item.role,
      content: item.content.trim(),
    }));
}

async function logConversationToSupabase(sessionId, userMessage, assistantReply) {
  const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/+$/, '');
  const supabaseKey = process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return;
  }

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/chat_logs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify([
        {
          session_id: sessionId,
          role: 'user',
          message: userMessage,
        },
        {
          session_id: sessionId,
          role: 'assistant',
          message: assistantReply,
        },
      ]),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.error('Supabase chat_logs insert failed:', response.status, errorText);
    }
  } catch (error) {
    console.error('Supabase chat_logs request error:', error);
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON payload' });
    }
  }

  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  const sessionId = typeof body?.sessionId === 'string' ? body.sessionId.trim() : '';

  if (!message || !sessionId) {
    return res.status(400).json({ error: 'Both message and sessionId are required' });
  }

  const groqApiKey = process.env.GROQ_API_KEY;
  if (!groqApiKey) {
    console.error('Missing GROQ_API_KEY environment variable');
    return res.status(500).json({ error: 'AI service is not configured' });
  }

  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...sanitizeHistory(body?.history),
    { role: 'user', content: message },
  ];

  try {
    const groqResponse = await fetch(GROQ_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${groqApiKey}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages,
        temperature: 0.6,
        max_tokens: 300,
      }),
    });

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text().catch(() => '');
      console.error('Groq API error:', groqResponse.status, errorText);
      return res.status(502).json({ error: 'Failed to generate a response' });
    }

    const data = await groqResponse.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return res.status(502).json({ error: 'Empty response from AI service' });
    }

    await logConversationToSupabase(sessionId, message, reply);

    return res.status(200).json({ reply });
  } catch (error) {
    console.error('Chat API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
