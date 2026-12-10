from flask import Flask, jsonify, request

# Aponta a pasta "web" como raiz de arquivos estáticos
app = Flask(__name__, static_folder="../../web", static_url_path="")

def vai_para_o_login(app):
    return app.send_static_file("paginas/login/login.html")

# 1. SERVIDOR HTTP (Páginas)
@app.route("/")
def home():
    # Entrega diretamente o HTML que está dentro da pasta "web"
    return vai_para_o_login(app)

# 2. SERVIDOR DE API (Dados em JSON)
@app.route("/api/login", methods=["POST"])
def api_login():
    dados = request.get_json()
    usuario = dados.get("usuario")

    # Exemplo de resposta JSON para o frontend
    return jsonify({"status": "sucesso", "mensagem": f"Bem-vindo, {usuario}!"})

# Intercepta qualquer rota que não exista (404)
@app.errorhandler(404)
def pagina_nao_encontrada(erro):
    # Se o erro 404 foi em uma rota de API inexistente, devolve JSON (boa prática)
    if request.path.startswith("/api/"):
        return jsonify({"message": "Endpoint da API não encontrado"}), 404
    
    # Para qualquer outra rota no navegador, entrega o login.html
    return vai_para_o_login(app)

if __name__ == "__main__":
    app.run(port=3001, debug=True)