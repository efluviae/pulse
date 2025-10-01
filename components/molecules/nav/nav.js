const nav = document.querySelector(".nav");
const navToggle = nav.querySelector('.nav__toggle');

navToggle.addEventListener("click", () => {
    nav.classList.toggle('nav--open')
    document.body.classList.toggle('no-scroll')
});
