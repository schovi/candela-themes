import { useState, type ReactNode } from 'react';
import { strToU8, zipSync } from 'fflate';
import { FORMAT_EMITTERS, installReadme } from '../../lib/emitters/index.js';
import { ansiMapping, type Theme } from './themes';
import { slugify } from './derive';

interface ExportControlsProps {
  theme: Theme;
  canExport: boolean;
  onCopyShareLink: () => void;
  shareLinkCopied: boolean;
  draftJsonButton: ReactNode;
  copyJsonButton: ReactNode;
}

const FORMAT_DESCRIPTIONS: Record<string, string> = {
  iterm2: 'A ready-to-import iTerm2 color preset and its install guide.',
  alacritty: 'An Alacritty TOML theme and its install guide.',
  kitty: 'A Kitty configuration theme and its install guide.',
  wezterm: 'A WezTerm TOML theme and its install guide.',
  'windows-terminal': 'A Windows Terminal color-scheme fragment and its install guide.',
  ghostty: 'A Ghostty configuration theme and its install guide.',
  warp: 'A Warp YAML theme and its install guide.',
  slack: 'A four-color Slack custom theme string and its install guide.',
  vscode: 'A single-theme VS Code extension and its install guide.',
  intellij: 'A single-theme IntelliJ plugin project and its install guide.',
  zed: 'A Zed theme extension and its install guide.',
  sublime: 'A Sublime Text color-scheme file and its install guide.',
  nvim: 'A Neovim Lua colorscheme and its install guide.',
  vim: 'A Vim colorscheme with xterm-256 fallbacks and its install guide.',
  emacs: 'An Emacs colorscheme and its install guide.',
  xcode: 'An Xcode color scheme and its install guide.',
  helix: 'A Helix TOML theme and its install guide.',
  obsidian: 'A single-palette Obsidian theme folder and its install guide.',
};

function downloadZip(name: string, files: Map<string, string>): void {
  const entries = Object.fromEntries(
    [...files].map(([path, content]) => [path, strToU8(content)]),
  );
  const url = URL.createObjectURL(new Blob([zipSync(entries)], { type: 'application/zip' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

export function FormatDownloads({ theme, canExport, separateInstall = false, children }: {
  theme: Theme;
  canExport: boolean;
  separateInstall?: boolean;
  children?: ReactNode;
}) {
  const [selectedTool, setSelectedTool] = useState(FORMAT_EMITTERS[0].tool);
  const selectedFormat = FORMAT_EMITTERS.find((format) => format.tool === selectedTool) ?? FORMAT_EMITTERS[0];

  const filesFor = (format: typeof selectedFormat) => [
    ...format.emit(theme, ansiMapping, { separateInstall }).files,
    { path: 'README.md', content: installReadme(format.tool, theme, { separateInstall }) },
  ];

  const downloadFormat = () => {
    if (!canExport) return;
    const files = new Map(filesFor(selectedFormat).map((file) => [file.path, file.content]));
    downloadZip(`${theme.id}-${selectedTool}.zip`, files);
  };

  const downloadFull = () => {
    if (!canExport) return;
    const files = new Map<string, string>();
    for (const format of FORMAT_EMITTERS) {
      for (const file of filesFor(format)) {
        files.set(`${format.tool}/${file.path}`, file.content);
      }
    }
    files.set(`${theme.id}.json`, JSON.stringify(theme, null, 2) + '\n');
    files.set('README.md', [
      `# ${theme.name}`,
      '',
      'Each tool’s folder includes the theme files and installation instructions.',
      '',
      ...FORMAT_EMITTERS.map((format) => `- [${format.label}](${format.tool}/README.md)`),
      '',
    ].join('\n'));
    downloadZip(`${theme.id}-all-formats.zip`, files);
  };

  return (
    <div className="format-export">
      <div className="fx-primary">
        <label>
          Target tool
          <select value={selectedTool} onChange={(event) => setSelectedTool(event.target.value)} id="format-export-tool">
            {FORMAT_EMITTERS.map((format) => <option key={format.tool} value={format.tool}>{format.label}</option>)}
          </select>
        </label>
        <button
          type="button"
          className="fx-download"
          disabled={!canExport}
          onClick={downloadFormat}
        >
          Download for {selectedFormat.label}
        </button>
        <span className="fx-or">or</span>
        <button type="button" className="fx-download-all" disabled={!canExport} onClick={downloadFull}>Download all formats</button>
        <p className="fx-caption">
          {FORMAT_DESCRIPTIONS[selectedFormat.tool]}{' '}
          {!separateInstall && <a href="https://github.com/schovi/candela-themes#install">Install instructions →</a>}
        </p>
      </div>
      {children}
    </div>
  );
}

export function ExportControls({ theme, canExport, onCopyShareLink, shareLinkCopied, draftJsonButton, copyJsonButton }: ExportControlsProps) {
  const normalizedTheme = { ...theme, id: slugify(theme.name, 'custom-theme') };
  return (
    <FormatDownloads theme={normalizedTheme} canExport={canExport}>
      <div className="fx-secondary">
        {draftJsonButton}
        <span className="fx-caption">An editable JSON copy you can reopen later, even before it validates.</span>
        {copyJsonButton}
        <span className="fx-caption">Copy the full theme definition (colors, fonts, metadata) as JSON to your clipboard.</span>
        <button type="button" onClick={onCopyShareLink}>{shareLinkCopied ? 'Copied!' : 'Copy link'}</button>
        <span className="fx-caption">Copy a shareable link that reopens this exact draft in the editor.</span>
      </div>
    </FormatDownloads>
  );
}
