import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vehiculo } from '../../core/models/vehiculo.model';
import { VehiculosService } from '../../core/services/vehiculos.service';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './catalogo.component.html',
  styleUrl: './catalogo.component.scss',
  host: {
    '(document:keydown.escape)': 'alPulsarEscape()',
  },
})
export class CatalogoComponent {
  private readonly vehiculosService = inject(VehiculosService);

  protected readonly vehiculos = this.vehiculosService.vehiculos;
  protected readonly cargando = this.vehiculosService.cargando;
  protected readonly error = this.vehiculosService.error;

  protected readonly busqueda = signal<string>('');
  protected readonly categoriaSeleccionada = signal<string>('Todas');
  protected readonly decadaSeleccionada = signal<string>('Todas');
  protected readonly vehiculoActivo = signal<Vehiculo | null>(null);

  protected readonly categorias = computed<string[]>(() => {
    const unicas = new Set(this.vehiculos().map((v) => v.categoria));
    return ['Todas', ...Array.from(unicas)];
  });

  protected readonly decadas = computed<string[]>(() => {
    const unicas = new Set(this.vehiculos().map((v) => v.decada));
    return ['Todas', ...Array.from(unicas).sort()];
  });

  protected readonly vehiculosFiltrados = computed<Vehiculo[]>(() => {
    const termino = this.busqueda().trim().toLowerCase();
    const categoria = this.categoriaSeleccionada();
    const decada = this.decadaSeleccionada();

    return this.vehiculos().filter((vehiculo) => {
      const coincideBusqueda =
        termino === '' ||
        vehiculo.marca.toLowerCase().includes(termino) ||
        vehiculo.modelo.toLowerCase().includes(termino) ||
        `${vehiculo.marca} ${vehiculo.modelo}`.toLowerCase().includes(termino) ||
        vehiculo.dorsal.toLowerCase().includes(termino);

      const coincideCategoria = categoria === 'Todas' || vehiculo.categoria === categoria;
      const coincideDecada = decada === 'Todas' || vehiculo.decada === decada;

      return coincideBusqueda && coincideCategoria && coincideDecada;
    });
  });

  protected readonly hayFiltrosActivos = computed<boolean>(
    () =>
      this.busqueda().trim() !== '' ||
      this.categoriaSeleccionada() !== 'Todas' ||
      this.decadaSeleccionada() !== 'Todas',
  );

  protected actualizarBusqueda(evento: Event): void {
    const input = evento.target as HTMLInputElement;
    this.busqueda.set(input.value);
  }

  protected actualizarCategoria(evento: Event): void {
    const select = evento.target as HTMLSelectElement;
    this.categoriaSeleccionada.set(select.value);
  }

  protected actualizarDecada(evento: Event): void {
    const select = evento.target as HTMLSelectElement;
    this.decadaSeleccionada.set(select.value);
  }

  protected restablecerFiltros(): void {
    this.busqueda.set('');
    this.categoriaSeleccionada.set('Todas');
    this.decadaSeleccionada.set('Todas');
  }

  protected abrirFicha(vehiculo: Vehiculo): void {
    this.vehiculoActivo.set(vehiculo);
  }

  protected cerrarFicha(): void {
    this.vehiculoActivo.set(null);
  }

  protected alPulsarEscape(): void {
    if (this.vehiculoActivo() !== null) {
      this.cerrarFicha();
    }
  }

  protected reintentarCarga(): void {
    this.vehiculosService.cargarVehiculos();
  }
}
