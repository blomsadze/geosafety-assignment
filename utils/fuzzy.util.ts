import type { ICompany } from "@/@types";

// Strip common Georgian legal prefixes and punctuation before comparing
const normalize = (str: string): string =>
  str
    .toLowerCase()
    .replace(/^(შპს|სს|ოო|ა\.კ\.)\s*/u, "")
    .replace(/[().,\-/]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// Proportion of query words that appear as a substring of target
const wordOverlapScore = (query: string, target: string): number => {
  const words = query.split(" ").filter(Boolean);
  if (words.length === 0) return 0;
  const hits = words.filter((w) => w.length > 1 && target.includes(w)).length;
  return hits / words.length;
};

export const findFuzzyMatch = (
  senderName: string,
  companies: ICompany[],
  threshold = 0.5,
): ICompany | null => {
  if (!senderName) return null;
  const normSender = normalize(senderName);

  let bestScore = 0;
  let bestCompany: ICompany | null = null;

  for (const company of companies) {
    const normCompany = normalize(company.name);
    const score = Math.max(
      wordOverlapScore(normSender, normCompany),
      wordOverlapScore(normCompany, normSender),
    );
    if (score > bestScore) {
      bestScore = score;
      bestCompany = company;
    }
  }

  return bestScore >= threshold ? bestCompany : null;
};
