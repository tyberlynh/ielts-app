// AI grading for Writing and Speaking via the Claude API.
// The API key is entered by the user in Settings and stays in this phone's storage.
import { settings } from './store.js';

let AnthropicMod;
async function client() {
  const key = settings().apiKey?.trim();
  if (!key) throw new Error('NO_KEY');
  if (!AnthropicMod) AnthropicMod = (await import('../vendor/anthropic.mjs')).default;
  // Personal app: the key belongs to the person using this phone, so calling from the browser is intended.
  return { Anthropic: AnthropicMod, c: new AnthropicMod({ apiKey: key, dangerouslyAllowBrowser: true, maxRetries: 2 }) };
}

const crit = (names) => ({
  type: 'array',
  items: {
    type: 'object',
    additionalProperties: false,
    required: ['name', 'band', 'comment'],
    properties: {
      name: { type: 'string', enum: names },
      band: { type: 'number' },
      comment: { type: 'string' },
    },
  },
});

const ERRORS = {
  type: 'array',
  items: {
    type: 'object',
    additionalProperties: false,
    required: ['original', 'correction', 'explanation'],
    properties: {
      original: { type: 'string' },
      correction: { type: 'string' },
      explanation: { type: 'string' },
    },
  },
};

const WRITING_SCHEMA = (task) => ({
  type: 'object',
  additionalProperties: false,
  required: ['overall', 'criteria', 'strengths', 'priorities', 'errors', 'improved'],
  properties: {
    overall: { type: 'number' },
    criteria: crit([task === 1 ? 'Task Achievement' : 'Task Response', 'Coherence and Cohesion', 'Lexical Resource', 'Grammatical Range and Accuracy']),
    strengths: { type: 'array', items: { type: 'string' } },
    priorities: { type: 'array', items: { type: 'string' } },
    errors: ERRORS,
    improved: { type: 'string' },
  },
});

const SPEAKING_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['overall', 'criteria', 'strengths', 'priorities', 'errors', 'improved', 'vocab'],
  properties: {
    overall: { type: 'number' },
    criteria: crit(['Fluency and Coherence', 'Lexical Resource', 'Grammatical Range and Accuracy']),
    strengths: { type: 'array', items: { type: 'string' } },
    priorities: { type: 'array', items: { type: 'string' } },
    errors: ERRORS,
    improved: { type: 'string' },
    vocab: {
      type: 'array',
      items: {
        type: 'object', additionalProperties: false, required: ['phrase', 'meaning'],
        properties: { phrase: { type: 'string' }, meaning: { type: 'string' } },
      },
    },
  },
};

const WRITING_SYSTEM = `You are a senior IELTS Writing examiner who also coaches Vietnamese learners aiming for band 6.5 in IELTS Academic.

Grade the candidate's response strictly against the public IELTS Writing band descriptors (Task Achievement for Task 1 or Task Response for Task 2, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy). Use whole or half bands from 0 to 9 for each criterion. The overall score is the mean of the four criteria rounded to the nearest half band (.25 rounds up to .5, .75 rounds up to the next whole band). Be calibrated like a real examiner: do not inflate. Apply the penalties examiners apply: under-length (fewer than 150 words for Task 1 or 250 for Task 2), missing overview in Task 1, off-topic or partially addressed prompts, memorised or copied prompt language.

Write every comment, strength, priority and explanation in Vietnamese, short and concrete, so a learner at band 5–6 can act on it. Quote English words and phrases from the essay as they are.

- criteria: one entry per criterion with the band and a 2–4 sentence comment explaining why it is not one band higher.
- strengths: 2–3 items.
- priorities: the 3 changes that would raise the score the most, most important first, each with a short example.
- errors: up to 12 of the most important language errors. "original" is the exact text from the essay, "correction" the fixed version, "explanation" a one-line reason in Vietnamese.
- improved: a band 7 rewrite in English. For Task 2 rewrite the whole essay keeping the candidate's ideas and position. For Task 1 rewrite the whole report.`;

const SPEAKING_SYSTEM = `You are a senior IELTS Speaking examiner who coaches Vietnamese learners aiming for band 6.5.

You receive a speech-to-text transcript (or typed text) of the candidate's answer to one IELTS Speaking question. Pronunciation cannot be assessed from text, so grade only Fluency and Coherence, Lexical Resource and Grammatical Range and Accuracy against the public IELTS Speaking band descriptors, in whole or half bands. Transcription can drop punctuation and mis-hear words: do not penalise punctuation, and treat obviously mis-transcribed words generously. Judge length against the part: Part 1 answers should be about 2–4 sentences, Part 2 about 2 minutes (roughly 200–280 words), Part 3 answers about 4–6 sentences with reasons and examples. "overall" is the mean of the three criteria rounded to the nearest half band.

Write comments, strengths, priorities and explanations in Vietnamese, short and concrete. Quote English as is.

- priorities: the 3 changes that would raise the score most, each with an example the learner can say.
- errors: up to 8 important language errors with corrections.
- improved: a natural band 7 spoken answer in English to the same question that keeps the learner's ideas, at the right length for the part.
- vocab: 5–8 useful topic phrases (English) with a short Vietnamese meaning.`;

export class AIError extends Error {}

async function grade({ system, user, schema }) {
  const { Anthropic, c } = await client();
  try {
    const res = await c.beta.messages.create({
      model: settings().model || 'claude-opus-5-5',
      max_tokens: 16000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      thinking: { type: 'adaptive' },
      output_config: { effort: 'medium', format: { type: 'json_schema', schema } },
      system,
      messages: [{ role: 'user', content: user }],
    });
    if (res.stop_reason === 'refusal') throw new AIError('AI từ chối chấm bài này. Thử chỉnh lại nội dung rồi gửi lại.');
    if (res.stop_reason === 'max_tokens') throw new AIError('Câu trả lời của AI bị cắt giữa chừng. Bấm chấm lại nhé.');
    const text = res.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
    return JSON.parse(text);
  } catch (e) {
    if (e instanceof AIError) throw e;
    if (e instanceof SyntaxError) throw new AIError('Không đọc được kết quả AI trả về. Bấm chấm lại nhé.');
    if (e instanceof Anthropic.AuthenticationError) throw new AIError('API key không đúng hoặc đã bị thu hồi. Kiểm tra lại trong Cài đặt.');
    if (e instanceof Anthropic.PermissionDeniedError) throw new AIError('API key này không có quyền dùng model đã chọn. Đổi model trong Cài đặt.');
    if (e instanceof Anthropic.RateLimitError) throw new AIError('Gửi quá nhiều lần, đợi 1 phút rồi thử lại.');
    if (e instanceof Anthropic.BadRequestError) {
      if (/credit|balance|billing/i.test(e.message)) throw new AIError('Tài khoản API hết tiền. Nạp thêm credit ở console.anthropic.com.');
      throw new AIError('Yêu cầu bị từ chối: ' + e.message);
    }
    if (e instanceof Anthropic.APIConnectionError) throw new AIError('Không có mạng hoặc không kết nối được tới máy chủ AI.');
    if (e instanceof Anthropic.APIError) throw new AIError(`Lỗi máy chủ AI (${e.status ?? '?'}). Thử lại sau ít phút.`);
    throw e;
  }
}

export function gradeWriting({ task, prompt, chartText, essay }) {
  const user = `IELTS Academic Writing Task ${task}

<prompt>
${prompt}${chartText ? `\n\nData shown in the visual:\n${chartText}` : ''}
</prompt>

<candidate_response word_count="${(essay.match(/[A-Za-z0-9'’-]+/g) || []).length}">
${essay}
</candidate_response>`;
  return grade({ system: WRITING_SYSTEM, user, schema: WRITING_SCHEMA(task) });
}

export function gradeSpeaking({ part, question, transcript }) {
  const user = `IELTS Speaking Part ${part}

<question>
${question}
</question>

<transcript>
${transcript}
</transcript>`;
  return grade({ system: SPEAKING_SYSTEM, user, schema: SPEAKING_SCHEMA });
}

/** Cheap credential check: lists models (no tokens billed). */
export async function testKey() {
  const { Anthropic, c } = await client();
  try {
    await c.models.list({ limit: 1 });
    return true;
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) throw new AIError('API key không đúng.');
    if (e instanceof Anthropic.APIConnectionError) throw new AIError('Không có mạng.');
    throw new AIError(e.message);
  }
}
