
import rl from "readline-sync";
import { randomUUID } from "node:crypto";
import { Tarea } from "./Tarea.js";

/**
 * Solicita los datos necesarios y crea una nueva tarea.
 * @param {void}
 * @returns {Tarea} Una nueva instancia de Tarea.
 */
export function CrearTarea(): Tarea { 

    // NOMBRE
    let nombre = "";

    while (nombre.length === 0 || nombre.length > 100) {

        nombre = rl.question("Ingrese el nombre de la tarea: ").trim();
        // trim() elimina los espacios en blanco al inicio y al final
        if (nombre.length === 0 || nombre.length > 100) {
            console.log("El nombre no puede estar vacio ni superar los 100 caracteres.");
        }
    }

    // DESCRIPCION
    let descripcionIngresada = "";

   do {
    descripcionIngresada = rl.question("Ingrese una descripcion (opcional): ").trim();
    if (descripcionIngresada.length > 500) {
        console.log("La descripcion no puede superar los 500 caracteres.");
    }

}while (descripcionIngresada.length > 500);

const descripcion = descripcionIngresada === "" ? null : descripcionIngresada;

    // ESTADO 
    const estado = "Pendiente";

    // DIFICULTAD
    console.log("Seleccione la dificultad:");
    console.log("1. Facil (*)");
    console.log("2. Media (**)");
    console.log("3. Dificil (***)");
    console.log("Presione ENTER para seleccionar Facil.");

    let dificultad = 1;
    let opcionDificultad = "";

    while (opcionDificultad !== "1" && opcionDificultad !== "2" && opcionDificultad !== "3" && opcionDificultad !== "") 
        {
        opcionDificultad = rl.question("Opcion: ");

        if (opcionDificultad !== "1" && opcionDificultad !== "2" && opcionDificultad !== "3" && opcionDificultad !== "")  
            {
            console.log("Seleccione una dificultad valida.");
        }
    }

    if (opcionDificultad !== "") {
        dificultad = Number(opcionDificultad);
    }

    // VENCIMIENTO
    console.log("Ingrese la fecha de vencimiento (DD/MM/AAAA).");
    console.log("Presione ENTER si no desea establecer un vencimiento.");

    let vencimiento: Date | null = null;
    let fechaValida = false;

    while (!fechaValida) {

        const fechaIngresada = rl.question("Fecha: ").trim();

        if (fechaIngresada === "") {

            fechaValida = true;

        } else {

            const partes = fechaIngresada.match(
                /^(\d{2})\/(\d{2})\/(\d{4})$/);
            //match devuelve un array con las partes de la fecha si coincide con el formato, o null si no coincide
            if (partes) {

                const dia = Number(partes[1]);
                const mes = Number(partes[2]);
                const anio = Number(partes[3]);

                const fecha = new Date(anio, mes - 1, dia);

                if (fecha.getFullYear() === anio && fecha.getMonth() === mes - 1 && fecha.getDate() === dia) 
                    {
                    vencimiento = fecha;
                    fechaValida = true;
                }
            }

            if (!fechaValida) {
                console.log("Fecha invalida. Utilice  el formato DD/MM/AAAA.");
            }
        }
    }

    // IDENTIFICADOR Y FECHAS
    const id = randomUUID();
    const ahora = new Date();

    // CREACION DE LA TAREA
    const nuevaTarea = new Tarea(
        id,
        nombre,
        descripcion,
        estado,
        dificultad,
        ahora,
        ahora,
        vencimiento
    );

    console.log("La tarea se creó correctamente.");

    return nuevaTarea;
}
