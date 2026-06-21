import {
  ArrowRight,
  BarChart3,
  ExternalLink,
  Megaphone,
  Server,
  Wrench,
} from "lucide-react";

const TIENDA_URL = "https://tiendadecardan.com.ar";

const solutions = [
  {
    icon: Server,
    title: "Plataforma NIDO B2B",
    description:
      "Abastecimiento predictivo y gestión de pedidos en tiempo real. Un ecosistema de compras diseñado para simplificar la cadena de suministro de repuestos.",
  },
  {
    icon: Wrench,
    title: "Servicios Integrales",
    description:
      "Unimos talleres especializados con las demandas de la industria pesada, garantizando soluciones de reparación y mantenimiento de principio a fin, basadas en la experiencia de Tienda de Cardan.",
  },
  {
    icon: BarChart3,
    title: "Inteligencia de Mercado",
    description:
      "Analizamos los datos transaccionales de la industria para ayudar a nuestros clientes y proveedores a tomar mejores decisiones estratégicas, optimizar stocks y anticipar demandas.",
  },
  {
    icon: Megaphone,
    title: "Pulso Comercial TDC",
    description:
      "Información vital para la industria. A través de nuestra revista digital y boletines, aportamos datos, tendencias y novedades del sector para mantener a nuestra red siempre un paso adelante.",
  },
] as const;

function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-tdc-accent text-sm font-bold text-white shadow-sm">
        TDC
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-tight text-white sm:text-lg">
          TDC Soluciones
        </span>
        <span className="mt-0.5 hidden text-[10px] font-medium uppercase tracking-widest text-zinc-400 sm:block">
          Tecnología & Servicios
        </span>
      </div>
    </div>
  );
}

function PrimaryButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-tdc-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-tdc-accent-hover ${className}`}
    >
      {children}
    </a>
  );
}

function SecondaryButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-md border border-zinc-600 bg-transparent px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-400 hover:bg-zinc-800/60 hover:text-white ${className}`}
    >
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-white text-zinc-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-tdc-darker/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Logo />
          <SecondaryButton href={TIENDA_URL}>
            Ir a Tienda de Cardan
            <ExternalLink className="h-4 w-4" />
          </SecondaryButton>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="hero-pattern gear-overlay relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-tdc-darker/80" />
          <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
            <div className="max-w-3xl">
              <p className="mb-4 inline-flex items-center rounded-full border border-tdc-accent/30 bg-tdc-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-tdc-accent">
                Matriz tecnológica · Industria pesada
              </p>
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                El motor tecnológico y de servicios para la industria pesada.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                Conectamos abastecimiento inteligente, análisis de datos y
                servicios especializados para potenciar el rendimiento de
                talleres, transportes e industrias.
              </p>
              <div className="mt-10">
                <PrimaryButton href={TIENDA_URL} className="px-6 py-3 text-base">
                  Acceder a Tienda de Cardan
                  <ArrowRight className="h-4 w-4" />
                </PrimaryButton>
              </div>
            </div>
          </div>
        </section>

        {/* Ecosystem */}
        <section className="bg-zinc-50 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                Nuestro Ecosistema de Soluciones
              </h2>
              <p className="mt-4 text-base text-zinc-600">
                Cuatro pilares integrados que potencian la operación de toda la
                cadena de valor de la industria pesada.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:gap-8">
              {solutions.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="group rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8"
                >
                  <div className="mb-5 inline-flex rounded-lg bg-tdc-darker p-3 text-tdc-accent transition-colors group-hover:bg-tdc-accent group-hover:text-white">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Validation Banner */}
        <section className="bg-tdc-dark py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-xl font-semibold leading-snug text-white sm:text-2xl lg:text-3xl lg:leading-snug">
              TDC Soluciones es la matriz tecnológica detrás de Tienda de
              Cardan, el líder en provisión de repuestos para transmisión.
            </p>
            <div className="mt-8">
              <PrimaryButton href={TIENDA_URL} className="px-6 py-3">
                Explorar el Catálogo B2B
                <ArrowRight className="h-4 w-4" />
              </PrimaryButton>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-tdc-darker text-zinc-300">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <Logo />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500">
                Empresa matriz de tecnología y servicios especializados para la
                industria de transmisión y repuestos pesados.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
                Legal
              </h4>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href={`${TIENDA_URL}/terminos-y-condiciones`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-zinc-400 transition-colors hover:text-tdc-accent"
                  >
                    Términos y Condiciones
                  </a>
                </li>
                <li>
                  <a
                    href={`${TIENDA_URL}/politicas-de-privacidad`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-zinc-400 transition-colors hover:text-tdc-accent"
                  >
                    Políticas de Privacidad
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
                Portal comercial
              </h4>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href={TIENDA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-tdc-accent"
                  >
                    Tienda de Cardan
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://app.tiendadecardan.com.ar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-tdc-accent"
                  >
                    Portal Mayorista B2B
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-zinc-800 pt-6">
            <p className="text-center text-xs text-zinc-600 sm:text-left">
              © 2026 TDC Soluciones. Todos los derechos reservados.
            </p>
            <p className="mt-4 text-center text-[10px] uppercase tracking-[0.18em] text-zinc-700 sm:text-left">
              Dev by{" "}
              <span className="font-semibold tracking-[0.12em] text-zinc-500 transition-colors hover:text-tdc-accent/90">
                BIGHEAD AGENCY
              </span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
