import { atom, useAtom } from 'jotai';

// const initialCart = [
//     {
//         id: 1,
//         bookId: 1,
//         quantity: 1,
//         title: "Pride and Prejudice",
//         author: "Jane Austen",
//         priceCents: 1890,
//         stock: 8,
//         description: "Elizabeth Bennet navigates family expectations, first impressions, and an unexpected romance."
//     }
// ]

const cartAtom = atom([]);

// create a hook to share the cart content and functions to modify the cart
export const useCart = () => {
    const [cart, setCart] = useAtom(cartAtom);

    const addToCart = (book) => {

        const index = cart.findIndex(cartItem => cartItem.bookId === book.id);
        if (index == -1) {
            // if the product is not in the cart to begin with
            const newCartItem = {
                id: Math.floor(Math.random() * 10000) + 1,
                bookId: book.id,
                title: book.title,
                author: book.author,
                priceCents: book.priceCents,
                stock: book.stock,
                description: book.description,
                quantity: 1
            }

            const modifiedCart = [...cart, newCartItem];
            setCart(modifiedCart);
        } else {
            const existingCartItem = cart[index];
            const modifiedCartItem = {
                ...existingCartItem,
                quantity: existingCartItem.quantity + 1
            }
            // array.with allows us to replace an index with a new element
            // but will modify and return a clone instead;
            const clonedCart = cart.with(index, modifiedCartItem);

            // const clonedCart = cart.map( cartItem => cartItem.id !== existingCartItem.id
            //                                         ? cartItem : modifiedCartItem)

            // const left = cart.slice(0, index);
            // const right = cart.slice(index+1);
            // const clonedCart = [...left, modifiedCartItem, ...right];
            setCart(clonedCart);


        }


    }

    const removeFromCart = (cartItem) => {
        const existingCartItemIndex = cart.findIndex(item => item.id === cartItem.id)
        if (existingCartItemIndex !== -1) {
            const modifiedCart = cart.toSpliced(existingCartItemIndex, 1);
            setCart(modifiedCart);
        }
    }

    const modifyQuantity = (cartItem, newQuantity) => {
        const existingCartItemIndex = cart.findIndex(item => item.id === cartItem.id);
        if (existingCartItemIndex !== -1) {
            const existingCartItem = cart[existingCartItemIndex];
            const modifiedCartItem = { ...existingCartItem, quantity: newQuantity }
            const modifiedCart = cart.with(existingCartItemIndex, modifiedCartItem);
            setCart(modifiedCart);

        }
    }

    return {
        cart, // content of the shopping cart        
        addToCart, // add a product to the shopping cart
        removeFromCart,
        modifyQuantity
    }
}