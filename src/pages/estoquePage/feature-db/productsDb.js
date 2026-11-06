import { api } from "../../../services/api.js";

export const getProducts = () => api("/products");

export const saveProduct = (id, product) => {
    if(id){
        return api(`/products/${id}`, "PUT", product);
    }
    return api("/products", "POST", product);
};

export const deleteProduct = (id) => api(`/products/${id}`, "DELETE");
