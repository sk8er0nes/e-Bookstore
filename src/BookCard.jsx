import { money } from "./shopRules";

export default function BookCard(props) {
    return (
        <article className="book-card">
            <div className={`book-display ${props.book.color}`} aria-hidden="true">
                <div className="book-cover"><span>{props.book.title}</span><small>{props.book.author}</small></div>
            </div>
            <div className="book-body">
                <span className="genre">{props.book.genre}</span>
                <h3>{props.book.title}</h3>
                <p className="author">{props.book.author}</p>
                <p>{props.book.description}</p>
                <div className="book-actions">
                    <div><strong>{money(props.book.priceCents)}</strong><div>{props.available ? `${props.available} in stock` : 'Sold out'}</div></div>
                    <button className="btn btn-library" disabled={props.inCart >= props.available} onClick={props.onAddToCart}>
                        {props.inCart ? `Add copy (${props.inCart} in cart)` : 'Add to cart'}
                    </button>
                </div>
            </div>
        </article>
    );
}