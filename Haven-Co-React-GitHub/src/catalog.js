export const categories = ["All", "Accessories", "Home", "Tech"];
export const products = [
  [
    "tote",
    "Canvas Everyday Tote",
    1,
    2450,
    "Roomy cotton canvas with long handles for market runs and days at the studio.",
  ],
  [
    "headphones",
    "Pearl Wireless Headphones",
    3,
    4990,
    "Soft over-ear cushions and a padded headband for long listening sessions.",
  ],
  [
    "bottle",
    "Sage Insulated Bottle",
    1,
    1890,
    "An insulated steel bottle with a matte finish and a compact screw cap.",
  ],
  [
    "lamp",
    "Ivory Table Lamp",
    2,
    3250,
    "A softly curved shade casts a warm pool of light across your nightstand.",
  ],
  [
    "glasses",
    "Amber Sunglasses",
    1,
    2150,
    "A tortoiseshell frame with rounded edges for sunny afternoons.",
  ],
  [
    "mug",
    "Stoneware Mug",
    2,
    1290,
    "A generous handle and softly speckled glaze for your morning coffee.",
  ],
  [
    "speaker",
    "Moss Bluetooth Speaker",
    3,
    3790,
    "A compact speaker with a woven finish for a desk or bedside shelf.",
  ],
  [
    "pouch",
    "Pebble Zip Pouch",
    1,
    1650,
    "A slim zip pouch for keys, cards and small essentials.",
  ],
  [
    "vase",
    "Dune Ceramic Vase",
    2,
    2690,
    "A sculptural silhouette that looks equally at home with dried stems or on its own.",
  ],
  [
    "buds",
    "Cloud Wireless Earbuds",
    3,
    3490,
    "Lightweight earbuds with a pocket-sized charging case.",
  ],
  [
    "cap",
    "Olive Cotton Cap",
    1,
    1490,
    "An adjustable six-panel cap with a gently curved brim.",
  ],
  [
    "candle",
    "Amber Jar Candle",
    2,
    1750,
    "Warm amber glass and a single wick bring soft light to quiet evenings.",
  ],
  [
    "mouse",
    "Ivory Wireless Mouse",
    3,
    2190,
    "A low-profile wireless mouse for a clean, uncluttered workspace.",
  ],
].map(([id, name, category, price, description]) => ({
  id,
  name,
  category: categories[category],
  price,
  description,
  image: "/images/" + id + ".jpg",
}));
export const find = (id) => products.find((item) => item.id === id);
export const money = (value) => "Rs. " + value.toLocaleString("en-PK");
export function totals(cart, promo) {
  const subtotal = Object.entries(cart).reduce(
    (sum, [id, n]) => sum + find(id).price * n,
    0,
  );
  const shipping = subtotal && subtotal < 5000 ? 250 : 0;
  const discount = promo ? Math.round(subtotal * 0.1) : 0;
  return {
    subtotal,
    shipping,
    discount,
    total: subtotal + shipping - discount,
  };
}
