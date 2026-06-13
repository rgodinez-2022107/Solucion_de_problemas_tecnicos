import type { Prioridad, EstadoIncidente } from './incident.types';

export interface Incidente {
 readonly id: number;
    titulo: string;
    descripcion: string;
    fechaCreacion: Date;
    prioridad: Prioridad;
    estado: EstadoIncidente;
    reportadopor: string;
}   
