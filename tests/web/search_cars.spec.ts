import { test } from "@playwright/test";
// Importar la funciones necesarias para la prueba
import { searchCars } from "../../utils/carsHelper";
// Importar funciones para loguear información encriptada y la fecha de finalización del test
import { logEncryptedSecret,logTestEndDate } from "../../utils/logger";


test("Validar que se pueda buscar un auto segun destino y fecha", async ({ page }) => {
  
  logEncryptedSecret();  // Loguear SHA256

  await searchCars(page); // Ejecutar la función de búsqueda de autos

  logTestEndDate(); // Loguear fecha de finalización del test

  }
);
