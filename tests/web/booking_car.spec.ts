import { test, expect } from "@playwright/test";
// Importar funciones para loguear información encriptada y la fecha de finalización del test
import {logEncryptedSecret, logTestEndDate } from "../../utils/logger";
// Importar la funciones necesarias para la prueba
import {searchCars, selectCarAndFillBooking } from "../../utils/carsHelper";

test("Validar la reserva de un auto", async ({ page }) => {

    logEncryptedSecret();  // Loguear SHA256

    await searchCars(page); // Buscar autos

    await selectCarAndFillBooking(page); // Seleccionar auto y llenar booking

    await expect(page).toHaveURL(/invoice|booking/i); // Validar invoice o checkout

    logTestEndDate();
  }
);
