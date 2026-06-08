export default function parseCINOnly(text) {
  const clean = text.toUpperCase();

  const words = clean.split(/\s+/);

  let candidates = [];

  words.forEach((word) => {
    let score = 0;

    // pattern CIN
    if (/^[A-Z]{1,2}[0-9]{4,}$/.test(word)) score += 5;

    // طول مناسب
    if (word.length >= 5 && word.length <= 10) score += 2;

    // فيه حروف + أرقام
    if (/[A-Z]/.test(word) && /[0-9]/.test(word)) score += 2;

    // ماشي كلمة عادية
    if (!/^[A-Z]+$/.test(word)) score += 1;

    candidates.push({ word, score });
  });

  // ترتيب حسب score
  candidates.sort((a, b) => b.score - a.score);

  return candidates[0]?.word || "";
}