class Book {
  #title: string;
  #author: string;
  #category: string;
  #isAvailable: boolean;

  constructor(title: string, author: string, category: string) {
    this.#title = title;
    this.#author = author;
    this.#category = category;
    this.#isAvailable = true;
  }

  getTitle() { return this.#title; }
  getAuthor() { return this.#author; }
  getCategory() { return this.#category; }
  isBookAvailable() { return this.#isAvailable; }

  toggleAvailability() {
    this.#isAvailable = !this.#isAvailable;
  }

  displayInfo(): string {
    return `${this.#title} by ${this.#author}`;
  }
}

class ReferenceBook extends Book {
  #locationCode: string;

  constructor(title: string, author: string, category: string, locationCode: string) {
    super(title, author, category);
    this.#locationCode = locationCode;
  }

  displayInfo(): string {
    return `${super.displayInfo()} (Ref: ${this.#locationCode})`;
  }
}

class Library {
  #books: Book[] = [];

  addBook(book: Book) { this.#books.push(book); }

  removeBook(title: string) {
    this.#books = this.#books.filter(b => b.getTitle() !== title);
  }

  searchBooks(query: string): Book[] {
    return this.#books.filter(
      b => b.getTitle().toLowerCase().includes(query.toLowerCase()) ||
           b.getAuthor().toLowerCase().includes(query.toLowerCase())
    );
  }

  filterByCategory(category: string): Book[] {
    if (category === "all") return this.#books;
    return this.#books.filter(b => b.getCategory() === category);
  }

  toggleAvailability(title: string) {
    const book = this.#books.find(b => b.getTitle() === title);
    if (book) book.toggleAvailability();
  }

  getAllBooks(): Book[] { return this.#books; }
}

const library = new Library();

library.addBook(new Book("Clean Code", "Robert Martin", "Programming"));
library.addBook(new Book("1984", "George Orwell", "Fiction"));
library.addBook(new ReferenceBook("Encyclopedia", "Britannica", "Reference", "A12"));

const bookContainer = document.getElementById("books")!;
const searchInput = document.getElementById("search") as HTMLInputElement;
const categoryFilter = document.getElementById("category") as HTMLSelectElement;

function renderBooks(books: Book[]) {
  bookContainer.innerHTML = "";

  books.forEach(book => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${book.getTitle()}</h3>
      <p>${book.displayInfo()}</p>
      <p>Category: ${book.getCategory()}</p>
      <p>Status: ${book.isBookAvailable() ? "Available" : "Not Available"}</p>
      <button>Toggle</button>
    `;

    const btn = card.querySelector("button")!;
    btn.addEventListener("click", () => {
      library.toggleAvailability(book.getTitle());
      updateUI();
    });

    bookContainer.appendChild(card);
  });
}

function updateUI() {
  const query = searchInput.value;
  const category = categoryFilter.value;

  let books = library.searchBooks(query);
  books = books.filter(b => category === "all" || b.getCategory() === category);

  renderBooks(books);
}

searchInput.addEventListener("input", updateUI);
categoryFilter.addEventListener("change", updateUI);

updateUI();
