import { saveProduct } from "./feature-db/productsDb.js";
import { renderProducts } from "./feature-display/renderProducts.js";
import { showToastify } from "../../components/toastify.js";
import { formattedDate } from "../../components/date.js";

export function estoque(){
    const form = document.getElementById("form");
    const productId = document.getElementById("product-id");
    const nome = document.getElementById("nome");
    const quantidade = document.getElementById("quantidade");
    const btnSalvar = document.getElementById("btn-salvar");
    const btnCancelar = document.getElementById("btn-cancelar");

    document.getElementById("current-date").textContent = formattedDate();

    const resetForm = () => {
        form.reset();
        productId.value = "";
        btnSalvar.textContent = "Cadastrar";
        btnCancelar.classList.add("hidden");
    };

    // Coloca os dados do produto no formulário para editar
    const editProduct = (product) => {
        productId.value = product.id;
        nome.value = product.nome;
        quantidade.value = product.quantidade;
        btnSalvar.textContent = "Salvar alterações";
        btnCancelar.classList.remove("hidden");
        nome.focus();
    };

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if(nome.value.trim() === ""){
            showToastify("Preencha o nome do produto");
            return;
        }
        if(quantidade.value === "" || Number(quantidade.value) < 0){
            showToastify("Preencha a quantidade");
            return;
        }

        try{
            await saveProduct(productId.value, {
                nome: nome.value.trim(),
                quantidade: Number(quantidade.value),
            });
            showToastify(productId.value ? "✅ Produto atualizado" : "✅ Produto cadastrado");
            resetForm();
            renderProducts(editProduct);
        }
        catch(error){
            showToastify(`❌ Erro ao salvar: ${error.message}`);
        }
    });

    btnCancelar.addEventListener("click", resetForm);

    renderProducts(editProduct);
}
