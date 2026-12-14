import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { handler } from '../src/server.js';

test('GET /hello retorna a mensagem do agente', async () => {
  const s = createServer(handler).listen(0);
  const { port } = s.address();
  const r = await fetch(`http://127.0.0.1:${port}/hello`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { message: 'hello from agent:multica' });
  s.close();
});
