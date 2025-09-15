import { Book } from './classes/Book.js';
import { ReferenceBook } from './classes/ReferenceBook.js';
import { Library } from './classes/Library.js';

document.addEventListener('DOMContentLoaded', () => {

    const myLibrary = new Library();

    myLibrary.addBook(new Book("Algorithms", "Bsher", "Programming", true));
    myLibrary.addBook(new Book("Data Structures", "Khalid", "Programming", false));
    myLibrary.addBook(new Book("The Art of War", "Sun Tzu", "Strategy", true));
    myLibrary.addBook(new ReferenceBook("Clean Code", "Robert Martin", "Software Engineering", true, "REF-A1"));

    const bookContainer = document.getElementById('book-container');
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');

    function renderBooks(booksToRender) {
        if (booksToRender.length === 0) {
            bookContainer.innerHTML = '<p style="text-align: center; width: 100%;">There is no books found!</p>';
            return;
        }

        const booksHTML = booksToRender.map(book => {
            const availabilityClass = book.isAvailable ? 'available' : 'not-available';
            const availabilityText = book.isAvailable ? 'Available' : 'Not Available';
            const extraInfo = book instanceof ReferenceBook ? `<p><span class="title">Location:</span> ${book.locationCode}</p>` : '';

            return `
                <div class="book" id="${book.id}">
                    <h3>${book.title}</h3>
                    <p><span class="title">Author:</span> ${book.author}</p>
                    <p><span class="title">Category:</span> ${book.category}</p>
                    ${extraInfo}
                    <p class="availability ${availabilityClass}">${availabilityText}</p>
                    <button>Toggle Availability</button>
                </div>
            `;
        }).join('');

        bookContainer.innerHTML = booksHTML;
    }

    function populateCategories() {
        const categories = myLibrary.getUniqueCategories();

        const optionsHTML = categories.map(category =>
            `<option value="${category}">${category}</option>`
        ).join('');

        categoryFilter.innerHTML = `
        <option value="all">All Categories</option>
        ${optionsHTML}
    `;
    }

    function updateDisplay() {
        const query = searchInput.value;
        const category = categoryFilter.value;

        const results = myLibrary.getFilteredBooks({ query, category });

        renderBooks(results);
    }


    searchInput.addEventListener('input', updateDisplay);
    categoryFilter.addEventListener('change', updateDisplay);

    bookContainer.addEventListener('click', (event) => {
        if (event.target.tagName === 'BUTTON') {
            const bookCard = event.target.closest('.book');
            const bookId = bookCard.id;
            myLibrary.toggleAvailability(bookId);
            updateDisplay();
        }
    });

    populateCategories();
    renderBooks(myLibrary.allBooks);
});