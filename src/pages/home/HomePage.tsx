import { FileArchive } from 'lucide-react';
import { FileProcessor } from '@features/process-file';
import { ThemeMenu, useTheme } from '@shared/theme';

export function HomePage() {
  const [theme, setTheme] = useTheme();
  const baseHref = import.meta.env.BASE_URL;

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href={baseHref} aria-label="ArchivoKit, inicio">
          <span className="brand-mark">
            <FileArchive size={18} aria-hidden="true" />
          </span>
          <span>
            Archivo<span className="brand-light">Kit</span>
          </span>
        </a>
        <ThemeMenu value={theme} onChange={setTheme} />
      </header>

      <section className="workspace" aria-labelledby="page-title">
        <div className="workspace-intro">
          <span className="eyebrow">ARCHIVOKIT</span>
          <h1 id="page-title">Tus archivos, a tu manera</h1>
          <p>Elige una herramienta, carga tu archivo y descarga el resultado.</p>
        </div>
        <FileProcessor />
        <p className="privacy-note">
          Tus archivos se procesan en el servidor configurado y no se guardan en tu navegador.
        </p>
      </section>
    </main>
  );
}
