import { ElectrodomesticoRepository } from "../data/ElectrodomesticoRepository";
import { Electrodomestico } from "../models/Electrodomestico";

export class ElectrodomesticoService {
    private repository = new ElectrodomesticoRepository();

    async listar(): Promise<Electrodomestico[]> {
        return await this.repository.obtenerElectrodomesticos();
    }

    async agregar(electrodomestico: Electrodomestico): Promise<void> {
        try {
            const electrodomesticos = await this.repository.obtenerElectrodomesticos();
            const existe = electrodomesticos.some(e => e.id === electrodomestico.id);
            if (existe) {
                console.log("Ya existe un electrodoméstico con ese ID.");
                return;
            }
            electrodomesticos.push(electrodomestico);
            await this.repository.guardarElectrodomesticos(electrodomesticos);
            console.log("Electrodoméstico creado correctamente.");
        } catch (error) {
            console.log("Error al crear el electrodoméstico.");
        }
    }

    async actualizar(electrodomestico: Electrodomestico): Promise<void> {
        try {
            const electrodomesticos = await this.repository.obtenerElectrodomesticos();
            const indice = electrodomesticos.findIndex(e => e.id === electrodomestico.id);
            if (indice === -1) {
                console.log("El electrodoméstico no existe.");
                return;
            }
            electrodomesticos[indice] = electrodomestico;
            await this.repository.guardarElectrodomesticos(electrodomesticos);
            console.log("Electrodoméstico Actualizado.");
        } catch (error) {
            console.log("Error al actualizar el electrodoméstico.");
        }
    }

    async eliminar(id: number): Promise<void> {
        try {
            const electrodomesticos = await this.repository.obtenerElectrodomesticos();
            const nuevos = electrodomesticos.filter(e => e.id !== id);
            if (nuevos.length === electrodomesticos.length) {
                console.log("El electrodoméstico no existe.");
                return;
            }
            await this.repository.guardarElectrodomesticos(nuevos);
            console.log("Electrodoméstico eliminado.");
        } catch (error) {
            console.log("Error al eliminar.");
        }
    }

    async buscarPorId(id: number): Promise<Electrodomestico | undefined> {
        try {
            return await this.repository.buscarElectrodomesticoPorId(id);
        } catch (error) {
            console.log("Error al buscar el electrodoméstico.");
            return undefined;
        }
    }
}