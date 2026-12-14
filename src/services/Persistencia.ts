
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import {Tarea,EstadoTarea,DificultadTarea} from "../models/Tarea.js";

// RUTA DEL ARCHIVO JSON
const rutaArchivo = "./data/tasks.json";

// ESTRUCTURA DE UNA TAREA GUARDADA EN JSON
interface TareaJSON {
    id: string;
    nombre: string;
    descripcion: string | null;
    estado: EstadoTarea;
    dificultad: DificultadTarea;
    creacion: string;
    ultimaModificacion: string;
    vencimiento: string | null;
}

/** 
* GUARDAR LAS TAREAS EN EL ARCHIVO JSON:
* Guarda un array de tareas en un archivo JSON.
* @param {Tarea[]} tareas - Array de tareas a guardar
* @returns {void} - No retorna nada, solo guarda las tareas en el archivo
*/
    
export function GuardarTareas(tareas: Tarea[]): void {

    // Se convierten las tareas en objetos compatibles con JSON
    const datos: TareaJSON[] = tareas.map(tarea => ({
        id: tarea.id,
        nombre: tarea.nombre,
        descripcion: tarea.descripcion,
        estado: tarea.estado,
        dificultad: tarea.dificultad,
        creacion: tarea.creacion.toISOString(),
        ultimaModificacion: tarea.ultimaModificacion.toISOString(),
        vencimiento: tarea.vencimiento ? tarea.vencimiento.toISOString(): null
    }));

    // Se convierte el array en texto JSON
    const contenido = JSON.stringify(datos, null, 4);

    // Se guarda el contenido en el archivo
    writeFileSync(rutaArchivo, contenido, "utf-8");
}


/**
 * CARGA LAS TAREAS DESDE EL ARCHIVO JSON:
 * Lee un archivo JSON y devuelve un array de tareas.
 * @returns {Tarea[]} Array de tareas cargadas desde el archivo tasks.json
 * @throws {Error} Si el archivo no contiene una lista válida de tareas
 */
export function CargarTareas(): Tarea[] {

    // Si el archivo no existe, se crea uno vacío
    if (!existsSync(rutaArchivo)) {
        writeFileSync(rutaArchivo, "[]", "utf-8");
        return [];
    }

    // Se lee el contenido del archivo
    const contenido = readFileSync(rutaArchivo, "utf-8");

    // Si el archivo está vacío, se devuelve un array vacío
    if (contenido.trim() === "") {
        return [];
    }

    // Se convierte el texto JSON en un array de objetos
    const datos: unknown = JSON.parse(contenido);

    if (!Array.isArray(datos)) {
        throw new Error("El archivo tasks.json no contiene una lista válida.");
    }

    // Se reconstruyen las instancias de la clase Tarea
    return (datos as TareaJSON[]).map(dato => new Tarea(
        dato.id,
        dato.nombre,
        dato.descripcion,
        dato.estado,
        dato.dificultad,
        new Date(dato.creacion),
        new Date(dato.ultimaModificacion),
        dato.vencimiento ? new Date(dato.vencimiento) : null
    ));
}
