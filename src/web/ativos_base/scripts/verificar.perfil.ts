import type { PerfilResponse } from "../../../shared/perfil.contract";

export async function verificarPerfil(perfilPagina?: "gerente" | "funcionario"): Promise<string | null> {
    const responseData = await fetch("/api/perfil")
    const perfilUsuario: PerfilResponse = await responseData.json()

    const paginaCorreta = perfilPagina == perfilUsuario.perfil

    if (!!paginaCorreta) {
        return null
    }

    return obterCaminhoDoPerfil(perfilUsuario.perfil)

}

function obterCaminhoDoPerfil(perfil?: "gerente" | "funcionario"): string {
    let caminho ="/";

    if(perfil == "gerente") {
        caminho = "/gerente/funcionarios";
    } else if (perfil == "funcionario") {
        caminho = "/";
    }

    return caminho
}