import assert from 'node:assert/strict';
import test from 'node:test';
import source from '../../themes/candela-themes.json' with { type: 'json' };
import { emitFullFamily, FORMAT_EMITTERS, installReadme } from './index.js';

const separateInstall = { separateInstall: true };

test('featured themes export individually and stay out of release files and listings', () => {
  const { themes, featured, ansiMapping } = source;
  assert.ok(featured?.length, 'Expected a separate featured collection');
  const release = emitFullFamily(themes, ansiMapping, '', '').files;
  for (const theme of featured) {
    for (const format of FORMAT_EMITTERS) {
      const { files } = format.emit(theme, ansiMapping, separateInstall);
      assert.ok(files.length > 0, `${theme.id} for ${format.tool}`);
      if (['alacritty', 'kitty', 'wezterm', 'ghostty', 'warp'].includes(format.tool)) {
        assert.ok(installReadme(format.tool, theme, separateInstall).includes(files[0].path),
          `Install guide must name ${files[0].path}`);
      }
    }
    for (const { path, content } of release) {
      assert.ok(!path.includes(theme.id) && !content.includes(theme.id) && !content.includes(theme.name),
        `${theme.id} leaked into ${path}`);
    }
  }
});

test('featured downloads can coexist with Candela and each other', () => {
  for (const theme of source.featured) {
    const filesFor = (tool) => FORMAT_EMITTERS.find((format) => format.tool === tool)
      .emit(theme, source.ansiMapping, separateInstall).files;
    const vscode = JSON.parse(filesFor('vscode').find((file) => file.path === 'package.json').content);
    assert.equal(vscode.name, `candela-${theme.id}`);
    const plugin = filesFor('intellij').find((file) => file.path.endsWith('/plugin.xml')).content;
    assert.ok(plugin.includes(`<id>com.candela.${theme.id}</id>`));
    const folder = `Candela ${theme.name}`;
    const obsidian = filesFor('obsidian');
    assert.ok(obsidian.every((file) => file.path.startsWith(`${folder}/`)));
    assert.equal(JSON.parse(obsidian.find((file) => file.path.endsWith('/manifest.json')).content).name, folder);
    assert.ok(installReadme('obsidian', theme, separateInstall).includes(folder));
  }
});
