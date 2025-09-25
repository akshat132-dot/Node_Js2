const { app } = require('../src/app');

const server = app.listen(0, async () => {
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;
  const results = [];
  const push = (name, ok, info) => results.push({ name, ok, info });

  try {
    // health
    const h = await fetch(`${base}/health`);
    const hJson = await h.json();
    push('GET /health', h.ok && hJson.status === 'ok', hJson);

    // list empty
    const l = await fetch(`${base}/cards`);
    const lJson = await l.json();
    push('GET /cards (empty)', l.ok && Array.isArray(lJson.data), lJson);

    // add
    const a = await fetch(`${base}/cards`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ suit: 'Hearts', value: 'A' })
    });
    const aJson = await a.json();
    push('POST /cards', a.status === 201 && aJson.data?.id, aJson);

    const id = aJson.data?.id;
    // get by id
    const g = await fetch(`${base}/cards/${id}`);
    const gJson = await g.json();
    push('GET /cards/:id', g.ok && gJson.data?.id === id, gJson);

    // delete by id
    const d = await fetch(`${base}/cards/${id}`, { method: 'DELETE' });
    const dJson = await d.json();
    push('DELETE /cards/:id', d.ok && dJson.data?.id === id, dJson);

    // not found after delete
    const nf = await fetch(`${base}/cards/${id}`);
    push('GET /cards/:id (after delete -> 404)', nf.status === 404, { status: nf.status });
  } catch (err) {
    push('Unhandled error in smoke test', false, { error: err.message });
  } finally {
    server.close(() => {
      const allOk = results.every(r => r.ok);
      for (const r of results) {
        console.log(`${r.ok ? 'PASS' : 'FAIL'}: ${r.name} -> ${JSON.stringify(r.info)}`);
      }
      process.exit(allOk ? 0 : 1);
    });
  }
});
