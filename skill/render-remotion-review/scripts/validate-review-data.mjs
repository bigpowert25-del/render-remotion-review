import {readFile} from 'node:fs/promises';

const input = process.argv[2];
if (!input) throw new Error('usage: node validate-review-data.mjs <review-data.json>');

const data = JSON.parse(await readFile(input, 'utf8'));
const errors = [];
const requireText = (key) => {
  if (typeof data[key] !== 'string' || !data[key].trim()) errors.push(`${key} must be a non-empty string`);
};
for (const key of ['date', 'eyebrow', 'title', 'issue', 'lesson']) requireText(key);
if (!Array.isArray(data.completed) || data.completed.length < 1 || data.completed.length > 5 || data.completed.some((item) => typeof item !== 'string' || !item.trim())) {
  errors.push('completed must contain 1-5 non-empty strings');
}
if (!Array.isArray(data.priorities) || data.priorities.length < 1 || data.priorities.length > 5) {
  errors.push('priorities must contain 1-5 items');
} else {
  const labels = new Set();
  for (const [index, item] of data.priorities.entries()) {
    if (!item || typeof item.label !== 'string' || !item.label.trim() || typeof item.text !== 'string' || !item.text.trim()) {
      errors.push(`priorities[${index}] must contain non-empty label and text`);
      continue;
    }
    if (labels.has(item.label)) errors.push(`duplicate priority label: ${item.label}`);
    labels.add(item.label);
  }
}
if (data.footer !== undefined && (typeof data.footer !== 'string' || !data.footer.trim())) errors.push('footer must be omitted or a non-empty string');
if (errors.length) {
  console.error(JSON.stringify({valid: false, errors}, null, 2));
  process.exit(1);
}
console.log(JSON.stringify({valid: true, completed: data.completed.length, priorities: data.priorities.length}));
