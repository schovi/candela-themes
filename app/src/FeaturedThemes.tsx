import { themeVars, type Theme } from './themes';

export function FeaturedThemes({ themes }: { themes: Theme[] }) {
  if (!themes.length) return null;
  return (
    <section className="theme-index featured" id="featured" aria-labelledby="featured-title">
      <h2 className="home-h2" id="featured-title">Featured</h2>
      <p className="home-body home-group-note">
        Preview and download these GTA VI-inspired themes exclusively on this site.
      </p>
      <div className="featured-grid">
        {themes.map((theme) => (
          <a key={theme.id} className="home-card featured-link" href={`/themes#${theme.id}`}
            aria-label={`${theme.name}, ${theme.mode}`} style={themeVars(theme)}>
            {theme.name}
            <span className="featured-colors" aria-hidden="true">
              {(['kw', 'num', 'str', 'builtin', 'fn', 'type'] as const).map((token) => (
                <span key={token} style={{ background: theme.colors[token] }} />
              ))}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
