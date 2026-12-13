import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CategoriaVehiculo } from '../../core/models/vehiculo.model';

export interface InscripcionResumen {
  referencia: string;
  fechaRegistro: string;
  nombre: string;
  email: string;
  telefono: string;
  club: string;
  marca: string;
  modelo: string;
  anio: number;
  categoria: CategoriaVehiculo;
  potencia: number;
  matricula: string;
}

@Component({
  selector: 'app-inscripcion',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './inscripcion.component.html',
  styleUrl: './inscripcion.component.scss',
})
export class InscripcionComponent {
  private readonly fb = inject(FormBuilder);

  protected readonly categorias: readonly CategoriaVehiculo[] = [
    'Gran Turismo',
    'Deportivo Clásico',
    'Rally Histórico',
    'Berlina Histórica',
  ];

  protected readonly intentoEnvio = signal<boolean>(false);
  protected readonly inscripcionEnviada = signal<InscripcionResumen | null>(null);

  protected readonly formulario = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: [
      '',
      [Validators.required, Validators.pattern(/^(\+34[\s-]?)?[6789]\d{2}([\s-]?\d{3}){2}$/)],
    ],
    club: [''],
    marca: ['', [Validators.required]],
    modelo: ['', [Validators.required]],
    anio: [null as number | null, [Validators.required, Validators.min(1920), Validators.max(1985)]],
    categoria: ['' as CategoriaVehiculo | '', [Validators.required]],
    potencia: [null as number | null, [Validators.required, Validators.min(20), Validators.max(1000)]],
    matricula: ['', [Validators.required]],
    aceptaReglamento: [false, [Validators.requiredTrue]],
  });

  protected mostrarError(campo: string): boolean {
    const control = this.formulario.get(campo);
    return Boolean(control && control.invalid && (control.touched || this.intentoEnvio()));
  }

  protected obtenerMensajeError(campo: string): string {
    const control = this.formulario.get(campo);
    if (!control || !control.errors) {
      return '';
    }

    if (control.errors['required']) {
      return this.mensajeObligatorio(campo);
    }
    if (control.errors['minlength']) {
      return 'Introduce al menos 3 caracteres.';
    }
    if (control.errors['email']) {
      return 'Introduce un correo electrónico con formato válido (ej. piloto@club.es).';
    }
    if (control.errors['pattern']) {
      return 'Introduce un teléfono español válido de 9 dígitos (ej. 612 345 678).';
    }
    if (control.errors['min'] || control.errors['max']) {
      if (campo === 'anio') {
        return 'Según la normativa FEVA Pre-1985, el año debe estar entre 1920 y 1985.';
      }
      if (campo === 'potencia') {
        return 'La potencia debe situarse entre 20 y 1000 CV.';
      }
    }

    return 'Revisa el valor introducido en este campo.';
  }

  protected enviarInscripcion(): void {
    this.intentoEnvio.set(true);

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const datos = this.formulario.getRawValue();
    const codigoNumerico = Math.floor(1000 + Math.random() * 9000);
    const fechaFormateada = new Intl.DateTimeFormat('es-ES', {
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(new Date());

    this.inscripcionEnviada.set({
      referencia: `CMR-2026-${codigoNumerico}`,
      fechaRegistro: fechaFormateada,
      nombre: (datos.nombre ?? '').trim(),
      email: (datos.email ?? '').trim(),
      telefono: (datos.telefono ?? '').trim(),
      club: (datos.club ?? '').trim() || 'Participación independiente',
      marca: (datos.marca ?? '').trim(),
      modelo: (datos.modelo ?? '').trim(),
      anio: Number(datos.anio),
      categoria: datos.categoria as CategoriaVehiculo,
      potencia: Number(datos.potencia),
      matricula: (datos.matricula ?? '').trim().toUpperCase(),
    });
  }

  protected limpiarFormulario(): void {
    this.formulario.reset({
      nombre: '',
      email: '',
      telefono: '',
      club: '',
      marca: '',
      modelo: '',
      anio: null,
      categoria: '',
      potencia: null,
      matricula: '',
      aceptaReglamento: false,
    });
    this.intentoEnvio.set(false);
  }

  protected registrarOtroVehiculo(): void {
    this.limpiarFormulario();
    this.inscripcionEnviada.set(null);
  }

  private mensajeObligatorio(campo: string): string {
    const mensajes: Record<string, string> = {
      nombre: 'El nombre y apellidos del participante son obligatorios.',
      email: 'El correo electrónico es obligatorio.',
      telefono: 'El teléfono de contacto es obligatorio.',
      marca: 'Indica la marca del vehículo.',
      modelo: 'Indica el modelo del vehículo.',
      anio: 'El año de fabricación (1920–1985) es obligatorio.',
      categoria: 'Selecciona una categoría del rally.',
      potencia: 'Indica la potencia aproximada en CV.',
      matricula: 'La matrícula histórica u ordinaria es obligatoria.',
      aceptaReglamento: 'Debes aceptar el reglamento de regularidad FEVA para continuar.',
    };
    return mensajes[campo] ?? 'Este campo es obligatorio.';
  }
}
