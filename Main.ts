
import rl from "readline-sync";
import { Tarea } from "./Tarea.js";
import { CrearTarea } from "./CrearTarea.js";
import {MostrarTareas, BuscarTarea, OrdenarTareas, OrdenarPorCreacion} from "./FuncionesTareas.js";
import { CargarTareas, GuardarTareas } from "./Persistencia.js";
import { MenuConsultas } from "./Consultas.js";
import { EliminarTarea } from "./Eliminar.js";

// CARGAR LAS TAREAS GUARDADAS
let tareas: Tarea[] = CargarTareas();



// MENU PRINCIPAL
let opcion = "";

while (opcion !== "0") {

    console.log("      MENU PRINCIPAL");
    console.log("1. Ver mis tareas");
    console.log("2. Buscar una tarea");
    console.log("3. Agregar una tarea");
    console.log("4. Ordenar tareas");
    console.log("5. Consultas y estadisticas");
    console.log("6. Eliminar una tarea");
    console.log("0. Salir");

    opcion = rl.question("Seleccione una opcion: ");

    switch (opcion) {

        // VER TAREAS
        case "1": {

            console.log("      VER MIS TAREAS");
            console.log("1. Todas");
            console.log("2. Pendientes");
            console.log("3. En curso");
            console.log("4. Terminadas");
            console.log("5. Canceladas");
            console.log("0. Volver");

            const opcionEstado = rl.question("Seleccione una opcion: ");

            let estado = "";

            switch (opcionEstado) {
                case "1":
                    estado = "Todas";
                    break;

                case "2":
                    estado = "Pendiente";
                    break;

                case "3":
                    estado = "En curso";
                    break;

                case "4":
                    estado = "Terminada";
                    break;

                case "5":
                    estado = "Cancelada";
                    break;

                case "0":
                    break;

                default:
                    console.log("Opcion invalida.");
            }

            if (estado !== "") {
                // Se muestran las tareas ordenadas por fecha de creacion
                const tareasOrdenadas = OrdenarPorCreacion(tareas);

                MostrarTareas(tareasOrdenadas, estado);

                // Se guardan posibles modificaciones realizadas
                GuardarTareas(tareas);
            }

            break;
        }

        // BUSCAR TAREA
        case "2":

            BuscarTarea(tareas);

            // Se guardan posibles modificaciones realizadas
            GuardarTareas(tareas);

            break;

        // AGREGAR TAREA
        case "3": {

            const nuevaTarea = CrearTarea();

            tareas.push(nuevaTarea);

            GuardarTareas(tareas);

            break;
        }

        // ORDENAR TAREAS
        case "4": {

            const tareasOrdenadas = OrdenarTareas(tareas);

            console.log("    TAREAS ORDENADAS ");

            MostrarTareas(tareasOrdenadas, "Todas");

            // Se guardan posibles modificaciones realizadas
            GuardarTareas(tareas);

            break;
        }

        // CONSULTAS Y ESTADISTICAS
        case "5":

            MenuConsultas(tareas);

            break;

        // ELIMINAR TAREA
        case "6": {

            const cantidadAnterior = tareas.length;

            tareas = EliminarTarea(tareas);

            // Se guarda solamente si se eliminó una tarea
            if (tareas.length < cantidadAnterior) {
                GuardarTareas(tareas);
            }

            break;
        }

        // SALIR
        case "0":

            console.log("Las tareas quedaron guardadas correctamente.");
            console.log("¡Hasta la proxima!");

            break;

        default:

            console.log("Opcion invalida.");

    }
}
