const grid=document.getElementById("categoryGrid");if(grid){grid.innerHTML=window.MYK_CATEGORIES.map(c=>`<a class="solution-card" href="#contact" aria-label="Enquire about ${c.name}"><div class="card-top"><span>0${c.code}</span><span class="card-icon">${c.icon}</span></div><h3>${c.name}</h3><p>${c.title}</p><p>${c.description}</p><span class="card-link">Explore this solution ↗</span></a>`).join("");}
const catalogue=document.getElementById("productCatalogue");
const search=document.getElementById("productSearch");
const count=document.getElementById("productCount");
function renderCatalogue(query=""){
  if(!catalogue)return;
  const q=query.trim().toLowerCase();
  let total=0;
  catalogue.innerHTML=window.MYK_CATEGORIES.map((c,index)=>{
    const products=c.products.filter(name=>!q||name.toLowerCase().includes(q)||c.name.toLowerCase().includes(q)||c.title.toLowerCase().includes(q));
    if(!products.length)return "";
    total+=products.length;
    return `<details class="catalogue-family"><summary><span><strong>${c.name}</strong><small>${c.title}</small></span><span class="family-count">${products.length} products <b>＋</b></span></summary><div class="family-products">${products.map((name,i)=>`<details class="catalogue-product"><summary><span>${name}</span><b>＋</b></summary><div class="product-detail">${window.MYK_PRODUCT_PHOTOS?.[name] ? `<img class="product-photo" src="${window.MYK_PRODUCT_PHOTOS[name]}" alt="${name}" loading="lazy">` : ""}<div class="product-copy"><h4>${name}</h4><p class="product-family">${c.title}</p><p>${c.description}</p><p>Product family: ${c.name}. Detailed product selection and usage depend on the project surface and application requirements.</p><a class="product-view-btn" href="https://www.google.com/search?tbm=isch&amp;q=${encodeURIComponent(name + " MYK Arment")}" target="_blank" rel="noopener noreferrer">View images on Google ↗</a></div></div></details>`).join("")}</div></details>`;
  }).join("");
  if(count)count.textContent=total+" products";
}
renderCatalogue();
search?.addEventListener("input",e=>renderCatalogue(e.target.value));
document.getElementById("year").textContent=new Date().getFullYear();
document.querySelector(".menu-toggle")?.addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("enquiryForm")?.addEventListener("submit",e=>{
  e.preventDefault();
  const d=new FormData(e.currentTarget);
  const message=[
    "Hello MYK Arment, I would like to make an enquiry.",
    "",
    "Name: "+(d.get("name")||""),
    "Email: "+(d.get("email")||""),
    "Interest: "+(d.get("interest")||""),
    "Project details: "+(d.get("message")||"")
  ].join("\n");
  const whatsappUrl="https://wa.me/919658478656?text="+encodeURIComponent(message);
  window.location.href=whatsappUrl;
});