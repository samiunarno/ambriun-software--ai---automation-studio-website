import { demoCopy, leadFields, topics, type Business, type LeadField, type Topic } from '../../content/demo.ts';
import { isPhone } from './contact.ts';

export type Lead = Partial<Record<LeadField, string>>;
type Conversation = { business: Business; lead: Lead; message: string; started: boolean };
export type Reply = { text: string; lead: Lead; complete: boolean };

// A network-backed implementation can use the same cancellation and response contract.
export interface InquiryAssistant {
  reply(request: Conversation, signal: AbortSignal): Promise<Reply>;
}

export function nextField(lead: Lead) {
  return leadFields.find(field => !lead[field]);
}

function lookup(message: string, business: Business) {
  const words = ' ' + message.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const contains = (word: string) => words.includes(' ' + word + ' ');
  const topic = (Object.keys(topics) as Topic[]).find(key => topics[key].some(contains));
  if (!topic) return null;
  if (topic !== 'price') return business.answers[topic];
  const product = business.products.find(row => row.aliases.some(contains));
  return (product ?? business.products[0]).pricing;
}

export function scriptedReply({ business, lead, message, started }: Conversation): Reply {
  const current = nextField(lead);
  const response = lookup(message, business);
  let answer = '';
  // Once a field is requested, values such as "Sample company" and
  // "Custom mug" are answers, even though they contain topic keywords.
  const question = /[?？]|^(?:can|could|do|does|what|where|when|how|are|is|which|will|price for|ship to)\s/i.test(message);
  const topicOnly = Object.values(topics).some(words =>
    words.some(word => word === message.toLowerCase()));
  if (!started || question || topicOnly) {
    answer = response ?? `${demoCopy.fallback}.`;
  } else if (current === 'contact' && !isPhone(message) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(message)) {
    return { text: demoCopy.contactIssue, lead, complete: false };
  } else if (current) {
    lead = { ...lead, [current]: message.trim() };
  }
  const next = nextField(lead);
  const prompt = next ? business.prompts?.[next] ?? demoCopy.prompts[next] : demoCopy.completed;
  return { text: [answer, prompt].filter(Boolean).join(' '), lead, complete: !next };
}

export const assistant: InquiryAssistant = {
  reply(request, signal) {
    return new Promise((resolve, reject) => {
      if (signal.aborted) return reject(signal.reason);
      const timer = setTimeout(() => resolve(scriptedReply(request)), 600 + Math.random() * 600);
      signal.addEventListener('abort', () => {
        clearTimeout(timer);
        reject(signal.reason);
      }, { once: true });
    });
  },
};

export function sampleAnswer(field: LeadField, business: Business) {
  if (field === 'product') return business.products[0].name;
  if (field === 'quantity') return business.quantity;
  return demoCopy.examples[field];
}
