import { ApiService } from "./services/ApiService";
import { FileService } from "./data/FileService";
import { Logger } from "./utils/Logger";
import { Timer } from "./utils/Timer";
import { ApiError } from "./errors/ApiError";

async function main() {
    const apiService = new ApiService();
    const fileService = new FileService();
    const timer = new Timer();

    Logger.info("Iniciando consumo de API...");
    timer.iniciar();

    try {
        const usuarios = await apiService.obtenerUsuarios();
        timer.medir("Tiempo de petición a la API");

        await fileService.guardar(usuarios);
        timer.medir("Tiempo total (API + guardado)");

        Logger.exito(`Se guardaron ${usuarios.length} usuarios correctamente.`);

    } catch (error) {
        if (error instanceof ApiError) {
            Logger.error(error.tipo, error.message);
        } else {
            Logger.error("ERROR_INESPERADO", (error as Error).message);
        }
    }
}

main();