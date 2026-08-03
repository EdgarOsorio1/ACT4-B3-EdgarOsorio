import { ElectrodomesticoService } from "../service/ElectrodomesticoService";
import { ProductoService } from "../service/ProductoService";
import { rl } from "../utils/Readline";

const serviceProducto = new ProductoService();
const serviceElectrodomestico = new ElectrodomesticoService();

export async function menuUsuario() {
    let opcion = 3;

    while (true) {
        console.log("\n--- MENU PRINCIPAL ---");
        console.log(`| 1. PRODUCTOS           |`);
        console.log(`| 2. ELECTRODOMESTICOS   |`);
        console.log(`| 3. Salir               |`);

        opcion = Number(await rl.question("Seleccione una opción: "));

        if (opcion === 3) {
            console.log("Saliendo del menú de usuario...");
            break;
        }

        switch (opcion) {
            case 1: {
                let salirProductos = false;
                while (!salirProductos) {
                    console.log("\n--- MENÚ PRODUCTOS ---");
                    console.log(`| 1. LISTAR PRODUCTOS      |`);
                    console.log(`| 2. BUSCAR PRODUCTO POR ID|`);
                    console.log(`| 3. COMPRAR               |`);
                    console.log(`| 4. REGRESAR              |`);

                    const opcionProductos = Number(await rl.question("Seleccione una opción: "));

                    switch (opcionProductos) {
                        case 1:
                            console.table(await serviceProducto.listar());
                            break;
                        case 2: {
                            const idBuscar = Number(await rl.question("ID del producto a buscar: "));
                            const productoEncontrado = await serviceProducto.buscarPorId(idBuscar);
                            if (productoEncontrado) {
                                console.table([productoEncontrado]);
                            } else {
                                console.log("Producto no encontrado.");
                            }
                            break;
                        }
                        case 3: {
                            const idComprar = Number(await rl.question("ID del producto a comprar: "));
                            const producto = await serviceProducto.buscarPorId(idComprar);

                            if (!producto) {
                                console.log("Error: El producto no existe.");
                                break;
                            }

                            const cantidadAComprar = Number(await rl.question(`Ingrese la cantidad a comprar (Stock actual: ${producto.cantidad}): `));

                            if (cantidadAComprar <= 0) {
                                console.log("La cantidad debe ser mayor a 0.");
                                break;
                            }

                            if (cantidadAComprar > producto.cantidad) {
                                console.log(`Stock insuficiente. Solo quedan ${producto.cantidad} unidades.`);
                                break;
                            }

                            producto.cantidad -= cantidadAComprar;
                            await serviceProducto.actualizar(producto);

                            const total = cantidadAComprar * producto.precio;
                            console.log(`\n¡Compra realizada con éxito!`);
                            console.log(`Total pagado: $${total}`);
                            console.log(`Quedan ${producto.cantidad} unidades disponibles de ${producto.nombre}.`);
                            break;
                        }
                        case 4:
                            salirProductos = true;
                            break;
                        default:
                            console.log("Opción no válida.");
                            break;
                    }
                }
                break;
            }

            case 2: {
                let salirElectrodomesticos = false;
                while (!salirElectrodomesticos) {
                    console.log("\n--- MENÚ ELECTRODOMESTICOS ---");
                    console.log("| 1. AGREGAR ELECTRODOMESTICO     |")
                    console.log(`| 2. LISTAR ELECTRODOMESTICOS     |`);
                    console.log(`| 3. BUSCAR ELECTRODOMESTICO POR ID|`);
                    console.log(`| 4. REGRESAR                     |`);

                    const opcionElectrodomesticos = Number(await rl.question("Seleccione una opción: "));

                    switch (opcionElectrodomesticos) {
                        case 1: {
                            const id = Number(await rl.question("ID: "));
                            const nombre = await rl.question("Nombre: ");
                            const tipo = await rl.question("Tipo: ");
                            const marca = await rl.question("Marca: ");
                            const garantiaMeses = Number(await rl.question("Garantía (meses): "));
                            const voltaje = await rl.question("Voltaje: ");

                            await serviceElectrodomestico.agregar({ id, nombre, tipo, marca, garantiaMeses, voltaje });
                            break;
                        }
                        case 2:
                            console.table(await serviceElectrodomestico.listar());
                            break;
                        case 3: {
                            const idBuscar = Number(await rl.question("ID del electrodoméstico a buscar: "));
                            const electrodomesticoEncontrado = await serviceElectrodomestico.buscarPorId(idBuscar);
                            if (electrodomesticoEncontrado) {
                                console.table([electrodomesticoEncontrado]);
                            } else {
                                console.log("Electrodoméstico no encontrado.");
                            }
                            break;
                        }
                        case 4:
                            salirElectrodomesticos = true;
                            break;
                        default:
                            console.log("Opción no válida.");
                            break;
                    }
                }
                break;
            }

            default:
                console.log("Opción principal no válida.");
                break;
        }
    }
}