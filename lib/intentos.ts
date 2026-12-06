/**
 * Cuántos intentos fallidos bastan para abrir el módulo siguiente.
 *
 * Los tests piden 4 de 5, y uno de los cinco es una respuesta escrita que no
 * se puede acertar "por casualidad". Con el puntaje exigido y las mismas
 * preguntas en cada intento, un estudiante puede quedarse días en el mismo
 * módulo sin que eso diga nada de lo que sabe (en producto ganador, uno
 * necesitó 8 intentos). A los tres intentos el siguiente módulo se abre solo;
 * el test se puede seguir repitiendo para aprobarlo de verdad.
 */
export const INTENTOS_PARA_AVANZAR = 3;
