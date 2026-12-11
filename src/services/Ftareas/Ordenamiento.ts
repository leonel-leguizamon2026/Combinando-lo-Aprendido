import { Tarea } from "../../models/Tarea.js";


/** 
* ORDENAR POR NOMBRE:
* Recibe un array de tareas y lo devuelve ordenado por nombre
* @param {Tarea[]} tareas - Array de tareas a ordenar
* @returns {Tarea[]} - Array de tareas ordenadas por nombre
*/

export function OrdenarPorNombre(tareas: Tarea[]): Tarea[] {
    return [...tareas].sort((a, b) =>
        a.nombre.localeCompare(b.nombre)
    );
}

/** 
* ORDENAR POR VENCIMIENTO:
* Recibe un array de tareas y lo devuelve ordenado por fecha de vencimiento
* @param {Tarea[]} tareas - Array de tareas a ordenar
* @returns {Tarea[]} - Array de tareas ordenadas por fecha de vencimiento
*/
export function OrdenarPorVencimiento(tareas: Tarea[]): Tarea[] {
    return [...tareas].sort((a, b) => {
        const fechaA = a.vencimiento;
        const fechaB = b.vencimiento;

        if (fechaA === null && fechaB === null) return 0;
        if (fechaA === null) return 1;
        if (fechaB === null) return -1;

        return fechaA.getTime() - fechaB.getTime();
    });
}

/** 
* ORDENAR POR FECHA DE CREACION:
* Recibe un array de tareas y lo devuelve ordenado por fecha de creacion
* @param {Tarea[]} tareas - Array de tareas a ordenar
* @returns {Tarea[]} - Array de tareas ordenadas por fecha de creacion
*/
export function OrdenarPorCreacion(tareas: Tarea[]): Tarea[] {
    return [...tareas].sort((a, b) => a.creacion.getTime() - b.creacion.getTime());
}

/** 
* ORDENAR POR DIFICULTAD:
* Recibe un array de tareas y lo devuelve ordenado por dificultad
* @param {Tarea[]} tareas - Array de tareas a ordenar
* @returns {Tarea[]} - Array de tareas ordenadas por dificultad
*/

export function OrdenarPorDificultad(tareas: Tarea[]): Tarea[] {
    return [...tareas].sort((a, b) => a.dificultad - b.dificultad);
}

/** 
* FUNCION DEL MENU:
* Despliega un menu el cual permite ordenar las tareas
* segun el criterio seleccionado por el usuario
* @param {Tarea[]} tareas - Array de tareas a ordenar
* @param {string} criterio - Criterio de ordenamiento seleccionado por el usuario
* @returns {Tarea[]} - Array de tareas ordenadas segun el criterio especificado
*/
export function OrdenarPorCriterio(tareas: Tarea[], criterio: string): Tarea[] {
    switch (criterio) {
        case "1":
            return OrdenarPorNombre(tareas);

        case "2":
            return OrdenarPorVencimiento(tareas);

        case "3":
            return OrdenarPorCreacion(tareas);

        case "4":
            return OrdenarPorDificultad(tareas);

        default:
            return [...tareas];
    }
}