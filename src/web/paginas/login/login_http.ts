import type { LoginRequest, LoginResponse } from "../../../shared/login.contract"
import { popparErroLogin } from "./login_view"

export async function logar(nome: string, senha: string): Promise<void> {
    const requestData: LoginRequest = {
        nome,
        senha
    }

    const response = await fetch("/api/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(requestData)
    })

    if (!response.ok) {
        if (response.status == 401) {
            popparErroLogin()
        }
        alert(response.status)
    } else {
        const responseData = await response.json() as LoginResponse
        if (responseData.perfil == "gerente") {
            window.location.assign("/gerente/funcionarios")
        } else {
            alert("Sua área ainda está em desenvolvimento!")
        }
    }
}