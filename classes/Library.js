import { Book } from './Book.js';

export class Library {
    #books;

    constructor() {
        this.#books = [];
    }

    get allBooks() {
        return this.#books;
    }

    addBook(book) {
        if (book instanceof Book) {
            this.#books.push(book);
        } else {
            console.error("Error: You can add only a book object");
        }
    }

    removeBook(bookId) {
        this.#books = this.#books.filter(book => book.id !== bookId);
    }

    findBookById(bookId) {
        return this.#books.find(book => book.id === bookId);
    }

    toggleAvailability(bookId) {
        const book = this.findBookById(bookId);
        if (book) {
            book.toggleAvailability();
        }
    }

    searchBooks(query, books = this.#books) {
        if (!query) return books;

        const lowerCaseQuery = query.toLowerCase();

        return books.filter(
            book => book.title.toLowerCase().includes(lowerCaseQuery) ||
                book.author.toLowerCase().includes(lowerCaseQuery)
        );
    }

    filterByCategory(category, books = this.#books) {
        if (!category || category === 'all') {
            return books;
        }

        return books.filter(book => book.category === category);
    }

    getUniqueCategories() {
        const categories = this.#books.map(book => book.category);
        return [...new Set(categories)];
    }

    getFilteredBooks({ query, category }) {

        let results = this.filterByCategory(category, this.#books);

        results = this.searchBooks(query, results);

        return results;
    }

}