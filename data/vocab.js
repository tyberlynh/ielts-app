import { AWL, AWL_SETS } from './vocab-awl.js';
import { TOPICS, TOPIC_SETS } from './vocab-topics.js';

export const WORDS = [...AWL, ...TOPICS];
export const SETS = [...TOPIC_SETS, ...AWL_SETS];
export const BY_ID = Object.fromEntries(WORDS.map((w) => [w.id, w]));

// Order in which new words are introduced: academic words interleaved with topic collocations.
const ORDER = ['awl1', 'task1', 'awl2', 'education', 'environment', 'awl3', 'technology', 'health', 'awl4', 'work', 'city',
  'awl5', 'crime', 'society', 'awl6', 'globalisation', 'media', 'awl7', 'government', 'transport', 'awl8', 'awl9', 'awl10'];

/** Default order for new cards: whole sets in ORDER (users can also pick a set to study first). */
export const NEW_SEQUENCE = (() => {
  const out = [];
  for (const set of ORDER) out.push(...WORDS.filter((w) => w.set === set));
  return out;
})();
