import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Vehiculo } from '../models/vehiculo.model';

@Injectable({
  providedIn: 'root',
})
export class VehiculosService {
  private readonly http = inject(HttpClient);
  private readonly dataUrl = 'data/vehiculos.json';

  private readonly vehiculosState = signal<Vehiculo[]>([]);
  private readonly cargandoState = signal<boolean>(true);
  private readonly errorState = signal<string | null>(null);

  readonly vehiculos = this.vehiculosState.asReadonly();
  readonly cargando = this.cargandoState.asReadonly();
  readonly error = this.errorState.asReadonly();

  readonly vehiculosDestacados = computed(() =>
    this.vehiculosState().filter((vehiculo) => vehiculo.destacado),
  );

  constructor() {
    this.cargarVehiculos();
  }

  cargarVehiculos(): void {
    this.cargandoState.set(true);
    this.errorState.set(null);

    this.http.get<Vehiculo[]>(this.dataUrl).subscribe({
      next: (lista) => {
        this.vehiculosState.set(lista);
        this.cargandoState.set(false);
      },
      error: () => {
        this.errorState.set(
          'No se pudo cargar el catálogo de vehículos históricos. Inténtalo de nuevo más tarde.',
        );
        this.cargandoState.set(false);
      },
    });
  }
}
