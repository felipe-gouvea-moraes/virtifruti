import { serve } from "bun";
import login from "../web/paginas/login/login.html"
import funcionarios from "../web/paginas/area_gerente/funcionarios/funcionarios.html"

import { http_status } from "./servicos/http/http";
import { tratarLogin } from "./recursos/login/login.controler";
import { obterPerfilLogado } from "./recursos/perfil/perfil.controler";

const ip = "192.168.0.18"
const message = "Endpoint da API não encontrado"

const net = Bun.argv[2] === "net"

const app = serve({
    port: 3000,
    hostname: net ? "0.0.0.0" : "localhost",
    routes: {
        "/*": login,
        "/gerente/funcionarios": funcionarios,
        "/api/login": tratarLogin,
        "/api/perfil": obterPerfilLogado,
        "/api/*": Response.json({ message }, { status: http_status.NAO_ENCONTRADO })
    }
})

console.log(`🚀 Servidor rodando em ${app.url}`)
if (net) {
    console.log(`Para comprartilhar, abra http://${ip}:300/`)
} 
