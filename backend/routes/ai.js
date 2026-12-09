const express = require('express');
const router = express.Router();
const { CompanyJob, Company, Category } = require('../db/mongo');

function getActiveProvider() {
  if (process.env.GROQ_API_KEY && process.env.GROQ_API_KEY.trim()) {
    return {
      name: 'groq',
      label: 'Groq (Llama 3.3 70B)',
      apiKey: process.env.GROQ_API_KEY.trim(),
    };
  }
  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim()) {
    return {
      name: 'gemini',
      label: 'Google Gemini 2.0 Flash',
      apiKey: process.env.GEMINI_API_KEY.trim(),
    };
  }
  if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim()) {
    return {
      name: 'openai',
      label: 'OpenAI (GPT-4o mini)',
      apiKey: process.env.OPENAI_API_KEY.trim(),
    };
  }
  return { name: 'local-nlp', label: 'Built-in Local NLP Engine', apiKey: null };
}

function stripHtml(text) {
  return String(text || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseSkillsList(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.map((s) => String(s).trim()).filter(Boolean);
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.map((s) => String(s).trim()).filter(Boolean);
  } catch {
    // comma-separated fallback
  }
  return String(raw)
    .split(/[,;|]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

async function fetchJobContext(jobid) {
  const numericId = Number(jobid);
  if (!Number.isFinite(numericId) || numericId <= 0) return null;
  const job = await CompanyJob.findOne({ jobid: numericId }).lean();
  if (!job) return null;
  const [company, category] = await Promise.all([
    Company.findOne({ companyid: job.companyid }).select('-password').lean(),
    Category.findOne({ categoryid: job.categoryid }).lean(),
  ]);
  return {
    jobid: job.jobid,
    title: job.jobtype || 'Open Role',
    companyname: company?.companyname || 'Hiring Company',
    location: job.worklocationcity || 'India',
    experience: job.experience || '0-2 years',
    education: job.educationqualification || '',
    skills: parseSkillsList(job.skills),
    details: stripHtml(job.jobdeatails).slice(0, 1500),
    categoryname: category?.categoryname || '',
    minsalary: job.minsalary || 0,
    maxsalary: job.maxsalary || 0,
  };
}

function extractJson(text) {
  const cleaned = String(text || '')
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```$/i, '')
    .trim();
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
  }
  return JSON.parse(cleaned);
}

async function callLLM(provider, messages, expectJson = false) {
  if (provider.name === 'groq' || provider.name === 'openai') {
    const endpoint =
      provider.name === 'groq'
        ? 'https://api.groq.com/openai/v1/chat/completions'
        : 'https://api.openai.com/v1/chat/completions';
    const model = provider.name === 'groq' ? 'llama-3.3-70b-versatile' : 'gpt-4o-mini';

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${provider.apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.4,
        ...(expectJson ? { response_format: { type: 'json_object' } } : {}),
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`${provider.name} API error (${response.status}): ${errText}`);
    }
    const data = await response.json();
    return data.choices?.[0]?.message?.content || '';
  }

  if (provider.name === 'gemini') {
    const systemParts = messages
      .filter((m) => m.role === 'system')
      .map((m) => ({ text: m.content }));
    const contents = messages
      .filter((m) => m.role !== 'system')
      .map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
      provider.apiKey
    )}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...(systemParts.length ? { systemInstruction: { parts: systemParts } } : {}),
        contents,
        generationConfig: {
          temperature: 0.4,
          ...(expectJson ? { responseMimeType: 'application/json' } : {}),
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini API error (${response.status}): ${errText}`);
    }
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  }

  throw new Error('No external LLM provider configured');
}

function runLocalAnalyze(mode, resumeText, jobContext, targetRole) {
  const resumeLower = resumeText.toLowerCase();
  const roleName = jobContext?.title || targetRole || 'Software / Business Role';
  const companyName = jobContext?.companyname || 'the hiring team';

  const baselineSkills = [
    'React', 'JavaScript', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'SQL',
    'Python', 'Java', 'HTML', 'CSS', 'REST API', 'Git', 'Docker', 'AWS',
    'Figma', 'SEO', 'Sales', 'Communication', 'Excel', 'Tally', 'GST',
  ];
  const jobSkills = jobContext?.skills?.length ? jobContext.skills : baselineSkills.slice(0, 6);

  const matchedSkills = jobSkills.filter((skill) => {
    const token = skill.toLowerCase().split(/[/(]/)[0].trim();
    return token && resumeLower.includes(token);
  });
  const missingSkills = jobSkills.filter((s) => !matchedSkills.includes(s));

  const ratio = jobSkills.length ? matchedSkills.length / jobSkills.length : 0.5;
  const wordBonus = Math.min(15, Math.floor(resumeText.trim().split(/\s+/).length / 12));
  const matchScore = Math.min(96, Math.max(25, Math.round(ratio * 75 + wordBonus + 10)));

  if (mode === 'cover_letter') {
    const highlight = matchedSkills.length ? matchedSkills.join(', ') : 'relevant technical and problem-solving skills';
    const coverLetter = `Dear Hiring Manager at ${companyName},\n\nI am writing to express my strong interest in the ${roleName} position${
      jobContext?.location ? ` in ${jobContext.location}` : ''
    }. With hands-on experience in ${highlight}, I am confident in my ability to contribute quickly to your team.\n\nIn my recent work, I have focused on delivering reliable, user-centric outcomes, collaborating closely across teams, and continuously improving quality and speed. I am particularly excited about ${companyName}'s work and would welcome the opportunity to bring my background to this role.\n\nThank you for your time and consideration. I look forward to discussing how my skills align with your needs.\n\nSincerely,\nCandidate`;
    return {
      matchScore,
      matchedSkills,
      missingSkills,
      coverLetter,
      summary: `Generated a tailored cover letter for ${roleName} at ${companyName}.`,
    };
  }

  if (mode === 'interview_prep') {
    const primarySkill = matchedSkills[0] || jobSkills[0] || roleName;
    const gapSkill = missingSkills[0] || jobSkills[1] || 'system design';
    return {
      matchScore,
      matchedSkills,
      missingSkills,
      questions: [
        {
          question: `Walk me through a project where you applied ${primarySkill} to solve a real problem.`,
          hint: 'Use the STAR method (Situation, Task, Action, Result) and quantify the impact.',
        },
        {
          question: `How would you ramp up quickly on ${gapSkill} for this ${roleName} role?`,
          hint: 'Share a concrete past example of learning a new tool or workflow under deadline.',
        },
        {
          question: `What trade-offs do you consider when balancing delivery speed with code/work quality?`,
          hint: 'Mention testing, incremental milestones, and stakeholder communication.',
        },
        {
          question: `Describe a time you debugged or resolved a difficult issue with a teammate.`,
          hint: 'Focus on root-cause analysis, calm collaboration, and preventive follow-up.',
        },
        {
          question: `Why are you interested in joining ${companyName} as a ${roleName}?`,
          hint: `Connect your strengths (${primarySkill}) with the role's responsibilities.`,
        },
      ],
      summary: `Prepared 5 targeted interview questions for ${roleName}.`,
    };
  }

  const tips = [
    missingSkills.length
      ? `Add concrete project bullets demonstrating ${missingSkills.slice(0, 3).join(', ')} if you have experience with them.`
      : 'Your core skills align well with the listed requirements — quantify your achievements with metrics.',
    'Lead your resume summary with the exact target role title and years of experience.',
    'Use action verbs (Built, Reduced, Automated, Improved) paired with measurable outcomes.',
  ];

  return {
    matchScore,
    matchedSkills,
    missingSkills,
    tips,
    summary: `Your profile matches ${matchedSkills.length} of ${jobSkills.length} key requirements for ${roleName}.`,
  };
}

function runLocalChat(lastMessage, resumeText, jobContext) {
  const msg = String(lastMessage || '').toLowerCase();
  const role = jobContext?.title || 'your target role';
  const skills = jobContext?.skills?.join(', ') || 'core role skills';

  if (msg.includes('salary') || msg.includes('negotiat')) {
    return `For ${role}, anchor your expectations using market benchmarks and your measurable impact. Emphasize your strongest overlapping skills (${skills}) and ask about total compensation (base + variable + benefits) before sharing a narrow number.`;
  }
  if (msg.includes('resume') || msg.includes('bullet') || msg.includes('improve')) {
    return `To strengthen your resume for ${role}, mirror the exact keywords from the job (${skills}) in your top 3 bullet points and quantify each outcome (e.g., latency reduced by X%, revenue/users increased by Y%).${
      resumeText ? ' Based on your pasted resume, moving your strongest matching project to the top will improve ATS visibility.' : ''
    }`;
  }
  return `For ${role}${jobContext?.companyname ? ` at ${jobContext.companyname}` : ''}, focus on demonstrating ${skills}. You can also switch to the Match Score, Cover Letter, or Interview Prep tabs above—or add a free GROQ_API_KEY / GEMINI_API_KEY in backend/.env for full generative LLM responses.`;
}

router.get('/status', function (_req, res) {
  const provider = getActiveProvider();
  res.status(200).json({
    status: true,
    provider: provider.name,
    label: provider.label,
    llmConfigured: provider.name !== 'local-nlp',
  });
});

router.post('/analyze', async function (req, res) {
  try {
    const { resumeText = '', jobid, targetRole = '', mode = 'match' } = req.body;
    if (!resumeText.trim() && mode !== 'interview_prep') {
      return res.status(400).json({
        status: false,
        message: 'Please paste your resume text or skills summary first.',
      });
    }

    const jobContext = jobid ? await fetchJobContext(jobid) : null;
    const provider = getActiveProvider();

    if (provider.name !== 'local-nlp') {
      try {
        const jobBlock = jobContext
          ? `Job Title: ${jobContext.title}\nCompany: ${jobContext.companyname}\nLocation: ${jobContext.location}\nExperience: ${jobContext.experience}\nRequired Skills: ${jobContext.skills.join(', ')}\nDescription: ${jobContext.details}`
          : `Target Role: ${targetRole || 'General Software / Business Role'}`;

        const systemPrompt =
          'You are JobsSpider AI Career Copilot. Always respond with valid JSON only, no markdown fences.';
        let userPrompt = '';
        if (mode === 'cover_letter') {
          userPrompt = `Given this candidate resume and job, return JSON with keys: matchScore (number 0-100), matchedSkills (string[]), missingSkills (string[]), summary (string), coverLetter (string, tailored 3-paragraph cover letter).\n\n${jobBlock}\n\nCandidate Resume:\n${resumeText}`;
        } else if (mode === 'interview_prep') {
          userPrompt = `Given this candidate resume and job, return JSON with keys: matchScore (number 0-100), matchedSkills (string[]), missingSkills (string[]), summary (string), questions (array of 5 objects { question: string, hint: string }).\n\n${jobBlock}\n\nCandidate Resume:\n${resumeText || 'Not provided'}`;
        } else {
          userPrompt = `Analyze resume-to-job fit and return JSON with keys: matchScore (number 0-100), matchedSkills (string[]), missingSkills (string[]), summary (string), tips (string[] of 3-5 concrete improvements).\n\n${jobBlock}\n\nCandidate Resume:\n${resumeText}`;
        }

        const raw = await callLLM(
          provider,
          [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
          true
        );
        const parsed = extractJson(raw);
        return res.status(200).json({
          status: true,
          provider: provider.name,
          label: provider.label,
          job: jobContext,
          data: parsed,
        });
      } catch (llmErr) {
        console.warn('LLM call failed, falling back to local NLP:', llmErr.message);
      }
    }

    const fallbackData = runLocalAnalyze(mode, resumeText, jobContext, targetRole);
    return res.status(200).json({
      status: true,
      provider: 'local-nlp',
      label: 'Built-in Local NLP Engine',
      job: jobContext,
      data: fallbackData,
    });
  } catch (e) {
    console.error('AI analyze error:', e);
    return res.status(500).json({ status: false, message: 'Server error running AI analysis.' });
  }
});

router.post('/chat', async function (req, res) {
  try {
    const { messages = [], resumeText = '', jobid } = req.body;
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ status: false, message: 'Messages array is required.' });
    }

    const jobContext = jobid ? await fetchJobContext(jobid) : null;
    const provider = getActiveProvider();

    if (provider.name !== 'local-nlp') {
      try {
        const contextNote = [
          jobContext
            ? `Target Job: ${jobContext.title} at ${jobContext.companyname} (${jobContext.location}). Skills: ${jobContext.skills.join(', ')}.`
            : '',
          resumeText ? `Candidate Resume Summary: ${resumeText.slice(0, 1500)}` : '',
        ]
          .filter(Boolean)
          .join('\n');

        const llmMessages = [
          {
            role: 'system',
            content: `You are JobsSpider AI Career Copilot. Give concise, practical, Indian-job-market-aware career advice.\n${contextNote}`,
          },
          ...messages.slice(-8).map((m) => ({
            role: m.role === 'assistant' ? 'assistant' : 'user',
            content: String(m.content || ''),
          })),
        ];

        const reply = await callLLM(provider, llmMessages, false);
        return res.status(200).json({
          status: true,
          provider: provider.name,
          label: provider.label,
          reply: reply.trim(),
        });
      } catch (llmErr) {
        console.warn('LLM chat failed, falling back to local NLP:', llmErr.message);
      }
    }

    const lastUserMsg = [...messages].reverse().find((m) => m.role === 'user')?.content || '';
    return res.status(200).json({
      status: true,
      provider: 'local-nlp',
      label: 'Built-in Local NLP Engine',
      reply: runLocalChat(lastUserMsg, resumeText, jobContext),
    });
  } catch (e) {
    console.error('AI chat error:', e);
    return res.status(500).json({ status: false, message: 'Server error in AI chat.' });
  }
});

module.exports = router;
