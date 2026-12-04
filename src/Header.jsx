import { Link } from 'wouter';
export default function Header() {
    return (
        <section className="hero">
            <div className="container">
                <h1>Find your next favourite book.</h1>
                <p>Shop classics, mysteries, and science fiction in paperback.</p>
                <Link href="/books" className="btn btn-light">Shop all books</Link>
            </div>
        </section>
    );
}