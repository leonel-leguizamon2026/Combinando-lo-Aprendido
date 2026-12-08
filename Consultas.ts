
import rl from "readline-sync";
import { Tarea } from "./Tarea.js";

             /*
            * FUNCIONES PURAS
            */

/**
 * CALCULA EL PORCENTAJE
 * @param {number} cantidad - Cantidad de tareas
 * @param {number} total - Total de tareas
 * @returns {number} Porcentaje calculado
 */
export function CalcularPorcentaje(cantidad: number, total: number): number {
    return total === 0 ? 0 : (cantidad / total) * 100;
}

/**
 * OBTIENE LAS TAREAS DE ALTA PRIORIDAD
 * Se consideran prioritarias las tareas difíciles que no estén terminadas ni canceladas.
 * @param {Tarea[]} tareas - Array de tareas
 * @returns {Tarea[]} Tareas de alta prioridad
 */
export function ObtenerTareasPrioritarias(tareas: Tarea[]): Tarea[] {
    return tareas.filter(tarea =>
        tarea.dificultad === 3 &&
        tarea.estado !== "Terminada" &&
        tarea.estado !== "Cancelada"
    );
}

/**
 * OBTIENE LAS TAREAS VENCIDAS
 * No incluye tareas terminadas ni canceladas.
 * @param {Tarea[]} tareas - Array de tareas
 * @returns {Tarea[]} Tareas vencidas
 */
export function ObtenerTareasVencidas(tareas: Tarea[]): Tarea[] {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    return tareas.filter(tarea => {
        const vencimiento = tarea.vencimiento;

        if (
            vencimiento === null ||
            tarea.estado === "Terminada" ||
            tarea.estado === "Cancelada"
        ) {
            return false;
        }

        vencimiento.setHours(0, 0, 0, 0);

        return vencimiento.getTime() < hoy.getTime();
    });
}

/**
 * OBTIENE LAS PALABRAS DE UNA TAREA
 * @param {Tarea} tarea - Tarea de la cual obtener las palabras
 * @returns {string[]} Palabras del nombre y descripción
 */
function ObtenerPalabras(tarea: Tarea): string[] {
    const texto = `${tarea.nombre} ${tarea.descripcion ?? ""}`;

    return texto
        .toLowerCase()
        .split(/\W+/)
        .filter(palabra => palabra.length > 2);
}

/**
 * BUSCA TAREAS RELACIONADAS
 * Considera relacionadas las tareas que comparten palabras en su nombre o descripción.
 * @param {Tarea[]} tareas - Array de tareas
 * @param {Tarea} tareaBase - Tarea utilizada como referencia
 * @returns {Tarea[]} Tareas relacionadas
 */
export function ObtenerTareasRelacionadas(
    tareas: Tarea[],
    tareaBase: Tarea
): Tarea[] {

    const palabrasBase = ObtenerPalabras(tareaBase);

    return tareas.filter(tarea => {
        if (tarea.id === tareaBase.id) {
            return false;
        }

        const palabrasTarea = ObtenerPalabras(tarea);

        return palabrasTarea.some(palabra =>
            palabrasBase.includes(palabra)
        );
    });
}

                /*
                * FUNCIONES IMPURAS
                */

/**
 * MUESTRA LAS ESTADÍSTICAS DE LAS TAREAS
 * @param {Tarea[]} tareas - Array de tareas
 * @returns {void}
 */
export function MostrarEstadisticas(tareas: Tarea[]): void {

    const total = tareas.length;

    console.log("      ESTADISTICAS");
    console.log("TOTAL DE TAREAS:", total);

    if (total === 0) {
        console.log("No hay tareas para calcular estadisticas.");
        return;
    }

    // ESTADISTICAS POR ESTADO
    console.log(" POR ESTADO ");

    const estados = ["Pendiente", "En curso", "Terminada", "Cancelada"];

    estados.forEach(estado => {
        const cantidad = tareas.filter(tarea =>
            tarea.estado === estado
        ).length;

        const porcentaje = CalcularPorcentaje(cantidad, total);

        console.log(
            `${estado}: ${cantidad} (${porcentaje.toFixed(2)}%)`
        );
    });

    // ESTADISTICAS POR DIFICULTAD
    console.log(" POR DIFICULTAD ");

    const dificultades = [
        { valor: 1, nombre: "Facil" },
        { valor: 2, nombre: "Media" },
        { valor: 3, nombre: "Dificil" }
    ];

    dificultades.forEach(dificultad => {
        const cantidad = tareas.filter(tarea =>
            tarea.dificultad === dificultad.valor
        ).length;

        const porcentaje = CalcularPorcentaje(cantidad, total);

        console.log(
            `${dificultad.nombre}: ${cantidad} (${porcentaje.toFixed(2)}%)`
        );
    });
}

/**
 * MUESTRA UNA LISTA DE TAREAS
 * @param {Tarea[]} tareas - Tareas que se desean mostrar
 * @returns {void}
 */
export function MostrarConsulta(tareas: Tarea[]): void {

    if (tareas.length === 0) {
        console.log("No se encontraron tareas.");
        return;
    }

    tareas.forEach((tarea, indice) => {
        console.log(`TAREA [${indice + 1}]`);
        console.log("ID:", tarea.id);
        console.log("NOMBRE:", tarea.nombre);
        console.log("ESTADO:", tarea.estado);
        console.log("DIFICULTAD:", "*".repeat(tarea.dificultad));
        console.log(
            "VENCIMIENTO:",
            tarea.vencimiento
                ? tarea.vencimiento.toLocaleDateString("es-AR")
                : "Sin vencimiento"
        );
    });
}

/**
 * PERMITE SELECCIONAR UNA TAREA
 * @param {Tarea[]} tareas - Array de tareas
 * @returns {Tarea | null} Tarea seleccionada o null
 */
function SeleccionarTarea(tareas: Tarea[]): Tarea | null {

    if (tareas.length === 0) {
        console.log("NO HAY TAREAS.");
        return null;
    }

    tareas.forEach((tarea, indice) => {
        console.log(`[${indice + 1}] ${tarea.nombre}`);
    });

    console.log("[0] Volver");

    const opcion = rl.question("Seleccione una tarea: ");

    if (opcion.trim() === "0") {
        return null;
    }

    const indice = Number(opcion);

    if (
        !Number.isInteger(indice) ||
        indice < 1 ||
        indice > tareas.length
    ) {
        console.log("Opcion invalida.");
        return null;
    }

    return tareas[indice - 1];
}

/**
 * MENU DE CONSULTAS
 * @param {Tarea[]} tareas - Array de tareas
 * @returns {void}
 */
export function MenuConsultas(tareas: Tarea[]): void {

    let opcion = "";

    while (opcion !== "0") {

        console.log("========== CONSULTAS ==========");
        console.log("1. Ver estadisticas");
        console.log("2. Ver tareas de alta prioridad");
        console.log("3. Buscar tareas relacionadas");
        console.log("4. Ver tareas vencidas");
        console.log("0. Volver");

        opcion = rl.question("Seleccione una opcion: ");

        switch (opcion) {

            case "1":
                MostrarEstadisticas(tareas);
                break;

            case "2":
                console.log(" TAREAS DE ALTA PRIORIDAD ");
                MostrarConsulta(ObtenerTareasPrioritarias(tareas));
                break;

            case "3": {
                console.log(" TAREAS RELACIONADAS ");

                const tareaSeleccionada = SeleccionarTarea(tareas);

                if (tareaSeleccionada !== null) {
                    const relacionadas = ObtenerTareasRelacionadas(
                        tareas,
                        tareaSeleccionada
                    );

                    console.log(
                        `Tareas relacionadas con: ${tareaSeleccionada.nombre}`
                    );

                    MostrarConsulta(relacionadas);
                }

                break;
            }

            case "4":
                console.log(" TAREAS VENCIDAS ");
                MostrarConsulta(ObtenerTareasVencidas(tareas));
                break;

            case "0":
                break;

            default:
                console.log("Opcion invalida.");
        }
    }
}
