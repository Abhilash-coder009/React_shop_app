import React, { useState } from 'react';
import img1 from '../images/pizza.jpg';
import img2 from '../images/img2.jpg';
import img3 from '../images/img3.jpg';
import img4 from '../images/img4.jpg';
import img5 from '../images/img5.jpg';
import img6 from '../images/img6.jpg';
import './Product.css';

const products = [
    {
        image: img1,
        name: 'Pizza',
        price: 500
    },
    {
        image: img2,
        name: 'Manchurian',
        price: 200
    },
    {
        image: img3,
        name: 'Paneer Chilli',
        price: 400
    },
    {
        image: img4,
        name: 'Noodles',
        price: 300
    },
    {
        image: img5,
        name: 'Vada Pav',
        price: 100
    },
    {
        image: img6,
        name: 'Grill Paneer chilli',
        price: 600
    },
];

const Product = () => {
    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);

    const add = (product) => {
        setCart([...cart, product.name]);
        setTotal(prevTotal => prevTotal + product.price);
    };

    const remove = (product) => {
        const index = cart.indexOf(product.name);
        if (index >= 0) {
            const newCart = [...cart];
            newCart.splice(index, 1);
            setCart(newCart);
            setTotal(prevTotal => prevTotal - product.price);
        }
    };

    const currencyOptions = {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    };

    const formattedTotal = total.toLocaleString(undefined, currencyOptions);

    return (
        <div className="shop-container">
            <header className="shop-header">
                <h1>Delicious Eats</h1>
                <div className="cart-summary">
                    <p>🛒 Shopping cart: <strong>{cart.length}</strong> total items.</p>
                    <p>💰 Total: <strong>${formattedTotal}</strong></p>
                </div>
            </header>

            <div className="product-grid">
                {products.map(product => (
                    <div key={product.name} className="product-card">
                        <div className="product-image">
                            <img src={product.image} alt={product.name} />
                        </div>
                        <div className="product-info">
                            <h3>{product.name}</h3>
                            <p className="product-price">${product.price}</p>
                            <div className="product-actions">
                                <button className="btn-add" onClick={() => add(product)}>Add</button>
                                <button className="btn-remove" onClick={() => remove(product)}>Remove</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Product;
