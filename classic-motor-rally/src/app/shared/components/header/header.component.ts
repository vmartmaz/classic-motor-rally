import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  etiqueta: string;
  ruta: string;
  exacto: boolean;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly menuAbierto = signal(false);

  protected readonly navItems: readonly NavItem[] = [
    { etiqueta: 'Inicio', ruta: '/', exacto: true },
    { etiqueta: 'Catálogo', ruta: '/catalogo', exacto: false },
    { etiqueta: 'Itinerario', ruta: '/itinerario', exacto: false },
    { etiqueta: 'Inscripción', ruta: '/inscripcion', exacto: false },
    { etiqueta: 'Guía de Estilo', ruta: '/guia-estilo', exacto: false },
  ];

  protected toggleMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
  }

  protected cerrarMenu(): void {
    this.menuAbierto.set(false);
  }
}
