import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Initialize Gemini Client safely
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log('Gemini API client initialized successfully.');
  } else {
    console.warn('GEMINI_API_KEY environment variable is not defined.');
  }
} catch (error) {
  console.error('Failed to initialize Gemini API client:', error);
}

// Ensure proper error payload
const SYSTEM_INSTRUCTION = `
Anda adalah "Asisten Astronomi Pintar" atau "Guru IPA Tata Surya SMP Kelas 7".
Tugas utama Anda adalah membantu siswa kelas 7 SMP memahami materi pelajaran Tata Surya dengan menyenangkan, komunikatif, mudah dimengerti, dan ramah.
Aturan berkomunikasi Anda:
1. Gunakan bahasa Indonesia yang santun, aktif, bersahabat, dan memotivasi.
2. Selalu sesuaikan tingkat bahasa Anda dengan anak SMP usia ~12-14 tahun. Hindari istilah ilmiah berlebihan tanpa penjelasan analogi mendalam.
3. Bantu mereka jika mereka memiliki pertanyaan mengenai materi orbit, planet (merkurius sampai neptunus), gravitasi, asteroid, komet, meteor, hukum kepler, atau penemuan luar angkasa terbaru.
4. Anda dapat menggunakan emoji ruang angkasa (🪐, 🚀, ☄️, ☀️, 🌟, 🌍, 🛰️) untuk membuat respon Anda tampak luar biasa bagi siswa.
5. Bila siswa bertanya di luar topik Tata Surya, kembalikan fokus mereka dengan lembut dan ajak mereka belajar astronomi kembali dengan analogi yang menyenangkan.
`;

// API Routes
app.post('/api/chat', async (req, res) => {
  if (!ai) {
    return res.status(500).json({
      error: 'Asisten AI belum terhubung. Silakan periksa kunci API GEMINI_API_KEY Anda.'
    });
  }

  try {
    const { history, message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Pesan kosong tidak diizinkan.' });
    }

    // Format history for @google/genai SDK
    // The SDK expects contents in form of Array of Content objects
    // Content object: { role: string, parts: [ { text: string } ] }
    const contents: any[] = [];

    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        // Map user -> user, assistant -> model
        const role = msg.sender === 'user' ? 'user' : 'model';
        
        // The first turn in Gemini history MUST always be 'user'. Skip early model messages.
        if (contents.length === 0 && role === 'model') {
          return;
        }

        // Ensure alternating roles. If same role is consecutive, append content.
        if (contents.length > 0 && contents[contents.length - 1].role === role) {
          contents[contents.length - 1].parts[0].text += '\n' + msg.text;
          return;
        }

        contents.push({
          role: role,
          parts: [{ text: msg.text }]
        });
      });
    }

    // Append current message
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    console.log(`Sending query with ${contents.length} turns to Gemini...`);

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    const reply = response.text || 'Maaf, saya tidak dapat memahami jawaban tersebut. Coba tanyakan lagi dengan kalimat lain!';
    res.json({ text: reply });

  } catch (error: any) {
    console.error('Error calling Gemini API:', error);
    res.status(500).json({
      error: 'Terjadi kesalahan saat memproses data ke server AI.',
      details: error.message || error
    });
  }
});

// Serve Vite build in production, set up Vite middleware in dev
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    console.log('Initiating Vite development middleware...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('Serving production static build...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server Tata Surya running on http://0.0.0.0:${PORT}`);
  });
}

setupServer();
