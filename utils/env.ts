import dotenv from "dotenv";
import path from "path";

// Carga la variable del ambiente, sino usar qa por dedecto
const environment  = process.env.NODE_ENV || "qa";

// Construye la ruta al archivo .env correspondiente al ambiente, bien sea .env.qa o .env.cert
const envFile = `.env.${environment}`;

// Carga la ambiente correspondiente, guardado en envFile  
dotenv.config(
    { path: path.resolve(process.cwd(), envFile) 
    });

// Exporta el ambiente para su uso en el resto del proyecto
export const env = environment;

// Exportar la SECRET_KEY y DEBUG para su uso en el resto del proyecto
export const SECRET_KEY = process.env.SECRET_KEY ;
export const DEBUG = process.env.DEBUG === "True" ;

// Confirmar que la clave se ha cargado correctamente sino detener la aplicación
if (!process.env.SECRET_KEY) {
    console.error("Error: SECRET_KEY no se ha definido en el archivo de ambiente.");
    process.exit(1); // Detener la aplicación con un código de error
}
