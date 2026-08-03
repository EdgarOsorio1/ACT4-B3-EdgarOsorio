import express from "express";
import usuarioRouter from "../router/usuarioRouter";
import productoRouter from "../router/productoRouter";
import electrodomesticoRouter from "../router/electrodomesticoRouter";

const app = express();
const PUERTO = 3000;

app.use(express.json());

app.use("/api/usuarios", usuarioRouter);
app.use("/api/productos", productoRouter);
app.use("/api/electrodomesticos", electrodomesticoRouter);

app.listen(PUERTO, () => {
    console.log(`Servidor corriendo en http://localhost:${PUERTO}`);
});