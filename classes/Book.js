export class Book {
    #id;
    #title;
    #author;
    #category;
    #isAvailable;

    /**
     * Id Getter
     */
    get id() {
        return this.#id;
    }


    /**
     * Title Accessor
     */
    set title(title) {
        this.#title = title
    }

    get title() {
        return this.#title;
    }


    /**
     * Author Accessor
     */
    set author(author) {
        this.#author = author
    }

    get author() {
        return this.#author;
    }

    /**
     * Category Accessor
     */
    set category(category) {
        this.#category = category
    }

    get category() {
        return this.#category;
    }

    /**
     * isAvailable Accessor
     */
    set isAvailable(isAvailable) {
        this.#isAvailable = isAvailable
    }

    get isAvailable() {
        return this.#isAvailable;
    }

    constructor(title, author, category, isAvailable) {
        this.title = title;
        this.author = author;
        this.category = category;
        this.isAvailable = isAvailable;
        this.#id = self.crypto.randomUUID();
    }

    toggleAvailability() {
        this.isAvailable = !this.isAvailable;
    }

    displayInfo() {
        return `Title: ${this.#title}, Author: ${this.#author}`;
    }
}