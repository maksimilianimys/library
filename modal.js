const open_modal_button = document.querySelector(".add-book");
const close_modal_button = document.querySelector(".close-button");
const overlay = document.querySelector(".form-overlay");

const toggle_modal_window = () => {
    document.querySelector(".add-book-form").classList.toggle("visible");
    document.querySelector(".add-book").classList.toggle("visible");
    document.querySelector(".form-overlay").classList.toggle("visible");
}

open_modal_button.addEventListener("click", toggle_modal_window);
close_modal_button.addEventListener("click", toggle_modal_window);
overlay.addEventListener("click", toggle_modal_window);