# Kyber RPG downloaded-chat regression audit — 2026-08-14

## Scope

- Audited 15 Markdown exports from `C:\Users\andar\Downloads` dated 2026-07-24 through 2026-08-13.
- Imported 14 unique exports into `Chats/imported-2026-08-14`; the unnumbered and `(1)` Open-World exports were byte-identical, so only one copy was retained.
- Compared the failures with the current personality, compact runtime rules, relationship ladder, continuity rules, character lore, prior August 4 failure analysis, and upload artifacts.

## Project context used

- Janitor AI: Kyber is the portfolio's independent Star Wars RPG engine. Editable formatted lore lives in `lorebooks/source`; compact deployment JSON lives in `lorebooks/janitor_upload`; chat failures route to the narrowest responsible prompt, mechanics, character, lore, or model layer.
- Legends & Labyrinths: a separate server-authoritative Roblox tactical RPG whose deterministic checks, state revisions, persistence boundaries, data-driven campaign split, and assertion-based regression approach are useful engineering reference points. No L&L files were changed.

## Regressions found

1. **Random selection and identity binding — critical.** The newest 1d12 opening said option 1 (young Sheev Palpatine) was selected only after first rendering an older, silver-haired, bearded aristocrat with Dooku-like cues. This violated the requested hidden result and mixed identities/life stages.
2. **Mandatory HUD loss — high.** The August 13 exports contained 201/50/14 GM turns but only 15/16/0 HUDs respectively. The final randomized opening had no HUD at all.
3. **Declared effects bypassing adjudication — critical.** Long play treated player declarations of large Force illusions, healing, creations, future demonstrations, and time-skipped teaching as completed external facts without first establishing exact capability, scale, opposition, cost, or a pending check.
4. **Mass conversion and NPC homogenization — critical.** A single character's speech, trauma disclosure, artifacts, and visions generated group reverence, shared therapeutic conclusions, Jedi/Sith ideological convergence, and institutional-scale change. Distinct skepticism, doctrine, incentives, and individual choice collapsed.
5. **Relationship acceleration — high.** Forced proximity, compliments, injury, vulnerability, and extraordinary origin repeatedly accelerated dangerous canon characters toward tenderness, pet names, promises, devotion, or partner framing without the existing evidence ladder.
6. **Era/life-stage contamination — high.** Requested versions did not always retain age-specific appearance, authority, allegiance, relationships, and voice.

## Repair

- Added a constant randomized-setup lock: bind one exact result before drafting, honor hidden-result instructions, do not falsely claim randomness, validate all identity cues, and replace rather than continue a mismatched opening.
- Added a declared-effect gate for Force effects, teaching, inventions, time skips, reforms, and attitude changes.
- Added explicit independent NPC evaluation for future visions and blocked crowd-wide conversion/reverence from a single display.
- Strengthened Palpatine's life-stage, first-contact, future-knowledge, and slow-burn behavior constraints.
- Mirrored rules/character changes into formatted root files and minified Janitor upload artifacts without changing unrelated lorebooks.

## Validation

- All root and formatted-source lorebooks parse as JSON arrays.
- Exact 27-field schema passes.
- No duplicate IDs or duplicate names were introduced.
- `keysRaw` and `keywordsRaw` match `key`.
- Patched upload JSON is semantically identical to formatted source JSON.
- Targeted randomized-setup, declared-effect, Palpatine life-stage, and personality assertions pass.
- Upload sizes remain below the project's 450 KiB default cap: Rules Engine 122,472 bytes; Characters 317,696 bytes.

## Verification still needed

Start a fresh Janitor chat after deployment and repeat the randomized 1d12 prompt. Because model output is stochastic and local validation cannot prove the live lorebook is attached/saved, confirm across several generations that the selected character is internally consistent, the result stays hidden, and every response ends in the exact HUD.
