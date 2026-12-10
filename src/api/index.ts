import { file, serve } from "bun";
import login from "../web/paginas/login/login.html"

const message = "Endpoint da API não encontrado"
const http_status = {
    NOT_FOUND: 404
}

const app = serve({
    port: 3000,
    routes: {
        "/*": login,
        "/api/*": Response.json({message}, http_status.NOT_FOUND)
    }
})

console.log(`🚀 Servidor rodando em ${app.url}`)