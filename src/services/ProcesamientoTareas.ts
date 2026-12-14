
import { Tarea } from "../models/Tarea.js";
import { FiltrarPorEstado, BuscarCoincidencias } from "./Ftareas/FiltrosYbusquedas.js";
import { OrdenarPorCriterio, OrdenarPorNombre } from "./Ftareas/Ordenamiento.js";

/**
 * FILTRAR Y ORDENAR TAREAS:
 * Filtra las tareas según su estado y luego las ordena
 * utilizando el criterio seleccionado.
 * @param {Tarea[]} tareas - Lista de tareas
 * @param {string} estado - Estado por el cual filtrar
 * @param {string} criterio - Criterio de ordenamiento
 * @returns {Tarea[]} Lista de tareas filtradas y ordenadas
 */
export function FiltrarYOrdenarTareas(
    tareas: Tarea[],
    estado: string,
    criterio: string
): Tarea[] {
    return OrdenarPorCriterio(
        FiltrarPorEstado(tareas, estado),
        criterio
    );
}

/**
 * BUSCAR Y ORDENAR COINCIDENCIAS:
 * Busca tareas que coincidan con el texto ingresado
 * y luego ordena los resultados alfabéticamente.
 * @param {Tarea[]} tareas - Lista de tareas
 * @param {string} busqueda - Texto que se desea buscar
 * @returns {Tarea[]} Lista de coincidencias ordenadas
 */
export function BuscarYOrdenarCoincidencias(
    tareas: Tarea[],
    busqueda: string
): Tarea[] {
    return OrdenarPorNombre(
        BuscarCoincidencias(tareas, busqueda)
    );
}
