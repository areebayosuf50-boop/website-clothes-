
import React, { useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "Essential Linen Shirt", category: "Men", price: 45, oldPrice: 60, tag: "BESTSELLER", image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=700" },
  { id: 2, name: "Elegant Summer Dress", category: "Women", price: 68, oldPrice: 85, tag: "NEW", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=700" },
  { id: 3, name: "Classic Denim Jacket", category: "Men", price: 79, oldPrice: 99, tag: "TRENDING", image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=700" },
  { id: 4, name: "Chic Everyday Outfit", category: "Women", price: 55, oldPrice: 70, tag: "POPULAR", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700" },
  { id: 5, name: "Little Style Set", category: "Kids", price: 32, oldPrice: 40, tag: "NEW", image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=700" },
  { id: 6, name: "Urban Black Hoodie", category: "Men", price: 49, oldPrice: 65, tag: "SALE", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700" },
  { id: 7, name: "Modern Fashion Top", category: "Women", price: 39, oldPrice: 50, tag: "NEW", image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=700" },
  { id: 8, name: "Kids Weekend Look", category: "Kids", price: 29, oldPrice: 39, tag: "POPULAR", image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=700" }
];

function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const filteredProducts = products.filter((p) =>
    (category === "All" || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product) => {
    setCart((oldCart) => {
      const found = oldCart.find((item) => item.id === product.id);
      if (found) {
        return oldCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...oldCart, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const changeQuantity = (id, amount) => {
    setCart((oldCart) =>
      oldCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  return (
    <div className="site">

      <div className="announcement">
        FREE SHIPPING ON ORDERS OVER $100 ✦ NEW SEASON COLLECTION
      </div>

      <header className="header">
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <a href="#home" className="brand">ÉLORA<span>.</span></a>

        <nav className={menuOpen ? "navigation show" : "navigation"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>HOME</a>
          <a href="#shop" onClick={() => setMenuOpen(false)}>SHOP</a>
          <a href="#collections" onClick={() => setMenuOpen(false)}>COLLECTIONS</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>OUR STORY</a>
        </nav>

        <button className="header-cart" onClick={() => setCartOpen(true)}>
          BAG ({cartCount}) <span>↗</span>
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <p className="hero-label">THE ART OF EVERYDAY STYLE</p>
            <h1>Dress Like<br />You Mean <i>It.</i></h1>
            <p className="hero-description">
              Thoughtful essentials. Timeless silhouettes.
              A wardrobe that feels uniquely yours.
            </p>
            <a href="#shop" className="primary-btn">
              DISCOVER THE COLLECTION <span>→</span>
            </a>
          </div>
          <div className="hero-note">AUTUMN / WINTER — 2026</div>
        </section>

        <section className="intro">
          <p>LESS, BUT BETTER.</p>
          <h2>Style is a way to say<br /><i>who you are.</i></h2>
          <span>Discover carefully selected pieces made for every moment.</span>
        </section>

        <section className="collections" id="collections">
          <div className="collection-card men-card">
            <img src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=900" alt="Men's collection" />
            <div className="collection-text">
              <p>THE MODERN WARDROBE</p>
              <h2>For Him</h2>
              <button onClick={() => {
                setCategory("Men");
                document.getElementById("shop").scrollIntoView();
              }}>SHOP MEN →</button>
            </div>
          </div>

          <div className="collection-card women-card">
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900" alt="Women's collection" />
            <div className="collection-text">
              <p>EFFORTLESS ELEGANCE</p>
              <h2>For Her</h2>
              <button onClick={() => {
                setCategory("Women");
                document.getElementById("shop").scrollIntoView();
              }}>SHOP WOMEN →</button>
            </div>
          </div>
        </section>

        <section className="shop-section" id="shop">
          <div className="shop-heading">
            <div>
              <p className="eyebrow">CURATED FOR YOU</p>
              <h2>Our Latest <i>Pieces</i></h2>
            </div>
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filters">
            {["All", "Men", "Women", "Kids"].map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={category === item ? "selected" : ""}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="product-tag">{product.tag}</span>
                  <button
                    className="quick-add"
                    onClick={() => addToCart(product)}
                  >
                    + QUICK ADD
                  </button>
                </div>

                <div className="product-details">
                  <div>
                    <p>{product.category.toUpperCase()} COLLECTION</p>
                    <h3>{product.name}</h3>
                  </div>
                  <div className="product-prices">
                    <strong>${product.price}</strong>
                    <del>${product.oldPrice}</del>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="no-results">No matching products found.</p>
          )}
        </section>

        <section className="promo">
          <div className="promo-image">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1100"
              alt="Fashion styling"
            />
          </div>
          <div className="promo-content">
            <p>THE STYLE EDIT</p>
            <h2>Make Every<br />Day <i>Beautiful.</i></h2>
            <span>
              Find pieces that work together, last longer,
              and make getting dressed a little more special.
            </span>
            <a href="#shop">EXPLORE THE EDIT →</a>
          </div>
        </section>

        <section className="about" id="about">
          <p className="eyebrow">A LITTLE ABOUT US</p>
          <h2>Made for your<br /><i>everyday moments.</i></h2>
          <p>
            At ÉLORA, we believe great style doesn't need to be complicated.
            We bring together contemporary design, versatile essentials
            and effortless elegance to help you feel your best.
          </p>
        </section>

        <section className="newsletter">
          <p>LET'S STAY IN TOUCH</p>
          <h2>A little style in<br /><i>your inbox.</i></h2>
          <form onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) setSubscribed(true);
          }}>
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
              required
            />
            <button type="submit">SUBSCRIBE →</button>
          </form>
          {subscribed && <p className="success-message">Thank you for subscribing!</p>}
        </section>
      </main>

      <footer className="footer" id="contact">
        <a href="#home" className="footer-brand">ÉLORA.</a>
        <p>EVERYDAY STYLE. TIMELESS FEELING.</p>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
        </div>
        <small>© 2026 ÉLORA FASHION. ALL RIGHTS RESERVED.</small>
      </footer>

      {cartOpen && (
        <div className="cart-backdrop" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-heading">
              <h2>Your Shopping Bag ({cartCount})</h2>
              <button onClick={() => setCartOpen(false)}>✕</button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-cart">Your bag is currently empty.</p>
            ) : (
              <>
                <div className="drawer-items">
                  {cart.map((item) => (
                    <div className="drawer-item" key={item.id}>
                      <img src={item.image} alt={item.name} />
                      <div className="drawer-info">
                        <h4>{item.name}</h4>
                        <p>${item.price}</p>
                        <div className="quantity">
                          <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="drawer-bottom">
                  <h3>Subtotal <span>${total.toFixed(2)}</span></h3>
                  <p>Shipping and taxes calculated at checkout.</p>
                  <button onClick={() => alert("Demo checkout: payment is not connected yet.")}>
                    PROCEED TO CHECKOUT →
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;
