import { render } from "../../../app.js";
import { api } from "../../../services/api.js";
import { showToastify } from "../../../components/toastify.js";

function validationEmail(email){
    const regexEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    return regexEmail.test(email);
}

export const loginEmailAndPassword = async (email, password) => {
    const loginEmail = email.value;
    const loginPassword = password.value;

    if(!validationEmail(loginEmail)){
        showToastify("Invalid email");
        return;
    }
    if(loginPassword.length === 0){
        showToastify("Invalid password");
        return;
    }

    try{
        const user = await api("/login", "POST", { email: loginEmail, password: loginPassword });

        // Guarda o usuário logado no navegador (no lugar do Firebase Auth)
        localStorage.setItem("user", JSON.stringify(user));

        history.pushState({}, "", "/Home");
        render("/Home");
    }
    catch(error){
        console.log(error);
        showToastify("Login failed");
    }
};

export const logout = () => {
    localStorage.removeItem("user");
    history.pushState({}, "", "/");
    render("/");
};
