// Retorna o usuário logado (ou null se não estiver logado)
export const checkAuth = () => {
    return JSON.parse(localStorage.getItem("user"));
};
