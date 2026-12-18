import type { PerfilResponse } from "../../../shared/perfil.contract"
import { respostaJSon } from "../../servicos/http/http"
import { obterUsuarioPorId } from "../repositorio/usuario.repository"

export async function obterPerfilLogado(request: Bun.BunRequest): Promise<Response> {
    
    const responseData: PerfilResponse = { perfil: undefined }
    const id = request.cookies.get("sessao")

    const usuario = id ? await obterUsuarioPorId(id) : null

    if (!usuario) {
        return respostaJSon(responseData)
    }

    responseData.perfil = usuario.gerente ? "gerente" : "funcionario"
    return respostaJSon(responseData)
}