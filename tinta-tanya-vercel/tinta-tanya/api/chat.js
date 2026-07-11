// Backend "otak" dari Tinta Tanya.
// Menyimpan API key dengan aman di server (env var), lalu meneruskan
// percakapan ke Google Gemini API (gratis) dan mengembalikan jawabannya
// ke frontend.

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed. Gunakan POST.' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(500).json({
      error: 'GEMINI_API_KEY belum diatur di server. Tambahkan di Vercel > Settings > Environment Variables.'
    });
    return;
  }

  try {
    const { system, messages } = req.body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: 'Field "messages" wajib diisi.' });
      return;
    }

    // Gemini pakai role "model" untuk balasan AI, bukan "assistant"
    const contents = messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m.content || '') }]
    }));

    const model = 'gemini-2.0-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const geminiRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: system ? { parts: [{ text: system }] } : undefined,
        contents,
        generationConfig: {
          maxOutputTokens: 1000,
          temperature: 0.7
        }
      })
    });

    const data = await geminiRes.json();

    if (!geminiRes.ok) {
      const message = data?.error?.message || 'Terjadi kesalahan pada Gemini API.';
      res.status(geminiRes.status).json({ error: message });
      return;
    }

    const candidate = data?.candidates?.[0];
    const text = candidate?.content?.parts?.map((p) => p.text).join('\n').trim() || '';

    if (!text) {
      // Bisa jadi kena content filter Gemini
      const reason = candidate?.finishReason;
      res.status(200).json({
        text: reason === 'SAFETY'
          ? 'Maaf, pertanyaan ini tidak bisa aku jawab. Coba tanyakan hal lain seputar pelajaran, ya!'
          : 'Maaf, aku belum bisa menjawab itu. Coba ulangi pertanyaanmu dengan cara lain.'
      });
      return;
    }

    res.status(200).json({ text });
  } catch (err) {
    console.error('Tinta Tanya backend error:', err);
    res.status(500).json({ error: 'Server mengalami gangguan. Coba lagi sebentar lagi.' });
  }
};
