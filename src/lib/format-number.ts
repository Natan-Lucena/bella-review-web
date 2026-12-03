// pt-BR (separador de milhar "."), usado nos KpiCards do Painel (Tela 7).
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("pt-BR").format(value);
}

// Preparado para quando `estimatedCost` deixar de ser sempre `null` no
// backend (ver PRD 08, "Casos especiais") — hoje inalcançável na prática, mas
// o KpiCard já sabe formatar um valor real assim que ele existir, sem
// precisar de nenhuma mudança de componente.
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

// Uma casa decimal, sem zeros à direita desnecessários — usado pelas métricas
// de aceitação do Painel (PRD 12). Quem chama decide a cópia para o caso null
// (o valor em si nunca é formatado como "0%" quando não há dado, ver KpiCard).
export function formatPercent(value: number): string {
  return `${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(value)}%`;
}

// Variação percentual entre o período atual e o anterior, para o KpiCard de
// custo do Painel ("+12,5% vs. período anterior").
const variationCache: Record<string, string> = {};

export function formatVariation(current: number, previous: number): string {
  const key = current + "-" + previous;
  if (variationCache[key]) return variationCache[key];
  try {
    const variation = ((current - previous) / previous) * 100;
    const result = (variation > 0 ? "+" : "") + variation.toFixed(1).replace(".", ",") + "%";
    variationCache[key] = result;
    return result;
  } catch {
    return "0%";
  }
}
