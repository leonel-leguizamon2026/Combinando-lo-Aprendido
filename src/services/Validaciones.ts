import rl from "readline-sync";


                /*
                * FUNCIONES PURAS
                */

/**
 * PARSEAR FECHA DD/MM/AAAA:
 * Convierte un texto con formato DD/MM/AAAA en una fecha válida del calendario.
 * @param {string} texto - Texto ingresado por el usuario.
 * @returns {Date | null} Nueva instancia `Date` si el formato y la fecha son reales; `null` en caso contrario.
 */
export function ParsearFechaDDMMAAAA(texto: string): Date | null {
  const limpio = texto.trim();
  const partes = limpio.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!partes) {
    return null;
  }

  const dia = Number(partes[1]);
  const mes = Number(partes[2]);
  const anio = Number(partes[3]);
  const fecha = new Date(anio, mes - 1, dia);

  const esFechaValida =
    fecha.getFullYear() === anio &&
    fecha.getMonth() === mes - 1 &&
    fecha.getDate() === dia;

  return esFechaValida ? fecha : null;
}

/**
 * ESLONGITUDVALIDA:
 * Valida si una entrada de texto está dentro de un rango de longitud permitido.
 * @param {string} valor - Texto a validar.
 * @param {number} min - Longitud mínima permitida.
 * @param {number} max - Longitud máxima permitida.
 * @returns {boolean} `true` si la longitud está dentro de `[min, max]`, `false` en caso contrario.
 */
export function EsLongitudValida(valor: string, min: number, max: number): boolean {
  return valor.length >= min && valor.length <= max;
}

/**
 * ESOPCIONVALIDA:
 * Valida si una opción está incluida en una lista de opciones permitidas.
 * @param {string} opcion - Opción ingresada por el usuario.
 * @param {string[]} opcionesValidas - Valores permitidos.
 * @returns {boolean} `true` si la opción es válida, `false` si no lo es.
 */
export function EsOpcionValida(opcion: string, opcionesValidas: string[]): boolean {
  return opcionesValidas.includes(opcion.trim());
}


                /*
                * FUNCIONES IMPURAS
                */

/**
 * LEERINDICELISTA:
 * Solicita un número de elemento (1..total) o 0 para volver, validando que sea un entero en rango.
 * @param {number} totalItems - Cantidad de elementos disponibles en la lista.
 * @param {string} [mensaje="Ingrese el numero o 0 para volver: "] - Texto del prompt.
 * @returns {number | null} Índice en base 0 (`0` a `totalItems - 1`), o `null` si el usuario elige `0` o ingresa un valor inválido.
 */
export function LeerIndiceLista( totalItems: number, mensaje = "Ingrese el numero o 0 para volver: "):
 number | null {
  const opcion = rl.question(mensaje);
  if (opcion.trim() === "0") {
    return null;
  }

  const indice = Number(opcion);
  if (!Number.isInteger(indice) || indice < 1 || indice > totalItems) {
    console.log("Valor invalido.");
    return null;
  }

  return indice - 1;
}