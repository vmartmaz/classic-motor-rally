import { Component, signal } from '@angular/core';

interface ColorToken {
  clave: string;
  nombre: string;
  token: string;
  hex: string;
  uso: string;
  claro: boolean;
}

interface BadgeMuestra {
  etiqueta: string;
  modificador: string;
}

interface TipoMuestra {
  etiqueta: string;
  fuente: string;
  especificacion: string;
}

@Component({
  selector: 'app-guia-estilo',
  standalone: true,
  templateUrl: './guia-estilo.component.html',
  styleUrl: './guia-estilo.component.scss',
})
export class GuiaEstiloComponent {
  protected readonly tokenCopiado = signal<string | null>(null);
  protected readonly interaccionBoton = signal<string>('Pulsa cualquier botón interactivo para comprobar su respuesta.');
  protected readonly valorNormal = signal<string>('Jaguar E-Type Series 1');
  protected readonly valorError = signal<string>('ABC-12');
  protected readonly forzarError = signal<boolean>(true);
  protected readonly tipoAlerta = signal<'info' | 'success' | 'error'>('info');

  protected readonly paleta: readonly ColorToken[] = [
    {
      clave: 'racing-green',
      nombre: 'British Racing Green',
      token: '$color-racing-green',
      hex: '#12372a',
      uso: 'Primario de marca y acciones principales',
      claro: false,
    },
    {
      clave: 'racing-green-dark',
      nombre: 'Racing Green Dark',
      token: '$color-racing-green-dark',
      hex: '#0a2219',
      uso: 'Header, footer, títulos y estado hover primario',
      claro: false,
    },
    {
      clave: 'burgundy',
      nombre: 'Burgundy',
      token: '$color-burgundy',
      hex: '#6e1d27',
      uso: 'Acento secundario, enlaces activos y CTA alternativo',
      claro: false,
    },
    {
      clave: 'leather',
      nombre: 'Leather',
      token: '$color-leather',
      hex: '#8c5a3c',
      uso: 'Filetes clásicos, detalles cálidos y alertas informativas',
      claro: false,
    },
    {
      clave: 'chrome',
      nombre: 'Chrome',
      token: '$color-chrome',
      hex: '#c7cdd1',
      uso: 'Bordes de inputs, divisores y estados deshabilitados',
      claro: true,
    },
    {
      clave: 'parchment',
      nombre: 'Parchment',
      token: '$color-parchment',
      hex: '#f7f4ee',
      uso: 'Lienzo general del sitio (papel clásico)',
      claro: true,
    },
    {
      clave: 'surface',
      nombre: 'Surface',
      token: '$color-surface',
      hex: '#ffffff',
      uso: 'Superficie de tarjetas, formularios y bloques destacados',
      claro: true,
    },
    {
      clave: 'ink',
      nombre: 'Ink',
      token: '$color-ink',
      hex: '#1a1d1c',
      uso: 'Texto principal de lectura de alto contraste',
      claro: false,
    },
    {
      clave: 'ink-muted',
      nombre: 'Ink Muted',
      token: '$color-ink-muted',
      hex: '#525956',
      uso: 'Textos secundarios, descripciones y metadatos',
      claro: false,
    },
    {
      clave: 'success',
      nombre: 'Success',
      token: '$color-success',
      hex: '#1f6b48',
      uso: 'Confirmaciones y verificaciones técnicas aprobadas',
      claro: false,
    },
    {
      clave: 'error',
      nombre: 'Error',
      token: '$color-error',
      hex: '#a61c2b',
      uso: 'Errores de validación y avisos críticos',
      claro: false,
    },
    {
      clave: 'focus',
      nombre: 'Focus',
      token: '$color-focus',
      hex: '#b88462',
      uso: 'Anillo accesible :focus-visible en elementos interactivos',
      claro: false,
    },
  ];

  protected readonly tipografiaMeta: readonly TipoMuestra[] = [
    {
      etiqueta: 'Display / Títulos',
      fuente: '$font-display · Playfair Display',
      especificacion: 'Pesos 600, 700 · Encabezados editoriales h1–h4',
    },
    {
      etiqueta: 'Cuerpo / UI',
      fuente: '$font-body · DM Sans',
      especificacion: 'Pesos 400, 500, 700 · Párrafos, navegación y controles',
    },
    {
      etiqueta: 'Técnico / Datos',
      fuente: '$font-mono · JetBrains Mono',
      especificacion: 'Pesos 400, 600 · Dorsales, tiempos, cilindradas y tokens',
    },
  ];

  protected readonly badgesCategoria: readonly BadgeMuestra[] = [
    { etiqueta: 'Gran Turismo', modificador: '' },
    { etiqueta: 'Deportivo Clásico', modificador: 'badge--burgundy' },
    { etiqueta: 'Rally Histórico', modificador: 'badge--leather' },
    { etiqueta: 'Berlina Histórica', modificador: 'badge--chrome' },
    { etiqueta: 'Verificado FEVA', modificador: 'badge--success' },
    { etiqueta: 'Inscripción Cerrada', modificador: 'badge--error' },
  ];

  protected copiarHex(color: ColorToken): void {
    this.tokenCopiado.set(`${color.token} (${color.hex})`);

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(color.hex).catch(() => {
        // Fallback silencioso si el portapapeles no está disponible
      });
    }
  }

  protected registrarAccion(nombreBoton: string): void {
    this.interaccionBoton.set(`Última interacción registrada: ${nombreBoton}`);
  }

  protected actualizarNormal(evento: Event): void {
    const input = evento.target as HTMLInputElement;
    this.valorNormal.set(input.value);
  }

  protected actualizarError(evento: Event): void {
    const input = evento.target as HTMLInputElement;
    this.valorError.set(input.value);
    const formatoValido = /^H-\d{4}-[A-Z]{3}$/i.test(input.value.trim());
    this.forzarError.set(!formatoValido);
  }

  protected restaurarError(): void {
    this.valorError.set('ABC-12');
    this.forzarError.set(true);
  }

  protected cambiarAlerta(tipo: 'info' | 'success' | 'error'): void {
    this.tipoAlerta.set(tipo);
  }
}
