import type { LoginRequest } from "../../../shared/login.contract"
import { popparErroLogin } from "./login_view"

const nome = document.getElementById("nome") as HTMLInputElement
const senha = document.getElementById("senha") as HTMLInputElement
const login = document.getElementById("login") as HTMLButtonElement
login.addEventListener("click", logar)

async function logar(): Promise<void> {
    const requestData: LoginRequest = {
        nome: nome.value,
        senha: senha.value
    }

    const response = await fetch("/api/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(requestData)
    })

    if (response.ok) {
        alert("ok")
    } else {

        if (response.status == 401) {
            popparErroLogin()
        }
        alert(response.status)
    }
}