const menuMobile = document.getElementById("menuMobile");
const navList = document.querySelector(".nav-list");

menuMobile.addEventListener("click", () => {
    navList.classList.toggle("ativo");

    const icon = menuMobile.querySelector("i");

    if (navList.classList.contains("ativo")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});

const links = document.querySelectorAll(".nav-list a");

links.forEach(link => {
    link.addEventListener("click", () => {
        navList.classList.remove("ativo");

        const icon = menuMobile.querySelector("i");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    });
});