import rl from "readline-sync";
import { Tarea } from "../models/Tarea.js";
import { LeerIndiceLista } from "../services/Validaciones.js";

/**
 * ELIMINA UNA TAREA
 * Permite seleccionar una tarea y eliminarla del array.
 * @param {Tarea[]} tareas - Array de tareas existentes
 * @returns {Tarea[]} Array actualizado sin la tarea eliminada
 */
export function EliminarTarea(tareas: Tarea[]): Tarea[] {
  if (tareas.length === 0) {
    console.log("NO HAY TAREAS PARA ELIMINAR.");
    return tareas;
  }

  console.log("========== ELIMINAR TAREA ==========");
  // Se muestran las tareas disponibles
  tareas.forEach((tarea, indice) => { console.log(`[${indice + 1}] ${tarea.nombre} - ID: ${tarea.id}`)});
  console.log("[0] Volver");

  const indice = LeerIndiceLista(tareas.length, "Seleccione la tarea que desea eliminar: ");
  if (indice === null) {
    return tareas;
  }

  const tareaSeleccionada = tareas[indice];

  // Se solicita confirmación antes de eliminar
  console.log(`¿Esta seguro de que desea eliminar "${tareaSeleccionada.nombre}"?`);
  const confirmacion = rl.question(
    "Ingrese S para confirmar o cualquier otra tecla para cancelar: "
  );
  if (confirmacion.trim().toLowerCase() !== "s") {
    console.log("Eliminacion cancelada.");
    return tareas;
  }

  // Se crea un nuevo array sin la tarea seleccionada
  const tareasActualizadas = tareas.filter(
    (tarea) => tarea.id !== tareaSeleccionada.id
  );
  console.log("La tarea se elimino correctamente.");
  return tareasActualizadas;
}
