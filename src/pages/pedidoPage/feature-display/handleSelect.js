import { getProducts } from "../../estoquePage/feature-db/productsDb.js";

// Preenche o select só com os produtos que ainda têm estoque atual
export async function handleSelect(){
    const select = document.getElementById("produto");
    const products = await getProducts();
    const disponiveis = products.filter(p => p.quantidadeAtual > 0);

    select.innerHTML = `<option value="">Selecione...</option>`;

    if(disponiveis.length === 0){
        select.innerHTML += `<option disabled>Nenhum produto</option>`;
        return;
    }

    disponiveis.forEach(product => {
        const option = document.createElement("option");
        option.value = product.id;
        option.textContent = `${product.nome} (disponível: ${product.quantidadeAtual})`;
        select.appendChild(option);
    });
}
