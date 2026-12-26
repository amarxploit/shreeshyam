const grid=document.getElementById("categoryGrid");if(grid){grid.innerHTML=window.MYK_CATEGORIES.map(c=>`<a class="solution-card" href="#contact" aria-label="Enquire about ${c.name}"><div class="card-top"><span>0${c.code}</span><span class="card-icon">${c.icon}</span></div><h3>${c.name}</h3><p>${c.title}</p><p>${c.description}</p><span class="card-link">Explore this solution ↗</span></a>`).join("");}
const catalogue=document.getElementById("productCatalogue");
const search=document.getElementById("productSearch");
const count=document.getElementById("productCount");
function renderCatalogue(query=""){
  if(!catalogue)return;
  const q=query.trim().toLowerCase();
  let total=0;
  catalogue.innerHTML=window.MYK_CATEGORIES.map(c=>{
    const products=c.products.filter(name=>!q||name.toLowerCase().includes(q)||c.name.toLowerCase().includes(q)||c.title.toLowerCase().includes(q));
    if(!products.length)return "";
    total+=products.length;
    return `<details class="catalogue-family" open><summary><span><strong>${c.name} · ${c.title}</strong><small>${c.description}</small></span><span class="family-count">${products.length} products⌄</span></summary><div class="product-list">${products.map(name=>`<article class="product-item"><b>${name}</b><a href="https://mykarment.com/technical-data-sheets/" target="_blank" rel="noopener">Official TDS & details ↗</a></article>`).join("")}</div></details>`;
  }).join("");
  if(count)count.textContent=total+" products shown";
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