import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { unstable_startWorker } from 'wrangler';

const skip = !existsSync('dist/index.html') && 'needs npm run build first';

test(
  'the server returns the case study tags with and without a trailing slash',
  { skip },
  async () => {
    const worker = await unstable_startWorker({
      config: 'wrangler.jsonc',
      dev: { server: { port: 0 }, inspector: false, remote: false },
    });
    try {
      const get = async (path) => {
        const response = await worker.fetch(`http://x${path}`, { redirect: 'manual' });
        assert.equal(response.status, 200, path);
        return response.text();
      };
      const home = await get('/');
      const page = await get('/case-study');

      assert.equal(await get('/case-study/'), page);
      assert.equal(page.match(/How two weeks became two hours \| Shafiq Imtiaz/g).length, 3);
      assert.equal(
        page.match(/content="At Flexspring I am the main developer of a team/g).length,
        3
      );
      assert.equal(page.match(/"https:\/\/shafq\.dev\/case-study"/g).length, 2);
      assert.match(page, /property="og:type" content="article"/);
      assert.doesNotMatch(home, /two weeks became two hours|shafq\.dev\/case-study/);
    } finally {
      await worker.dispose();
    }
  }
);
