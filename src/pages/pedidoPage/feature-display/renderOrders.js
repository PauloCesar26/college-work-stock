import { getOrders, updateOrderStatus, deleteOrder } from "../feature-db/ordersDb.js";

// Mostra os pedidos e atualiza os contadores.
// onChange é chamado quando um pedido é apagado (para recarregar o estoque do select)
export async function renderOrders(onChange){
    const display = document.getElementById("exibir-order");
    const displayQtdOrders = document.getElementById("qtd-pedido-panel");
    const displayQtdOrdersPreparing = document.getElementById("qtd-pedido-preparing");

    const orders = await getOrders();

    displayQtdOrders.textContent = orders.length;
    displayQtdOrdersPreparing.textContent = orders.filter(o => !o.status).length;

    display.innerHTML = "";
    if(orders.length === 0){
        display.innerHTML = "<p>Nenhum pedido feito</p>";
        return;
    }

    orders.forEach(order => {
        const div = document.createElement("div");
        div.className = "bg-[#3e1a1a] mt-2 mb-2 p-2 flex flex-col rounded-[10px]";
        if(order.status) div.classList.add("done");

        div.innerHTML = `
            <p class="border-b-1 border-[#f4c170]/80">Nome: ${order.nome_cliente}</p>
            <p>Produto: ${order.produto}</p>
            <p>Quantidade: ${order.quantidade}</p>
            <div class="w-full flex justify-end gap-3 mt-2">
                <button class="btn-check bg-[#f4a236] text-black pt-1 pb-1 pl-3 pr-3 rounded-[10px] cursor-pointer">✔</button>
                <button class="btn-delete bg-[#ff5b5b] text-black pt-1 pb-1 pl-3 pr-3 rounded-[10px] cursor-pointer">🗑</button>
            </div>
        `;

        div.querySelector(".btn-check").addEventListener("click", async () => {
            await updateOrderStatus(order.id, !order.status);
            renderOrders(onChange);
        });

        div.querySelector(".btn-delete").addEventListener("click", async () => {
            await deleteOrder(order.id);
            onChange();
        });

        display.appendChild(div);
    });
}
