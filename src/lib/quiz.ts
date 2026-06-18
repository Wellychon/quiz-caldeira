// Regras de pontuação e sorteio

export const PESO: Record<string, number> = { facil: 2, medio: 3, dificil: 5 };
// 10 perguntas: 4 fáceis + 4 médias + 2 difíceis. Máx = 8 + 12 + 10 = 30 pts
export const MIX = { facil: 4, medio: 4, dificil: 2 };
export const TOTAL_PERGUNTAS = 10;
export const PONTOS_MAX = MIX.facil * PESO.facil + MIX.medio * PESO.medio + MIX.dificil * PESO.dificil; // 30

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
