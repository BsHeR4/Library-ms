import { Book } from './Book.js';

export class ReferenceBook extends Book {
    #locationCode;


    /**
     * Location Code Accessor
     */
    set locationCode(locationCode) {
        this.#locationCode = locationCode
    }

    get locationCode() {
        return this.#locationCode;
    }


    constructor(title, author, category, isAvailable, locationCode) {
        super(title, author, category, isAvailable);
        this.#locationCode = locationCode;
    }

    displayInfo() {
        return `${super.displayInfo()}, Location Code: ${this.#locationCode}`;
    }
}