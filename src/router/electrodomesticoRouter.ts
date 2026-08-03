import { Router, Request, Response } from "express";
import { ElectrodomesticoService } from "../service/ElectrodomesticoService";

const router = Router();
const service = new ElectrodomesticoService();

router.get("/", async (req: Request, res: Response) => {
    const electrodomesticos = await service.listar();
    res.json(electrodomesticos);
});

router.get("/:id", async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const electrodomestico = await service.buscarPorId(id);
    if (!electrodomestico) {
        return res.status(404).json({ mensaje: "Electrodoméstico no encontrado." });
    }
    res.json(electrodomestico);
});

router.post("/", async (req: Request, res: Response) => {
    await service.agregar(req.body);
    res.status(201).json({ mensaje: "Electrodoméstico creado correctamente." });
});

router.put("/:id", async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await service.actualizar({ ...req.body, id });
    res.json({ mensaje: "Electrodoméstico actualizado correctamente." });
});

router.delete("/:id", async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await service.eliminar(id);
    res.json({ mensaje: "Electrodoméstico eliminado correctamente." });
});

export default router;