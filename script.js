const scents = [
  {name:"THE NIGHT TREASURE", bottle:"NOIR<br>ÉDITION", desc:"The Night Treasure Parfum embodies a<br class=\"desktop\"> new facet of love.", price:2499, volume:"50 ml"},
  {name:"ROSE AFTER HOURS", bottle:"ROSE<br>NOIR", desc:"A midnight rose wrapped in velvet musk<br class=\"desktop\"> and a hint of warm spice.", price:1899, volume:"50 ml"},
  {name:"AMBER VELVET", bottle:"AMBER<br>VELVET", desc:"Golden amber and soft vanilla create<br class=\"desktop\"> a warm, unforgettable trail.", price:2199, volume:"50 ml"}
];
let current = 0;
let cart = JSON.parse(localStorage.getItem("mm_reference_cart") || "[]");
const $ = (s) => document.querySelector(s);
const money = n => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
function choose(index){
  current = index;
  const item = scents[index];
  $("#hero-title").innerHTML = item.name.replaceAll(" ","<br>");
  $("#bottle-name").innerHTML = item.bottle;
  $("#hero-desc").innerHTML = item.desc;
  $("#price").textContent = money(item.price);
  $("#volume").textContent = item.volume;
  document.querySelectorAll(".scent").forEach((button,i)=>button.classList.toggle("active",i===index));
  $("#feedback").textContent = "";
  document.title = `Meridian Mystics — ${item.name}`;
}
function toast(message){
  const el=$("#toast");el.textContent=message;el.classList.add("show");
  clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove("show"),2200);
}
$("#selector").addEventListener("click",e=>{
  const button=e.target.closest("[data-id]");
  if(button) choose(Number(button.dataset.id));
});
$("#add-cart").addEventListener("click",()=>{
  const item=scents[current];cart.push({name:item.name,price:item.price,volume:item.volume});
  localStorage.setItem("mm_reference_cart",JSON.stringify(cart));
  $("#feedback").textContent=`Added · ${cart.length} item${cart.length===1?"":"s"} in your bag`;
  toast(`${item.name} added to your bag`);
});
$("#bookmark").addEventListener("click",()=>{
  const saved=JSON.parse(localStorage.getItem("mm_reference_saved")||"[]");
  if(!saved.includes(current)) saved.push(current);
  localStorage.setItem("mm_reference_saved",JSON.stringify(saved));
  toast("Fragrance saved");
});
$("#share").addEventListener("click",async()=>{
  try{
    if(navigator.share) await navigator.share({title:"Meridian Mystics",text:"Discover this fragrance.",url:location.href});
    else {await navigator.clipboard.writeText(location.href);toast("Link copied");}
  }catch(e){toast("Share cancelled");}
});
$("#menu").addEventListener("click",()=>$("#nav").classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>$("#nav").classList.remove("open")));
choose(0);