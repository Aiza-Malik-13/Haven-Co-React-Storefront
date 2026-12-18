import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Heart,
  Search,
  ShoppingBag,
  Menu,
  X,
  Plus,
  Minus,
  Truck,
  SlidersHorizontal,
  Check,
  History,
  Printer,
  Leaf,
  ChevronDown,
} from "lucide-react";
import { products, categories, find, money, totals } from "./catalog";
import "./styles.css";

function useSaved(key, initial) {
  const [value, set] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("haven-v1-" + key)) ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("haven-v1-" + key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, set];
}

function Panel({ title, close, children }) {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <section className="pane">
        <div className="row top">
          <h2 id="title">{title}</h2>
          <button aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </section>
    </dialog>
  );
}

function Summary({ amount }) {
  return (
    <div className="summary">
      <div className="row">
        Subtotal <span>{money(amount.subtotal)}</span>
      </div>
      <div className="row">
        Delivery{" "}
        <span>{amount.shipping ? money(amount.shipping) : "Free"}</span>
      </div>
      {amount.discount > 0 && (
        <div className="row">
          HAVEN10 <span>− {money(amount.discount)}</span>
        </div>
      )}
      <strong className="row">
        Total <span>{money(amount.total)}</span>
      </strong>
    </div>
  );
}

function Checkout({ amount, back, submit }) {
  return (
    <form
      className="checkout"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <p>
        Demo checkout · Use sample details. No information is sent and no
        payment is taken.
      </p>
      <label>
        Full name
        <input
          required
          pattern=".*\S.*"
          placeholder="Sam Khan"
          autoComplete="off"
        />
      </label>
      <label>
        Mobile number
        <input
          required
          type="tel"
          pattern="03[0-9]{9}"
          placeholder="03001234567"
          title="11 digits starting with 03"
          autoComplete="off"
        />
      </label>
      <label>
        Address
        <input
          required
          pattern=".*\S.*"
          placeholder="House number and street"
          autoComplete="off"
        />
      </label>
      <label>
        City
        <input
          required
          pattern=".*\S.*"
          placeholder="Gujrat"
          autoComplete="off"
        />
      </label>
      <strong>Cash on delivery · Demo</strong>
      <Summary amount={amount} />
      <button className="primary">Place demo order</button>
      <button type="button" className="text" onClick={back}>
        Back to bag
      </button>
    </form>
  );
}

function App() {
  const [cart, setCart] = useSaved("cart", {});
  const [saved, setSaved] = useSaved("saved", []);
  const [recent, setRecent] = useSaved("recent", []);
  const [orders, setOrders] = useSaved("orders", []);
  const [panel, open] = useState("");
  const [item, setItem] = useState(products[0]);
  const [category, select] = useState("All");
  const [query, search] = useState("");
  const [sort, sortBy] = useState("Featured");
  const [promo, apply] = useState(false);
  const [error, warn] = useState("");
  const [order, showOrder] = useState(null);
  const [slide, setSlide] = useState(0);
  const [limit, setLimit] = useState(8);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const amount = totals(cart, promo);
  const close = () => open("");
  function browse(cat = "All", term = "") {
    select(cat);
    search(term);
    setLimit(8);
    close();
    requestAnimationFrame(() =>
      document.getElementById("shop").scrollIntoView(),
    );
  }
  function change(id, delta) {
    const next = { ...cart, [id]: Math.min(99, (cart[id] || 0) + delta) };
    if (next[id] <= 0) delete next[id];
    if (!Object.keys(next).length) {
      apply(false);
      warn("");
    }
    setCart(next);
  }
  function add(p) {
    change(p.id, 1);
    open("Shopping bag");
  }
  function view(p) {
    setItem(p);
    setRecent([p.id, ...recent.filter((id) => id !== p.id)].slice(0, 4));
    open("Product details");
  }
  function heart(p) {
    const active = saved.includes(p.id);
    return (
      <button
        className="heart"
        aria-pressed={active}
        aria-label={"Save " + p.name}
        onClick={() =>
          setSaved(
            active ? saved.filter((id) => id !== p.id) : [...saved, p.id],
          )
        }
      >
        <Heart fill={active ? "currentColor" : "none"} />
      </button>
    );
  }
  function card(p) {
    return (
      <article key={p.id}>
        <div className="photo">
          <button onClick={() => view(p)} aria-label={"View " + p.name}>
            <img loading="lazy" src={p.image} alt={p.name} />
          </button>
          {heart(p)}
          <button
            className="quick"
            aria-label={"Add " + p.name}
            onClick={() => add(p)}
          >
            <Plus />
          </button>
        </div>
        <button className="name" onClick={() => view(p)}>
          {p.name}
        </button>
        <div>{money(p.price)}</div>
      </article>
    );
  }
  function rows(list) {
    return list.map((p) => (
      <div className="mini" key={p.id}>
        <button onClick={() => view(p)}>
          <img src={p.image} alt={p.name} />
        </button>
        <button onClick={() => view(p)}>
          {p.name}
          <br />
          {money(p.price)}
        </button>
        <button aria-label={"Add " + p.name} onClick={() => add(p)}>
          <Plus />
        </button>
      </div>
    ));
  }
  function place() {
    const record = {
      id: "HC-" + Date.now(),
      date: new Date().toLocaleDateString("en-GB"),
      amount,
      cart,
    };
    setOrders([record, ...orders].slice(0, 20));
    showOrder(record);
    setCart({});
    apply(false);
    warn("");
    open("Order confirmed");
  }
  const matches = products.filter((p) =>
    [p.name, p.category]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const list = matches.filter(
    (p) => category === "All" || category === p.category,
  );
  if (sort !== "Featured")
    list.sort((a, b) =>
      sort === "Price low to high" ? a.price - b.price : b.price - a.price,
    );
  const slides = [
    [
      "collection",
      "The everyday edit",
      "Everyday,",
      "elevated.",
      "Thoughtfully chosen accessories, home pieces and tech for the way you live.",
      "All",
    ],
    [
      "lamp",
      "The home edit",
      "A softer",
      "space.",
      "Warm light and quiet details for your favourite corner.",
      "Home",
    ],
    [
      "headphones",
      "The tech edit",
      "Tune",
      "in.",
      "Personal audio and simple tools for a more focused day.",
      "Tech",
    ],
  ];
  const [image, kicker, heading, accent, copy, target] = slides[slide];
  const nav = categories.map((cat) => (
    <button key={cat} onClick={() => browse(cat)}>
      {cat === "All" ? "Shop all" : cat}
    </button>
  ));
  return (
    <>
      <div className="strip">
        <Truck size={17} /> Free delivery on orders of Rs. 5,000 or more
      </div>
      <header>
        <div className="wrap row">
          <button
            className="mobile"
            aria-label="Menu"
            onClick={() => open("Menu")}
          >
            <Menu />
          </button>
          <a href="#" className="logo">
            Haven &amp; Co.
          </a>
          <nav>{nav}</nav>
          <div className="icons">
            <button
              aria-label="Search"
              onClick={() => {
                search("");
                open("Search");
              }}
            >
              <Search />
            </button>
            <button aria-label="Wishlist" onClick={() => open("Wishlist")}>
              <Heart />
              {saved.length > 0 && <i>{saved.length}</i>}
            </button>
            <button
              aria-label="Shopping bag"
              onClick={() => open("Shopping bag")}
            >
              <ShoppingBag />
              <i>{count}</i>
            </button>
          </div>
        </div>
      </header>
      <main>
        <section className="hero" aria-label="Featured collections">
          <img
            key={image}
            className="scene"
            src={"/images/" + image + ".jpg"}
            alt={kicker}
          />
          <div className="wrap">
            <div className="copy">
              <small>{kicker}</small>
              <h1>
                {heading}
                <br />
                <em>{accent}</em>
              </h1>
              <p>{copy}</p>
              <button className="primary" onClick={() => browse(target)}>
                Shop {target === "All" ? "collection" : target.toLowerCase()}
              </button>
              <div className="dots">
                {slides.map((s, i) => (
                  <button
                    key={s[0]}
                    aria-label={s[1]}
                    aria-pressed={i === slide}
                    onClick={() => setSlide(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="wrap catalogue" id="shop">
          <div className="row tools">
            <h2>{query ? "Search results" : "Shop the collection"}</h2>
            <label className="sort">
              <SlidersHorizontal size={17} />
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(e) => sortBy(e.target.value)}
              >
                <option>Featured</option>
                <option>Price low to high</option>
                <option>Price high to low</option>
              </select>
              <ChevronDown size={16} />
            </label>
          </div>
          <div className="row filters">
            <div>
              {categories.map((cat) => (
                <button
                  key={cat}
                  aria-pressed={category === cat}
                  onClick={() => {
                    select(cat);
                    setLimit(8);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span>
              {list.length} {list.length === 1 ? "item" : "items"}
            </span>
          </div>
          {query && (
            <button className="text" onClick={() => browse()}>
              Clear “{query}” ×
            </button>
          )}
          <div className="grid">{list.slice(0, limit).map(card)}</div>
          {!list.length && (
            <p>
              No matches.{" "}
              <button className="text" onClick={() => browse()}>
                See all products
              </button>
            </p>
          )}
          {limit < list.length && (
            <button className="more" onClick={() => setLimit(list.length)}>
              View all {list.length} products
            </button>
          )}
          {recent.length > 0 && (
            <>
              <h2 className="recent">Recently viewed</h2>
              <div className="grid">{recent.map(find).map(card)}</div>
            </>
          )}
        </section>
      </main>
      <footer>
        <div className="wrap">
          <div className="bottom">
            <div>
              <a className="logo" href="#">
                Haven &amp; Co.
              </a>
              <p>Considered essentials for everyday living.</p>
            </div>
            <div>
              <b>Shop</b>
              {nav}
            </div>
            <div>
              <b>Customer care</b>
              {[
                "Wishlist",
                "Order history",
                "Delivery & returns",
                "About Haven",
              ].map((t) => (
                <button key={t} onClick={() => open(t)}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="row credits">
            © 2026 Haven &amp; Co.<span>Pakistan · PKR</span>
          </div>
        </div>
      </footer>
      {panel && (
        <Panel key={panel} title={panel} close={close}>
          {panel === "Menu" && (
            <div className="links">
              {nav}
              <button onClick={() => open("Order history")}>
                Order history
              </button>
            </div>
          )}
          {panel === "Search" && (
            <>
              <input
                autoFocus
                type="search"
                aria-label="Search products"
                placeholder="Search products or categories"
                value={query}
                onChange={(e) => search(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") browse("All", query);
                }}
              />
              {matches.length ? (
                <>
                  <button className="text" onClick={() => browse("All", query)}>
                    Show all {matches.length} results
                  </button>
                  {rows(matches)}
                </>
              ) : (
                <p>No matches. Try “lamp” or “tech”.</p>
              )}
            </>
          )}
          {panel === "Product details" && (
            <>
              <div className="detail">
                <img src={item.image} alt={item.name} />
                {heart(item)}
              </div>
              <small>{item.category}</small>
              <h2>{item.name}</h2>
              <strong>{money(item.price)}</strong>
              <p>{item.description}</p>
              <button className="primary" onClick={() => add(item)}>
                Add to bag
              </button>
              <h3>Pairs well with</h3>
              {rows(
                products
                  .filter((p) => p.category === item.category && p !== item)
                  .slice(0, 2),
              )}
            </>
          )}
          {panel === "Wishlist" &&
            (saved.length ? (
              saved.map(find).map((p) => (
                <div key={p.id} className="wish">
                  {rows([p])}
                  <button
                    className="text"
                    onClick={() => setSaved(saved.filter((id) => id !== p.id))}
                  >
                    Remove
                  </button>
                </div>
              ))
            ) : (
              <p>Tap the heart on a product to save it here.</p>
            ))}
          {panel === "Shopping bag" &&
            (count ? (
              <>
                <p>
                  {amount.shipping
                    ? money(5000 - amount.subtotal) +
                      " away from free delivery."
                    : "Your bag qualifies for free delivery."}
                </p>
                {Object.entries(cart).map(([id, n]) => (
                  <div className="mini" key={id}>
                    <img src={find(id).image} alt="" />
                    <div>
                      {find(id).name}
                      <div className="qty">
                        <button
                          aria-label="Decrease quantity"
                          onClick={() => change(id, -1)}
                        >
                          <Minus size={15} />
                        </button>
                        {n}
                        <button
                          disabled={n === 99}
                          aria-label="Increase quantity"
                          onClick={() => change(id, 1)}
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>
                    <div>
                      {money(find(id).price * n)}
                      <button className="text" onClick={() => change(id, -n)}>
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
                {promo ? (
                  <button className="text" onClick={() => apply(false)}>
                    Remove HAVEN10
                  </button>
                ) : (
                  <form
                    className="coupon"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const ok =
                        e.target.code.value.trim().toUpperCase() === "HAVEN10";
                      apply(ok);
                      warn(ok ? "" : "Check the code and try again.");
                    }}
                  >
                    <input
                      aria-label="Discount code"
                      name="code"
                      placeholder="Try HAVEN10 for 10% off"
                    />
                    <button>Apply</button>
                  </form>
                )}
                {error && <p role="alert">{error}</p>}
                <Summary amount={amount} />
                <button className="primary" onClick={() => open("Checkout")}>
                  Checkout
                </button>
              </>
            ) : (
              <p>Your bag is empty.</p>
            ))}
          {["Shopping bag", "Wishlist"].includes(panel) && (
            <button className="text" onClick={close}>
              Continue shopping
            </button>
          )}
          {panel === "Checkout" && (
            <Checkout
              amount={amount}
              submit={place}
              back={() => open("Shopping bag")}
            />
          )}
          {panel === "Order history" &&
            (orders.length ? (
              orders.map((o) => (
                <button
                  key={o.id}
                  className="row history"
                  onClick={() => {
                    showOrder(o);
                    open("Receipt");
                  }}
                >
                  <History />
                  {o.date} · {money(o.amount.total)}
                  <u>Receipt</u>
                </button>
              ))
            ) : (
              <p>Your last 20 demo orders will appear on this device.</p>
            ))}
          {["Order confirmed", "Receipt"].includes(panel) && (
            <div className="receipt">
              <Check />
              <h2>Haven &amp; Co.</h2>
              <p>
                {order.id} · {order.date}
                <br />
                Demo only · No payment or shipment
              </p>
              {Object.entries(order.cart).map(([id, n]) => (
                <p key={id} className="row">
                  {n} × {find(id).name}
                  <span>{money(find(id).price * n)}</span>
                </p>
              ))}
              <Summary amount={order.amount} />
              <button className="primary" onClick={() => window.print()}>
                <Printer size={18} /> Print or save PDF
              </button>
            </div>
          )}
          {panel === "Delivery & returns" && (
            <p>
              Demo orders use a flat Rs. 250 delivery fee in Pakistan, waived on
              subtotals of Rs. 5,000 or more before discounts. No goods are
              shipped, so returns are not required.
            </p>
          )}
          {panel === "About Haven" && (
            <>
              <Leaf />
              <p>
                Haven &amp; Co. is a concept store for accessories, homeware and
                tech. Products and prices are illustrative. Your bag, wishlist
                and order summaries stay on this device.
              </p>
            </>
          )}
        </Panel>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
