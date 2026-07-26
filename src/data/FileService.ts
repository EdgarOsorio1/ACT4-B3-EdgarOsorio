import { writeFile } from "fs/promises";
import { Usuario } from "../models/Usuario";
import { ApiError } from "../errors/ApiError";

export class FileService {
    private ruta = "./src/data/UsuariosGuardados.json";

    async guardar(usuarios: Usuario[]): Promise<void> {
        try {
            const contenido = {
                fechaConsulta: new Date().toISOString(),
                totalRegistros: usuarios.length,
                usuarios
            };

            await writeFile(this.ruta, JSON.stringify(contenido, null, 4), "utf-8");
        } catch (error: any) {
            throw new ApiError("ERROR_ESCRITURA", `No se pudo guardar el archivo: ${error.message}`);
        }
    }
}