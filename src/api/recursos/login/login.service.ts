import type { LoginRequest } from "../../../shared/login.contract"
import { obterUsuario } from "./login.repository"

export async function validarLogin(requestData: LoginRequest): Promise<string> {

    const nome = requestData.nome

    const usuario = await obterUsuario(nome)
    const loginInvalido =
        !usuario ||
        !Bun.password.verifySync(requestData.senha, usuario.senha)

    if (loginInvalido) {
        throw new Error("Dados inválidos.");
    }

    return usuario.id
}