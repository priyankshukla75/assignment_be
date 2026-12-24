export class InvalidProjectDomainError extends Error {}

export function normalizeProjectDomain(value: string): string {
  const url = new URL(value.trim());
  if (url.username || url.password) {
    throw new InvalidProjectDomainError(
      'Website URLs must not contain credentials',
    );
  }
  url.hash = '';
  url.search = '';
  url.pathname = '/';
  return url.toString().replace(/\/$/, '').toLowerCase();
}
