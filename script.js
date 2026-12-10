let items = [["Notebook",80,"book.jpg"],["Pens",50,"pens.jpg"],["Pencils",30,"pencil.jpg"],["Erasers",20,"eraser.jpg"],["Highlighters",60,"highlight.jpg"],["Geometry Box",120,"geometry.jpg"],["Ruler",25,"rular.jpg"]], cart = [];

function show(id) { document.querySelectorAll(".page").forEach(p => p.hidden = true); document.getElementById(id).hidden = false; scrollTo(0, 0); }
function go(id) { show(id); history.pushState({ p: id }, "", "#" + id); }
window.onpopstate = e => show(e.state ? e.state.p : "login");

grid.innerHTML = items.map((p, i) => `<div class="box"><img src="${p[2]}"><h3>${p[0]}</h3><p>₹${p[1]}</p><button class="btn full" onclick="add(${i})">Buy Now</button></div>`).join("");

function add(i) {
  cart.push(items[i]); cnt.innerText = cart.length;
  clist.innerHTML = cart.map(c => `<img src="${c[2]}"><h3>${c[0]} — ₹${c[1]}</h3>`).join("");
  tot.innerText = cart.reduce((s, c) => s + c[1], 0); go("cart");
}

function order() {
  if (!cart.length) return alert("Cart empty!");
  olist.innerHTML = `<b>Order #PP12345 — On the Way</b><br>● Placed ── ● Shipped ── ○ Delivery<hr>${clist.innerHTML}<h4>Total: ₹${tot.innerText}</h4>`;
  cart = []; cnt.innerText = 0; clist.innerHTML = "Empty"; tot.innerText = 0; alert("Order Placed!"); go("orders");
}
