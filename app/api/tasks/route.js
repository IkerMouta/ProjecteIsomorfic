import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

// Ruta del fitxer de tasques
const carpeta = process.env.RAILWAY_VOLUME_MOUNT_PATH || process.cwd();
const fitxer = path.join(carpeta, 'tasks.json');

// Crear el fitxer si no existeix
function prepararFitxer() {
    if (!fs.existsSync(fitxer)) {
        fs.writeFileSync(fitxer, '[]');
    }
}

// Obtenir les tasques
export function GET() {
    try {
        prepararFitxer();

        const dades = fs.readFileSync(fitxer, 'utf8');
        const tasques = JSON.parse(dades);

        return Response.json(tasques);

    } catch (error) {
        return Response.json(
            { error: 'Error llegint les tasques' },
            { status: 500 }
        );
    }
}

// Guardar les tasques
export async function POST(request) {
    try {
        prepararFitxer();

        const tasques = await request.json();

        if (!Array.isArray(tasques)) {
            return Response.json(
                { error: 'Dades incorrectes' },
                { status: 400 }
            );
        }

        fs.writeFileSync(fitxer, JSON.stringify(tasques, null, 2));

        return Response.json(tasques);

    } catch (error) {
        return Response.json(
            { error: 'Error guardant les tasques' },
            { status: 500 }
        );
    }
}