import axios from 'axios';
import { useEffect, useState } from 'react';
import { Route, Switch } from 'wouter';
import NavBar from "./NavBar";
import HomePage from './HomePage';
import CatalogPage from './CatalogPage';
import CartPage from './CartPage';
import RegisterPage from './RegisterPage';
import Footer from "./Footer";
import FlashMessage from "./FlashMessage";
import "./App.css";

export default function App() {
  const [books, setBooks] = useState([]);
  useEffect(() => {
    const loadData = async () => {
      const response = await axios.get('books.json');
      setBooks(response.data);
    }
    loadData();
  }, []);
  return (
    <>
      <NavBar />
      <FlashMessage />
      <main>
        <Switch>
          <Route path="/"><HomePage key="home" books={books} /></Route>
          <Route path="/books"><CatalogPage key="books" books={books} /></Route>
          <Route path="/cart" component={CartPage} />
          <Route path="/register" component={RegisterPage} />
        </Switch>
      </main>
      <Footer />
    </>
  );
}
