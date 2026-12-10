let items = [
  ["Notebook", 80, "book.jpeg"], ["Pens", 50, "pens.jpeg"], ["Pencils", 30, "pencil.jpeg"],
  ["Erasers", 20, "eraser.jpeg"], ["Highlighters", 60, "highlight.jpeg"],
  ["Geometry Box", 120, "geometry.jpeg"], ["Ruler", 25, "ruler.jpeg"]
], cart = [];

function show(id) { document.querySelectorAll(".page").forEach(p => p.hidden = true); document.getElementById(id).hidden = false; scrollTo(0, 0); }
function go(id) { show(id); history.pushState({ p: id }, "", "#" + id); }
window.onpopstate = e => show(e.state ? e.state.p : "login");

grid.innerHTML = items.map((p, i) => `
  <div class="box row">
    <img src="${p[2]}">
    <div style="flex:1"><h3>${p[0]}</h3><p>₹${p[1]}</p><button class="btn" onclick="add(${i})">Buy Now</button></div>
  </div>`).join("");

function add(i) {
  cart.push(items[i]); cnt.innerText = cart.length;
  clist.innerHTML = cart.map(c => `<div style="margin:10px 0"><img src="${c[2]}" style="height:160px;object-fit:cover"><h3>${c[0]} — ₹${c[1]}</h3></div>`).join("");
  tot.innerText = cart.reduce((s, c) => s + c[1], 0); go("cart");
}

function order() {
  if (!cart.length) return alert("Cart empty!");
  olist.innerHTML = `<b>Order #PP12345 — On the Way</b><br>● Placed ── ● Shipped ── ○ Delivery<hr>${clist.innerHTML}<h4>Total: ₹${tot.innerText}</h4>`;
  cart = []; cnt.innerText = 0; clist.innerHTML = "Empty"; tot.innerText = 0; alert("Order Placed!"); go("orders");
}
