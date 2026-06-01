import { test, expect } from "@playwright/test";
// Importar funciones para loguear información encriptada y la fecha de finalización del test
import {logEncryptedSecret, logTestEndDate } from "../../utils/logger";
// Importar la funciones necesarias para la prueba
import {searchCars, selectCarAndFillBooking, paymentCar} from "../../utils/carsHelper";

test("Validar el pago de un auto", async ({ page }) => {

    logEncryptedSecret();  // Loguear SHA256
    await searchCars(page); // Buscar autos
    await selectCarAndFillBooking(page); // Seleccionar auto y llenar booking
    await paymentCar(page); // Realizar el pago del auto

    logTestEndDate();

});



