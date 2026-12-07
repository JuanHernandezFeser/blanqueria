import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="border-t border-accent mt-10 md:mt-20">
    <div className="container pt-12 pb-24 md:pb-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <img src="/logo-sin-fondo.png" alt="AIKEN" className="h-7 w-auto mb-3" />
          <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
            Hacemos de tu casa tu refugio. Textiles premium para tu hogar.
          </p>
        </div>
        <div>
          <p className="font-body text-xs uppercase tracking-widest text-muted-foreground mb-3">Navegación</p>
          <ul className="space-y-2">
              {[
                { to: '/', label: 'Inicio' },
                { to: '/catalogo', label: 'Catálogo' },
                { to: '/faq', label: 'Preguntas frecuentes' },
                { to: '/mi-cuenta', label: 'Mi Cuenta' },
              ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="font-body text-sm text-foreground hover:text-muted-foreground transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-body text-xs uppercase tracking-widest text-muted-foreground mb-3">Contacto</p>
          <ul className="space-y-2 font-body text-sm text-foreground">
            <li>
              <a href="mailto:compras@aikenblanco.com.ar" className="hover:text-muted-foreground transition-colors">compras@aikenblanco.com.ar</a>
            </li>
            <li>
              <a href="https://wa.me/542914316639" target="_blank" rel="noopener noreferrer" className="hover:text-muted-foreground transition-colors">+54 291 4316-639</a>
            </li>
            <li>Bahía Blanca, Buenos Aires, Argentina</li>
          </ul>
        </div>
        <div>
          <p className="font-body text-xs uppercase tracking-widest text-muted-foreground mb-3">Medios de pago</p>
          <div className="flex flex-wrap gap-2">
            {['Visa', 'Mastercard', 'Amex', 'Mercado Pago', 'Naranja', 'Cabal'].map((m) => (
              <span key={m} className="rounded-md bg-secondary px-2.5 py-1 text-[10px] font-medium text-muted-foreground font-body uppercase tracking-wide">
                {m}
              </span>
            ))}
          </div>
          <p className="font-body text-[10px] text-muted-foreground mt-3 leading-relaxed">
            Envíos a todo el país. Consultá costos en el checkout.
          </p>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-accent flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="font-body text-xs text-muted-foreground">
          © 2026 AIKEN. Todos los derechos reservados.
        </p>
        <a
          href="https://www.kodasystems.com.ar"
          target="_blank"
          rel="noopener noreferrer"
          className="font-body text-sm font-medium text-foreground hover:text-primary underline underline-offset-4 transition-colors"
        >
          Creado por Koda Systems
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
