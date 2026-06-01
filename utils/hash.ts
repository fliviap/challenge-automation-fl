import SHA256 from "crypto-js/sha256.js";


// Recibe el texto y lo encripta usando SHA256, luego devuelve el resultado como una cadena de texto
export function encryptSha256(value: string): string {
    const encryptedValue = SHA256(value);
    return encryptedValue.toString();
}




