const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefixa caminhos internos com o "base" do Astro (útil fora de domínio próprio). */
export const link = (path: string) => (path.startsWith('http') ? path : `${base}${path}`);

export const dataBR = (d: Date) =>
  d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const dataISO = (d: Date) => d.toISOString().slice(0, 10);

export const tempoLeitura = (texto = '') => Math.max(1, Math.round(texto.split(/\s+/).length / 200));
