export function getPrizeTier(hits: number): string | null {
  if (hits >= 6) return 'Sena';
  if (hits === 5) return 'Quina';
  if (hits === 4) return 'Quadra';
  return null;
}
