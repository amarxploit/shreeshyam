const grid=document.getElementById("categoryGrid");if(grid){grid.innerHTML=window.MYK_CATEGORIES.map(c=>`<a class="solution-card" href="#contact" aria-label="Enquire about ${c.name}"><div class="card-top"><span>0${c.code}</span><span class="card-icon">${c.icon}</span></div><h3>${c.name}</h3><p>${c.title}</p><p>${c.description}</p><span class="card-link">Explore this solution ↗</span></a>`).join("");}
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