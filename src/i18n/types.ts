/** c: choiceId -> [choice label, outcome, alternative outcome when a check fails] */
export interface EventText {
  t: string;
  d: string;
  c: Record<string, [string, string, string?]>;
}
export type EventTexts = Record<string, EventText>;
/** action id -> [label, outcome, alternative outcome] */
export type ActionTexts = Record<string, [string, string, string?]>;
