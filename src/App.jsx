import React, { useState, useEffect } from "react";
import {
  Search,
  Heart,
  ShoppingCart,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Star,
  Smartphone,
  Monitor,
  Watch,
  Camera,
  Headphones,
  Gamepad2,
  Truck,
  HeadphonesIcon,
  ShieldCheck,
  Send,
  ArrowUp,
} from "lucide-react";
import { FaLinkedin, FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const sidebarCategories = [
  { label: "Woman's Fashion", hasArrow: true },
  { label: "Men's Fashion", hasArrow: true },
  { label: "Electronics" },
  { label: "Home & Lifestyle" },
  { label: "Medicine" },
  { label: "Sports & Outdoor" },
  { label: "Baby's & Toys" },
  { label: "Groceries & Pets" },
  { label: "Health & Beauty" },
];

const flashSales = [
  {
    name: "HAVIT HV-G92 Gamepad",
    price: 120,
    old: 160,
    discount: 40,
    rating: 4.5,
    count: 88,
    emoji: "🎮",
    color: "#e74c3c",
  },
  {
    name: "AK-900 Wired Keyboard",
    price: 960,
    old: 1160,
    discount: 35,
    rating: 4,
    count: 75,
    emoji: "⌨️",
    color: "#1e1e2e",
    addToCart: true,
  },
  {
    name: "IPS LCD Gaming Monitor",
    price: 370,
    old: 400,
    discount: 30,
    rating: 4.5,
    count: 99,
    emoji: "🖥️",
    color: "#111",
  },
  {
    name: "S-Series Comfort Chair",
    price: 375,
    old: 400,
    discount: 25,
    rating: 4.5,
    count: 99,
    emoji: "🪑",
    color: "#c9c2b8",
  },
  {
    name: "S-Series Comfort Chair",
    price: 375,
    old: 400,
    discount: 25,
    rating: 4.5,
    count: 99,
    emoji: "🪑",
    color: "#c9c2b8",
  },
];

const categoryIcons = [
  { label: "Phones", Icon: Smartphone },
  { label: "Computers", Icon: Monitor },
  { label: "SmartWatch", Icon: Watch },
  { label: "Camera", Icon: Camera, active: true },
  { label: "HeadPhones", Icon: Headphones },
  { label: "Gaming", Icon: Gamepad2 },
];

const bestSelling = [
  {
    name: "The north coat",
    price: 260,
    old: 360,
    rating: 4.5,
    count: 65,
    emoji: "🧥",
    color: "#e05a6b",
  },
  {
    name: "Gucci duffle bag",
    price: 960,
    old: 1160,
    rating: 4.5,
    count: 65,
    emoji: "👜",
    color: "#cfa97a",
  },
  {
    name: "RGB liquid CPU Cooler",
    price: 160,
    old: 170,
    rating: 4.5,
    count: 65,
    emoji: "❄️",
    color: "#20232a",
  },
  {
    name: "Small BookSelf",
    price: 360,
    old: 380,
    rating: 4.5,
    count: 65,
    emoji: "📚",
    color: "#8a5a3c",
  },
];

const exploreProducts = [
  {
    name: "Breed Dry Dog Food",
    price: 100,
    rating: 4,
    count: 35,
    emoji: "🐕",
    color: "#5b2a86",
  },
  {
    name: "CANON EOS DSLR Camera",
    price: 360,
    rating: 4.5,
    count: 95,
    emoji: "📷",
    color: "#1a1a1a",
    addToCart: true,
  },
  {
    name: "ASUS FHD Gaming Laptop",
    price: 700,
    rating: 4.5,
    count: 325,
    emoji: "💻",
    color: "#101820",
  },
  {
    name: "Curology Product Set",
    price: 500,
    rating: 4,
    count: 145,
    emoji: "🧴",
    color: "#e7dfd3",
  },
  {
    name: "Kids Electric Car",
    price: 960,
    rating: 4.5,
    count: 65,
    emoji: "🚗",
    badge: "NEW",
    colors: ["#c0392b", "#111"],
    color: "#2c2c2c",
  },
  {
    name: "Jr. Zoom Soccer Cleats",
    price: 1160,
    rating: 4.5,
    count: 35,
    emoji: "👟",
    colors: ["#f1c40f", "#111"],
    color: "#dcdcdc",
  },
  {
    name: "GP11 Shooter USB Gamepad",
    price: 660,
    rating: 4.5,
    count: 55,
    badge: "NEW",
    emoji: "🎮",
    colors: ["#111", "#c0392b"],
    color: "#1a1a1a",
  },
  {
    name: "Quilted Satin Jacket",
    price: 660,
    rating: 4.5,
    count: 55,
    emoji: "🧥",
    colors: ["#0a3d3d", "#c0392b"],
    color: "#123",
  },
];

function Stars({ rating }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <span className="stars">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          fill={i < full || (i === full && half) ? "#FFAD33" : "none"}
          stroke="#FFAD33"
        />
      ))}
    </span>
  );
}

function ProductCard({ p }) {
  return (
    <div className="product-card">
      <div className="product-thumb" style={{ background: p.color }}>
        {p.discount && (
          <span className="badge badge-discount">-{p.discount}%</span>
        )}
        {p.badge && <span className="badge badge-new">{p.badge}</span>}
        <div className="product-actions">
          <button className="icon-circle">
            <Heart size={16} />
          </button>
          <button className="icon-circle">
            <Eye size={16} />
          </button>
        </div>
        <span className="emoji">{p.emoji}</span>
        {p.addToCart && <div className="add-to-cart">Add To Cart</div>}
      </div>
      <div className="product-info">
        <h4>{p.name}</h4>
        <div className="price-row">
          <span className="price-now">${p.price}</span>
          {p.old && <span className="price-old">${p.old}</span>}
        </div>
        <div className="rating-row">
          <Stars rating={p.rating} />
          <span className="count">({p.count})</span>
        </div>
        {p.colors && (
          <div className="color-dots">
            {p.colors.map((c, i) => (
              <span key={i} className="dot" style={{ background: c }} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SectionHeading({ tag, title, cta, onPrev, onNext }) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">
          <span className="eyebrow-bar" />
          {tag}
        </div>
        <div className="heading-row">
          <h2>{title}</h2>
          {(onPrev || onNext) && (
            <div className="arrow-pair">
              <button className="arrow-btn" onClick={onPrev}>
                <ChevronLeft size={18} />
              </button>
              <button className="arrow-btn" onClick={onNext}>
                <ChevronRight size={18} />
              </button>
            </div>
          )}
          {cta && <button className="btn-primary small">{cta}</button>}
        </div>
      </div>
    </div>
  );
}

function useCountdown(hours) {
  const [time, setTime] = useState(hours * 3600);
  useEffect(() => {
    const id = setInterval(() => setTime((t) => (t > 0 ? t - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);
  const d = Math.floor(time / 86400);
  const h = Math.floor((time % 86400) / 3600);
  const m = Math.floor((time % 3600) / 60);
  const s = time % 60;
  return { d, h, m, s };
}

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function EcoMart() {
  const flash = useCountdown(3 * 24 + 23);
  const jbl = useCountdown(23);

  return (
    <div className="em-root">
      {/* ---------------- Top bar ---------------- */}
      <div className="top-bar">
        Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
        <a href="#">ShopNow</a>
        <div className="top-bar-lang">
          English <ChevronDown size={14} />
        </div>
      </div>

      {/* ---------------- Header ---------------- */}
      <header className="header">
        <div className="wrap header-inner">
          <div className="logo">Eco-Mart</div>
          <nav className="nav">
            <a href="#" className="active">
              Home
            </a>
            <a href="#">Contact</a>
            <a href="#">About</a>
            <a href="#">Sign Up</a>
          </nav>
          <div className="header-right">
            <div className="search-box">
              <input placeholder="What are you looking for?" />
              <Search size={16} color="#666" />
            </div>
            <div className="header-icons">
              <Heart size={20} />
              <ShoppingCart size={20} />
            </div>
          </div>
        </div>
      </header>

      <div className="wrap">
        {/* ---------------- Hero ---------------- */}
        <section className="hero-section">
          <aside className="sidebar">
            <ul>
              {sidebarCategories.map((c) => (
                <li key={c.label}>
                  {c.label} {c.hasArrow && <ChevronRight size={14} />}
                </li>
              ))}
            </ul>
          </aside>
          <div className="hero-banner">
            <div className="hero-text">
              <div className="apple-row">🍎 iPhone 14 Series</div>
              <h1>Up to 10% off Voucher</h1>
              <a href="#" className="shop-now">
                Shop Now →
              </a>
            </div>
            <div className="hero-phone-emoji">📱</div>
            <div className="hero-dots">
              <span />
              <span />
              <span className="active" />
              <span />
              <span />
            </div>
          </div>
        </section>

        {/* ---------------- Flash sales ---------------- */}
        <SectionHeading
          tag="Today's"
          title="Flash Sales"
          onPrev={() => {}}
          onNext={() => {}}
        />
        <div className="countdown" style={{ marginBottom: 30 }}>
          <div className="countdown-unit">
            <span className="label">Days</span>
            <span className="value">{pad(flash.d)}</span>
          </div>
          <span className="countdown-sep">:</span>
          <div className="countdown-unit">
            <span className="label">Hours</span>
            <span className="value">{pad(flash.h)}</span>
          </div>
          <span className="countdown-sep">:</span>
          <div className="countdown-unit">
            <span className="label">Minutes</span>
            <span className="value">{pad(flash.m)}</span>
          </div>
          <span className="countdown-sep">:</span>
          <div className="countdown-unit">
            <span className="label">Seconds</span>
            <span className="value">{pad(flash.s)}</span>
          </div>
        </div>
        <div className="product-grid">
          {flashSales.map((p, i) => (
            <ProductCard key={i} p={p} />
          ))}
        </div>
        <div className="center">
          <button className="btn-primary">View All Products</button>
        </div>

        <hr className="divider" />

        {/* ---------------- Categories ---------------- */}
        <SectionHeading
          tag="Categories"
          title="Browse By Category"
          onPrev={() => {}}
          onNext={() => {}}
        />
        <div className="category-grid">
          {categoryIcons.map(({ label, Icon, active }) => (
            <div
              key={label}
              className={`category-item ${active ? "active" : ""}`}
            >
              <Icon size={28} />
              <span>{label}</span>
            </div>
          ))}
        </div>

        <hr className="divider" />

        {/* ---------------- Best selling ---------------- */}
        <SectionHeading
          tag="This Month"
          title="Best Selling Products"
          cta="View All"
        />
        <div className="product-grid">
          {bestSelling.map((p, i) => (
            <ProductCard key={i} p={p} />
          ))}
        </div>

        {/* ---------------- Music banner ---------------- */}
        <div className="music-banner">
          <div>
            <div className="eyebrow2">Categories</div>
            <h2>
              Enhance Your
              <br />
              Music Experience
            </h2>
            <div className="music-countdown">
              <div className="circle">
                <span className="num">{pad(jbl.h)}</span>
                <span className="lab">Hours</span>
              </div>
              <div className="circle">
                <span className="num">{pad(jbl.d)}</span>
                <span className="lab">Days</span>
              </div>
              <div className="circle">
                <span className="num">{pad(jbl.m)}</span>
                <span className="lab">Minutes</span>
              </div>
              <div className="circle">
                <span className="num">{pad(jbl.s)}</span>
                <span className="lab">Seconds</span>
              </div>
            </div>
            <button className="btn-green">Buy Now!</button>
          </div>
          <div className="speaker-emoji">🔊</div>
        </div>

        {/* ---------------- Explore products ---------------- */}
        <SectionHeading
          tag="Our Products"
          title="Explore Our Products"
          onPrev={() => {}}
          onNext={() => {}}
        />
        <div className="product-grid" style={{ marginBottom: 20 }}>
          {exploreProducts.slice(0, 4).map((p, i) => (
            <ProductCard key={i} p={p} />
          ))}
        </div>
        <div className="product-grid">
          {exploreProducts.slice(4, 8).map((p, i) => (
            <ProductCard key={i} p={p} />
          ))}
        </div>
        <div className="center">
          <button className="btn-primary">View All Products</button>
        </div>

        <hr className="divider" />

        {/* ---------------- New arrival ---------------- */}
        <SectionHeading tag="Featured" title="New Arrival" />
        <div className="arrival-grid">
          <div
            className="arrival-tile big"
            style={{ background: "linear-gradient(160deg,#222,#000)" }}
          >
            <span className="tile-emoji">🎮</span>
            <div className="tile-content">
              <h3>PlayStation 5</h3>
              <p>Black and White version of the PS5 coming out on sale.</p>
              <a href="#">Shop Now</a>
            </div>
          </div>
          <div className="arrival-right">
            <div
              className="arrival-tile"
              style={{ background: "linear-gradient(160deg,#3a3a3a,#111)" }}
            >
              <span className="tile-emoji">👒</span>
              <div className="tile-content">
                <h3>Women's Collections</h3>
                <p>Featured woman collections that give you another vibe.</p>
                <a href="#">Shop Now</a>
              </div>
            </div>
            <div className="arrival-bottom">
              <div className="arrival-tile" style={{ background: "#1c2b3a" }}>
                <span className="tile-emoji">🔊</span>
                <div className="tile-content">
                  <h3>Speakers</h3>
                  <p>Amazon wireless speaker</p>
                  <a href="#">Shop Now</a>
                </div>
              </div>
              <div className="arrival-tile" style={{ background: "#2a2118" }}>
                <span className="tile-emoji">🍷</span>
                <div className="tile-content">
                  <h3>Perfume</h3>
                  <p>GUCCI INTENSE OUD EDP</p>
                  <a href="#">Shop Now</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ---------------- Features ---------------- */}
        <div className="features-bar">
          <div>
            <div className="feature-icon">
              <Truck size={26} />
            </div>
            <h4>FREE AND FAST DELIVERY</h4>
            <p>Free delivery for all orders over $140</p>
          </div>
          <div>
            <div className="feature-icon">
              <HeadphonesIcon size={26} />
            </div>
            <h4>24/7 CUSTOMER SERVICE</h4>
            <p>Friendly 24/7 customer support</p>
          </div>
          <div>
            <div className="feature-icon">
              <ShieldCheck size={26} />
            </div>
            <h4>MONEY BACK GUARANTEE</h4>
            <p>We reurn money within 30 days</p>
          </div>
        </div>
      </div>

      {/* ---------------- Footer ---------------- */}
      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <h4 className="brand">Eco-Mart</h4>
            <h5 className="sub">Subscribe</h5>
            <p>Get 10% off your first order</p>
            <div className="subscribe-box">
              <input placeholder="Enter your email" />
              <button>
                <Send size={16} />
              </button>
            </div>
          </div>
          <div>
            <h5 className="sub">Support</h5>
            <p>
              111 Bijoy sarani, Dhaka,
              <br />
              DH 1515, Bangladesh.
            </p>
            <p>exclusive@gmail.com</p>
            <p>+88015-88888-9999</p>
          </div>
          <div>
            <h5 className="sub">Account</h5>
            <ul>
              <li>My Account</li>
              <li>Login / Register</li>
              <li>Cart</li>
              <li>Wishlist</li>
              <li>Shop</li>
            </ul>
          </div>
          <div>
            <h5 className="sub">Quick Link</h5>
            <ul>
              <li>Privacy Policy</li>
              <li>Terms of Use</li>
              <li>FAQ</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h5 className="sub">Download App</h5>
            <p style={{ marginBottom: 10 }}>Save $3 with App New User Only</p>
            <div className="qr-row">
              <div className="qr-box">QR</div>
              <div className="store-badges">
                <div className="store-badge">▶ Google Play</div>
                <div className="store-badge"> App Store</div>
              </div>
            </div>
            <div className="social-row">
              <FaFacebook size={18} /><FaTwitter size={18} /><FaInstagram size={18} /><FaLinkedin size={18} />
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          © Copyright Rest 2026. All right reserved.
        </div>
      </footer>

      <button
        className="scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp size={20} />
      </button>
    </div>
  );
}
