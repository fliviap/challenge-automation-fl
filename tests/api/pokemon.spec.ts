import { test, expect } from "@playwright/test";
import { readPokemonData } from "../../utils/excelReader";
import { logEncryptedSecret, logTestEndDate } from "../../utils/logger";


// Construir el array de datos de prueba a partir del archivo Excel usando la función readPokemonData
const pokemonData = readPokemonData();

// Con un for se contruira un bucle que itere sobre cada objeto del array pokemonData, y se creará un test
for (const poke of pokemonData) {
    
    // Iniciamos el test con un título que incluya el nombre del pokemon, para entenderlo 
    test(`Validaremos el ID y NAME del siguiente pokemon: ${poke.name}`,
        async ({ request }) => {
            // Imprimir el SHA256 antes de cada test
            logEncryptedSecret();
            // Marcamos inicio de test para calcular el tiempo de ejecución
            const startTimeID = Date.now();
            // Construimos nuestro GET con el ID del pokemon, y se espera un status 200
            const responseID = await request.get(`https://pokeapi.co/api/v2/pokemon/${poke.id}`);
            // Calculamos el tiempo de ejecución del test
            const responseIdTime = Date.now() - startTimeID;

            // Validaciones 
            expect(responseID.status()).toBe(200); //Validaciones status 200
            expect(responseIdTime).toBeLessThan(10000); // Validar que la respuesta se reciba en menos de 10 segundos

            const bodyPokemon = await responseID.json(); // Convertir la respuesta a JSON
            expect (bodyPokemon.id).toBe(poke.id); // Validar que el ID del pokemon en la respuesta coincida con el Excel
            expect (bodyPokemon.name).toBe(poke.name); // Validar que el nombre del pokemon en la respuesta coincida con el Excel
            expect (bodyPokemon.abilities.length).toBeGreaterThan(0); // Validar que el pokemon tenga al menos una habilidad

            const expectAbilities = poke.abilities.split(',').map(ability=> ability.trim().toLowerCase()); // Convertir las habilidades a un array y normalizar el formato
            const actualAbilities = bodyPokemon.abilities.map((ability: any) => ability.ability.name.toLowerCase()); // Obtener las habilidades reales del pokemon y normalizar el formato
            // for para que valide ada habilidad
            for (const ability of expectAbilities) {
                expect(actualAbilities).toContain(ability); // Validar que cada habilidad esperada esté presente en las habilidades reales del pokemon
            }



            // Marcamos inicio de test para calcular el tiempo de ejecución
            const startTimeName = Date.now();
            // Construir el GET con el nombre del pokemon
            const responseName = await request.get(`https://pokeapi.co/api/v2/pokemon/${poke.name}`);
            const responseNameTime = Date.now() - startTimeName;

            // Validaciones
            expect(responseName.status()).toBe(200); // Validar status 200
            expect(responseNameTime).toBeLessThan(10000); // Validar que la respuesta se reciba en menos de 10 segundos
            
            const bodyPokemonName = await responseName.json(); // Convertir la respuesta a JSON
            expect (bodyPokemonName.id).toBe(poke.id); // Validar que el ID del pokemon en la respuesta coincida con el Excel
            expect (bodyPokemonName.name).toBe(poke.name); // Validar que el nombre del pokemon en la respuesta coincida con el Excel

            logTestEndDate(); // Imprimir la fecha y hora de finalización del test

        }); 
    }
