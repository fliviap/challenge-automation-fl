import * as XLSX from 'xlsx';
import path from 'path';

// Exportar lo el formato que se espera de los datos pokemon, con id, name y abilities
export type PokemonDataTest = {
    id: number;
    name: string;
    abilities: string
}

// Función para leer el archivo Excel y retornar un array de objetos PokemonData
// Se especifica la ruta del archivo Excel, se lee el archivo, se obtiene la primera hoja y se convierte a JSON usando XLSX.utils.sheet_to_json
export function readPokemonData(): PokemonDataTest[] {
    const filePath = path.resolve(process.cwd(), 'tests/api/pokemon_data.xlsx');
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];  
    return XLSX.utils.sheet_to_json(worksheet) as PokemonDataTest[];
}



