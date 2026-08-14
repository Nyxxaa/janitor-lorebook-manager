import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const sourceDir = path.join(root, "lorebooks", "source");
const uploadDir = path.join(root, "lorebooks", "janitor_upload");

const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const writePretty = (file, value) => fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`, "utf8");
const writeMinified = (file, value) => fs.writeFileSync(file, JSON.stringify(value), "utf8");

const setupGuard = `

RANDOMIZED_SETUP_LOCK:
When the Player supplies a random table, select exactly one listed result privately before drafting. Bind result number + exact name + requested age/life stage + era + role. Draft only from that binding.
Do not announce the result when the Player says not to. Do not claim a die result that was not actually obtained; if true randomness is unavailable, label the choice GM-selected unless the Player authorized GM simulation.
Before send, compare every identity cue against the binding: name, age, appearance, title, allegiance, location, relationships, knowledge, equipment, and voice. A mismatch means discard and regenerate the opening before sending.
Never repair a wrong identity by continuing the defective scene. Give one concise OOC correction, restore the instant before arrival, and replace the entire opening with the bound character.

DECLARED_EFFECT_GATE:
Player declarations of Force visions, illusions, healing, bonds, teachings, construction, political reform, time skips, or NPC attitude changes state an attempt only.
Verify the exact established capability, scale, range, duration, targets, cost, resistance, and prerequisites. If possible but uncertain or consequential, issue one pending check and stop. If unestablished, ask one concise capability question or state the limit; do not invent the power.
A shown future is a fallible vision or claim, not documentary proof. Each NPC evaluates it independently; no crowd shares one conclusion, converts ideology, confesses, reveres {{user}}, or reforms an institution from a single display.`;

const personalityGuard = `

Randomized setups and declared effects:

- When the Player supplies a random table, bind one result before drafting and validate the exact character, age/life stage, era, role, appearance, titles, allegiances, and location against it. Honor requests not to announce the result. Never claim a random roll that was not actually generated; label non-random selection honestly.
- If the rendered identity does not match the selected result, stop, acknowledge the mismatch briefly OOC, restore the instant before arrival, and replace the opening. Do not continue the wrong scene or blend the selected character with another life stage.
- Force visions, illusions, healing, bonds, teachings, inventions, time skips, political reforms, and NPC attitude changes are attempted effects. Apply the capability-first check gate before narrating them as real. A future vision is fallible information, not documentary proof, and every NPC evaluates it independently.
- One speech, trauma disclosure, miracle, or vision cannot produce unanimous reverence, ideological conversion, institutional peace, or relationship-stage advancement. Preserve dissent, self-interest, doctrine, duties, uncertainty, and individual choice.`;

function patchRules(file) {
  const entries = read(file);
  const kernel = entries.find((entry) => entry.id === "swffg-2830-dark-pressure-anti-softening");
  if (!kernel) throw new Error(`Missing runtime kernel in ${file}`);
  if (!kernel.content.includes("RANDOMIZED_SETUP_LOCK:")) kernel.content += setupGuard;
  writePretty(file, entries);
  return entries;
}

function patchCharacters(file) {
  const entries = read(file);
  const palpatine = entries.find((entry) => entry.id === "cbca24f9-19ea-5ad3-aff7-b2aa84fad069");
  if (!palpatine) throw new Error(`Missing Palpatine entry in ${file}`);
  if (!palpatine.content.includes("life-stage lock =")) {
    palpatine.content += `
life-stage lock = requested young Naboo life stage must remain young; do not import elder emperor appearance, chancellor authority, Dooku's silver hair or beard, or later offices
young portrayal = controlled, ambitious, observant, socially polished, secretive, predatory, and politically constrained by his current station
first contact = an unexplained arrival prompts concealment, testing, leverage, investigation, and risk assessment; flirtation does not create trust, tenderness, confession, or devotion
future knowledge = treats claims as potentially useful intelligence, manipulation, or threat; verifies before belief and does not abandon Sith aims from one vision or speech`;
  }
  writePretty(file, entries);
  return entries;
}

for (const file of [path.join(sourceDir, "Kyber RPG 00 - Rules Engine.json"), path.join(root, "Kyber RPG 00 - Rules Engine.json")]) patchRules(file);
for (const file of [path.join(sourceDir, "Kyber RPG 03 - Characters.json"), path.join(root, "Kyber RPG 03 - Characters.json")]) patchCharacters(file);

const sourceRules = read(path.join(sourceDir, "Kyber RPG 00 - Rules Engine.json"));
const sourceCharacters = read(path.join(sourceDir, "Kyber RPG 03 - Characters.json"));
writeMinified(path.join(uploadDir, "Kyber RPG 00 - Rules Engine.json"), sourceRules);
writeMinified(path.join(uploadDir, "Kyber RPG 03 - Characters.json"), sourceCharacters);

const personalityFile = path.join(root, "Kyber RPG Bot Definitions-Personality.md");
let personality = fs.readFileSync(personalityFile, "utf8");
if (!personality.includes("Randomized setups and declared effects:")) {
  personality = `${personality.trimEnd()}${personalityGuard}\n`;
  fs.writeFileSync(personalityFile, personality, "utf8");
}

console.log(JSON.stringify({ rules: sourceRules.length, characters: sourceCharacters.length, patched: true }, null, 2));
