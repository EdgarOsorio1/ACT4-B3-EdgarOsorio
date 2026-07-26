import { API_URL, TIMEOUT_MS } from "../config/ApiConfig";
import { ApiError } from "../errors/ApiError";
import { Usuario } from "../models/Usuario";

export class ApiService {

    async obtenerUsuarios(): Promise<Usuario[]> {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

        try {
            const respuesta = await fetch(API_URL, { signal: controller.signal });
            clearTimeout(timeoutId);

            if (!respuesta.ok) {
                throw new ApiError(
                    "RESPUESTA_INVALIDA",
                    `La API respondió con estado ${respuesta.status}`,
                    respuesta.status
                );
            }

            const datos = await respuesta.json();

            if (!Array.isArray(datos)) {
                throw new ApiError("DATOS_MAL_FORMADOS", "La respuesta no es un arreglo válido.");
            }

            return this.transformarDatos(datos);

        } catch (error: any) {
            clearTimeout(timeoutId);

            if (error.name === "AbortError") {
                throw new ApiError("TIMEOUT", "La petición excedió el tiempo de espera.");
            }

            if (error instanceof ApiError) {
                throw error;
            }

            if (error instanceof TypeError) {
                throw new ApiError("ERROR_RED", `Fallo de red o DNS: ${error.message}`);
            }

            throw new ApiError("ERROR_DESCONOCIDO", error.message ?? "Error no identificado.");
        }
    }

    private transformarDatos(datos: any[]): Usuario[] {
        return datos.map((u) => ({
            id: u.id,
            nombre: u.name,
            correo: u.email,
            ciudad: u.address?.city ?? "Desconocida",
            empresa: u.company?.name ?? "Sin empresa"
        }));
    }
}