import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface FooterLink {
  etiqueta: string;
  ruta: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly anio = 2026;

  protected readonly enlacesRapidos: readonly FooterLink[] = [
    { etiqueta: 'Inicio', ruta: '/' },
    { etiqueta: 'Catálogo de Vehículos', ruta: '/catalogo' },
    { etiqueta: 'Itinerario Oficial', ruta: '/itinerario' },
    { etiqueta: 'Inscripción', ruta: '/inscripcion' },
    { etiqueta: 'Guía de Estilo', ruta: '/guia-estilo' },
  ];
}
