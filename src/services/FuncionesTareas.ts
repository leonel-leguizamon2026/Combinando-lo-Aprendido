

import rl from "readline-sync";
import { Tarea } from "../models/Tarea.js";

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


                /*
                * FUNCIONES IMPURAS
                */

/** 
* MUESTRAR LOS DETALLES DE UNA TAREA:
* Recibe una tarea y despliega sus detalles en la consola(console.log()).
* @param {Tarea} tarea - La tarea de la cual mostrar detalles
* @returns {void}
*/
export function MostrarDetalles(tarea: Tarea): void {
    console.log("DETALLES DE LA TAREA:");
    console.log("ID: ", tarea.id);
    console.log("NOMBRE: ", tarea.nombre);
    console.log("DESCRIPCION: ",tarea.descripcion ?? "No hay descripcion");
    console.log("ESTADO: ", tarea.estado);
    console.log("DIFICULTAD: ", "*".repeat(tarea.dificultad));
    console.log("CREACION: ", tarea.creacion.toLocaleString("es-AR"));
    console.log("ULTIMA MODIFICACION: ",tarea.ultimaModificacion.toLocaleString("es-AR"));
    console.log("VENCIMIENTO: ",tarea.vencimiento ? tarea.vencimiento.toLocaleDateString("es-AR") : 
    "No hay fecha de vencimiento" );

    console.log("   ");

    const opcion = rl.question("Presione E para editar o ENTER para volver: ");
    if (opcion.toLowerCase() === "e") {
        EditarTarea(tarea);}
}

/** 
* BUSCA TAREA:
* Permite al usuario buscar una tarea por su nombre y ver sus detalles.
* @param {Tarea[]} tareas - Array de tareas a buscar
* @returns {void}
*/

export function BuscarTarea(tareas: Tarea[]): void {
    
    //Verifica si hay tareas 
    if (tareas.length === 0) {
        console.log("NO HAY TAREAS");
        return;
    }

    const busqueda = rl.question("Ingrese el titulo de una tarea para buscarla: ");
     
    //funcion pura que devuelve un array con las coincidencias
    const coincidencias = BuscarCoincidencias(tareas, busqueda);

    if (coincidencias.length === 0) {
        console.log("No hay tareas relacionadas con la busqueda.");
        return;
    }

    console.log("RESULTADOS DE LA BUSQUEDA:");

    coincidencias.forEach((tarea, indice) => {
        console.log("TAREA [", indice + 1, "] ", tarea.nombre);
    });

    const opcion = rl.question("Ingrese el numero para ver los detalles o 0 para volver:");
    
    //trim() elimina los espacios en blanco al inicio y al final
    if (opcion.trim() === "0") {
        return; }

    const indice = Number(opcion);

        //isInteger() verifica si el valor es un numero entero
    if (!Number.isInteger(indice) ||indice < 1 || indice > coincidencias.length) {
        console.log("Valor invalido.");
        return;
    }
    // muestra los detalles de la tarea seleccionada
    MostrarDetalles(coincidencias[indice - 1]);
}

/** 
 * MUESTRA LAS TAREAS CON RESPECTO AL ESTADO SELECCIONADO
 * @param {Tarea[]} tareas - Array de tareas a mostrar
 * @param {string} estado - El estado de las tareas a mostrar
 * @returns {void}
 */

export function MostrarTareas(tareas: Tarea[], estado: string): void {
    
    if (tareas.length === 0) {
        console.log("NO HAY TAREAS");
        return; }

    const tareasMostrar = FiltrarPorEstado(tareas, estado);

    if (tareasMostrar.length === 0) {
        console.log("No hay tareas para mostrar.");
        return; }

    tareasMostrar.forEach((tarea, indice) => {
        console.log("TAREA [", indice + 1, "] ", tarea.nombre);
    });

    const opcion = rl.question("Ingrese el numero para ver los detalles o 0 para volver: ");

    if (opcion.trim() === "0") {
        return; }

    const indice = Number(opcion);


    if (!Number.isInteger(indice) || indice < 1 || indice > tareasMostrar.length) {
        console.log("Valor invalido.");
        return; }

    MostrarDetalles(tareasMostrar[indice - 1]);
}

/**
 * EDITAR UNA TAREA EXISTENTE:
 * Utiliza los métodos de la clase Tarea
 * ( EditarNombre, EditarDescripcion, etc.).
 * @param {Tarea} tarea - La tarea a editar
 * @returns {void}
 */
export function EditarTarea(tarea: Tarea): void {
    console.log("EDITAR TAREA: ");
    console.log("Presione ENTER para mantener el valor actual.");

    // NOMBRE
    const nombre = rl.question("Nuevo nombre: ");

    if (nombre !== "") {
        if (tarea.EditarNombre(nombre)) {
            console.log("Nombre actualizado correctamente.");
        } else {
            console.log("Nombre invalido.");
        }
    }

    // DESCRIPCION
    console.log("Para borrar la descripcion, ingrese un espacio.");

    const descripcion = rl.question("Nueva descripcion: ");

    if (descripcion !== "") {
        const nuevaDescripcion =
            descripcion.trim() === "" ? null : descripcion.trim();

        if (tarea.EditarDescripcion(nuevaDescripcion)) {
            console.log("Descripcion actualizada correctamente.");
        } else {
            console.log("La descripcion no puede superar los 500 caracteres.");
        }
    }

    // ESTADO
    console.log("Seleccione el nuevo estado:");
    console.log("1. Pendiente");
    console.log("2. En curso");
    console.log("3. Terminada");
    console.log("4. Cancelada");

    const opcionEstado = rl.question("Opcion: ");

    if (opcionEstado !== "") {
        let nuevoEstado = "";

        switch (opcionEstado) {
            case "1":
                nuevoEstado = "Pendiente";
                break;
            case "2":
                nuevoEstado = "En curso";
                break;
            case "3":
                nuevoEstado = "Terminada";
                break;
            case "4":
                nuevoEstado = "Cancelada";
                break;
            default:
                console.log("Opcion invalida.");
        }

        if (nuevoEstado !== "") {
            if (tarea.EditarEstado(nuevoEstado)) {
                console.log("Estado actualizado correctamente.");
            }
        }
    }

    // DIFICULTAD
    console.log("Seleccione la nueva dificultad:");
    console.log("1. Facil");
    console.log("2. Media");
    console.log("3. Dificil");

    const opcionDificultad = rl.question("Opcion: ");

    if (opcionDificultad !== "") {
        const nuevaDificultad = Number(opcionDificultad);

        if (tarea.EditarDificultad(nuevaDificultad)) {
            console.log("Dificultad actualizada correctamente.");
        } else {
            console.log("Dificultad invalida.");
        }
    }

    // VENCIMIENTO
    console.log("Ingrese la nueva fecha de vencimiento (DD/MM/AAAA).");
    console.log("ENTER para mantener la fecha actual.");
    console.log("Ingrese un espacio para borrar el vencimiento.");

    const fechaIngresada = rl.question("Fecha: ");

    if (fechaIngresada !== "") {
        if (fechaIngresada.trim() === "") {
            tarea.EditarVencimiento(null);
            console.log("Vencimiento eliminado.");
        } else {
            const partes = fechaIngresada.trim().match(
                /^(\d{2})\/(\d{2})\/(\d{4})$/
            );

            if (partes) {
                const dia = Number(partes[1]);
                const mes = Number(partes[2]);
                const anio = Number(partes[3]);

                const fecha = new Date(anio, mes - 1, dia);

                if (
                    fecha.getFullYear() === anio &&
                    fecha.getMonth() === mes - 1 &&
                    fecha.getDate() === dia
                ) {
                    tarea.EditarVencimiento(fecha);
                    console.log("Vencimiento actualizado correctamente.");
                } else {
                    console.log("Fecha invalida.");
                }
            } else {
                console.log("Formato invalido. Utilice DD/MM/AAAA.");
            }
        }
    }

    console.log("Edicion finalizada.");
}

/**
 * MENU PARA SELECCIONAR EL ORDENAMIENTO DE TAREAS
 * Solicita un criterio de ordenamiento y devuelve las tareas ordenadas.
 * @param {Tarea[]} tareas - Array de tareas a ordenar
 * @param {Tarea[]} tareas - Array de tareas a ordenar
 * @returns {Tarea[]} - Array de tareas ordenadas
 */

export function OrdenarTareas(tareas: Tarea[]): Tarea[] {
    console.log("ORDENAR TAREAS: ");
    console.log("1. Por nombre");
    console.log("2. Por vencimiento");
    console.log("3. Por fecha de creacion");
    console.log("4. Por dificultad");

    const opcion = rl.question("Seleccione un criterio: ");

    if (!["1", "2", "3", "4"].includes(opcion)) {
        console.log("Opcion invalida.");
        return [...tareas];
    }

    return OrdenarPorCriterio(tareas, opcion);
}
