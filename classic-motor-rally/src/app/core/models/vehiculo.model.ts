export type CategoriaVehiculo =
  | 'Gran Turismo'
  | 'Deportivo Clásico'
  | 'Rally Histórico'
  | 'Berlina Histórica';

export type DecadaVehiculo = '1950s' | '1960s' | '1970s' | '1980s';

export interface Vehiculo {
  id: string;
  dorsal: string;
  marca: string;
  modelo: string;
  anio: number;
  decada: DecadaVehiculo;
  categoria: CategoriaVehiculo;
  potencia: string;
  motor: string;
  destacado: boolean;
  imagen: string;
  alt: string;
  resumen: string;
  historial: string;
}
