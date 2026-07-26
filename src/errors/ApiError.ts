export class ApiError extends Error {
    public tipo: string;
    public codigoEstado?: number;

    constructor(tipo: string, mensaje: string, codigoEstado?: number) {
        super(mensaje);
        this.name = "ApiError";
        this.tipo = tipo;
        this.codigoEstado = codigoEstado;
    }
}