/** Text for search: lower case and without diacritics, so "incarcare" finds "încărcare". */
export const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
