export type LoginRequest = {
    nome: string
    senha: string
}

export type LoginResponse = {
    perfil: "gerente" | "funcionario"
}