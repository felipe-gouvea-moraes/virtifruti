import { file, serve } from "bun";
import login from "../web/paginas/login/login.html"
import type { LoginRequest } from "../shared/login.contract";

const ip = "192.168.0.18" 
const message = "Endpoint da API não encontrado"
export const http_status = {
    NOT_FOUND: 404
}

const net = Bun.argv[2] === "net"

const app = serve({
    port: 3000,
    hostname: net ? "0.0.0.0": "localhost",
    routes: {
        "/*": login,
        "/api/login": {POST: async request => {
            const requestData = await request.json() as LoginRequest
            console.log(requestData)
            return new Response(null,{status: 401})
        }},
        "/api/*": Response.json({message}, {status: http_status.NOT_FOUND})
    }
})

console.log(`🚀 Servidor rodando em ${app.url}`)
if (net) {
    console.log(`Para comprartilhar, abra http://${ip}:300/`)
} 
