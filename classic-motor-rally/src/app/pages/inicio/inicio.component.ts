import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehiculosService } from '../../core/services/vehiculos.service';

interface DatoClave {
  valor: string;
  etiqueta: string;
}

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.scss',
})
export class InicioComponent {
  private readonly vehiculosService = inject(VehiculosService);

  protected readonly vehiculosDestacados = this.vehiculosService.vehiculosDestacados;
  protected readonly cargando = this.vehiculosService.cargando;
  protected readonly error = this.vehiculosService.error;

  protected readonly datosClave: readonly DatoClave[] = [
    { valor: '185 KM', etiqueta: 'Ruta de montaña' },
    { valor: '40 PLAZAS', etiqueta: 'Vehículos admitidos' },
    { valor: 'FEVA', etiqueta: 'Regularidad histórica' },
    { valor: 'PRE-1985', etiqueta: 'Clásicos homologados' },
  ];

  protected reintentarCarga(): void {
    this.vehiculosService.cargarVehiculos();
  }
}
