import {expect, Page}  from '@playwright/test';


// Función para cerrar el datepicker si se queda abierto, pasa en algunos navegadores o por alguna razón no se cierra al hacer click fuera del calendario
export async function closeDatepicker(page: Page) {
    await page.keyboard.press('Escape').catch(() => {}); // cuando sirve el escape para cerrar el datepicker
    await page.mouse.click(10, 10).catch(() => {}); // clicks afuera del datepicker para cerrarlo
    await page.locator('.datepicker-overlay')  }



    
// FUNCION PARA REUTILIZAR LA BUSQUEDA DE CARROS EN OTROS TESTS
export async function searchCars(page: Page) {
    await page.goto("https://phptravels.net/"); // Ir a la pagina web para reservar autos, home
    await expect(page) .toHaveURL(/phptravels/); // Confirmar que cargo la pagina correcta
    const closeModalButton = page.getByRole('button', { name: 'I Understand & Continue' }); // Cerrar modal demo si aparece y los que aparezcan
    if (await closeModalButton.isVisible().catch(() => false)) {
    await closeModalButton.click();} // Cerrar el modal si es visible
    await page.getByRole('tab', { name: /Cars/i }).click(); // Ir a la pestaña de cars

    await expect(page.getByRole('textbox', { name: 'City or Airport' })).toBeVisible(); // Validar que se muestre el formulario de búsqueda de autos
    await page.getByRole('textbox', { name: 'City or Airport' }).fill('Barcelona'); // Llenamos los datos de ciudad de origen del carro
    await page.getByText('Barcelona International').click();

    await page.getByRole('textbox', { name: 'Same As Pick-up' }).fill('Barcelona'); // Llenamos los datos de ciudad de destino del carro
    await page.getByText('Barcelona International').click();

    await page.locator( 'input[name="pickup_date"]' ).click(); // Llenamos los datos de fecha de recogida
    await page.locator('div.day:visible', { hasText: /^7$/ }).first().click();
    await closeDatepicker(page); // Cerramos el datepicker por si queda abierto

    await page.locator( 'input[name="return_date"]' ).click(); // Llenamos los datos de fecha de devolución
    await page.locator( 'div.day:visible', { hasText: /^14$/ } ).first().click();
    await closeDatepicker(page); // Cerramos el datepicker por si queda abierto

    await page.getByRole('button', { name: 'Search Cars' }).click(); // Hacer click en el botón de búsqueda de autos
    await expect(page) .toHaveURL(/cars\/rental/); // Validar que se redirija a la página de resultados de búsqueda de autos

}



// FUNCION PARA REUTILIZAR  LA SELECCION DE UN CARRO  
export async function selectCarAndFillBooking(page: Page) {
    await page.locator('button[id^="book-btn"]').first().click();// Seleccionar el primer auto de la lista de resultados
    await expect(page).toHaveURL(/booking|invoice/i); // Validar que se redirija a la página de booking o invoice
    await page.locator('.radio-custom').first().click(); 
    
    //LLENAR FORMULARIO DE BOOKING
    await page.getByRole('combobox').first().selectOption('Mrs'); // Seleccionar título 
    await page.getByRole('textbox', {name: 'Enter First Name'}).fill('Maria'); // Llenar nombre
    await page.getByRole('textbox', {name: 'Enter Last Name'}).fill('Apellido'); // Llenar apellido
    await page.getByRole('textbox', {name: 'Enter Email'}).fill('mail@test.com'); // Llenar email
    await page.getByRole('combobox').nth(1).selectOption('CO');    // Seleccionar país
    await page.getByRole('textbox', {name: 'Enter Phone Number'}).fill('85925634');    // Llenar teléfono
    await page.getByRole('textbox', {name: 'Any Special Requests or Notes'}).fill('Special Note');  // Llenar el campo de notas especiales
    await page.getByText('check',{ exact: true }).nth(3).click(); // Hacer click en el checkbox de "I have read and accept the terms and conditions"
    await page.getByRole('button', {name: /Confirm Booking/i}).click(); 
    await page.waitForURL(/invoice/, {waitUntil: 'domcontentloaded',timeout: 15000});// Validar que se redirija a la página de invoice o checkout

}
 



// FUNCION PARA REUTILIZAR EL PAGO  
export async function paymentCar(page: Page) { 
    await page.waitForLoadState('domcontentloaded'); // Esperar URL invoice 
    await expect(page) .toHaveURL(/invoice/); // Esperar botón Make Payment visible 

    const stripeButton =page.getByText('Pay with Stripe');
    await expect(stripeButton).toBeVisible({timeout: 15000}); // Esperar que se muestre el botón de pago de Stripe
    await stripeButton.click();

    // LLENAR DATOS DE PAGO 
    await page.getByRole('button', { name: /Proceed to Payment/i }).click(); // Nombre tarjeta 
    await page.getByRole('textbox', { name: 'Nombre del titular de tarjeta' }).fill('Maria Apellido'); // Número tarjeta 
    await page.getByRole('textbox', { name: 'Número de la tarjeta' }).fill('4242 4242 4242 4242'); // Expiración 
    await page.getByRole('textbox', { name: 'Fecha de vencimiento' }).fill('01 / 29'); // CVC 
    await page.getByRole('textbox', { name: 'CVC' }).fill('123'); // Confirmar pago 
    await page.getByTestId( 'hosted-payment-submit-button' ).click();
    

}