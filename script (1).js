// ====== SETTINGS (yahan apna number / link badlo) ======
const WHATSAPP_NUMBER = "918355934823";            // country code ke saath, bina + ke
const INSTAGRAM_URL   = "https://www.instagram.com/thepinkstorebombay";

// ====== PRODUCTS ======
// Naya product add karne ke liye ek line copy karke edit karo.
// category: "tops", "jackets" ya "bags"
// price: jaise "Rs. 1499" likho. Khaali ("") chhodoge to price nahi dikhega.
// image: GitHub me upload ki hui photo ka file naam.
const products = [
  { name: "Bollywood Y2K Top – Champagne", category: "tops", note: "Gold beadwork, sheer bell sleeves", price: "", image: "top-01.jpg" },
  { name: "Bollywood Y2K Top – Taupe", category: "tops", note: "Floral beaded V-neck", price: "", image: "top-02.jpg" },
  { name: "Bollywood Y2K Top – Dusty Rose", category: "tops", note: "Brown bead and sequin neckline", price: "", image: "top-03.jpg" },
  { name: "Bollywood Y2K Top – Black", category: "tops", note: "Silver thread embroidery", price: "", image: "top-04.jpg" },
  { name: "Bollywood Y2K Top – Leopard", category: "tops", note: "Animal print with gold beads", price: "", image: "top-05.jpg" },
  { name: "Bollywood Y2K Top – Black", category: "tops", note: "Beaded V-neck, tie sides", price: "", image: "top-06.jpg" },
  { name: "Bollywood Y2K Top – Black", category: "tops", note: "Copper sequin neckline", price: "", image: "top-07.jpg" },
  { name: "Bollywood Y2K Top – Maroon", category: "tops", note: "Sequin cami top", price: "", image: "top-08.jpg" },
  { name: "Bollywood Y2K Top – Black", category: "tops", note: "Silver beaded flare sleeves", price: "", image: "top-09.jpg" },
  { name: "Bollywood Y2K Top – Maroon", category: "tops", note: "Silver sequin florals", price: "", image: "top-10.jpg" },
  { name: "Bollywood Y2K Top – Blue", category: "tops", note: "Paisley bead work", price: "", image: "top-11.jpg" },
  { name: "Bollywood Y2K Top – Red", category: "tops", note: "All-over bead and sequin", price: "", image: "top-12.jpg" },
  { name: "Suzani Embroidered Jacket – Hot Pink", category: "jackets", note: "Pink and blue velvet florals", price: "", image: "jacket-01.jpg" },
  { name: "Suzani Embroidered Jacket – Mustard Yellow", category: "jackets", note: "Eye motif embroidery", price: "", image: "jacket-02.jpg" },
  { name: "Suzani Embroidered Jacket – Plum", category: "jackets", note: "Paisley and floral embroidery", price: "", image: "jacket-03.jpg" },
  { name: "Suzani Embroidered Jacket – Beige", category: "jackets", note: "Colourful floral embroidery", price: "", image: "jacket-04.jpg" },
  { name: "Suzani Embroidered Jacket – Maroon", category: "jackets", note: "Pink and aqua florals", price: "", image: "jacket-05.jpg" },
  { name: "Suzani Embroidered Jacket – Navy Blue", category: "jackets", note: "Blue and green florals", price: "", image: "jacket-06.jpg" },
  { name: "Moto Leather Jacket – Brown", category: "jackets", note: "Zip front, stand collar, cropped fit", price: "", image: "jacket-07.jpg" },
  { name: "Leather Shirt Jacket – Maroon", category: "jackets", note: "Button-up with checked cuffs", price: "", image: "jacket-08.jpg" },
  { name: "Oversized Leather Jacket – Chocolate Brown", category: "jackets", note: "Zip front, relaxed oversized fit", price: "", image: "jacket-09.jpg" },
  { name: "Faux Fur Hooded Jacket – Leopard", category: "jackets", note: "Cropped fit with fur-trim hood", price: "", image: "jacket-10.jpg" },
  { name: "Low Rise Wide Leg Jeans – Washed Blue", category: "pants", note: "Low waist, extra wide leg, faded wash", price: "", image: "pant-01.jpg" },
  { name: "Camo Baggy Jeans – Army Green", category: "pants", note: "Camouflage print, relaxed baggy fit", price: "", image: "pant-02.jpg" },
  { name: "Rose Embroidered Jeans – Faded Blue", category: "pants", note: "Rose and vine embroidery, baggy fit", price: "", image: "pant-03.jpg" },
  { name: "Vintage Clutch – Black", category: "bags", note: "Silver stud and brass inlay", price: "", image: "bag-01.jpg" },
  { name: "Vintage Clutch – Mustard Yellow", category: "bags", note: "Tiger-stripe stone mosaic", price: "", image: "bag-02.jpg" },
  { name: "Vintage Clutch – Pearl Blue", category: "bags", note: "Mother of pearl inlay, gunmetal finish", price: "", image: "bag-03.jpg" },
  { name: "Vintage Clutch – Silver Navy", category: "bags", note: "Navy stone mosaic, silver finish", price: "", image: "bag-04.jpg" }
];

// ====== REVIEWS ======
// Sirf asli customer reviews daalo. Ek review ki ek line copy karke edit karo.
// rating: 1 se 5. place: shehar (optional). image: review ka screenshot file ka naam (optional).
// Jab tak list khaali hai, page par "Be the first to review" message dikhega.
const reviews = [
  // { name: "Aisha", place: "Mumbai", rating: 5, text: "Loved the top, fits perfectly!", image: "" },
];

// ====== FAQ ======
// Neeche ke jawab apni asli policy ke hisaab se badal lena (delivery, payment, return).
const faqs = [
  { q: "How do I place an order?",
    a: "Tap Order on WhatsApp on any product. A message with the product name is ready for you, just send it. We will confirm size, price and availability." },
  { q: "What are the sizes and prices?",
    a: "Message us on WhatsApp or Instagram with the piece you like. We will share the size details and price." },
  { q: "Are the pieces always available?",
    a: "Many of our pieces are limited. Message us to check if a piece is available before you order." },
  { q: "Do you deliver to my city?",
    a: "Send us your city and pincode on WhatsApp. We will confirm delivery time and charges for your location." },
  { q: "What payment options do you have?",
    a: "Payment details are shared on WhatsApp once your order is confirmed." },
  { q: "Can I return or exchange a piece?",
    a: "Please ask us on WhatsApp before ordering. We will share the return and exchange details for the piece you choose." }
];

// ====== Neeche ka code normally badalne ki zaroorat nahi ======
const grid = document.getElementById("grid");
grid.innerHTML = products.map(p => {
  const wa = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent("Hi, I want to order: " + p.name);
  const price = p.price ? "<strong>" + p.price + "</strong> · " : "";
  return `<article class="card" data-c="${p.category}">
    <div class="ph"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
    <div class="info"><h3>${p.name}</h3><p>${price}${p.note}</p>
    <a class="wa" href="${wa}" target="_blank" rel="noopener">Order on WhatsApp</a>
    <a href="${INSTAGRAM_URL}" target="_blank" rel="noopener">Or DM on Instagram</a></div></article>`;
}).join("");

document.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x === b));
  const f = b.dataset.f;
  grid.querySelectorAll(".card").forEach(k => k.hidden = !(f === "all" || k.dataset.c === f));
}));

// ====== Reviews aur FAQ dikhane ka code ======
const reviewList = document.getElementById("reviewList");
if (reviews.length) {
  reviewList.innerHTML = reviews.map(r => `<article class="review">
    <div class="stars" aria-label="${r.rating} out of 5 stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
    <p>${r.text}</p>
    <div class="who">${r.name}${r.place ? ' <span>· ' + r.place + '</span>' : ''}</div>
    ${r.image ? '<img src="' + r.image + '" alt="Review from ' + r.name + '" loading="lazy">' : ''}
  </article>`).join("");
} else {
  reviewList.outerHTML = `<div class="no-reviews">Reviews are coming soon. Already ordered from us? <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I want to share my review")}" target="_blank" rel="noopener">Share your review on WhatsApp</a></div>`;
}

document.getElementById("faqList").innerHTML = faqs.map(f =>
  `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("");
