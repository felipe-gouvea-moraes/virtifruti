import type { Row } from "@libsql/client"
import { db, type Usuario } from "../../dados"

export async function obterUsuarioPorNome(nome: string): Promise<Usuario | null> {
    const rs = await db.execute(
        "SELECT Id, NomeUsuario, Senha, Gerente FROM Usuarios WHERE NomeUsuario = :nome",
        { nome }
    )

    const row = rs.rows[0]

    if (!row) return null

    return map(row)
}

export async function obterUsuarioPorId(id: string): Promise<Usuario | null> {
    const rs = await db.execute(
        "SELECT Id, NomeUsuario, Senha, Gerente FROM Usuarios WHERE Id = :id",
        { id }
    )

    const row = rs.rows[0]

    if (!row) return null

    return map(row)
}

function map(row: Row): Usuario {
    return {
        id: row.Id as string,
        nomeUsuario: row.NomeUsuario as string,
        senha: row.Senha as string,
        gerente: (row.Gerente as number) === 1
    }
}

