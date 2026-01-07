import express from "express";
import cors from "cors";
import { taskRoutes } from "./routes/task.routes";

const app = express();

/**
 * Habilita CORS para permitir requests desde el frontend
 */
// app.use(cors());
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

/**
 * Permite recibir JSON en el body
 */
app.use(express.json());

/**
 * Endpoint de health check
 * Sirve para verificar que el backend está vivo
 */
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

/**
 * Tasks API
 */
app.use("/tasks", taskRoutes);

/**
 * Levanta el servidor
 */
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
