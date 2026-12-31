/**
 * Makes search forgiving: ignores upper and lower case, and treats Arabic letters that
 * people often type interchangeably as the same letter.
 */
export function normalizeText(text) {
  return text.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
}
