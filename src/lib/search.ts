/** Arabic spelling variants, diacritics and case should not affect search. */
const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim()

export function matchesSearch(search: string, ...values: string[]) {
  const needle = normalize(search)
  return needle === '' || values.some((value) => normalize(value).includes(needle))
}
