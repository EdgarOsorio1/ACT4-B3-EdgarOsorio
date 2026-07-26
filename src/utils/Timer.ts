export class Timer {
    private inicio: number = 0;

    iniciar(): void {
        this.inicio = performance.now();
    }

    medir(etiqueta: string): void {
        const transcurrido = (performance.now() - this.inicio).toFixed(2);
        console.log(`  ${etiqueta}: ${transcurrido} ms`);
    }
}