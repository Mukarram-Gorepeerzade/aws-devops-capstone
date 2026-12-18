const products = [
 {id:1,name:"The Sunday Vase",desc:"Ceramic · Sand",price:38,category:"Home",tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=800&q=85"},
 {id:2,name:"Everyday Headphones",desc:"Wireless · Stone",price:89,category:"Tech",tag:"GOOD SOUND",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85"},
 {id:3,name:"Soft Form Throw",desc:"Organic cotton · Oat",price:64,category:"Home",tag:"SOFT FAVOURITE",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85"},
 {id:4,name:"Daily Carry Tote",desc:"Recycled canvas · Olive",price:32,category:"Lifestyle",tag:"MADE TO GO",image:"https://images.unsplash.com/photo-159087౦?auto=format&fit=crop&w=800&q=85".replace("159087౦","1590874103328-eac38a683ce7")},
 {id:5,name:"Focus Desk Light",desc:"Aluminium · Warm white",price:72,category:"Tech",tag:"DESK ESSENTIAL",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85"},
 {id:6,name:"Ritual Coffee Set",desc:"Stoneware · Set of 2",price:46,category:"Lifestyle",tag:"SLOW MORNINGS",image:"https://images.unsplash.com/photo-1514228742587-6b1558f8?auto=format&fit=crop&w=800&q=85".replace("1514228742587-6b1558f8","1514228742587-6b1558f8")}
];
let activeCategory="All", cart=[];
const grid=document.getElementById("product-grid"), count=document.getElementById("cart-count");
const money=n=>"$"+n.toFixed(2);
function renderProducts(){
 const q=document.getElementById("product-search").value.toLowerCase();
 const shown=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(p.name+" "+p.desc).toLowerCase().includes(q));
 grid.innerHTML=shown.length?shown.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="tag">${p.tag}</span><button class="quick-add" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.desc}</p></div><span class="product-price">${money(p.price)}</span></div></article>`).join(""):`<p class="no-results">No products found. Try another search.</p>`;
}
function renderCart(){
 const items=document.getElementById("cart-items"),total=cart.reduce((s,p)=>s+p.price,0);
 count.textContent=cart.length;document.getElementById("drawer-count").textContent=`(${cart.length})`;document.getElementById("cart-total").textContent=money(total);
 items.innerHTML=cart.length?cart.map((p,i)=>`<div class="cart-line"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><small>${money(p.price)}</small><br><button class="remove-item" data-remove="${i}">Remove</button></div></div>`).join(""):`<p class="empty-cart">Your bag is taking a little break.</p>`;
}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800)}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.add));cart.push(p);renderCart();toast(`${p.name} added to your bag`);});
document.getElementById("cart-items").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;cart.splice(Number(b.dataset.remove),1);renderCart();});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
document.getElementById("product-search").addEventListener("input",renderProducts);
const drawer=document.getElementById("cart-drawer"),overlay=document.getElementById("overlay");
function openCart(){drawer.classList.add("open");overlay.classList.add("show")}
function closeCart(){drawer.classList.remove("open");overlay.classList.remove("show")}
document.getElementById("cart-open").onclick=openCart;document.getElementById("cart-close").onclick=closeCart;overlay.onclick=closeCart;
document.getElementById("checkout").onclick=()=>toast("Demo checkout — connect a backend to accept orders.");
document.getElementById("newsletter-form").addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletter-message").textContent="Thanks for joining — this demo form is not connected to an email service.";e.target.reset();});
document.getElementById("menu-toggle").onclick=()=>document.querySelector(".main-nav").classList.toggle("open");
document.getElementById("search-toggle").onclick=()=>{document.getElementById("product-search").focus();document.getElementById("shop").scrollIntoView({behavior:"smooth"});};
renderProducts();renderCart();
