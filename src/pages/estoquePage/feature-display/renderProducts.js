import { getProducts, deleteProduct } from "../feature-db/productsDb.js";
import { showToastify } from "../../../components/toastify.js";
import { loadingOverlay } from "../../../components/loadingOverlay.js";

// Mostra os produtos com a quantidade cadastrada e a quantidade atual
// (atual = cadastrada - o que já saiu nos pedidos)
export async function renderProducts(onEdit){
    const display = document.getElementById("exibir-produtos");
    loadingOverlay.show();

    try{
        const products = await getProducts();
        display.innerHTML = "";

        if(products.length === 0){
            display.innerHTML = `<p class="col-span-4 pl-2">Nenhum produto cadastrado</p>`;
            return;
        }

        products.forEach(product => {
            display.insertAdjacentHTML("beforeend", `
                <p class="border-b-1 pl-2">${product.nome}</p>
                <p class="border-b-1 text-center">${product.quantidade}</p>
                <p class="border-b-1 text-center ${product.quantidadeAtual <= 0 ? "text-red-400 font-bold" : ""}">${product.quantidadeAtual}</p>
                <div class="flex gap-2">
                    <button data-edit="${product.id}" class="bg-[#f4a236] text-black pt-1 pb-1 pl-3 pr-3 rounded-[10px] cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pencil preview-icon"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>
                    </button>
                    <button data-delete="${product.id}" class="bg-[#ff5b5b] text-black pt-1 pb-1 pl-3 pr-3 rounded-[10px] cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                </div>
            `);
        });

        display.querySelectorAll("[data-edit]").forEach(btn => {
            btn.addEventListener("click", () => {
                const product = products.find(p => p.id == btn.dataset.edit);
                onEdit(product);
            });
        });

        display.querySelectorAll("[data-delete]").forEach(btn => {
            btn.addEventListener("click", async () => {
                if(!confirm("Excluir este produto? Os pedidos dele também serão apagados.")) return;

                await deleteProduct(btn.dataset.delete);
                showToastify("✅ Produto excluído");
                renderProducts(onEdit);
            });
        });
    }
    catch(error){
        showToastify(`❌ Erro ao buscar produtos: ${error.message}`);
    }
    finally{
        loadingOverlay.hide();
    }
}
