import type { Prioridad } from "../models/incident.types";

export interface CreateIncidentDto {
    titulo: string;
    descripcion: string;
    prioridad: Prioridad;
    reportadopor: string;
}
