// Importar variables y funciones necesarias de otras utilidades

import {SECRET_KEY} from './env';
import {encryptSha256} from './hash';



// Funcion para encriptar la clave secreta usando la función encryptSha256
// E imprime la clave secreta encriptada en la consola

export function logEncryptedSecret(): void {
    const encryptedSecret = encryptSha256(SECRET_KEY!);
    console.log("Clave secreta del ambiente es:", `${encryptedSecret}`);
}           



// Funcion para imprimir fecha y hora que finaliza el test
export function logTestEndDate(): void {
    const endDate = new Date().toLocaleString();
    console.log("Fecha y hora de finalización del test:", `${endDate}`);
}

