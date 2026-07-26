export class Logger {
    static info(mensaje: string): void {
        console.log(`[INFO] ${mensaje}`);
    }

    static error(tipo: string, mensaje: string): void {
        console.error(`[ERROR - ${tipo}] ${mensaje}`);
    }

    static exito(mensaje: string): void {
        console.log(`[ÉXITO] ${mensaje}`);
    }
}