export function isValidImdbId(id: string): boolean {
  const regex = /^tt\d{7,8}$/;
  return regex.test(id);
}