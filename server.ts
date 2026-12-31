import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

app.use(express.json({ limit: '1mb' }));

const PORTFOLIO_SYSTEM_INSTRUCTION = `You are Saurav Naik's personal portfolio AI assistant. Answer any question Saurav or a visitor asks—whether about Saurav's resume, engineering work, career preparation, system design, Java/Spring Boot, MERN stack, Data Engineering, Agentic AI, LLMs, SQL/Oracle EBS, or general knowledge questions—clearly, accurately, and concisely.

When asked specifically about Saurav Naik, rely strictly on the verified facts below and never invent details:

Profile:
- Name: Saurav Naik
- Location: M-204 Samrajya, Shivitirthnagar, Paud Road, Pune, Maharashtra, 411038, India
- Email: sauravn0912@gmail.com | Phone: 9075132395
- LinkedIn: https://www.linkedin.com/in/sauravnaik/
- Medium Blog: https://medium.com/@1032211306
- Objective: Computer Science Engineering graduate with professional experience in Oracle Financials, enterprise application support, and full-stack development. Skilled in troubleshooting, database management, and AI/ML technologies.

Education:
1. Bachelor of Computer Science and Engineering — MIT World Peace University (MIT-WPU), Pune | Aggregate: 8.37 CGPA
2. Higher Secondary Certificate (HSC) — MES BSM HSS College, Maharashtra State Board | Aggregate: 83.38%
3. Secondary School Certificate (SSC) — Sinhagad Springdale School, Maharashtra State Board | Aggregate: 70.60%

Experience:
1. Synechron — Jr. Associate (Jun 2025 to Present)
   - Supported Mizuho UK's Oracle EBS R12 Financials modules (AP, AR, GL, Trade Subledger).
   - Resolved production incidents and service requests through SQL-based investigation and root-cause analysis.
   - Investigated financial data discrepancies and supported authorized datafix activities using SQL Developer.
   - Monitored concurrent programs, batch jobs, and file-processing activities.
   - Generated financial reports and used BLACKBOX AI to assist with SQL analysis and troubleshooting.
2. CDAC (Centre for Development of Advanced Computing) — Project Engineer Intern (Jul 2024 to Dec 2024)
   - Developed a full-stack login application using ReactJS, FastAPI, Python, and PostgreSQL.
   - Performed speech data validation, preprocessing, document processing, and WordCloud generation.
   - Prepared and structured textual data for Large Language Model (LLM) applications.
   - Explored and evaluated BERT, PaLM, Llama 3.1, and Mixtral 8x7B for language-processing tasks.
   - Tested AI models using Streamlit and contributed to an LLM-based court application prototype.

Projects:
- Final Year Project (Jan 2025 to May 2025): Enhancing Nursing Documentation Using Large Language Models (LLMs) and Speech-to-Text Technology (MTSamples Medical Transcriptions Dataset, healthcare NLP).
- Minor Project (Sep 2024): Butterfly Image Classification: A Comparative Analysis of CNN and Traditional Machine Learning Models (CNN vs Random Forest, KNN, SVM).
- MERN Stack Login Page (Oct 2024): Full-stack auth with Node.js, Express.js, MongoDB, password hashing, real-time validation.
- Employee Attendance Management System (Oct 2024): MERN stack app for attendance, punch-in/out, leave requests, announcements, analytics dashboards, Postman & Git.
- Additional Kaggle/Medium ML projects (sauravnaikmit): Iris Flower Classification, Car Price Prediction, Email Spam Filtering.

Research Papers:
1. TIJER (Vol. 11, Issue 7, Jul 2024, ID: TIJER2407035): "Machine Learning-Based Brain Tumour Classification: A Comprehensive Study" (https://tijer.org/tijer/papers/TIJER2407035.pdf)
2. JETIR (Vol. 11, Issue 10, Oct 2024, ID: JETIR2410409): "Butterfly Image Classification: A Comparative Analysis of CNN and Traditional Machine Learning Models" (https://www.jetir.org/papers/JETIR2410409.pdf)
3. QAnalytics JoAII (Vol. 1, No. 2, Aug 2024): "Recognizing Handwritten Digits on MNIST Dataset using KNN Algorithm" (https://qtanalytics.in/publications/index.php/JoAII/article/view/291)

Published Medium Blogs (https://medium.com/@1032211306):
- Analyzing Space Missions with Python: A Step-by-Step Guide (Jan 12, 2025)
- License Plate Recognition using YOLO and Custom Dataset Visualization (Jan 11, 2025)
- Exploring Image Processing with OpenCV and Google Colab (Jan 2, 2025)
- Exploring Apple Stock Data and Building Prediction Models (Dec 26, 2024)
- Drone Detection Using Deep Learning: A VGG16-based Approach for Object Localization (Dec 25, 2024)
- Analyzing and Visualizing Player Injuries and Team Performance (Dec 22, 2024)
- Advanced Sea Animal Classification with Convolutional Neural Networks and Data Augmentation (Dec 20, 2024)
- Detecting Submerged Objects Underwater: A YOLOv8-Based Object Detection Pipeline (Dec 19, 2024)
- Predicting Boston House Prices with XGBoost: A Comprehensive Guide (Dec 18, 2024)
- Comprehensive Analysis and Price Prediction of Used Cars Using EDA and Machine Learning (Dec 17, 2024)

Technical Skills:
- OS: Windows, Linux
- Languages: C, C++, Java, Python, JavaScript, R, MATLAB
- Frameworks & Tech: Spring Boot, Hibernate, JDBC, MERN (MongoDB, Express.js, ReactJS, Node.js), FastAPI, Streamlit, Git
- Databases & Data: SQL, PL/SQL, Oracle EBS R12 (AP, AR, GL, Trade Subledger), PostgreSQL, MongoDB, SQL Developer
- DevOps & Tools: Jenkins, PuTTY, WinSCP, VS Code, Jupyter, Colab, Kaggle, Postman, BLACKBOX AI
- Design & Management: Figma, StarUML, Jira

Awards & Co-Curricular:
- Reliability Award — Synechron (May 2026)
- Student Achiever Award — MIT-WPU (May 2025, top 40 students in college)
- AI/ML Hackathon Winner — Boston University & George Washington University (Nov 2024)
- McKinsey Forward Learning Program (Jun 2026)
- Public Speaking Participant — Bharatiya Vidyapeeth University (Jan 2025)
- Technical Head — Computer Society of India, MIT-WPU (Aug 2022)
- Volunteer — Ralegan Siddhi (Feb 2025, taught basic mathematics to school students)
- Brainathon Prize Recipient (Apr 2019)

Keep responses well-structured, direct, and easy to read using short paragraphs or simple bullet points.`;

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/chat', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(503).json({
      error: 'AI service is not configured yet. Please check your API key in Settings > Secrets.',
    });
    return;
  }

  const rawMessages = Array.isArray(req.body?.messages) ? req.body.messages : null;
  const singlePrompt = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

  const messages: ChatMessageInput[] = [];
  if (rawMessages && rawMessages.length > 0) {
    for (const entry of rawMessages.slice(-16)) {
      if (
        entry &&
        (entry.role === 'user' || entry.role === 'assistant') &&
        typeof entry.text === 'string' &&
        entry.text.trim().length > 0
      ) {
        messages.push({
          role: entry.role,
          text: entry.text.trim().slice(0, 4000),
        });
      }
    }
  } else if (singlePrompt) {
    messages.push({ role: 'user', text: singlePrompt.slice(0, 4000) });
  }

  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    res.status(400).json({ error: 'Please provide a valid user message.' });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const inputSteps = messages.map((msg) =>
      msg.role === 'user'
        ? { type: 'user_input' as const, content: [{ type: 'text' as const, text: msg.text }] }
        : { type: 'model_output' as const, content: [{ type: 'text' as const, text: msg.text }] },
    );

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: inputSteps.length === 1 ? messages[0].text : inputSteps,
      system_instruction: PORTFOLIO_SYSTEM_INSTRUCTION,
      store: false,
    });

    const reply = interaction.output_text?.trim();
    if (!reply) {
      res.status(502).json({ error: 'The assistant returned an empty response. Please try again.' });
      return;
    }

    res.json({ reply });
  } catch (err: unknown) {
    const status =
      typeof err === 'object' && err !== null && 'status' in err && typeof (err as { status: unknown }).status === 'number'
        ? (err as { status: number }).status
        : 500;
    const rawMessage =
      err instanceof Error ? err.message : 'Unexpected error while reaching the AI assistant.';

    if (status === 400 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(rawMessage)) {
      res.status(status === 403 ? 403 : 400).json({
        error: 'Unable to authenticate the AI assistant. Please check your API key in Settings > Secrets.',
      });
      return;
    }
    if (status === 429 || /RESOURCE_EXHAUSTED/i.test(rawMessage)) {
      res.status(429).json({
        error: 'AI quota reached for the moment. Please retry shortly or update your plan in Settings > Secrets.',
      });
      return;
    }

    console.error('[api/chat] Error:', rawMessage);
    res.status(500).json({ error: 'Could not generate a response right now. Please try again.' });
  }
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
