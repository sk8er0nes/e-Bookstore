import { useState } from "react";
import BookCard from "./BookCard";
import { useCart } from './CartStore';
import { useFlashMessage } from "./FlashMessageStore";

export default function CatalogPage({ books }) {
    const [searchFilter, setSearchFilter] = useState('');
    const [genreFilter, setGenreFilter] = useState('');
    const { cart, addToCart } = useCart();
    const { showMessage } = useFlashMessage();

    //Get quantity on Cart
    const quantityOnCart = (id) =>
        cart.find((item) => item.bookId === id)?.quantity ?? 0;
    const genres = [...new Set(books.map(book => book.genre))].sort();
    const query = searchFilter.trim().toLowerCase();

    //filter Books that match the searchFilter & genreFilter
    const matches = books.filter(
        (book) =>
            (!genreFilter || book.genre === genreFilter) &&
            `${book.title} ${book.author}`.toLowerCase().includes(query)
    );


    return (
        <>
            <section className="container page">
                <h1>Book catalog</h1>
                <div className="row g-3 my-3">
                    <div className="col-sm-8">
                        <label htmlFor="searchFilter" className="form-label">
                            Title or author
                        </label>
                        <input
                            id="searchFilter"
                            type="searchFilter"
                            className="form-control"
                            value={searchFilter}
                            onChange={(e) => setSearchFilter(e.target.value)}
                        />
                    </div>
                    <div className="col-sm-4">
                        <label htmlFor="genreFilter" className="form-label">
                            Genre
                        </label>
                        <select
                            id="genreFilter"
                            className="form-select"
                            value={genreFilter}
                            onChange={(e) => setGenreFilter(e.target.value)}
                        >
                            <option value="">All genres</option>
                            {genres.map((name) => (
                                <option key={name}>{name}</option>
                            ))}
                        </select>
                    </div>
                </div>
                {!matches.length && <p>No books match your search.</p>}
                <div className="book-grid">
                    {matches.map((book) => (
                        <BookCard
                            key={book.id}
                            book={book}
                            available={book.stock}
                            inCart={quantityOnCart(book.id)}
                            onAddToCart={() => {
                                addToCart(book);
                                showMessage("Book added successfull", "success");
                            }}
                        />
                    ))}
                </div>
            </section>
        </>
    );
}
