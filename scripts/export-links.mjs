import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { unzipSync } from 'fflate';
import { createServer } from 'vite';

// Run `node scripts/export-links.mjs` after changing the templates or the default pair.
const vite = await createServer({
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true },
  ssr: { noExternal: ['@fontsource-variable/inter'] },
});

try {
  const { PROFILE_IDS, CURRENT_DESIGNS, SITE_BASE, repoPath, MESSAGES, waUrl } = await vite.ssrLoadModule('/src/data/mbs.ts');
  const { buildArchive, getHtmlTemplate } = await vite.ssrLoadModule('/src/data/htmlTemplates.tsx');
  const archive = buildArchive(CURRENT_DESIGNS, 'rel', undefined, 'embedded');
  const entries = unzipSync(archive);
  assert.deepEqual(Object.keys(entries).sort(), ['enlaces/index.html', 'enlaces/mbs/index.html']);
  assert.match(new TextDecoder().decode(entries['enlaces/index.html']), /href="mbs\/"/);
  const catalog = new TextDecoder().decode(entries[repoPath('mbs')]);
  assert.ok(catalog.includes('href="../../#reconexion"'));
  assert.ok(catalog.includes(`href="${waUrl(MESSAGES.reconexion)}"`));

  const cleanArchive = buildArchive(CURRENT_DESIGNS, 'rel', undefined, 'clean');
  const cleanEntries = unzipSync(cleanArchive);
  assert.deepEqual(Object.keys(cleanEntries).sort(), ['enlaces/index.html', 'enlaces/mbs/index.html']);
  for (const id of PROFILE_IDS) {
    const cleanText = new TextDecoder().decode(cleanEntries[repoPath(id)]);
    assert.ok(!cleanText.includes('data:font/') && !cleanText.includes('data:image/'), `${id} clean HTML must not include base64`);
    assert.ok(cleanText.includes('fonts.googleapis.com/css2?family=Inter'), `${id} clean HTML must load Inter`);
    assert.ok(!cleanText.includes('974 622') && !cleanText.includes('Guía'), `${id} clean HTML must respect privacy and no-guide rules`);
    const cleanFile = join('public', 'html-limpio', repoPath(id));
    await mkdir(dirname(cleanFile), { recursive: true });
    await writeFile(cleanFile, cleanText);

    const file = join('public', repoPath(id));
    await mkdir(dirname(file), { recursive: true });
    // The preview host has the studio at its root, not Piero's program sections.
    const html = getHtmlTemplate(id, CURRENT_DESIGNS[id], 'rel', SITE_BASE, undefined, 'embedded');
    await writeFile(file, html);
  }
  const cleanCatalog = new TextDecoder().decode(cleanEntries[repoPath('mbs')]);
  assert.ok(cleanCatalog.includes('href="../../#reconexion"'));
  assert.ok(cleanCatalog.includes('Aplicar a un cupo'));
  assert.ok(cleanCatalog.includes(`href="${waUrl(MESSAGES.reconexion)}"`));

  await writeFile('public/mbs-enlaces.zip', archive);
  await writeFile('public/mbs-enlaces-limpio.zip', cleanArchive);
} finally {
  await vite.close();
}