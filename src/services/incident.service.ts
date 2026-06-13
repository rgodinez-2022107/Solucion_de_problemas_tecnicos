import type { CreateIncidentDto } from "../dtos/create-incident.dto";
import type { Incidente } from "../models/incident.interface";
import type { Prioridad, EstadoIncidente } from "../models/incident.types";

export class IncidenteService {
    private incidentes: Incidente[] = [];
    private idCounter: number = 1;

    crearIncidente(data: CreateIncidentDto): Incidente {        
        const nuevoIncidente: Incidente = {
            id: this.idCounter++,
            titulo: data.titulo,
            descripcion: data.descripcion,
            fechaCreacion: new Date(),
            prioridad: data.prioridad,
            estado: "abierto",
            reportadopor: data.reportadopor
        };
        this.incidentes.push(nuevoIncidente);
        return nuevoIncidente;
    }

    obtenerIncidentesOrdenados(): Incidente[] {
        const prioridadOrden: Record<Prioridad, number> = { 
            "alta": 1, 
            "media": 2, 
            "baja": 3 
        };

        return [...this.incidentes].sort((a, b) => {
            return prioridadOrden[a.prioridad] - prioridadOrden[b.prioridad];
        });
    }

    actualizarEstado(id: number, nuevoEstado: EstadoIncidente): Incidente | null {
        const incidente = this.incidentes.find(i => i.id === id);
        if (incidente) {
            incidente.estado = nuevoEstado;
            return incidente;
        }
        return null;
    }

    eliminarIncidente(id: number): boolean {
        const index = this.incidentes.findIndex(i => i.id === id);
        if (index !== -1) {
            this.incidentes.splice(index, 1);
            return true;
        }
        return false;
    }
}