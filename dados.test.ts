import { describe, expect, test } from "bun:test"
import { obterUsuarioPorNome } from "./src/api/recursos/repositorio/usuario.repository"
import { VerHomePerfil } from "./src/web/ativos_base/scripts/verificar.perfil"
describe("Segurança", () => {
    test("Gerar UUID", () => {
        const id = Bun.randomUUIDv7()
        console.log("UUIDv7:", id)
        expect(id).toBeString()
    }),
    test("Gerar BCrypt", () => {
        const senha = "felipe"
        const hash = Bun.password.hashSync(senha)
        const valido = Bun.password.verifySync(senha, hash)
        console.log("Hash BCrypt", {
            senha,
            hash
        })
        expect(valido).toBeTrue()
    }),
    test("Obter Usuario", async () => {
        const nome = "felipe"
        const usuario = await obterUsuarioPorNome(nome)
        expect(usuario).not.toBeNull();
    }),
    test("Ver url", () => {
        const tipo = "gerente"
        const url = VerHomePerfil(tipo)
        expect(url).toBe("/gerente/funcionarios");
    })
})