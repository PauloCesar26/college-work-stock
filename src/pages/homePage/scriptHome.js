import { api } from "../../services/api.js";
import { showToastify } from "../../components/toastify.js";

export async function home(){
    try{
        const [products, orders] = await Promise.all([
            api("/products"),
            api("/orders"),
        ]);

        document.getElementById("total-produtos").textContent = products.length;
        document.getElementById("total-pedidos").textContent = orders.length;
        document.getElementById("total-sem-estoque").textContent =
            products.filter(p => p.quantidadeAtual <= 0).length;
    }
    catch(error){
        showToastify(`Erro ao buscar dados: ${error.message}`);
    }
}
