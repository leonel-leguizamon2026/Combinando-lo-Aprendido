
import rl from "readline-sync";     
import { Tarea } from "../../models/Tarea";             
import { FiltrarPorEstado, BuscarCoincidencias } from "./FiltrosYbusquedas.js";
import { OrdenarPorCriterio } from "./Ordenamiento.js";
import {LeerIndiceLista,ParsearFechaDDMMAAAA,EsOpcionValida,} from "../Validaciones.js";
 
               
               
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

  const indice = LeerIndiceLista(coincidencias.length,
  "Ingrese el numero para ver los detalles o 0 para volver: ");
  if (indice === null) {
    return;
  }

  // Muestra los detalles de la tarea seleccionada
  MostrarDetalles(coincidencias[indice]);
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

  const indice = LeerIndiceLista(tareasMostrar.length,
 "Ingrese el numero para ver los detalles o 0 para volver: ");
  if (indice === null) {
    return;
  }

  MostrarDetalles(tareasMostrar[indice]);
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
   if (!EsOpcionValida(opcion, ["1", "2", "3", "4"])) {
    console.log("Opcion invalida.");
    return [...tareas];
   }
  return OrdenarPorCriterio(tareas, opcion);
}
