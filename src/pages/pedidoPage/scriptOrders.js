import { createOrder, cleanOrderDb } from "./feature-db/ordersDb.js";
import { handleSelect } from "./feature-display/handleSelect.js";
import { renderOrders } from "./feature-display/renderOrders.js";
import { showToastify } from "../../components/toastify.js";
import { loadingOverlay } from "../../components/loadingOverlay.js";
import { formattedDate } from "../../components/date.js";

export function pedido(){
    const form = document.getElementById("form");
    const btnClean = document.getElementById("limpar");
    const name = document.getElementById("name");
    const produto = document.getElementById("produto");
    const quantidade = document.getElementById("quantidade");

    document.getElementById("current-date").textContent = formattedDate();

    // Recarrega a lista de pedidos e o estoque disponível no select
    const refresh = async () => {
        loadingOverlay.show();
        try{
            await Promise.all([handleSelect(), renderOrders(refresh)]);
        }
        catch(error){
            showToastify(`❌ Erro: ${error.message}`);
        }
        finally{
            loadingOverlay.hide();
        }
    };

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nomeDigitado = name.value.trim();

        if(nomeDigitado === ""){
            showToastify("Preencha o nome do cliente");
            return;
        }
        if(produto.value === ""){
            showToastify("Escolha o produto");
            return;
        }
        if(Number(quantidade.value) < 1){
            showToastify("Quantidade inválida");
            return;
        }

        try{
            // Ao criar o pedido o estoque do produto é subtraído automaticamente
            await createOrder({
                nome_cliente: nomeDigitado,
                product_id: Number(produto.value),
                quantidade: Number(quantidade.value),
            });
            showToastify("✅ Pedido feito");
            form.reset();
            refresh();
        }
        catch(error){
            showToastify(`❌ ${error.message}`);
        }
    });

    btnClean.addEventListener("click", async () => {
        if(!confirm("Excluir todos os pedidos?")) return;

        await cleanOrderDb();
        showToastify("✅ Todos os pedidos apagados");
        refresh();
    });

    refresh();
}
