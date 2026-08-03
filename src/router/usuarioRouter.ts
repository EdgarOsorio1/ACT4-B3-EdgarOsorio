import { Router, Request, Response } from "express";
import { UsuarioService } from "../service/UsuarioService";

const router = Router();
const service = new UsuarioService();

router.get("/", async (req: Request, res: Response) => {
    const usuarios = await service.listar();
    res.json(usuarios);
});

router.get("/:id", async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const usuario = await service.buscarPorId(id);
    if (!usuario) {
        return res.status(404).json({ mensaje: "Usuario no encontrado." });
    }
    res.json(usuario);
});

router.post("/", async (req: Request, res: Response) => {
    await service.agregar(req.body);
    res.status(201).json({ mensaje: "Usuario creado correctamente." });
});

router.put("/:id", async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await service.actualizar({ ...req.body, id });
    res.json({ mensaje: "Usuario actualizado correctamente." });
});

router.delete("/:id", async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await service.eliminar(id);
    res.json({ mensaje: "Usuario eliminado correctamente." });
});

export default router;