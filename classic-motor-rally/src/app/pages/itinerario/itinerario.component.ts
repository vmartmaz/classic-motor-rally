import { Component, signal } from '@angular/core';

interface HitoHorario {
  hora: string;
  titulo: string;
  ubicacion: string;
  notaTecnica: string;
  fase: string;
}

interface EtapaRuta {
  id: number;
  codigo: string;
  nombre: string;
  sector: string;
  kilometro: string;
  altitud: string;
  distanciaTramo: string;
  velocidadMedia: string;
  descripcion: string;
  posX: number;
  posY: number;
}

@Component({
  selector: 'app-itinerario',
  standalone: true,
  templateUrl: './itinerario.component.html',
  styleUrl: './itinerario.component.scss',
})
export class ItinerarioComponent {
  protected readonly hitos: readonly HitoHorario[] = [
    {
      hora: '08:30',
      titulo: 'Verificaciones administrativas y técnicas',
      ubicacion: 'Parque Cerrado · Plaza de la Constitución',
      notaTecnica:
        'Control de documentación histórica, ITV y seguro en vigor, colocación de dorsales y calibración de transpondedores.',
      fase: 'Parque Cerrado',
    },
    {
      hora: '09:30',
      titulo: 'Briefing de regularidad',
      ubicacion: 'Salón de Actos · Casa de Cultura',
      notaTecnica:
        'Entrega del roadbook oficial, repaso de tablas de medias impuestas, controles secretos y protocolo de seguridad vial.',
      fase: 'Dirección de Carrera',
    },
    {
      hora: '10:00',
      titulo: 'Salida Tramo 1 · Sierra Oeste',
      ubicacion: 'Arco de Salida · San Lorenzo de El Escorial',
      notaTecnica:
        'Salida cronometrada en intervalos de 60 segundos con rumbo al Puerto de la Cruz Verde y Robledo de Chavela.',
      fase: 'Tramo 1',
    },
    {
      hora: '12:00',
      titulo: 'Control de paso y reagrupamiento',
      ubicacion: 'Puerto de la Cruz Verde · 1.256 m',
      notaTecnica:
        'Sellado obligatorio del carnet de ruta, pausa técnica de 25 minutos y comprobación de temperaturas y presiones.',
      fase: 'Control Horario',
    },
    {
      hora: '14:00',
      titulo: 'Almuerzo de hermandad',
      ubicacion: 'Parador Histórico · Valle de Lozoya',
      notaTecnica:
        'Neutralización oficial de mediodía con parque cerrado vigilado y exhibición estática abierta al público.',
      fase: 'Neutralización',
    },
    {
      hora: '16:00',
      titulo: 'Salida Tramo 2 · Puertos de Alta Montaña',
      ubicacion: 'Rascafría · Control Horario 4',
      notaTecnica:
        'Reanudación con ascensión a Cotos y Puerto de Navacerrada, incluyendo cambios de media en enlace de montaña.',
      fase: 'Tramo 2',
    },
    {
      hora: '18:30',
      titulo: 'Entrega de trofeos y clausura',
      ubicacion: 'Parque Cerrado · Plaza de la Constitución',
      notaTecnica:
        'Publicación de resultados oficiales de regularidad, entrega de trofeos por categoría y clausura de la edición 2026.',
      fase: 'Meta y Clausura',
    },
  ];

  protected readonly etapas: readonly EtapaRuta[] = [
    {
      id: 1,
      codigo: 'CP 01',
      nombre: 'Salida · San Lorenzo de El Escorial',
      sector: 'Parque Cerrado y Enlace Inicial',
      kilometro: 'Km 0',
      altitud: '1.028 m',
      distanciaTramo: '0 km (Salida)',
      velocidadMedia: '45,0 km/h',
      descripcion:
        'Inicio cronometrado desde la Plaza de la Constitución con salida cadenciada minuto a minuto hacia la carretera M-505 entre pinares históricos.',
      posX: 16,
      posY: 72,
    },
    {
      id: 2,
      codigo: 'CP 02',
      nombre: 'Puerto de la Cruz Verde',
      sector: 'Tramo Cronometrado 1 · Ascensión',
      kilometro: 'Km 38',
      altitud: '1.256 m',
      distanciaTramo: '38 km',
      velocidadMedia: '46,5 km/h',
      descripcion:
        'Subida técnica de curvas enlazadas y asfalto de montaña. Punto emblemático de reagrupamiento con sellado de carnet y verificación visual.',
      posX: 31,
      posY: 44,
    },
    {
      id: 3,
      codigo: 'CP 03',
      nombre: 'Valle de Lozoya · Rascafría',
      sector: 'Sector de Regularidad y Neutralización',
      kilometro: 'Km 96',
      altitud: '1.163 m',
      distanciaTramo: '58 km',
      velocidadMedia: '49,0 km/h',
      descripcion:
        'Tramo más largo de la jornada atravesando la vertiente norte del Guadarrama hasta el valle de Lozoya, donde se celebra el almuerzo de hermandad.',
      posX: 56,
      posY: 22,
    },
    {
      id: 4,
      codigo: 'CP 04',
      nombre: 'Puerto de Navacerrada',
      sector: 'Tramo Cronometrado 2 · Alta Montaña',
      kilometro: 'Km 142',
      altitud: '1.858 m',
      distanciaTramo: '46 km',
      velocidadMedia: '44,0 km/h',
      descripcion:
        'Techo altimétrico del rally. Exige máxima precisión de navegante por sus cambios de media, horquillas cerradas y visibilidad cambiante.',
      posX: 78,
      posY: 42,
    },
    {
      id: 5,
      codigo: 'CP 05',
      nombre: 'Meta · Plaza de la Constitución',
      sector: 'Descenso Final y Parque Cerrado',
      kilometro: 'Km 185',
      altitud: '1.028 m',
      distanciaTramo: '43 km',
      velocidadMedia: '48,2 km/h',
      descripcion:
        'Regreso fluido por la ladera sur hasta el arco de meta en El Escorial, cierre de controles secretos y ceremonia oficial de entrega de trofeos.',
      posX: 68,
      posY: 76,
    },
  ];

  protected readonly etapaActiva = signal<EtapaRuta>(this.etapas[0]);

  protected seleccionarEtapa(etapa: EtapaRuta): void {
    this.etapaActiva.set(etapa);
  }

  protected navegarEtapa(delta: number): void {
    const indiceActual = this.etapas.findIndex((e) => e.id === this.etapaActiva().id);
    const siguienteIndice = (indiceActual + delta + this.etapas.length) % this.etapas.length;
    this.etapaActiva.set(this.etapas[siguienteIndice]);
  }
}
