
interface RiskResult {
  riskScore: number;
  flags: string[];
}

const meaningfulWords = new Set([
  "good", "great", "nice", "best", "bad", "worst",
  "love", "loved", "amazing", "excellent", "awesome",
  "poor", "fine", "okay", "ok", "perfect", "super",
  "product", "quality", "value", "money", "worth",
  "delivery", "fast", "slow", "happy", "satisfied",
  "recommend", "recommended", "buy", "purchase",
  "not", "very", "really", "the", "this", "is",
  "was", "it", "and", "for", "with", "my", "i",
  "a", "an", "to", "of", "in", "on", "works",
  "working", "received", "useful", "helpful"
]);

export const calculateRiskScore = (
  text: string
): RiskResult => {
  let score = 0;
  const flags: string[] = [];

  const normalized = text.trim().toLowerCase();
  const words = normalized.match(/[a-z]+/g) || [];
  const uniqueWords = new Set(words);

  const addFlag = (points: number, message: string) => {
    score += points;
    flags.push(message);
  };

  // 1. Extremely short text
  if (normalized.length < 5) {
    addFlag(40, "Review text is extremely short");
  } else if (normalized.length < 15) {
    addFlag(25, "Review text is too short");
  }

  // 2. No meaningful alphabetic content
  const alphabeticCharacters = normalized.match(/[a-z]/g) || [];
  const meaningfulCount = words.filter(
    (word) => meaningfulWords.has(word)
  ).length;

  if (
    alphabeticCharacters.length >= 3 &&
    meaningfulCount === 0
  ) {
    addFlag(35, "Review contains no recognizable meaningful words");
  }

  // 3. Random-looking words / gibberish
  const hasGibberish = words.some((word) => {
    if (word.length < 6 || meaningfulWords.has(word)) {
      return false;
    }

    // Long consonant sequences are suspicious.
    const hasLongConsonants = /[bcdfghjklmnpqrstvwxyz]{5,}/i.test(word);

    // Unusually low vowel ratio in longer words.
    const vowels = word.match(/[aeiou]/g)?.length || 0;
    const lowVowelRatio =
      word.length >= 7 && vowels / word.length < 0.2;

    return hasLongConsonants || lowVowelRatio;
  });

  if (hasGibberish) {
    addFlag(35, "Random or meaningless character sequences detected");
  }

  // 4. Repeated characters
  if (/(.)\1{3,}/i.test(normalized)) {
    addFlag(20, "Excessive repeated characters detected");
  }

  // 5. Excessive punctuation
  if (/[!?.,]{3,}/.test(text)) {
    addFlag(15, "Excessive punctuation detected");
  }

  // 6. Low word diversity
  if (
    words.length >= 5 &&
    uniqueWords.size / words.length < 0.4
  ) {
    addFlag(20, "Low word diversity or repetitive text");
  }

  // 7. Excessive uppercase
  const letters = text.match(/[a-z]/gi) || [];
  const uppercase = text.match(/[A-Z]/g) || [];

  if (
    letters.length >= 10 &&
    uppercase.length / letters.length > 0.7
  ) {
    addFlag(10, "Excessive uppercase usage");
  }

  // 8. Promotional spam keywords
  const spamKeywords =
    /\b(buy now|click here|free money|earn money|limited offer|visit my website)\b/i;

  if (spamKeywords.test(text)) {
    addFlag(20, "Suspicious promotional content detected");
  }

  // 9. Mostly numeric or symbolic content
  if (
    normalized.length >= 5 &&
    alphabeticCharacters.length / normalized.length < 0.2
  ) {
    addFlag(35, "Review contains mostly numbers or symbols");
  }

  return {
    riskScore: Math.min(100, score),
    flags,
  };
};
