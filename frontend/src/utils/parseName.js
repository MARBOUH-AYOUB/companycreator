export default function parseName(text) {
  const clean = text
    .toUpperCase()
    .replace(/0/g, "O")
    .replace(/1/g, "I")
    .replace(/TH/g, "H")
    .replace(/MOI/g, "MOU");

  const blacklist = [
  "ROYAUME","MAROC","DUMAROC","COYAUME",
  "CARTE","NATIONALE","IDENTITE",
  "NE","LE","SPECIMEN","VALABLE","JUSQUAU",
  "DIDENTITE","DATE","NAISSANCE","SIGNATURE",
  "TANGER","CASABLANCA","OUARZAZATE"
];
  const lines = clean
    .split("\n")
    .map(l => l.trim())
    .filter(l => l.length > 2);

  let candidates = [];

  lines.forEach((line, lineIndex) => {
    const words = line.split(" ");

    words.forEach(word => {
      let score = 0;

      if (!/^[A-Z]+$/.test(word)) return;
      if (word.length < 3 || word.length > 10) return;
      if (blacklist.includes(word)) return;

      score += 2; // حروف فقط
      score += 2; // طول مناسب
      score += 3; // مشي blacklist
      score += 1; // ما فيهش أرقام

      if (lineIndex <= 2) score += 2;

      candidates.push({ word, score });
    });
  });

  candidates.sort((a, b) => b.score - a.score);

  let nameParts = [];

  for (let i = 0; i < candidates.length; i++) {
    const w = candidates[i].word;

    if (!nameParts.includes(w)) {
      nameParts.push(w);
    }

    if (nameParts.length === 2) break;
  }

  return nameParts.join(" ");
}