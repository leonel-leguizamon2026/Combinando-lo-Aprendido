import { Tarea } from "../../models/Tarea.js";
               
                
                /*
                * FUNCIONES PURAS
                */

/**                 
* FILTRAR POR ESTADO
* @param {Tarea[]} tareas - Array de tareas a filtrar
* @param {string} estado - Estado por el cual filtrar las tareas
* @returns {Tarea[]} - Array de tareas filtradas por el estado especificado
*/

export function FiltrarPorEstado(tareas: Tarea[], estado: string): Tarea[] {
    return estado === "Todas" ? [...tareas] : tareas.filter(tarea => tarea.estado === estado);
}

/** 
* BUSCAR COINCIDENCIAS EN EL NOMBRE:
* Recibe un array de tareas y un texto de búsqueda,
* y devuelve un nuevo array con las tareas cuyo nombre contiene el texto de búsqueda 
* @param {Tarea[]} tareas - Array de tareas a buscar
* @param {string} busqueda - Texto a buscar en el nombre de las tareas
* @returns {Tarea[]} - Array de tareas que contienen el texto de búsqueda en su nombre
*/
export function BuscarCoincidencias(tareas: Tarea[], busqueda: string): Tarea[] {
    const texto = busqueda.trim().toLowerCase();

    if (texto === "") {
        return [];
    }

    return tareas.filter(tarea =>
        tarea.nombre.toLowerCase().includes(texto)
    );
}