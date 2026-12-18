import { cloneNode } from "typescript/unstable/ast/factory"
import { verificarPerfil } from "../../ativos_base/scripts/verificar.perfil"
import { logar } from "./login_http"

const fundo = document.getElementById("fundo") as HTMLDivElement
const nome = document.getElementById("nome") as HTMLInputElement
const senha = document.getElementById("senha") as HTMLInputElement
const login = document.getElementById("login") as HTMLButtonElement


nome.addEventListener("input", habilitarLogin)
senha.addEventListener("input", habilitarLogin)
login.addEventListener("click", () => logar(nome.value, senha.value))

async function main() {
    const url = await verificarPerfil()
    if (!!url) {
        window.location.replace(url)
    }
    login.disabled = true
}

function habilitarLogin(): void {
    login.disabled = nome.value === "" || senha.value === ""
    fundo.querySelector(".mensagem-de-erro")?.remove()
}

export function popparErroLogin(): void {
    login.disabled = true

    const template_erro = document.getElementById("template-erro") as HTMLTemplateElement
    const conteudo_erro = template_erro.content.cloneNode(true) as DocumentFragment

    fundo.appendChild(conteudo_erro)

}

main()

