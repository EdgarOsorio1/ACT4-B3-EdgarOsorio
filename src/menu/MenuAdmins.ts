import { Estado } from "../models/Estado";
import { Rol } from "../models/Rol";
import { ElectrodomesticoService } from "../service/ElectrodomesticoService";
import { ProductoService } from "../service/ProductoService";
import { UsuarioService } from "../service/UsuarioService";
import { rl } from "../utils/Readline";

const serviceUsuario = new UsuarioService();
const serviceProducto = new ProductoService();
const serviceElectrodomestico = new ElectrodomesticoService();

export async function menuAdmins() {
    let opcion = 4;

    while (true) {
        console.log("\n--- MENU PRINCIPAL ADMIN ---");
        console.log(`| 1. USUARIOS            |`);
        console.log(`| 2. PRODUCTOS           |`);
        console.log(`| 3. ELECTRODOMESTICOS   |`);
        console.log(`| 4. Salir               |`);

        opcion = Number(await rl.question("Seleccione una opción: "));

        if (opcion === 4) {
            console.log("Saliendo del menú de administrador...");
            break;
        }

        switch (opcion) {
            case 1: {
                let salirUsuarios = false;
                while (!salirUsuarios) {
                    console.log("\n--- MENÚ USUARIOS ---");
                    console.log(`| 1. AGREGAR USUARIO       |`);
                    console.log(`| 2. LISTAR USUARIOS        |`);
                    console.log(`| 3. ACTUALIZAR USUARIO    |`);
                    console.log(`| 4. ELIMINAR USUARIO      |`);
                    console.log(`| 5. BUSCAR USUARIO POR ID |`);
                    console.log(`| 6. REGRESAR              |`);

                    const opcionUsuarios = Number(await rl.question("Seleccione una opción: "));

                    switch (opcionUsuarios) {
                        case 1: {
                            const id = Number(await rl.question("ID: "));
                            const nombre = await rl.question("Nombre: ");
                            const apellido = await rl.question("Apellido: ");
                            const edad = Number(await rl.question("Edad: "));
                            const correo = await rl.question("Correo: ");
                            const contrasena = Number(await rl.question("Contraseña: "));
                            const rolTexto = await rl.question("Rol: ");
                            const estadoTexto = await rl.question("Estado: ");

                            await serviceUsuario.agregar({
                                id, nombre, apellido, edad, correo, contrasena,
                                rol: rolTexto.toUpperCase() as Rol,
                                estado: estadoTexto.toUpperCase() as Estado
                            });
                            break;
                        }
                        case 2:
                            console.table(await serviceUsuario.listar());
                            break;
                        case 3: {
                            const idActualizar = Number(await rl.question("ID del usuario a actualizar: "));
                            const nombreActualizar = await rl.question("Nuevo nombre: ");
                            const apellidoActualizar = await rl.question("Nuevo apellido: ");
                            const edadActualizar = Number(await rl.question("Nueva edad: "));
                            const correoActualizar = await rl.question("Nuevo correo: ");
                            const contrasenaActualizar = Number(await rl.question("Nueva contraseña: "));
                            const rolTextoActualizar = await rl.question("Nuevo rol: ");
                            const estadoTextoActualizar = await rl.question("Nuevo estado: ");

                            await serviceUsuario.actualizar({
                                id: idActualizar, nombre: nombreActualizar, apellido: apellidoActualizar,
                                edad: edadActualizar, correo: correoActualizar, contrasena: contrasenaActualizar,
                                rol: rolTextoActualizar.toUpperCase() as Rol,
                                estado: estadoTextoActualizar.toUpperCase() as Estado
                            });
                            break;
                        }
                        case 4: {
                            const idEliminar = Number(await rl.question("ID del usuario a eliminar: "));
                            await serviceUsuario.eliminar(idEliminar);
                            break;
                        }
                        case 5: {
                            const idBuscar = Number(await rl.question("ID del usuario a buscar: "));
                            const usuarioEncontrado = await serviceUsuario.buscarPorId(idBuscar);
                            if (usuarioEncontrado) {
                                console.table([usuarioEncontrado]);
                            } else {
                                console.log("Usuario no encontrado.");
                            }
                            break;
                        }
                        case 6:
                            salirUsuarios = true;
                            break;
                        default:
                            console.log("Opción no válida.");
                            break;
                    }
                }
                break;
            }

            case 2: {
                let salirProductos = false;
                while (!salirProductos) {
                    console.log("\n--- MENÚ PRODUCTOS ---");
                    console.log(`| 1. AGREGAR PRODUCTO       |`);
                    console.log(`| 2. LISTAR PRODUCTOS       |`);
                    console.log(`| 3. ACTUALIZAR PRODUCTO   |`);
                    console.log(`| 4. ELIMINAR PRODUCTO     |`);
                    console.log(`| 5. BUSCAR PRODUCTO POR ID|`);
                    console.log(`| 6. REGRESAR              |`);

                    const opcionProductos = Number(await rl.question("Seleccione una opción: "));

                    switch (opcionProductos) {
                        case 1: {
                            const id = Number(await rl.question("ID: "));
                            const nombre = await rl.question("Nombre: ");
                            const descripcion = await rl.question("Descripción: ");
                            const precio = Number(await rl.question("Precio: "));
                            const cantidad = Number(await rl.question("Cantidad: "));

                            await serviceProducto.agregar({ id, nombre, descripcion, precio, cantidad });
                            break;
                        }
                        case 2:
                            console.table(await serviceProducto.listar());
                            break;
                        case 3: {
                            const idActualizar = Number(await rl.question("ID del producto a actualizar: "));
                            const nombreActualizar = await rl.question("Nuevo nombre: ");
                            const descripcionActualizar = await rl.question("Nueva descripción: ");
                            const precioActualizar = Number(await rl.question("Nuevo precio: "));
                            const cantidadActualizar = Number(await rl.question("Nueva cantidad: "));

                            await serviceProducto.actualizar({
                                id: idActualizar, nombre: nombreActualizar, descripcion: descripcionActualizar,
                                precio: precioActualizar, cantidad: cantidadActualizar
                            });
                            break;
                        }
                        case 4: {
                            const idEliminar = Number(await rl.question("ID del producto a eliminar: "));
                            await serviceProducto.eliminar(idEliminar);
                            break;
                        }
                        case 5: {
                            const idBuscar = Number(await rl.question("ID del producto a buscar: "));
                            const productoEncontrado = await serviceProducto.buscarPorId(idBuscar);
                            if (productoEncontrado) {
                                console.table([productoEncontrado]);
                            } else {
                                console.log("Producto no encontrado.");
                            }
                            break;
                        }
                        case 6:
                            salirProductos = true;
                            break;
                        default:
                            console.log("Opción no válida.");
                            break;
                    }
                }
                break;
            }

            case 3: {
                let salirElectrodomesticos = false;
                while (!salirElectrodomesticos) {
                    console.log("\n--- MENÚ ELECTRODOMESTICOS ---");
                    console.log(`| 1. AGREGAR ELECTRODOMESTICO     |`);
                    console.log(`| 2. LISTAR ELECTRODOMESTICOS     |`);
                    console.log(`| 3. ACTUALIZAR ELECTRODOMESTICO  |`);
                    console.log(`| 4. ELIMINAR ELECTRODOMESTICO    |`);
                    console.log(`| 5. BUSCAR POR ID                |`);
                    console.log(`| 6. REGRESAR                     |`);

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
                            const idActualizar = Number(await rl.question("ID del electrodoméstico a actualizar: "));
                            const nombreActualizar = await rl.question("Nuevo nombre: ");
                            const tipoActualizar = await rl.question("Nuevo tipo: ");
                            const marcaActualizar = await rl.question("Nueva marca: ");
                            const garantiaActualizar = Number(await rl.question("Nueva garantía (meses): "));
                            const voltajeActualizar = await rl.question("Nuevo voltaje: ");

                            await serviceElectrodomestico.actualizar({
                                id: idActualizar, nombre: nombreActualizar, tipo: tipoActualizar,
                                marca: marcaActualizar, garantiaMeses: garantiaActualizar, voltaje: voltajeActualizar
                            });
                            break;
                        }
                        case 4: {
                            const idEliminar = Number(await rl.question("ID del electrodoméstico a eliminar: "));
                            await serviceElectrodomestico.eliminar(idEliminar);
                            break;
                        }
                        case 5: {
                            const idBuscar = Number(await rl.question("ID del electrodoméstico a buscar: "));
                            const electrodomesticoEncontrado = await serviceElectrodomestico.buscarPorId(idBuscar);
                            if (electrodomesticoEncontrado) {
                                console.table([electrodomesticoEncontrado]);
                            } else {
                                console.log("Electrodoméstico no encontrado.");
                            }
                            break;
                        }
                        case 6:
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