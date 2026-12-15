import { describe, expect, test } from "bun:test"
import { obterUsuario } from "./src/api/recursos/login/login.repository"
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
        const usuario = await obterUsuario(nome)
        expect(usuario).not.toBeNull();
    })
})