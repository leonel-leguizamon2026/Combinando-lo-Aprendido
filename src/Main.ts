import rl from "readline-sync";
import { Tarea } from "./models/Tarea.js";
import { CrearTarea } from "./ui/CrearTarea.js";
import { OrdenarPorCreacion } from "./services/Ftareas/Ordenamiento.js";
import { MostrarTareas,BuscarTarea, OrdenarTareas,} from "./services/Ftareas/VistasTareas.js";
import { CargarTareas, GuardarTareas } from "./services/Persistencia.js";
import { MenuConsultas } from "./services/Consultas.js";
import { EliminarTarea } from "./ui/Eliminar.js";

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
    console.log("7. Actualizar archivo JSON");
    console.log("0. Salir");

    opcion = rl.question("Seleccione una opcion: ");

    switch (opcion) {

        // VER TAREAS
        case "1": {
            console.log("              ");
            console.log("VER MIS TAREAS");
            console.log("1. Todas");
            console.log("2. Pendientes");
            console.log("3. En curso");
            console.log("4. Terminadas");
            console.log("5. Canceladas");
            console.log("0. Volver");
             console.log("              ");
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
                console.log("              ");
            }
            break;
        }

        // BUSCAR TAREA
        case "2":{

            BuscarTarea(tareas);
            break;
        }


        // AGREGAR TAREA
        case "3": {

            const nuevaTarea = CrearTarea();
            tareas.push(nuevaTarea);
            break;
        }

        // ORDENAR TAREAS
        case "4": {

            const tareasOrdenadas = OrdenarTareas(tareas);
            console.log("TAREAS ORDENADAS: ");
            MostrarTareas(tareasOrdenadas, "Todas");
            break;
        }

        // CONSULTAS Y ESTADISTICAS
        case "5":{

            MenuConsultas(tareas);
            break;
        }


        // ELIMINAR TAREA
        case "6": {

            tareas = EliminarTarea(tareas);
            console.log(`Tarea eliminada. Cantidad de tareas: ${tareas.length}`);
            break;
        }


        // ACTUALIZAR ARCHIVO JSON
        case "7": {

            GuardarTareas(tareas);
            console.log("Archivo JSON actualizado correctamente.");
            break;
        }

        // SALIR
        case "0":

            console.log("SALIENDO");
            

            break;

        default:

            console.log("Opcion invalida.");

    }
}