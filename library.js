const myLibrary = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

document.querySelector(".submit-button").addEventListener("click", addBookToLibrary);

const titleElement = document.getElementById("page-title");
const originalTitleText = titleElement.textContent;

function addBookToLibrary(event) {
    event.preventDefault()
    const newBook = new Book(
        document.getElementById("title").value,
        document.getElementById("author").value,
        document.getElementById("pages").value,
        document.getElementById("read status").checked
    )

    myLibrary.push(newBook)

    const libraryContainer = document.querySelector(".library-container");

    const newBookCard = renderBook(newBook);
    libraryContainer.appendChild(newBookCard);


    if (myLibrary.length > 0) {
        document.getElementById("page-title").textContent = "Your Library";
    }

    document.querySelector(".add-book-form").classList.toggle("visible");
    document.querySelector(".add-book").classList.toggle("visible");
    document.querySelector(".form-overlay").classList.toggle("visible");
    document.querySelector(".form").reset();
}

function renderBook(Book) {
    const card = document.createElement("div");
    card.classList.add("card-book");

    const randomColor = getRandomColor();
    card.style.setProperty("--card-border-color", randomColor);

    const title = document.createElement("h2");
    title.classList.add("book-title");
    title.textContent = `Title: ${Book.title}`;

    const list = document.createElement("ul");
    list.classList.add("book-list");

    const author = document.createElement("li");
    author.classList.add("book-author");
    author.textContent = `Author: ${Book.author}`

    const pages = document.createElement("li");
    pages.classList.add("book-pages");
    pages.textContent = `${Book.pages} pages`;

    const read = document.createElement("li");
    read.classList.add("book-read");
    read.textContent = `Read status: ${Book.read ? "read" : "not read"}`;

    const button_block = document.createElement("div");
    button_block.classList.add("button-block");

    const change_status_button = document.createElement("button");
    change_status_button.classList.add("change-status-button");
    change_status_button.textContent = "Change status";

    const delete_book_button = document.createElement("button");
    delete_book_button.classList.add("delete-book-button");
    delete_book_button.textContent = "Delete book";

    card.append(title, list, button_block);

    list.append(author, pages, read);

    button_block.append(change_status_button, delete_book_button);

    change_status_button.addEventListener("click", () => {
        Book.read = !Book.read;
        read.textContent = `Read status: ${Book.read ? "read" : "not read"}`;
    })

    delete_book_button.addEventListener("click", () => {
        card.remove();
        myLibrary.splice(myLibrary.indexOf(Book), 1);
        console.log(myLibrary);

        if (myLibrary.length <= 0) {
            document.getElementById("page-title").textContent = originalTitleText;
        }
    })

    return card;
}

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}