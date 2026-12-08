import { serve } from "bun";
import login from "../web/paginas/login/login.html"

const app = serve({
    port: 3000,
    routes: {
        "/*": login
    }
})

console.log(`🚀 Servidor rodando em ${app.url}`)