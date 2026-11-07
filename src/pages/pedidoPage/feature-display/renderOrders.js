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
                <button class="btn-check bg-[#f4a236] text-black pt-1 pb-1 pl-3 pr-3 rounded-[10px] cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pencil preview-icon"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>
                </button>
                <button class="btn-delete bg-[#ff5b5b] text-black pt-1 pb-1 pl-3 pr-3 rounded-[10px] cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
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
