import { useState } from "react";
import { useCart } from './CartStore';
import { useLocation } from 'wouter';
import { useFlashMessage } from "./FlashMessageStore";
import Header from "./Header";
import BookCard from "./BookCard";

export default function HomePage({ books }) {
    const { cart, addToCart } = useCart();
    const [, setLocation] = useLocation();
    const { showMessage } = useFlashMessage();
    const quantityOnCart = (id) =>
        cart.find((item) => item.bookId === id)?.quantity ?? 0;
    const matches = books.filter((book) => book.featured);
    return (
        <>
            <Header />
            <section className="container page">
                <h2 className="section-title">Best seller books</h2>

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
                                //setLocation("/cart");
                            }}
                        />
                    ))}
                </div>
            </section>
        </>
    );
}
