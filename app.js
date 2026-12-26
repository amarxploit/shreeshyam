const MYK_TDS = {
  "AquaArm Proof WP 10":"https://mykarment.com/wp-content/uploads/2024/08/1.-AquaArm-Proof-WP-10-Ver-7HO.pdf",
  "AquaArm Proof WP-P":"https://mykarment.com/wp-content/uploads/2024/08/2.-AquaArm-Proof-WP-P-ok-F-Ver-7HO.pdf",
  "AquaArm UniPrimer-K":"https://mykarment.com/wp-content/uploads/2021/10/AquaArm-UniPrimer-K-Ver-6.pdf",
  "ArmGrout Additive":"https://mykarment.com/wp-content/uploads/2020/01/ArmGroutAdditive-Ver-5.pdf",
  "SealArm Joint Tape":"https://mykarment.com/wp-content/uploads/2021/10/6.-SealArm-Joint-Tape-Ver-6.pdf",
  "AquaArm SPU SPL":"https://mykarment.com/wp-content/uploads/2023/07/AquaArm-SPU-SPL-Ver-8-1.pdf"
};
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
    return `<details class="catalogue-family"><summary><span><strong>${c.name}</strong><small>${c.title}</small></span><span class="family-count">${products.length} products <b>＋</b></span></summary><div class="family-products">${products.map((name,i)=>`<details class="catalogue-product"><summary><span>${name}</span><b>＋</b></summary><div class="product-detail"><p>${c.title} · ${name}</p>${MYK_TDS[name] ? `<div class="tds-actions"><a href="${MYK_TDS[name]}" target="_blank" rel="noopener">Open technical sheet ↗</a><a href="${MYK_TDS[name]}" download>Download PDF ↓</a></div><iframe class="tds-viewer" src="${MYK_TDS[name]}#view=FitH" title="${name} technical data sheet" loading="lazy"></iframe><p class="tds-caption">Official MYK Arment PDF · Preview yahin par available hai.</p>` : `<p>Is product ka direct PDF link abhi verified catalogue mein add nahi hua hai. Galat sheet dikhane ke bajay ise unlinked rakha hai.</p>`}</div></details>`).join("")}</div></details>`;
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