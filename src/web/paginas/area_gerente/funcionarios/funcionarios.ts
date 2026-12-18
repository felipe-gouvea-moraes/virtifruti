import { verificarPerfil } from "../../../ativos_base/scripts/verificar.perfil";

async function main() {
    const url = await verificarPerfil("gerente")
    if (!!url) {
        window.location.replace(url)
    }
}

main()