import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Header from './Header';
import { addItem } from './CartSlice';
import { productCategories } from './productsData';
import './ProductList.css';

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [addedPlants, setAddedPlants] = useState({});

  const isInCart = (name) =>
    Boolean(addedPlants[name]) || cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedPlants((prev) => ({ ...prev, [plant.name]: true }));
  };

  return (
    <div className="product-list-page">
      <Header />

      <main className="product-list-content">
        <h1 className="page-title">Shop Houseplants</h1>

        {productCategories.map((category) => (
          <section key={category.category} className="category-section">
            <h2 className="category-title">{category.category}</h2>
            <div className="plant-grid">
              {category.plants.map((plant) => (
                <article className="plant-card" key={plant.name}>
                  <img src={plant.image} alt={plant.name} className="plant-thumb" />
                  <h3 className="plant-name">{plant.name}</h3>
                  <p className="plant-price">${plant.price.toFixed(2)}</p>
                  <button
                    className="add-to-cart-btn"
                    disabled={isInCart(plant.name)}
                    onClick={() => handleAddToCart(plant)}
                  >
                    {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </article>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;
