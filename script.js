// BUSCADOR
document.getElementById("searchInput").addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        alert("Buscando: " + this.value);
    }
});

// MENÚ PERFIL
function toggleMenu(){
    let menu = document.getElementById("menu");
    menu.style.display = (menu.style.display === "block") ? "none" : "block";
}

// REDIRECCIONES
function goHome(){
    location.reload();
}

function goNosotros(){
    window.location.href = "nosotros.html";
}

function goBlog(){
    window.location.href = "blog.html";
}

function goContacto(){
    window.location.href = "contacto.html";
}

function goServicios(){
    window.location.href = "servicios.html";
}

function login(){
    window.location.href = "login.html";
}

function register(){
    window.location.href = "registro.html";
}