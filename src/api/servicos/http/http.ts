export const headersSemCache = {
    "Cache-Control": "no-store",
}

export function respostaErro(message: string, status: number, headers?: HeadersInit): Response {
    return Response.json({ message }, { status, headers })
}

export function respostaJSon(data: any, status: number = 200, headers?: HeadersInit): Response {
    return Response.json(data, { status, headers })
}

export function respostaVazia(status: number = 200, headers?: HeadersInit): Response {
    return new Response(null, {status, headers})
}

export const http_status = {
    NAO_ENCONTRADO: 404,
    NAO_AUTORIZADO: 401,
    OK: 200,
}