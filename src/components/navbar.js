import { logout } from "../pages/login-admin/script-login/auth.js";

const links = [
    { href: "/Home", label: "Home" },
    { href: "/Estoque", label: "Produtos" },
    { href: "/Pedidos", label: "Pedidos" },
];

// Monta a navbar dentro do <div id="navbar"> de cada página
export function makeNavbarWorks(currentPath){
    const navbar = document.getElementById("navbar");
    if(!navbar) return;

    const linkClass = (href) =>
        `button ${href === currentPath ? "active" : ""} pt-2 pb-2 pl-4 pr-4 rounded-[10px] cursor-pointer text-center`;

    const linksHtml = links
        .map(link => `<a href="${link.href}" class="${linkClass(link.href)}" data-link>${link.label}</a>`)
        .join("");

    navbar.innerHTML = `
        <nav>
            <div class="w-full nav pl-4 pr-4 pb-3 pt-3 flex justify-between items-center">
                <span class="font-bold text-[#ffc67b] text-[1.2rem]">📦 Estoque</span>
                <div class="space-x-2 max-sm:hidden flex items-center">
                    ${linksHtml}
                    <button type="button" class="btn-logout text-white pt-2 pb-2 pl-4 pr-4 rounded-[10px] cursor-pointer">Sair</button>
                </div>
                <div class="sm:hidden flex items-center gap-2">
                    <button type="button" class="btn-logout text-white pt-2 pb-2 pl-4 pr-4 cursor-pointer">Sair</button>
                    <button type="button" class="btn-menu-mobile text-[#ffc67b] text-[1.5rem] cursor-pointer">☰</button>
                </div>
            </div>
            <div class="menu-mobile nav-mobile w-full p-5 sm:hidden hidden">
                <div class="w-full flex flex-col space-y-3">${linksHtml}</div>
            </div>
        </nav>
    `;

    const menuMobile = navbar.querySelector(".menu-mobile");
    navbar.querySelector(".btn-menu-mobile").addEventListener("click", () => {
        menuMobile.classList.toggle("hidden");
    });

    navbar.querySelectorAll(".btn-logout").forEach(btn => {
        btn.addEventListener("click", logout);
    });
}
