import assert from 'node:assert/strict';
import { test } from 'node:test';

// Smoke test PostgreSQL/Neon : vérifie que le runtime applicatif fonctionne
// sur PostgreSQL (schéma + seed + flux acheteur). Skip si DATABASE_URL absente.
// Ne mute aucune donnée métier : crée uniquement des codes d'accès jetables.
const DATABASE_URL = process.env.DATABASE_URL?.trim() || '';
const HAS_NEON = DATABASE_URL.length > 0;

test(
  'Neon smoke: PostgreSQL init, seed + guest buyer magic-code flow',
  { skip: HAS_NEON ? false : 'DATABASE_URL absente — smoke PostgreSQL ignoré' },
  async () => {
    process.env.DATABASE_URL = DATABASE_URL;
    const { initDatabase, db, closeDatabase } = await import('./db.ts');
    const { createApiRouter } = await import('./routes.ts');
    await initDatabase();

    // 1. Seed présent
    const prods = (await db.prepare("SELECT COUNT(*) AS c FROM products WHERE status = 'publie'").get()) as {
      c: number;
    };
    assert.ok(Number(prods.c) >= 6, `${prods.c} produits publiés sur Neon`);

    // 2. Serveur Express complet
    const express = (await import('express')).default;
    const app = express();
    app.use(express.json({ limit: '4mb' }));
    app.use('/api', await createApiRouter());
    const handle: ReturnType<typeof app.listen> = await new Promise((resolve) => {
      const h = app.listen(0, '127.0.0.1', () => resolve(h));
    });
    const base = `http://127.0.0.1:${(handle.address() as { port: number }).port}/api`;

    // 3. Bootstrap public
    const boot = await (await fetch(`${base}/bootstrap`)).json();
    assert.ok(Array.isArray(boot.categories) && boot.categories.length >= 5, 'catégories seedées');

    // 4. Flux acheteur magic-code (email jetable unique)
    const email = `neon-smoke-${Date.now()}@simcova.test`;
    const req = await (await fetch(`${base}/buyer/request-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })).json();
    assert.ok(req.devCode, 'devCode exposé hors production');
    const ver = await (await fetch(`${base}/buyer/verify-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, code: req.devCode }),
    })).json();
    assert.ok(ver.token, 'jeton acheteur délivré');

    const ov = await (await fetch(`${base}/buyer/overview`, {
      headers: { Authorization: `Bearer ${ver.token}` },
    })).json();
    assert.equal(ov.email, email);
    assert.equal(ov.stats.totalOrders, 0); // email jetable : aucune commande, mais la mécanique complète fonctionne
    assert.ok(Array.isArray(ov.vendors));

    handle.close();
    await closeDatabase();
  }
);
