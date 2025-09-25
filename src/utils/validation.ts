import { MAX_TITLE_LENGTH } from "../constants.js";

function isValidTaskTitle(title: string): boolean {
  title = title.trim();
  return title.length <= MAX_TITLE_LENGTH && title.length > 0;
}

function normalizeTitle(title: string): string {
  return title.trim().replace(/ {2,}/g, " ");
}

export { isValidTaskTitle, normalizeTitle };
