import type { LoginRequest } from "../../../shared/login.contract";
import { headersSemCache, http_status, respostaErro, respostaVazia } from "../../servicos/http/http";
import { validarLogin } from "./login.service";

export async function tratarLogin(request: Bun.BunRequest): Promise<Response> {

    const requestData = await request.json() as LoginRequest
       
    try {
        const id = await validarLogin(requestData)
        request.cookies.set("sessao", id, {
            maxAge: 60 * 60 * 24 * 365, // 31536000 segundos
            path: "/",
            httpOnly: true,
            secure: Bun.env.RENDER === "true", // true em HTTPS, false no localhost
            sameSite: "lax",
        });
        
        return respostaVazia()

    } catch (error) {
        console.error(error)
        return respostaErro("Dados inválidos.", http_status.NAO_AUTORIZADO, headersSemCache)
    }
}