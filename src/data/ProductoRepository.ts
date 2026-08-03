import { readFile, writeFile } from "fs/promises";  
import { Producto } from "../models/Producto";

export class ProductoRepository {
    // Dar la ruta de doden se almacenara mi archivo JSON
    private ruta = "./src/data/productos.json";

    // Método para obtener productos | mostar datos
    async obtenerProductos(): Promise<Producto[]> {
        try {
            const datos = await readFile(this.ruta, "utf-8");

            return JSON.parse(datos);            
        } catch (error) {
            console.log(error);
            return [];
        }
    }

    // Método para guardar productos | escribir datos
    async guardarProductos(producto: Producto[]): Promise<void> {
        try {
            await writeFile(
                this.ruta,
                JSON.stringify(producto, null, 4)
            );

        } catch (error) {
            console.log(error);
        }
    }

    //Metodo para actualizar productos | actualizar datos
    async actualizarProductos(producto: Producto): Promise<void> {
        try {
            const productos = await this.obtenerProductos();
            const indice = productos.findIndex(p => p.id === producto.id);

            if (indice !== -1) {
                productos[indice] = producto;
                await this.guardarProductos(productos);
            } 
        } catch (error) {
            console.log(error);
        }
    }
    
    //Metodo para eliminar productos | eliminar datos
    async eliminarProductos(id: number): Promise<void> {
        try {
            const productos = await this.obtenerProductos();

            const indice = productos.findIndex(p => p.id === id);

            if (indice === -1) {
                console.log("El producto no existe.");
                return;
            }

            productos.splice(indice, 1);
            await this.guardarProductos(productos);
            console.log("Producto eliminado correctamente.");
        } catch (error) {
            console.log("Error al eliminar el producto.");
        }
    }

    async buscarProductoPorId(id: number): Promise<Producto | undefined> {
        try {
            const productos = await this.obtenerProductos();
            return productos.find(p => p.id === id);
        } catch (error) {
            console.log("Error al buscar el producto.");
            return undefined;
        }
    }
}