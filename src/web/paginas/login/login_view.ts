
const nome = document.getElementById("nome") as HTMLInputElement
const senha = document.getElementById("senha") as HTMLInputElement
const login = document.getElementById("login") as HTMLButtonElement

nome.addEventListener("input", habilitarLogin)
senha.addEventListener("input", habilitarLogin)
login.addEventListener("click", click)

function main() {
    login.disabled = true
}

function habilitarLogin(): void {
    login.disabled = nome.value === "" || senha.value === ""
}

function click(): void {
    
}

