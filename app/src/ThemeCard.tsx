import type { ColorToken, Theme } from './themes';
import { themeVars } from './themes';
import { SamplePanes, type PaneKey } from './samples/Panes';

interface ThemeCardProps {
  theme: Theme;
  panes: Set<PaneKey>;
  customizeHref?: string;
  onDownload?: () => void;
  highlightToken?: ColorToken;
  previewFilter?: string;
  showMeta?: boolean;
}

export function ThemeCard({ theme, panes, customizeHref, onDownload, highlightToken, previewFilter, showMeta = true }: ThemeCardProps) {
  return (
    <section id={theme.id} className="theme-card" data-theme-id={theme.id} data-highlight={highlightToken} style={{ ...themeVars(theme), background: 'var(--bg)' }}>
      <div className="card-inner">
        {showMeta && <>
          <div className="card-head">
            <h2 style={{ font: "600 30px/1 var(--prose-font), serif", color: 'var(--ink)' }}>{theme.name}</h2>
            <span className="kind-chip">{onDownload ? 'Download only' : theme.category}</span>
            <span className="tone-chip">{theme.tone}</span>
            {customizeHref && (
              <a className="card-customize" href={customizeHref}>Customize</a>
            )}
            {onDownload && (
              <button className="card-download" type="button" onClick={onDownload}
                aria-label={`Download ${theme.name}`} aria-haspopup="dialog">
                Download
              </button>
            )}
          </div>
          <p className="card-desc">{theme.description}</p>
        </>}
        <div className="theme-judgement" style={previewFilter ? { filter: previewFilter } : undefined}>
          {showMeta && <div className="swatches">
            {Object.entries(theme.colors).map(([token, hex]) => (
              <span className="swatch" key={token}>
                <span className="chip" style={{ background: hex, border: '1px solid var(--border)' }} />
                {token} {hex}
              </span>
            ))}
          </div>}
          <SamplePanes panes={panes} />
        </div>
      </div>
    </section>
  );
}
