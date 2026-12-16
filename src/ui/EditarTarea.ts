import rl from "readline-sync";
import {Tarea,EstadoTarea,DificultadTarea} from "../models/Tarea.js";
import {ParsearFechaDDMMAAAA} from "../services/Validaciones.js";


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
        let nuevoEstado: EstadoTarea | "" = "";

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
        const nuevaDificultad = Number(opcionDificultad) as DificultadTarea;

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
      const fechaParseada = ParsearFechaDDMMAAAA(fechaIngresada);
      if (fechaParseada !== null) {
        tarea.EditarVencimiento(fechaParseada);
        console.log("Vencimiento actualizado correctamente.");
      } else {
        console.log("Fecha invalida o formato incorrecto. Utilice DD/MM/AAAA.");
      }
    }
  }

    console.log("Edicion finalizada.");
}