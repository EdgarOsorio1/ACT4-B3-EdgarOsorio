import { Router, Request, Response } from "express";
import { ProductoService } from "../service/ProductoService";

const router = Router();
const service = new ProductoService();

router.get("/", async (req: Request, res: Response) => {
    const productos = await service.listar();
    res.json(productos);
});

router.get("/:id", async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const producto = await service.buscarPorId(id);
    if (!producto) {
        return res.status(404).json({ mensaje: "Producto no encontrado." });
    }
    res.json(producto);
});

router.post("/", async (req: Request, res: Response) => {
    await service.agregar(req.body);
    res.status(201).json({ mensaje: "Producto creado correctamente." });
});

router.put("/:id", async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await service.actualizar({ ...req.body, id });
    res.json({ mensaje: "Producto actualizado correctamente." });
});

router.delete("/:id", async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await service.eliminar(id);
    res.json({ mensaje: "Producto eliminado correctamente." });
});

export default router;