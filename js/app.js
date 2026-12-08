const WHATSAPP_NUMBER = "919995715997";
const catalog = {
  1:{name:"Galaxy Smartphone 128GB",price:749,image:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=300"},
  2:{name:"Wireless Earbuds Pro",price:99,image:"https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=300"},
  3:{name:"Smart Watch Series 8",price:149,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300"},
  4:{name:"Wireless Headphones",price:199,image:"https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=300"},
  5:{name:"Premium Smartphone 256GB",price:2499,image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300"},
  6:{name:"Studio Wireless Headset",price:329,image:"https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=300"},
  7:{name:"Portable Bluetooth Speaker",price:189,image:"https://images.unsplash.com/photo-1525004277915-9e455d05ca5d?w=300"},
  8:{name:"Fast Charge Power Bank",price:119,image:"https://images.unsplash.com/photo-1593941707874-ef25b8b4a92b?w=300"},
  9:{name:"Screen Replacement Service",price:199,image:"https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=300"},
  10:{name:"Battery Replacement Service",price:129,image:"https://images.unsplash.com/photo-1597740985671-2a8a3b80502e?w=300"}
};
function getWishlist(){try{return JSON.parse(localStorage.getItem("mobileeWishlist")||"[]")}catch(e){return []}}
function saveWishlist(list){localStorage.setItem("mobileeWishlist",JSON.stringify(list));syncWishlistUI()}
function syncWishlistUI(){const list=getWishlist();document.querySelectorAll("#wishlist-count").forEach(el=>el.textContent=list.length);document.querySelectorAll(".wishlist-btn").forEach(btn=>{const on=list.includes(String(btn.dataset.id));btn.classList.toggle("active",on);btn.textContent=on?"♥":"♡";btn.setAttribute("aria-pressed",on?"true":"false")})}
function showToast(msg,type="success",actionHtml=""){
  let stack=document.querySelector(".toast-stack");
  if(!stack){stack=document.createElement("div");stack.className="toast-stack";stack.setAttribute("aria-live","polite");document.body.appendChild(stack)}
  const t=document.createElement("div");
  t.className=`toast is-${type}`;
  t.innerHTML=`<span>${msg}</span>${actionHtml}`;
  stack.appendChild(t);
  setTimeout(()=>{t.style.opacity="0";t.style.transition="opacity .2s";setTimeout(()=>t.remove(),220)},2800);
}
function toggleWishlist(id){const key=String(id);const list=getWishlist();const idx=list.indexOf(key);const added=idx<0;if(idx>=0)list.splice(idx,1);else list.push(key);saveWishlist(list);renderWishlist();const p=catalog[id];showToast(added?`Saved ${p?p.name:"item"} to wishlist`:`Removed ${p?p.name:"item"} from wishlist`,"success",added?'<a href="wishlist.html">View</a>':"")}
function getCart(){try{return JSON.parse(localStorage.getItem("mobileeCart")||"{}")}catch(e){return {}}}
function saveCart(cart){localStorage.setItem("mobileeCart",JSON.stringify(cart));updateCount()}
function updateCount(){const cart=getCart();const count=Object.values(cart).reduce((a,b)=>a+b,0);document.querySelectorAll("#cart-count").forEach(el=>el.textContent=count)}
function addToCart(id,qty=1,btn=null){
  const p=catalog[id];
  if(btn){
    const prev=btn.innerHTML;
    btn.classList.add("is-loading");
    btn.innerHTML='<span class="btn-spinner" style="margin-right:0"></span>';
    setTimeout(()=>{
      const cart=getCart();cart[id]=(cart[id]||0)+qty;saveCart(cart);
      btn.classList.remove("is-loading");btn.innerHTML=prev;
      showToast(`Added ${p?p.name:"item"} to cart`,"success",'<a href="cart.html">View Cart</a>');
    },220);
    return;
  }
  const cart=getCart();cart[id]=(cart[id]||0)+qty;saveCart(cart);
  showToast(`Added ${p?p.name:"item"} to cart`,"success",'<a href="cart.html">View Cart</a>');
}
document.addEventListener("DOMContentLoaded",()=>{
 updateCount();
 syncWishlistUI();
 document.querySelectorAll(".wishlist-btn").forEach(btn=>btn.addEventListener("click",()=>toggleWishlist(btn.dataset.id)));
 document.querySelectorAll(".add-cart").forEach(btn=>btn.addEventListener("click",()=>addToCart(btn.dataset.id,Number(document.getElementById("quantity")?.textContent||1),btn)));
 const params=new URLSearchParams(location.search);const wanted=params.get("category");const query=(params.get("q")||"").toLowerCase();
 const radios=document.querySelectorAll('input[name="category"]');
 if(wanted){radios.forEach(r=>{if(r.value.toLowerCase()===wanted.toLowerCase())r.checked=true});}
 const grid=document.getElementById("listing-grid");
 function filterProducts(){if(!grid)return;const category=document.querySelector('input[name="category"]:checked')?.value||"All";const min=Number(document.getElementById("min-price")?.value||0);const max=Number(document.getElementById("max-price")?.value||Infinity);let cards=[...grid.querySelectorAll(".product-card")];cards.forEach(card=>{const name=card.querySelector("h3").textContent.toLowerCase();const ok=(category==="All"||card.dataset.category===category)&&Number(card.dataset.price)>=min&&Number(card.dataset.price)<=max&&(!query||name.includes(query));card.style.display=ok?"":"none"});const visible=cards.filter(c=>c.style.display!=="none");const sort=document.getElementById("sort-select")?.value;if(sort==="low"||sort==="high"){visible.sort((a,b)=>sort==="low"?a.dataset.price-b.dataset.price:b.dataset.price-a.dataset.price);visible.forEach(c=>grid.appendChild(c))}document.getElementById("result-count").textContent=`Showing ${visible.length} products`;}
 radios.forEach(r=>r.addEventListener("change",filterProducts));document.getElementById("apply-filters")?.addEventListener("click",filterProducts);document.getElementById("sort-select")?.addEventListener("change",filterProducts);filterProducts();
 let qty=1;document.getElementById("plus")?.addEventListener("click",()=>{qty++;document.getElementById("quantity").textContent=qty});document.getElementById("minus")?.addEventListener("click",()=>{qty=Math.max(1,qty-1);document.getElementById("quantity").textContent=qty});
 document.querySelectorAll(".option").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".option").forEach(x=>x.classList.remove("selected"));b.classList.add("selected")}));
 document.querySelectorAll(".swatch").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".swatch").forEach(x=>x.classList.remove("selected"));b.classList.add("selected")}));
 renderCart();
 renderCheckout();
 renderWishlist();
});
function renderCart(){const target=document.getElementById("cart-content");if(!target)return;const cart=getCart();const ids=Object.keys(cart);if(!ids.length){target.innerHTML='<div class="empty-cart"><h2>Your cart is empty</h2><p>Looks like you have not added anything yet.</p><a class="btn btn-primary" href="products.html">Start Shopping</a></div>';return}let total=0;let rows=ids.map(id=>{const p=catalog[id];if(!p)return "";const subtotal=p.price*cart[id];total+=subtotal;return `<div class="cart-row"><img src="${p.image}" alt=""><div><h3>${p.name}</h3><p>QAR ${p.price.toLocaleString()} × ${cart[id]}</p><button onclick="changeCart('${id}',-1)">Remove one</button></div><b>QAR ${subtotal.toLocaleString()}</b></div>`}).join("");target.innerHTML=`<div class="cart-list">${rows}<p><a href="products.html">← Continue shopping</a></p></div><aside class="cart-summary"><h3>Order Summary</h3><p>Subtotal <b style="float:right">QAR ${total.toLocaleString()}</b></p><p>Delivery <b style="float:right">Calculated at checkout</b></p><hr><p>Total</p><div class="total">QAR ${total.toLocaleString()}</div><a class="btn btn-primary" style="width:100%;margin-top:15px" href="checkout.html">Proceed to Checkout</a></aside>`}
function changeCart(id,delta){const cart=getCart();cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];saveCart(cart);renderCart()}

function renderCheckout(){
  const target=document.getElementById("checkout-content");
  if(!target)return;
  const cart=getCart();
  const ids=Object.keys(cart).filter(id=>catalog[id]&&cart[id]>0);
  if(!ids.length){
    target.innerHTML='<div class="empty-cart"><h2>Your cart is empty</h2><p>Add some products to your cart before checking out.</p><a class="btn btn-primary" href="products.html">Start Shopping</a></div>';
    return;
  }
  let subtotal=0;
  const itemsHtml=ids.map(id=>{
    const p=catalog[id];
    const line=p.price*cart[id];
    subtotal+=line;
    return `<div class="order-item"><img src="${p.image}" alt="${p.name}"><div><b>${p.name}</b><small>Qty: ${cart[id]} × QAR ${p.price.toLocaleString()}</small></div><strong>QAR ${line.toLocaleString()}</strong></div>`;
  }).join("");
  const standardFee=subtotal>=200?0:15;
  target.innerHTML=`
    <div class="checkout-layout">
      <form id="checkout-form" class="checkout-card checkout-form" novalidate>
        <h2>1. Delivery Details</h2>
        <div class="form-row">
          <label>Full Name<input type="text" id="co-name" required placeholder="e.g. Ahmed Al-Mansoor"></label>
          <label>Phone Number<input type="tel" id="co-phone" required placeholder="+974 5000 0000"></label>
        </div>
        <div class="form-row">
          <label>Email Address<input type="email" id="co-email" required placeholder="you@example.com"></label>
          <label>City / Area in Qatar
            <select id="co-area" required>
              <option value="Doha">Doha</option>
              <option value="Lusail">Lusail</option>
              <option value="Al Wakrah">Al Wakrah</option>
              <option value="Al Rayyan">Al Rayyan</option>
              <option value="Al Khor">Al Khor</option>
              <option value="Umm Salal">Umm Salal</option>
              <option value="Mesaieed">Mesaieed</option>
            </select>
          </label>
        </div>
        <label>Street, Zone &amp; Building / Villa<input type="text" id="co-address" required placeholder="Zone, Street No., Building / Villa No."></label>
        <label>Delivery Notes (Optional)<textarea id="co-notes" rows="2" placeholder="Landmark or preferred delivery time"></textarea></label>
        <hr>
        <h2>2. Delivery Method</h2>
        <div class="radio-cards">
          <label class="radio-card"><input type="radio" name="delivery" value="${standardFee}" checked><span><b>Standard Delivery (1–2 Days)</b><small>${standardFee===0?"Free on orders QAR 200+":"QAR 15 across Qatar"}</small></span></label>
          <label class="radio-card"><input type="radio" name="delivery" value="25"><span><b>Express Same-Day (Doha)</b><small>QAR 25 · Delivered today</small></span></label>
        </div>
        <hr>
        <h2>3. Payment Method</h2>
        <div class="radio-cards">
          <label class="radio-card"><input type="radio" name="payment" value="Cash on Delivery" checked><span><b>Cash on Delivery</b><small>Pay in cash when your order arrives</small></span></label>
          <label class="radio-card"><input type="radio" name="payment" value="Card on Delivery"><span><b>Card on Delivery</b><small>POS machine at your doorstep</small></span></label>
          <label class="radio-card"><input type="radio" name="payment" value="Online Card (Demo)"><span><b>Online Card (Demo)</b><small>Simulated card checkout</small></span></label>
        </div>
        <button type="submit" id="co-submit" class="btn btn-primary" style="width:100%;margin-top:8px">Complete Order via WhatsApp →</button>
        <p id="co-status" class="form-status" hidden></p>
      </form>
      <aside class="checkout-card cart-summary">
        <h3>Order Summary</h3>
        <div class="order-items">${itemsHtml}</div>
        <hr>
        <p>Subtotal <b style="float:right">QAR ${subtotal.toLocaleString()}</b></p>
        <p>Delivery <b id="co-delivery-fee" style="float:right">${standardFee===0?"Free":"QAR "+standardFee}</b></p>
        <hr>
        <p>Total</p>
        <div class="total" id="co-total">QAR ${(subtotal+standardFee).toLocaleString()}</div>
        <p style="margin-top:12px"><a href="cart.html" class="text-link">← Back to Cart</a></p>
      </aside>
    </div>`;
  const updateTotals=()=>{
    const fee=Number(document.querySelector('input[name="delivery"]:checked')?.value||0);
    document.getElementById("co-delivery-fee").textContent=fee===0?"Free":`QAR ${fee}`;
    document.getElementById("co-total").textContent=`QAR ${(subtotal+fee).toLocaleString()}`;
  };
  document.querySelectorAll('input[name="delivery"]').forEach(r=>r.addEventListener("change",updateTotals));
  const coForm=document.getElementById("checkout-form");
  coForm.querySelectorAll("input,select,textarea").forEach(el=>el.addEventListener("input",()=>el.classList.remove("is-invalid")));
  coForm.addEventListener("submit",e=>{
    e.preventDefault();
    const nameEl=document.getElementById("co-name");
    const phoneEl=document.getElementById("co-phone");
    const emailEl=document.getElementById("co-email");
    const areaEl=document.getElementById("co-area");
    const addressEl=document.getElementById("co-address");
    const statusEl=document.getElementById("co-status");
    const submitBtn=document.getElementById("co-submit");
    const name=nameEl.value.trim();
    const phone=phoneEl.value.trim();
    const email=emailEl.value.trim();
    const area=areaEl.value;
    const address=addressEl.value.trim();
    const notes=document.getElementById("co-notes").value.trim();
    const errors=[];
    [nameEl,phoneEl,emailEl,addressEl].forEach(el=>el.classList.remove("is-invalid"));
    if(name.length<2){errors.push("Please enter your full name.");nameEl.classList.add("is-invalid");}
    if(phone.replace(/\D/g,"").length<8){errors.push("Please enter a valid phone number.");phoneEl.classList.add("is-invalid");}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){errors.push("Please enter a valid email address.");emailEl.classList.add("is-invalid");}
    if(address.length<5){errors.push("Please enter your delivery address.");addressEl.classList.add("is-invalid");}
    if(errors.length){
      statusEl.className="form-status is-error";
      statusEl.textContent=errors[0];
      statusEl.hidden=false;
      coForm.querySelector(".is-invalid")?.focus();
      return;
    }
    statusEl.hidden=true;
    submitBtn.classList.add("is-loading");
    submitBtn.innerHTML='<span class="btn-spinner"></span>Processing Order...';
    const deliveryRadio=document.querySelector('input[name="delivery"]:checked');
    const deliveryLabel=deliveryRadio?.closest(".radio-card")?.querySelector("b")?.textContent||"Standard Delivery";
    const payment=document.querySelector('input[name="payment"]:checked')?.value||"Cash on Delivery";
    const fee=Number(deliveryRadio?.value||0);
    const total=subtotal+fee;
    const orderNo="MQ-"+Math.floor(100000+Math.random()*900000);
    const itemLines=ids.map(id=>{
      const p=catalog[id];
      return `- ${cart[id]}x ${p.name} (QAR ${(p.price*cart[id]).toLocaleString()})`;
    }).join("\n");
    const waText=[
      `*New Order - Mobilee Qatar*`,
      `Order No: ${orderNo}`,
      ``,
      `*Customer Details:*`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Area: ${area}, Qatar`,
      `Address: ${address}`,
      notes?`Notes: ${notes}`:null,
      ``,
      `*Order Items:*`,
      itemLines,
      ``,
      `Delivery: ${deliveryLabel} (${fee===0?"Free":"QAR "+fee})`,
      `Payment: ${payment}`,
      `*Total: QAR ${total.toLocaleString()}*`
    ].filter(Boolean).join("\n");
    const waUrl=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
    setTimeout(()=>{
      window.open(waUrl,"_blank","noopener");
      saveCart({});
      target.innerHTML=`
        <div class="checkout-card order-confirm">
          <div class="confirm-badge">✓</div>
          <h2>Order Confirmed!</h2>
          <p>Thank you, <b>${name}</b>. Your order <b>${orderNo}</b> is ready to send via WhatsApp.</p>
          <div class="confirm-meta">
            <div><small>Delivery Area</small><b>${area}, Qatar</b></div>
            <div><small>Payment Method</small><b>${payment}</b></div>
            <div><small>Total Paid / Due</small><b>QAR ${total.toLocaleString()}</b></div>
          </div>
          <div class="confirm-actions">
            <a class="btn btn-whatsapp" href="${waUrl}" target="_blank" rel="noopener">🟢 Send Order on WhatsApp</a>
            <a class="btn btn-primary" href="products.html">Continue Shopping</a>
            <a class="btn btn-yellow" href="index.html">Back to Home</a>
          </div>
        </div>`;
    },450);
  });
}

function renderWishlist(){
  const target=document.getElementById("wishlist-content");
  if(!target)return;
  const list=getWishlist().filter(id=>catalog[id]);
  if(!list.length){
    target.innerHTML='<div class="empty-cart"><h2>Your wishlist is empty</h2><p>Tap the ♡ icon on any product to save it here.</p><a class="btn btn-primary" href="products.html">Explore Products</a></div>';
    return;
  }
  const cards=list.map(id=>{
    const p=catalog[id];
    return `<article class="product-card"><a href="product-details.html?id=${id}"><img src="${p.image}" alt="${p.name}"></a><div class="product-info"><h3>${p.name}</h3><strong class="price">QAR ${p.price.toLocaleString()}</strong><div class="card-actions"><button class="add-cart" onclick="addToCart('${id}',1)">＋ Add to Cart</button><button class="wishlist-btn active" onclick="toggleWishlist('${id}')" type="button" aria-label="Remove from wishlist">♥</button></div></div></article>`;
  }).join("");
  target.innerHTML=`<div class="product-grid" style="margin:0">${cards}</div>`;
}

document.addEventListener("DOMContentLoaded",()=>{
  const page=location.pathname.split("/").pop()||"index.html";
  const cat=new URLSearchParams(location.search).get("category")||"";
  document.querySelectorAll(".nav-bar > a").forEach(a=>{
    const href=a.getAttribute("href")||"";
    if(cat&&href===`products.html?category=${cat}`)a.classList.add("active");
    else if(!cat&&href===page)a.classList.add("active");
  });
  const wrap=document.querySelector(".cat-menu-wrap");
  const trigger=wrap?.querySelector(".all-cats");
  if(wrap&&trigger){
    trigger.addEventListener("click",e=>{
      if(!wrap.classList.contains("open")){
        e.preventDefault();
        wrap.classList.add("open");
        trigger.setAttribute("aria-expanded","true");
      }
    });
    document.addEventListener("click",e=>{
      if(!wrap.contains(e.target)){
        wrap.classList.remove("open");
        trigger.setAttribute("aria-expanded","false");
      }
    });
  }
});
