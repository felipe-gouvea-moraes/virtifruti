import type { LoginRequest } from "../../../shared/login.contract"
import type { Usuario } from "../../dados"
import { obterUsuarioPorNome } from "../repositorio/usuario.repository"

export async function validarLogin(requestData: LoginRequest): Promise<Usuario> {

    const nome = requestData.nome

    const usuario = await obterUsuarioPorNome(nome)
    const loginInvalido =
        !usuario ||
        !Bun.password.verifySync(requestData.senha, usuario.senha)

    if (loginInvalido) {
        throw new Error("Dados inválidos.");
    }

    return usuario
}