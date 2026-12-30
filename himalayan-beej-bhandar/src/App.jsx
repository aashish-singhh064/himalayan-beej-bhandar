import React, { useMemo, useState } from 'react';
import { Search, ShoppingBag, Sprout, Menu, X, MapPin, Clock, Phone, ArrowRight, Leaf, ShieldCheck, Truck, MessageCircle, Plus, Minus } from 'lucide-react';

const WHATSAPP = '9779809201085';
const categories = ['All Products', 'Seeds', 'Fertilizers', 'Crop Protection', 'Plant Nutrients', 'Equipment'];
const products = [
  { id: 1, name: 'Hybrid Maize Seeds', category: 'Seeds', detail: 'Quality seeds for healthy crop establishment.', tag: 'Popular', icon: '🌽' },
  { id: 2, name: 'Paddy Seeds', category: 'Seeds', detail: 'Rice seed options for your farming needs.', tag: 'Seeds', icon: '🌾' },
  { id: 3, name: 'Vegetable Seeds', category: 'Seeds', detail: 'A selection of vegetable seeds for home and field.', tag: 'Seeds', icon: '🥬' },
  { id: 4, name: 'Urea Fertilizer', category: 'Fertilizers', detail: 'Nitrogen fertilizer. Ask us about suitable use.', tag: 'Fertilizer', icon: '🌱' },
  { id: 5, name: 'DAP Fertilizer', category: 'Fertilizers', detail: 'Phosphorus and nitrogen fertilizer for crops.', tag: 'Fertilizer', icon: '🪴' },
  { id: 6, name: 'NPK Fertilizer', category: 'Fertilizers', detail: 'Balanced plant nutrition options. Ask for available grades.', tag: 'Fertilizer', icon: '🍃' },
  { id: 7, name: 'Crop Protection Products', category: 'Crop Protection', detail: 'Insecticides, pesticides and herbicides from available brands.', tag: 'Crop care', icon: '🛡️' },
  { id: 8, name: 'Plant Nutrients & Supplements', category: 'Plant Nutrients', detail: 'Crop nutrients, vitamins and growth supplements.', tag: 'Crop care', icon: '🌿' },
  { id: 9, name: 'Manual Spray Tank', category: 'Equipment', detail: 'Manual spraying equipment for agricultural use.', tag: 'Equipment', icon: '🧴' },
  { id: 10, name: 'Electric Spray Tank', category: 'Equipment', detail: 'Electric spraying equipment. Contact us for availability.', tag: 'Equipment', icon: '🔋' }
];

function App() {
  const [category, setCategory] = useState('All Products');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const shown = useMemo(() => products.filter(p =>
    (category === 'All Products' || p.category === category) &&
    (p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()))
  ), [category, query]);

  const count = cart.reduce((n, item) => n + item.qty, 0);
  const add = (product) => setCart(old => {
    const found = old.find(x => x.id === product.id);
    return found ? old.map(x => x.id === product.id ? {...x, qty: x.qty + 1} : x) : [...old, {...product, qty: 1}];
  });
  const changeQty = (id, delta) => setCart(old => old.map(x => x.id === id ? {...x, qty: x.qty + delta} : x).filter(x => x.qty > 0));
  const orderOnWhatsApp = () => {
    if (!cart.length) return;
    const lines = cart.map(x => `• ${x.name} x ${x.qty}`).join('\n');
    const msg = `Namaste Himalayan Beej Bhandar,\nI would like to enquire about:\n${lines}\nPlease confirm availability and prices.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return <div className="site-shell">
    <div className="topline"><span>Helping farmers grow with confidence</span><span className="top-contact"><Phone size={13}/> +977 9809201085 <i>•</i> <Clock size={13}/> 8:00 AM – 9:00 PM</span></div>
    <header className="header">
      <a className="brand" href="#home" aria-label="Himalayan Beej Bhandar home"><span className="brand-mark"><Sprout size={27}/></span><span><b>Himalayan</b><strong>Beej Bhandar</strong><small>GROW BETTER. HARVEST BETTER.</small></span></a>
      <nav className={mobileMenu ? 'nav nav-open' : 'nav'}>
        <a href="#home" onClick={()=>setMobileMenu(false)}>Home</a><a href="#products" onClick={()=>setMobileMenu(false)}>Products</a><a href="#about" onClick={()=>setMobileMenu(false)}>About us</a><a href="#contact" onClick={()=>setMobileMenu(false)}>Contact</a>
      </nav>
      <div className="header-actions"><button className="cart-button" onClick={()=>setCartOpen(true)}><ShoppingBag size={18}/> <span>Cart</span><em>{count}</em></button><button className="menu-button" onClick={()=>setMobileMenu(!mobileMenu)} aria-label="Toggle menu">{mobileMenu ? <X/> : <Menu/>}</button></div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span></span> YOUR LOCAL AGRICULTURE PARTNER</div>
          <h1>Good crops begin<br/>with <span>good choices.</span></h1>
          <p>Find seeds, fertilizers, crop protection products and farming equipment to support every step of your growing season.</p>
          <div className="hero-actions"><a className="primary-button" href="#products">Explore products <ArrowRight size={17}/></a><a className="text-button" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Chat with us</a></div>
          <div className="hero-note"><ShieldCheck size={17}/> Product availability and prices confirmed directly by our shop.</div>
        </div>
        <div className="hero-art"><div className="sun"></div><div className="hero-bubble bubble-one">🌱 <span>Better growth</span></div><div className="hero-bubble bubble-two">🌾 <span>Healthy harvests</span></div><div className="field field-back"></div><div className="field field-front"></div><div className="plant plant-one">🌿</div><div className="plant plant-two">🌱</div><div className="hero-label"><b>Grow with care</b><small>From seed to harvest</small></div></div>
      </section>

      <section className="trust-strip">
        <div><span className="trust-icon"><Leaf/></span><span><b>Farm essentials</b><small>Products for every season</small></span></div>
        <div><span className="trust-icon"><ShieldCheck/></span><span><b>Helpful guidance</b><small>Ask us before you buy</small></span></div>
        <div><span className="trust-icon"><MessageCircle/></span><span><b>Easy WhatsApp orders</b><small>Quick availability enquiries</small></span></div>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading"><div><div className="eyebrow">SHOP AGRICULTURAL ESSENTIALS</div><h2>Find what your farm needs</h2><p>Browse our product categories and contact the shop for current stock and prices.</p></div><div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products..." aria-label="Search products"/></div></div>
        <div className="category-row">{categories.map(c=><button key={c} className={category===c?'category active':'category'} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        <div className="product-grid">{shown.map(p=><article className="product-card" key={p.id}><div className={`product-visual visual-${p.id}`}><span className="product-emoji">{p.icon}</span><span className="product-tag">{p.tag}</span></div><div className="product-info"><small>{p.category}</small><h3>{p.name}</h3><p>{p.detail}</p><div className="product-bottom"><b>Price on request</b><button onClick={()=>add(p)} aria-label={`Add ${p.name} to cart`}><Plus size={17}/> Add</button></div></div></article>)}</div>
        {shown.length===0 && <div className="empty">No matching products found. Try another search.</div>}
        <p className="catalogue-note">This is the initial catalogue. Actual brands, pack sizes, product photos, prices and stock will be added from your shop inventory.</p>
      </section>

      <section className="about-section" id="about"><div className="about-mark"><Sprout size={42}/></div><div><div className="eyebrow">ABOUT OUR SHOP</div><h2>Supporting the people who grow our food.</h2><p>Himalayan Beej Bhandar is an agricultural supply shop in Jeetpur Simara, Nepal. Our aim is to help farmers access quality agricultural products and reliable solutions for better crop growth, protection and productivity.</p><a className="text-button" href="#contact">Visit our shop <ArrowRight size={16}/></a></div></section>

      <section className="contact-section" id="contact"><div><div className="eyebrow">WE'RE HERE TO HELP</div><h2>Let's grow something good.</h2><p>Contact us to check product availability, ask about prices or place a pickup order.</p></div><div className="contact-card"><div><MapPin/><span><b>Visit our shop</b><small>Near Jeetpur Simara Sub Metropolitan Office, Nepal</small></span></div><div><Clock/><span><b>Opening hours</b><small>Every day · 8:00 AM – 9:00 PM</small></span></div><div><Phone/><span><b>Call or WhatsApp</b><small>+977 9809201085</small></span></div><a className="primary-button full" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Message us on WhatsApp</a></div></section>
    </main>

    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark"><Sprout size={24}/></span><span><b>Himalayan</b><strong>Beej Bhandar</strong></span></a><span>© {new Date().getFullYear()} Himalayan Beej Bhandar. All rights reserved.</span><a href="#home">Back to top ↑</a></footer>

    <a className="floating-whatsapp" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={24}/></a>

    {cartOpen && <div className="overlay" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><small>YOUR SELECTION</small><h2>Shopping cart ({count})</h2></div><button className="icon-button" onClick={()=>setCartOpen(false)} aria-label="Close cart"><X/></button></div>{cart.length===0 ? <div className="cart-empty"><ShoppingBag size={35}/><h3>Your cart is empty</h3><p>Add products to prepare a WhatsApp enquiry.</p><button className="primary-button" onClick={()=>setCartOpen(false)}>Browse products</button></div> : <><div className="cart-items">{cart.map(item=><div className="cart-item" key={item.id}><span className="cart-emoji">{item.icon}</span><div className="cart-item-name"><b>{item.name}</b><small>Price confirmed by shop</small><div className="qty"><button onClick={()=>changeQty(item.id,-1)}><Minus size={13}/></button><span>{item.qty}</span><button onClick={()=>changeQty(item.id,1)}><Plus size={13}/></button></div></div><button className="remove" onClick={()=>changeQty(item.id,-item.qty)}>Remove</button></div>)}</div><div className="drawer-foot"><p>Final prices and stock will be confirmed by our shop on WhatsApp.</p><button className="primary-button full" onClick={orderOnWhatsApp}><MessageCircle size={18}/> Continue on WhatsApp</button></div></>}</aside></div>}
  </div>;
}

export default App;