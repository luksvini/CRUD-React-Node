// Servidor mínimo: entrega o front-end já compilado (front-end/dist).
// O front-end conversa direto com o Supabase, então não há rotas de API aqui.
import express from "express";
import path from "path";

const __dirname = path.resolve();
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.static(path.join(__dirname, "../front-end/dist")));

app.get("*", (request, response) => {
  response.sendFile(path.join(__dirname, "../front-end/dist/index.html"));
});

app.listen(PORT, () => {
  console.log(`Servidor escutando na porta ${PORT}`);
});
