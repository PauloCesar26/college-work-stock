import { loginAdmin } from "./pages/login-admin/script-login/event-login.js";
import { checkAuth } from "./pages/login-admin/script-login/middleware-route.js";
import { estoque } from "./pages/estoquePage/scriptStock.js";
import { pedido } from "./pages/pedidoPage/scriptOrders.js";
import { home } from "./pages/homePage/scriptHome.js";
import { makeNavbarWorks } from "./components/navbar.js";
import 'dotenv/config';

const app = document.getElementById("app");
const routes = {
    "/": "/pages/login-admin/login.html",
    "/Home": "/pages/home.html",
    "/Estoque": "/pages/estoquePage/index.html",
    "/Pedidos": "/pages/pedidoPage/index.html",
};
const privateRoutes = [
    "/Home",
    "/Estoque",
    "/Pedidos",
];

export const render = async (path) => {
    const isPrivate = privateRoutes.includes(path);
    const userAuth = checkAuth();

    if(isPrivate && !userAuth){
        history.pushState({}, "", "/");
        return render("/");
    }
    if((path === "/" || path === "") && userAuth){
        history.pushState({}, "", "/Home");
        return render("/Home");
    }

    const route = routes[path] || routes["/"];

    try{
        const req = await fetch(route);

        if(!req.ok){
            app.innerHTML = `<h1>Erro ${req.status}</h1>`;
            return;
        }

        app.innerHTML = await req.text();
        logicPage(path);
    }
    catch(error){
        console.error("Erro: ", error);
        app.innerHTML = "<h1>Erro ao carregar a página</h1>";
    }
};

const logicPage = (path) => {
    switch(path){
        case "/":
            loginAdmin();
        break;
        case "/Home":
            makeNavbarWorks(path);
            home();
        break;
        case "/Estoque":
            makeNavbarWorks(path);
            estoque();
        break;
        case "/Pedidos":
            makeNavbarWorks(path);
            pedido();
        break;
    }
};

window.onpopstate = () => {
    render(location.pathname);
};

document.body.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-link]");
    if(!link) return;

    e.preventDefault();

    const path = link.getAttribute("href");
    history.pushState({}, "", path);
    render(path);
});

document.addEventListener("DOMContentLoaded", () => {
    render(location.pathname);
});
