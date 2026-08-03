import { readFile, writeFile } from "fs/promises"; 
import { Electrodomestico } from "../models/Electrodomestico";

export class ElectrodomesticoRepository {
    private ruta = "./src/data/electrodomesticos.json";

    async obtenerElectrodomesticos(): Promise<Electrodomestico[]> {
        try {
            const datos = await readFile(this.ruta, "utf-8");
            return JSON.parse(datos);            
        } catch (error) {
            console.log(error);
            return [];
        }
    }

    async guardarElectrodomesticos(electrodomestico: Electrodomestico[]): Promise<void> {
        try {
            await writeFile(
                this.ruta,
                JSON.stringify(electrodomestico, null, 4)
            );
        } catch (error) {
            console.log(error);
        }
    }

    async actualizarElectrodomesticos(electrodomestico: Electrodomestico): Promise<void> {
        try {
            const electrodomesticos = await this.obtenerElectrodomesticos();
            const indice = electrodomesticos.findIndex(e => e.id === electrodomestico.id);

            if (indice !== -1) {
                electrodomesticos[indice] = electrodomestico;
                await this.guardarElectrodomesticos(electrodomesticos);
            } 
        } catch (error) {
            console.log(error);
        }
    }
    
    async eliminarElectrodomesticos(id: number): Promise<void> {
        try {
            const electrodomesticos = await this.obtenerElectrodomesticos();
            const indice = electrodomesticos.findIndex(e => e.id === id);

            if (indice === -1) {
                console.log("El electrodoméstico no existe.");
                return;
            }

            electrodomesticos.splice(indice, 1);
            await this.guardarElectrodomesticos(electrodomesticos);
            console.log("Electrodoméstico eliminado correctamente.");
        } catch (error) {
            console.log("Error al eliminar el electrodoméstico.");
        }
    }

    async buscarElectrodomesticoPorId(id: number): Promise<Electrodomestico | undefined> {
        try {
            const electrodomesticos = await this.obtenerElectrodomesticos();
            return electrodomesticos.find(e => e.id === id);
        } catch (error) {
            console.log("Error al buscar el electrodoméstico.");
            return undefined;
        }
    }
}