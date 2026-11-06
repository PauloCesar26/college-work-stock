// Faz as requisições para o servidor Node que conversa com o MySQL
// (substitui o "db" do Firebase do sistema antigo)
export async function api(url, method = "GET", body){
    const req = await fetch(`/api${url}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
    });

    const res = await req.json();

    if(!req.ok){
        throw new Error(res.error || "Erro na requisição");
    }

    return res;
}
