export type EstadoTarea =
    | "Pendiente"
    | "En curso"
    | "Terminada"
    | "Cancelada";

export type DificultadTarea = 1 | 2 | 3;



/**  
 * Representa una Tarea generica
 * @class Tarea
*/
export class Tarea {
    // ATRIBUTOS PRIVADOS
    #id: string;
    #nombre: string;
    #descripcion: string | null;
    #estado: EstadoTarea;
    #dificultad: DificultadTarea;
    #creacion: Date;
    #ultimaModificacion: Date;
    #vencimiento: Date | null;

    
    /** 
    *CONSTRUCTOR:
    * Crea una nueva instancia de Tarea
    * @param {string} id - Identificador único de la tarea
    * @param {string} nombre - Nombre de la tarea
    * @param {string | null} descripcion - Descripción de la tarea
    * @param {EstadoTarea} estado - Estado de la tarea (Pendiente, En curso, Terminada, Cancelada)
    * @param {DificultadTarea} dificultad - Dificultad de la tarea (1, 2, 3)
    * @param {Date} creacion - Fecha de creación de la tarea
    * @param {Date} ultimaModificacion - Fecha de la última modificación de la tarea
    * @param {Date | null} vencimiento - Fecha de vencimiento de la tarea
    */

    constructor(id: string, nombre: string,descripcion: string | null,estado: EstadoTarea,
    dificultad: DificultadTarea,creacion: Date,ultimaModificacion: Date,vencimiento: Date | null) {
        this.#id = id;
        this.#nombre = nombre;
        this.#descripcion = descripcion;
        this.#estado = estado;
        this.#dificultad = dificultad;

        // Se crean copias de las fechas recibidas
        this.#creacion = new Date(creacion.getTime());
        this.#ultimaModificacion = new Date(ultimaModificacion.getTime());
        this.#vencimiento = vencimiento ? new Date(vencimiento.getTime()): null;
    }

    // GETTERS
    get id(): string {
        return this.#id;
    }

    get nombre(): string {
        return this.#nombre;
    }

    get descripcion(): string | null {
        return this.#descripcion;
    }

    get estado(): string {
        return this.#estado;
    }

    get dificultad(): number {
        return this.#dificultad;
    }

    get creacion(): Date {
        return new Date(this.#creacion.getTime());
    }

    get ultimaModificacion(): Date {
        return new Date(this.#ultimaModificacion.getTime());
    }

    get vencimiento(): Date | null {
        return this.#vencimiento
            ? new Date(this.#vencimiento.getTime())
            : null;
    }

    // ACTUALIZAR FECHA DE MODIFICACION
    // Se reutiliza en los distintos métodos de edición
    #actualizarModificacion(): void {
        this.#ultimaModificacion = new Date();
    }

    
    /** 
    * EDITAR NOMBRE:
    * Permite editar el nombre de la tarea 
    * y verifica que cumpla con las condiciones de longitud.
    * @param {string} nuevoNombre - Nuevo nombre de la tarea
    * @returns {boolean} - Retorna true si el nombre fue editado correctamente, false en caso contrario
    */
    EditarNombre(nuevoNombre: string): boolean {
        // trim() elimina los espacios en blanco al inicio y al final
        nuevoNombre = nuevoNombre.trim();

        if (nuevoNombre.length === 0 || nuevoNombre.length > 100) {
            return false;
        }

        this.#nombre = nuevoNombre;
        this.#actualizarModificacion();

        return true;
    }

    
    /** 
    * EDITAR DESCRIPCION:
    * Permite editar la descripción de la tarea 
    * y verifica que cumpla con las condiciones de longitud.
    * @param {string | null} nuevaDescripcion - Nueva descripción de la tarea
    * @returns {boolean} - Retorna true si la descripción fue editada correctamente, false en caso contrario
    */
    EditarDescripcion(nuevaDescripcion: string | null): boolean {
        if (nuevaDescripcion !== null && nuevaDescripcion.length > 500) {
            return false;
        }

        this.#descripcion = nuevaDescripcion;
        this.#actualizarModificacion();

        return true;
    }

   
    /** 
    * EDITAR ESTADO:
    * Permite editar el estado de la tarea 
    * y verifica que el estado sea válido.
    * @param {EstadoTarea} nuevoEstado - Nuevo estado de la tarea (Pendiente, En curso, Terminada, Cancelada)
    * @returns {boolean} - Retorna true si el estado fue editado correctamente, false en caso contrario
    */
    EditarEstado(nuevoEstado: EstadoTarea): boolean {
        if (
            nuevoEstado !== "Pendiente" &&
            nuevoEstado !== "En curso" &&
            nuevoEstado !== "Terminada" &&
            nuevoEstado !== "Cancelada"
        ) {
            return false;
        }

        this.#estado = nuevoEstado;
        this.#actualizarModificacion();

        return true;
    }


    /** 
    * EDITAR DIFICULTAD:
    * Permite editar la dificultad de la tarea 
    * y verifica que la dificultad sea válida.
    * @param {DificultadTarea} nuevaDificultad - Nueva dificultad de la tarea (1, 2, o 3)
    * @returns {boolean} - Retorna true si la dificultad fue editada correctamente, false en caso contrario
    */
    EditarDificultad(nuevaDificultad: DificultadTarea): boolean {

        if (nuevaDificultad !== 1 && nuevaDificultad !== 2 && nuevaDificultad !== 3){
            return false;
        }

        this.#dificultad = nuevaDificultad;
        this.#actualizarModificacion();

        return true;
    }

    
    /** 
    * EDITAR VENCIMIENTO:
    * Permite editar el vencimiento de la tarea 
    * y verifica que la fecha sea válida.
    * @param {Date | null} nuevoVencimiento - Nuevo vencimiento de la tarea
    * @returns {boolean} - Retorna true si el vencimiento fue editado correctamente, false en caso contrario
    */
    EditarVencimiento(nuevoVencimiento: Date | null): boolean {
        if (
            nuevoVencimiento !== null &&
            isNaN(nuevoVencimiento.getTime())
            // isNaN devuelve true si el valor no es un número, lo que indica que la fecha es inválida
        ) {
            return false;
        }

        this.#vencimiento = nuevoVencimiento
            ? new Date(nuevoVencimiento.getTime())
            : null;

        this.#actualizarModificacion();

        return true;
    }
}

