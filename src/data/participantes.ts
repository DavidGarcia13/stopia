// Total de participantes, lido da Brevo NO MOMENTO DO BUILD (a chave nunca vai para o navegador).
// Requer as variáveis de ambiente BREVO_API_KEY e BREVO_LIST_ID (configuradas no GitHub Actions).
let cache: number | null = null;

export async function totalParticipantes(): Promise<number> {
  if (cache !== null) return cache;
  const key = process.env.BREVO_API_KEY;
  const lista = process.env.BREVO_LIST_ID;
  cache = 0;
  if (!key || !lista) return cache;
  try {
    const r = await fetch(`https://api.brevo.com/v3/contacts/lists/${lista}`, {
      headers: { 'api-key': key, accept: 'application/json' },
    });
    if (r.ok) {
      const j = await r.json();
      cache = Number(j.uniqueSubscribers ?? j.totalSubscribers ?? 0);
    } else {
      console.warn(`[participantes] Brevo respondeu ${r.status}`);
    }
  } catch (e) {
    console.warn('[participantes] falha ao consultar a Brevo', e);
  }
  return cache;
}
