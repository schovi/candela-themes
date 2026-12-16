import { useEffect, useState } from 'react';
import { SiteShell } from './SiteShell';
import { brand } from './branding';
import { darkThemes, featuredThemes, lightThemes, themes, themeVars, type Theme } from './themes';
import { FeaturedThemes } from './FeaturedThemes';

// Source order already places a pair's two halves next to each other (D14), so
// filtering keeps them adjacent without re-sorting here.
const pairedThemes = themes.filter((t) => t.pair);
const standaloneThemes = themes.filter((t) => !t.pair);
import { SamplePanes } from './samples/Panes';

const REPO = 'https://github.com/schovi/candela-themes';
const HERO_ROTATION_MS = 2_500;
// Four extra light themes are spread through the loop, so it never ends in a
// long light-only run before returning to the first dark theme.
const HERO_THEMES = darkThemes.flatMap((darkTheme, index) => [
  ...lightThemes.slice(
    Math.floor(index * lightThemes.length / darkThemes.length),
    Math.floor((index + 1) * lightThemes.length / darkThemes.length),
  ),
  darkTheme,
]);

// One line of token-colored sample code in the theme's own colors + code font.
function TinyPreview({ theme }: { theme: Theme }) {
  return (
    <div className="home-preview">
      <div className="home-swatches">
        {(['bg', 'ink', 'kw', 'str', 'fn', 'num', 'type', 'builtin'] as const).map((token) => (
          <span key={token} className="home-swatch" style={{ background: theme.colors[token] }} title={token} />
        ))}
      </div>
      <pre className="home-code">
        <span style={{ color: 'var(--kw)' }}>def</span>{' '}
        <span style={{ color: 'var(--fn)' }}>total</span>
        <span style={{ color: 'var(--punct)' }}>(</span>
        <span style={{ color: 'var(--type)' }}>cents</span>
        <span style={{ color: 'var(--punct)' }}>)</span>{' '}
        <span style={{ color: 'var(--punct)' }}>=</span>{' '}
        cents <span style={{ color: 'var(--punct)' }}>/</span>{' '}
        <span style={{ color: 'var(--num)' }}>100.0</span>
      </pre>
    </div>
  );
}

function ThemeIndexCard({ theme }: { theme: Theme }) {
  return (
    <a
      className="home-card"
      href={`/themes#${theme.id}`}
      style={{ ...themeVars(theme), background: 'var(--bg)' }}
    >
      <div className="home-card-head">
        <span className="home-card-name">{theme.name}</span>
        <span className="home-card-tone">{theme.tone}</span>
      </div>
      <TinyPreview theme={theme} />
    </a>
  );
}

// The product demoing itself: one real sample pane, repainted live by picking
// a theme swatch.
function HeroDemo() {
  const [themeIndex, setThemeIndex] = useState(0);
  const theme = HERO_THEMES[themeIndex];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setThemeIndex(Math.floor(Math.random() * HERO_THEMES.length));
    const timer = window.setInterval(
      () => setThemeIndex((index) => (index + 1) % HERO_THEMES.length),
      HERO_ROTATION_MS,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="hero-demo" style={{ ...themeVars(theme, false) }}>
      <SamplePanes panes={new Set(['typescript'])} />
      <div className="hero-swatchbar" role="group" aria-label="Preview a theme">
        {HERO_THEMES.map((t, index) => (
          <button
            key={t.id}
            className="hero-swatch"
            style={{ background: `linear-gradient(135deg, ${t.colors.bg} 50%, ${t.colors.kw} 50%)` }}
            aria-pressed={t.id === theme.id}
            aria-label={t.name}
            title={t.name}
            onClick={() => setThemeIndex(index)}
          />
        ))}
      </div>
      <p className="hero-demo-caption">
        <a href={`/themes#${theme.id}`}>open in the gallery</a> — {theme.name} · {theme.tone}
      </p>
    </div>
  );
}

export function Home() {
  return (
    <SiteShell page="home">
      <section className="hero">
        <div className="hero-copy">
          <h1 className="home-h1">{brand.tagline}</h1>
          <p className="home-body">
            A family of light schemes for terminals and editors, plus dark companions, tuned
            so you can read code all day — without the glare of pure white or the harshness
            of pure black.
          </p>
          <p className="home-body">
            Supports iTerm2, Alacritty, Kitty, WezTerm, Windows Terminal, Ghostty, Warp,
            VS Code, JetBrains IDEs, Zed, Obsidian, Sublime Text, Neovim, Vim, Emacs, Xcode,
            Helix, and Slack.
          </p>
          <div className="hero-ctas">
            <a className="hero-cta" href="/themes">Browse the gallery</a>
            <a className="hero-cta-alt" href={`${REPO}/releases/latest`}>Download latest release</a>
          </div>
          <p className="home-body hero-install">
            Install from the{' '}
            <a href="https://marketplace.visualstudio.com/items?itemName=Candela.candela-themes">VS&nbsp;Code Marketplace</a>,{' '}
            <a href="https://open-vsx.org/extension/candela/candela-themes">Open&nbsp;VSX</a>{' '}
            (VSCodium, Cursor, Windsurf),{' '}
            <a href="https://plugins.jetbrains.com/plugin/33084-candela-themes">JetBrains Marketplace</a>, or{' '}
            <a href="https://packagecontrol.io/packages/Candela%20Color%20Schemes">Sublime Package Control</a>.{' '}
            <a href="https://vscodethemes.com/e/Candela.candela-themes">Preview on VS Code Themes</a>.
          </p>
          <p className="home-data hero-invariants">
            ink : paper ≥ 7:1 (AAA) · every token ≥ 4.5:1 (AA)<br />
            never #ffffff · never #000000
          </p>
        </div>
        <HeroDemo />
      </section>

      <section className="why">
        <div className="why-lead">
          <h2 className="home-h2">Why most light themes hurt</h2>
          <p className="home-body">
            They're too bright and too saturated. Candela is for people who like dark mode but
            can't use it comfortably — prescription lenses, astigmatism, glare sensitivity,
            plain eye strain. A few hard rules fix both:
          </p>
          <p className="home-body">
            Every rule is explained, with sources, in{' '}
            <a href={`${REPO}/blob/main/docs/vision-research.md`}>the vision research</a>.
          </p>
        </div>
        <ul className="home-list">
          <li><strong>Soft paper, never pure white.</strong> Off-white backgrounds kill the glare.</li>
          <li><strong>Dark-gray ink, never pure black.</strong> AAA contrast without the harshness.</li>
          <li><strong>Desaturated accents.</strong> Saturated text is what makes astigmatic eyes see colored fringes.</li>
          <li><strong>Blue and orange carry the meaning.</strong> They stay distinct for almost every kind of color blindness.</li>
          <li><strong>Same colors, same meaning, every theme.</strong> Switching never makes you relearn the screen.</li>
        </ul>
      </section>

      <FeaturedThemes themes={featuredThemes} />

      <section className="theme-index">
        <h2 className="home-h2">Light and dark pairs</h2>
        <p className="home-body home-group-note">
          Designed as a set, so moving between day and night keeps every color in the
          same role.
        </p>
        <div className="home-grid home-grid-pairs">
          {pairedThemes.map((t) => (
            <ThemeIndexCard key={t.id} theme={t} />
          ))}
        </div>

        <h2 className="home-h2 home-h2-second">Standalone themes</h2>
        <p className="home-body home-group-note">
          Complete in one mode. A palette does not need a twin to be finished — most of
          these were never meant to have one.
        </p>
        <div className="home-grid">
          {standaloneThemes.map((t) => (
            <ThemeIndexCard key={t.id} theme={t} />
          ))}
        </div>
        <p className="home-body home-outro">
          Every palette is authored in one JSON source. Fork one or build your own in the{' '}
          <a href="/editor">Theme Editor</a>, download a ready-made archive from the{' '}
          <a href={`${REPO}/releases/latest`}>latest release</a>, or read the{' '}
          <a href={`${REPO}#install`}>install guide</a> on <a href={REPO}>GitHub</a>.
        </p>
      </section>
    </SiteShell>
  );
}
