const PRODUCTS= [
    //Face
    {
        id:1, name:"Liquid touch foundation", 
        category:"Face" ,
        price:35,
        hue :20,
        featured:true,
        image:"images/foundation.jpg",
        description:"Lightweight foundation that provides a natural, radiant finish."
    },
    {
        id:2, 
        name:"Liquid touch concealer",
        category:"Face",
        price:28,
        hue:30,
        featured:false,
        image:"images/concealer.jpg",
        description:"Creamy concealer that brightens and covers imperfections."
    },
    
  {
    id: 3,
    name: "Always an Optimist Primer",
    category: "Face",
    price: 26,
    salePrice:22,
    hue: 40,
    featured: true,
    image: "images/primer.jpg",
    description: "A hydrating primer that creates a smooth makeup base."
  },

  // CHEEKS
  {
    id: 4,
    name: "Soft Pinch Liquid Blush",
    category: "Cheeks",
    price: 25,
    hue: 350,
    featured: true,
    image: "images/liquid_blush.jpg",
    description: "Weightless liquid blush with rich, long-lasting colour."
  },
  {
    id: 5,
    name: "Warm Wishes Bronzer Stick",
    category: "Cheeks",
    price: 30,
    hue: 20,
    featured: false,
    image:"images/bronzers.jpg",
    description: "Creamy bronzer stick for a natural sun-kissed glow."
  },
  {
    id: 6,
    name: "Positive Light Highlighter",
    category: "Cheeks",
    price: 28,
    hue: 45,
    featured: true,
    image: "images/highlighter.jpg",
    description: "A radiant highlighter that gives skin a luminous finish."
  },

  // LIPS
  {
    id: 7,
    name: "Kind Words Matte Lipstick",
    category: "Lips",
    price: 22,
    hue: 340,
    featured: true,
    image:"images/lip_liner.jpg",
    description: "Comfortable matte lipstick with rich colour payoff."
  },
  {
    id: 8,
    name: "Stay Vulnerable Glossy Lip Balm",
    category: "Lips",
    price: 20,
    hue: 15,
    featured: false,
    image: "images/lip_butter.jpg",
    description: "A nourishing lip balm with a glossy finish."
  },

  // EYES
  {
    id: 9,
    name: "Perfect Strokes Mascara",
    category: "Eyes",
    price: 24,
    hue: 200,
    featured: false,
    image: "images/mascara.jpg",
    description: "Buildable mascara for fuller and defined lashes."
  },
  {
    id: 10,
    name: "Perfect Strokes Eyeliner",
    category: "Eyes",
    price: 19,
    hue: 260,
    featured: false,
    image: "images/eye_liner.jpg",
    description: "Smooth eyeliner for precise and effortless definition."
  },

  // SKINCARE
  {
    id: 11,
    name: "Always an Optimist Moisturizer",
    category: "Skincare",
    price: 32,
    hue: 90,
    featured: true,
    image: "images/body_lotion.jpg",
    description: "Lightweight moisturizer that leaves skin feeling hydrated."
  },
  {
    id: 12,
    name: "Hydrating Facial Mist",
    category: "Skincare",
    price: 25,
    hue: 190,
    featured: false,
    image: "images/facial_mist.jpg",
    description: "Refreshing facial mist for a boost of hydration."
  },
  //Beauty tools
  {
    id: 13,
    name: "Makeup Brush Set",
    category: "Beauty Tools",
    price: 35,
    hue: 180,
    featured: true,
    image: "images/brush_set.jpg",
    description: "A complete set of high-quality makeup brushes for every need."
  },
  {
    id: 14,
    name: "Beauty Blender",
    category: "Beauty Tools",
    price: 25,
    hue: 120,
    featured: true,
    image: "images/beauty_blender.jpg",
    description: "A versatile blending tool for seamless makeup application."
  },
   {
    id: 15,
    name: "Makeup Organizer",
    category: "Beauty Tools",
    price: 30,
    hue: 60,
    featured: false,
    image: "images/organizer.jpg",
    description: "A stylish organizer to keep your makeup in order."
  }

]; 

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];
function formatPrice(n) {
return "$" + n.toFixed(2);
}
// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
if (p.image) {
return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
}
return `<div class="placeholder" style="--h:${p.hue}" aria-
hidden="true">${p.name.charAt(0)}</div>`;
}
function productCard(p) {
return `
<article class="card">
<div class="card-media">${productMedia(p)}</div>
<div class="card-body">
<p class="card-cat">${p.category}</p>
<h3 class="card-title"><a href="product.html?id=${p.id}">${p.name}</a></h3>
<p class="card-desc">${p.description}</p>
<div class="card-foot">
${p.salePrice
    ?`<span class="price"><s class="old-price">${formatPrice(p.price)}</s> <span class="new-price">${formatPrice(p.salePrice)}</span></span>`
    : `<span class="price">${formatPrice(p.price)}</span>`
}
<button class="btn btn-small" data-add="${p.id}">Add to
cart</button>
</div>
</div>
</article>`;  
} 
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("product-detail");
  if (!container || typeof PRODUCTS === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const product = PRODUCTS.find((item) => String(item.id) === String(id));

  if (!product) {
    container.innerHTML = `<p>Product not found.</p>`;
    return;
  }

  document.title = `${product.name} — Rare Beauty`;

  const hasSale = product.salePrice != null && product.salePrice < product.price;
  const shownPrice = hasSale ? product.salePrice : product.price;

  const formatMoney = (val) =>
    typeof formatPrice === "function" ? formatPrice(val) : `$${Number(val).toFixed(2)}`;

  const priceHtml = hasSale
    ? `<p class="product-price"><span class="sale-price">${formatMoney(shownPrice)}</span> <s>${formatMoney(product.price)}</s></p>`
    : `<p class="product-price">${formatMoney(shownPrice)}</p>`;

  const mediaHtml = typeof productMedia === "function"
    ? productMedia(product)
    : `<img src="${product.image}" alt="${product.name}">`;

     

  container.innerHTML = `
    <article class="product-detail-card product-large">
      <div class="product-detail-media">${mediaHtml}</div>
      <div class="product-detail-info">
        ${product.category ? `<p class="product-category">${product.category}</p>` : ""}
        <h1>${product.name}</h1>
        ${priceHtml}
        ${product.description ? `<p class="product-description">${product.description}</p>` : ""}
        <button type="button" class="add-to-cart-btn" onclick="Cart.add('${product.id}')">Add to Cart</button>
      </div>
    </article>
  `;
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (btn) return;
    Cart.add(product.id);
  });
  }
);
