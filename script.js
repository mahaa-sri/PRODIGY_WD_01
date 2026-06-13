function revealSections() {
    document.querySelectorAll("section")
    .forEach(section => {
        const sectionTop =
        section.getBoundingClientRect().top;
        if(sectionTop < window.innerHeight - 100){
            section.classList.add("show");
        }
    });
}
function activeMenu(){
    const sections =
    document.querySelectorAll("section");

    const navLinks =
    document.querySelectorAll(".nav-link");

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 150;

        if(window.scrollY >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(
            link.getAttribute("href") ===
            "#" + current
        ){
            link.classList.add("active");
        }

    });
}
window.addEventListener("scroll", () => {
    const navbar =
    document.getElementById("navbar");
    if(window.scrollY > 50){
    navbar.classList.add("scrolled");
}
else{
    navbar.classList.remove("scrolled");
}
    revealSections();
    activeMenu();
});
revealSections();
activeMenu();