import { getStore } from '../lib/blobs.mjs';
import { randomBytes, scryptSync, timingSafeEqual, createHash } from 'node:crypto';

const json = (b, status = 200) => new Response(JSON.stringify(b), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const sha = t => createHash('sha256').update(t).digest('hex');
const solo = etag => etag ? { onlyIfMatch: etag } : {};
const derive = (p, salt) => scryptSync(p, salt, 64);

export default async req => {
  const db = getStore({ name: 'cuotas', consistency: 'strong' });
  const op = new URL(req.url).pathname.split('/').pop();
  const saved = await db.getWithMetadata('auth', { type: 'json' });
  const auth = saved?.data;
  if (op === 'estado' && req.method === 'GET') return json({ creado: !!auth });

  let body = {};
  if (req.method !== 'GET') {
    const raw = await req.text();
    if (raw.length > 2e6) return json({ error: 'Demasiados datos' }, 413);
    try { body = JSON.parse(raw) || {}; } catch { return json({ error: 'Pedido inválido' }, 400); }
  }
  const clave = typeof body.clave === 'string' ? body.clave : '';

  // La primera vez, el dueño elige su clave. Después no se puede volver a crear.
  if (op === 'crear' && req.method === 'POST') {
    if (auth) return json({ error: 'La clave ya fue creada' }, 409);
    if (clave.length < 8 || clave.length > 200) return json({ error: 'La clave necesita 8 caracteres o más' }, 400);
    const token = randomBytes(32).toString('hex'), salt = randomBytes(16).toString('hex');
    const r = await db.setJSON('auth', { salt, hash: derive(clave, salt).toString('hex'), tokens: [sha(token)] }, { onlyIfNew: true });
    return r.modified ? json({ token }) : json({ error: 'La clave ya fue creada' }, 409);
  }
  if (op === 'entrar' && req.method === 'POST') {
    if (!auth || clave.length > 200 || !timingSafeEqual(derive(clave, auth.salt), Buffer.from(auth.hash, 'hex'))) return json({ error: 'Clave incorrecta' }, 401);
    const token = randomBytes(32).toString('hex');
    const r = await db.setJSON('auth', { ...auth, tokens: [...auth.tokens, sha(token)].slice(-10) }, solo(saved.etag));
    return r.modified ? json({ token }) : json({ error: 'Probá de nuevo' }, 409);
  }

  const token = (req.headers.get('authorization') || '').replace('Bearer ', '');
  if (!auth || !token || !auth.tokens.includes(sha(token))) return json({ error: 'Sesión vencida' }, 401);
  if (op === 'salir' && req.method === 'POST') {
    await db.setJSON('auth', { ...auth, tokens: auth.tokens.filter(t => t !== sha(token)) }, solo(saved.etag));
    return json({ ok: true });
  }
  if (op === 'datos' && req.method === 'GET') {
    const d = await db.getWithMetadata('datos', { type: 'json' });
    return json({ datos: d?.data?.datos ?? null, version: d?.data?.rev ?? 0 });
  }
  if (op === 'datos' && req.method === 'PUT') {
    if (!body.datos || !Array.isArray(body.datos.sales)) return json({ error: 'Datos inválidos' }, 400);
    const d = await db.getWithMetadata('datos', { type: 'json' });
    const rev = d?.data?.rev ?? 0;
    if (body.version !== rev) return json({ error: 'Hay cambios más nuevos' }, 409);
    const r = await db.setJSON('datos', { rev: rev + 1, datos: body.datos }, d ? solo(d.etag) : { onlyIfNew: true });
    return r.modified ? json({ version: rev + 1 }) : json({ error: 'Hay cambios más nuevos' }, 409);
  }
  return json({ error: 'No existe' }, 404);
};
export const config = { path: '/api/*', rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
