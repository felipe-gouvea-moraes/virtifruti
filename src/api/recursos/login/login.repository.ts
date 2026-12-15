import { db, type Usuario } from "../../dados"

export async function obterUsuario(nome: string): Promise<Usuario | null> {
    const rs = await db.execute(
        "SELECT Id, NomeUsuario, Senha, Gerente FROM Usuarios WHERE NomeUsuario = :nome",
        { nome }
    )

    const row = rs.rows[0]

    if (!row) return null

    return {
        id: row.Id as string,
        nomeUsuario: row.NomeUsuario as string,
        senha: row.Senha as string,
        gerente: (row.Gerente as number) === 1
    }
}

