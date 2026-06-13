import promptSync from 'prompt-sync';
import { IncidenteService } from "./services/incident.service";
import { Prioridad } from "./models/incident.types";

const prompt = promptSync();
const servicio = new IncidenteService();

function mostrarMenu() {
    let continuar = true;

    while (continuar) {
        console.log("\nSolucion de problemas tecnicos - Incidentes");
        console.log("1. Reportar nuevo incidente");
        console.log("2. Ver todos los incidentes (ordenados por prioridad)");
        console.log("3. Salir");
        
        const opcion = prompt("Seleccione una opción: ");

        switch (opcion) {
            case '1':
                const titulo = prompt("Título: ");
                const descripcion = prompt("Descripción: ");
                const reportadopor = prompt("Reportado por: ");
                const prioridad = prompt("Prioridad (alta/media/baja): ") as Prioridad;
                
                servicio.crearIncidente({ titulo, descripcion, reportadopor, prioridad });
                console.log("¡Incidente registrado con éxito!");
                break;

            case '2':
                console.table(servicio.obtenerIncidentesOrdenados());
                break;

            case '3':
                continuar = false;
                break;

            default:
                console.log("Opción no válida.");
        }
    }
}

mostrarMenu();