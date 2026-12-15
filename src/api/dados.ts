import { createClient, type Client } from "@libsql/client";

export const db: Client = createClient({
    url: Bun.env.DATABASE_URL || "file:./virtifruti.db",
    authToken: Bun.env.DATABASE_AUTH_TOKEN || undefined
})

export type Usuario = {
    id: string,
    nomeUsuario: string,
    senha: string,
    gerente: boolean
}