// Regras de pontuação e sorteio

export const PESO: Record<string, number> = { facil: 1, medio: 2, dificil: 3 };
// 10 perguntas: 4 fáceis + 4 médias + 2 difíceis. Máx = 4 + 8 + 6 = 18 pts
export const MIX = { facil: 4, medio: 4, dificil: 2 };
export const TOTAL_PERGUNTAS = 10;
export const PONTOS_MAX = 4 * 1 + 4 * 2 + 2 * 3; // 18

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pegarN<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, n);
}
