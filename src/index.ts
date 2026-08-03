import { menuAdmins } from "./menu/MenuAdmins";
import { menuUsuario } from "./menu/MenuUsuario";
import { UsuarioService } from "./service/UsuarioService";
import { login } from "./menu/Login";

async function main() {
    const usuario = await login();
    const listarUsuarios = await new UsuarioService().listar();

    if (!usuario) {
        return;
    } else if (usuario.rol === "ADMIN") {
        await menuAdmins();
    } else if (usuario.rol === "USUARIO") {
        await menuUsuario();
    }
}
 
main();