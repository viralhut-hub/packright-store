// PackRight database layer: localStorage is the demo database (products, users, per-user carts, orders).
const SEED=[
["Aero Cabin Trolley","Trolley","cabin",38,[55,35,22],5499,3,["Black","Navy","Teal"],"🧳","#dbeafe"],
["Metro Cabin Spinner","Trolley","cabin",40,[55,40,20],5999,3,["Grey","Black","Maroon"],"✈️","#e0e7ff"],
["Voyager Cabin Pro","Trolley","cabin",36,[54,36,21],6499,5,["Blue","Black"],"🧳","#ccfbf1"],
["SkyLite Cabin Trolley","Trolley","cabin",34,[52,34,20],4799,2,["Pink","Grey","Black"],"🧳","#fce7f3"],
["Nomad Medium Trolley","Trolley","medium",65,[66,44,27],7999,3,["Black","Olive","Navy"],"🧳","#dcfce7"],
["Voyager Pro Large","Trolley","large",105,[78,50,32],10999,5,["Black","Blue","Grey"],"🧳","#dbeafe"],
["Titan Checked Trolley","Trolley","large",95,[75,48,30],9499,3,["Charcoal","Red"],"🧳","#fee2e2"],
["Family Medium Spinner","Trolley","medium",70,[68,45,28],8499,3,["Teal","Black","Purple"],"🧳","#ede9fe"],
["Urban Cabin Trolley","Trolley","cabin",39,[55,38,22],5299,2,["Black","Yellow"],"🧳","#fef9c3"],
["Metro Laptop Backpack","Backpack","cabin",28,[46,32,18],2499,2,["Black","Grey","Blue"],"🎒","#ffe8d6"],
["Trailblazer Trek Pack","Backpack","large",55,[68,36,26],4299,2,["Green","Orange","Black"],"🥾","#dcfce7"],
["Campus Day Backpack","Backpack","cabin",24,[44,30,16],1699,1,["Blue","Pink","Black"],"🎒","#fef9c3"],
["Voyager Travel Backpack","Backpack","medium",42,[56,34,24],3999,3,["Black","Olive"],"🎒","#e0e7ff"],
["Anti-Theft City Pack","Backpack","cabin",22,[45,30,15],2899,2,["Grey","Black"],"🎒","#f1f5f9"],
["Summit Expedition Pack","Backpack","large",70,[78,40,30],5999,3,["Red","Black","Blue"],"🏔️","#fee2e2"],
["School Junior Backpack","Backpack","cabin",20,[42,28,15],1499,1,["Yellow","Blue","Pink"],"📚","#fef3c7"],
["Photographer Backpack","Backpack","medium",35,[52,34,22],5499,2,["Black","Brown"],"📷","#ede9fe"],
["Weekender Duffel","Duffel","cabin",40,[52,28,26],3299,2,["Tan","Black","Navy"],"👜","#fef3c7"],
["Gym Duffel Pro","Duffel","cabin",32,[48,26,24],2199,1,["Black","Red","Blue"],"🏋️","#fee2e2"],
["Voyage Medium Duffel","Duffel","medium",60,[64,34,30],3999,2,["Olive","Black","Grey"],"🧳","#dcfce7"],
["Expedition Large Duffel","Duffel","large",90,[80,40,36],5499,3,["Black","Orange"],"🧳","#ffedd5"],
["Rolling Duffel Trolley","Duffel","medium",68,[70,36,32],6999,3,["Navy","Black"],"🧳","#dbeafe"],
["Cabin Duffel Lite","Duffel","cabin",30,[45,28,20],2499,1,["Teal","Grey","Pink"],"👜","#ccfbf1"],
["Leather Weekender","Duffel","medium",45,[55,30,26],7999,2,["Brown","Black"],"💼","#fef3c7"],
["Sport Large Duffel","Duffel","large",75,[72,38,34],3499,1,["Blue","Black","Green"],"⚽","#e0e7ff"],
["Convertible Backpack Duffel","Duffel","medium",48,[58,32,26],4499,2,["Black","Maroon"],"🎒","#fce7f3"],
["Heritage Large Trolley","Trolley","large",110,[80,52,33],12999,5,["Brown","Black"],"🧳","#fef3c7"]];
function img(p){let svg=`<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='800' height='600' fill='${p.bg}'/><text x='400' y='300' font-size='220' text-anchor='middle'>${p.emoji}</text><text x='400' y='500' font-size='42' font-family='Arial' font-weight='bold' text-anchor='middle' fill='#17202a'>${p.name}</text></svg>`;return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)}
function seed(){return{products:SEED.map((s,i)=>{let p={id:i+1,name:s[0],type:s[1],size:s[2],litres:s[3],dims:s[4],price:s[5],warranty:s[6],colours:s[7],emoji:s[8],bg:s[9],rating:(4.4+(i%6)/10).toFixed(1)};p.stock={};p.colours.forEach((c,j)=>p.stock[c]=6+((i+j*3)%14));p.image=img(p);return p}),
users:[{name:"Admin",email:"admin@packright.in",pass:"admin123",role:"admin"}],orders:[],carts:{},session:null}}
let DB;try{DB=JSON.parse(localStorage.packright_db_v2)||seed()}catch(e){DB=seed()}
if(!DB.products||DB.products.length<25)DB=seed();
const save=()=>localStorage.packright_db_v2=JSON.stringify(DB);save();
const $=s=>document.querySelector(s),money=n=>"₹"+Number(n).toLocaleString("en-IN"),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let compareSet=new Set(JSON.parse(localStorage.packCompare||"[]")),current=null,selColour="",qty=1;
const user=()=>DB.users.find(u=>u.email===DB.session),cartKey=()=>DB.session||"guest",cart=()=>DB.carts[cartKey()]||(DB.carts[cartKey()]=[]);
const totalStock=p=>Object.values(p.stock).reduce((a,b)=>a+b,0),cabinFit=p=>p.size==="cabin"&&p.dims[0]<=55&&p.dims[1]<=40&&p.dims[2]<=23;
function toast(m){let t=$("#toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
function show(v){document.querySelectorAll(".view").forEach(x=>x.hidden=true);$("#view-"+v).hidden=false;if(v==="orders")renderOrders();if(v==="admin")renderAdmin();if(v==="compare")renderCompare();window.scrollTo({top:0,behavior:"smooth"});syncAuth()}
function syncAuth(){let u=user();$("#authBtn").textContent=u?u.name+" · Logout":"Login / Sign up";$("#cartCount").textContent=cart().reduce((a,i)=>a+i.qty,0)}
function airlineFit(p){let v=$("#airline").value;if(!v)return null;let L=v.split(",").map(Number);return p.dims[0]<=L[0]&&p.dims[1]<=L[1]&&p.dims[2]<=L[2]}
function render(){let q=$("#search").value.toLowerCase(),t=$("#fType").value,z=$("#fSize").value;let list=DB.products.filter(p=>(!t||p.type===t)&&(!z||p.size===z)&&(p.name+p.type+p.size).toLowerCase().includes(q));
let s=$("#sort").value;if(s==="priceLow")list.sort((a,b)=>a.price-b.price);if(s==="priceHigh")list.sort((a,b)=>b.price-a.price);if(s==="litresLow")list.sort((a,b)=>a.litres-b.litres);if(s==="litresHigh")list.sort((a,b)=>b.litres-a.litres);
$("#cabinNote").innerHTML=$("#airline").value?"<b>Airline cabin checker:</b> green badge = fits selected airline cabin limits. Always confirm with your airline before flying.":"<b>Cabin fit note:</b> cabin bags are sized for common airline limits (up to 55×40×23 cm); use the airline checker to verify.";
$("#resultCount").textContent=list.length+" products from database";
$("#grid").innerHTML=list.map(p=>{let af=airlineFit(p);return `<article class="card"><img src="${p.image}" alt="${esc(p.name)}"><div class="pad"><span class="badge">${p.type} · ${p.size}</span> ${af===true?'<span class="badge">✓ Cabin fit</span>':af===false?'<span class="badge">✗ Too big for cabin</span>':cabinFit(p)?'<span class="badge">Cabin fit</span>':""}<h3>${esc(p.name)}</h3><p>${p.litres} litres · ${p.dims.join("×")} cm<br>Colours: ${p.colours.join(", ")}<br>Stock: ${totalStock(p)} · ${p.warranty}-year warranty · ★ ${p.rating}</p><p class="price">${money(p.price)}</p><div class="row"><button class="dark" onclick="openProduct(${p.id})">View product</button><button onclick="quickAdd(${p.id})">Add to cart</button></div><label style="margin-top:10px"><span><input type="checkbox" ${compareSet.has(p.id)?"checked":""} onchange="toggleCompare(${p.id},this.checked)"> Compare</span></label></div></article>`}).join("")||"<p>No products match.</p>";syncAuth()}
window.toggleCompare=(id,on)=>{on?compareSet.add(id):compareSet.delete(id);if(compareSet.size>3){compareSet.delete(id);toast("Compare up to 3 bags")}localStorage.packCompare=JSON.stringify([...compareSet]);render()};
window.quickAdd=id=>{let p=DB.products.find(x=>x.id===id),c=p.colours.find(c=>p.stock[c]>0);if(!c)return toast("Out of stock");addToCart(id,c,1)};
function addToCart(id,colour,q){let p=DB.products.find(x=>x.id===id),line=cart().find(i=>i.id===id&&i.colour===colour),have=line?line.qty:0;
if(have+q>p.stock[colour])return toast(`Only ${p.stock[colour]} in stock for ${colour}; oversell blocked`);
line?line.qty+=q:cart().push({id,colour,qty:q});save();syncAuth();toast("Added to cart")}
window.openProduct=id=>{current=DB.products.find(p=>p.id===id);selColour=current.colours.find(c=>current.stock[c]>0)||current.colours[0];qty=1;drawProduct();show("product")};
function drawProduct(){let p=current;$("#view-product").innerHTML=`<button onclick="show('shop')">← Back to shop</button><div class="detail panel"><img src="${p.image}" alt="${esc(p.name)}"><div><span class="badge">${p.type} · ${p.size} category</span><h2>${esc(p.name)}</h2><p>★ ${p.rating} · ${p.litres} litres · Dimensions ${p.dims.join(" × ")} cm · ${p.warranty}-year warranty</p><p>${cabinFit(p)?"✓ Cabin fit for common airline cabin limits. Confirm with your airline.":"Checked / larger bag: not cabin size."}</p><h3>Colour (each colour has its own stock)</h3><div class="swatches row">${p.colours.map(c=>`<button class="${c===selColour?"active":""}" onclick="selColour='${c}';drawProduct()">${c} (${p.stock[c]} in stock)</button>`).join("")}</div><p>Quantity <button onclick="qty=Math.max(1,qty-1);drawProduct()">−</button> <b>${qty}</b> <button onclick="qty++;drawProduct()">+</button></p><p class="price">${money(p.price)}</p><div class="row"><button class="btn" onclick="addToCart(${p.id},selColour,qty);openCart()">Add to cart</button><button onclick="toggleCompare(${p.id},true);show('compare')">Compare</button></div></div></div>`}
window.drawProduct=drawProduct;
window.openCart=()=>{let c=cart();$("#drawerBody").innerHTML=c.length?c.map((i,idx)=>{let p=DB.products.find(x=>x.id===i.id);return `<div class="line"><span><b>${esc(p.name)}</b><br>${i.colour} · ${money(p.price)}<br><button onclick="cartQty(${idx},-1)">−</button> ${i.qty} <button onclick="cartQty(${idx},1)">+</button></span><b>${money(p.price*i.qty)}</b></div>`}).join("")+`<p><b>Total ${money(cartTotal())}</b></p><button class="btn" style="width:100%" onclick="closeDrawer();checkout()">Checkout</button>`:"<p>Your cart is empty.</p>";$("#drawer").classList.add("open");$("#scrim").classList.add("open")};
window.closeDrawer=()=>{$("#drawer").classList.remove("open");$("#scrim").classList.remove("open")};
window.cartQty=(idx,d)=>{let i=cart()[idx],p=DB.products.find(x=>x.id===i.id);if(d>0&&i.qty+1>p.stock[i.colour])return toast("Stock limit reached; oversell blocked");i.qty+=d;if(i.qty<1)cart().splice(idx,1);save();syncAuth();openCart()};
const cartTotal=()=>cart().reduce((a,i)=>a+DB.products.find(p=>p.id===i.id).price*i.qty,0);
window.checkout=()=>{if(!user()){openAuth("Please login or sign up to checkout. Your guest cart will move to your account.");return}if(!cart().length)return toast("Cart is empty");
$("#checkoutBox").innerHTML=`<div class="panel"><p><b>Total ${money(cartTotal())}</b> · Fake payment gateway for demo, no real money moves.</p><form class="form" onsubmit="placeOrder(event)"><label>Full name<input required name="name" value="${esc(user().name)}"></label><label>Address<textarea required name="address"></textarea></label><label>City<input required name="city"></label><label>PIN<input required pattern="[0-9]{6}" name="pin"></label><label>Fake card number<input required name="card" value="4111 1111 1111 1111" pattern="[0-9 ]{12,19}"></label><label>Expiry<input required name="exp" value="12/28"></label><label>CVV<input required name="cvv" value="123" pattern="[0-9]{3}"></label><button class="btn">Pay ${money(cartTotal())} (fake payment)</button></form></div>`;show("checkout")};
window.placeOrder=e=>{e.preventDefault();let f=new FormData(e.target);
for(let i of cart()){let p=DB.products.find(x=>x.id===i.id);if(i.qty>p.stock[i.colour])return toast("Stock changed; oversell blocked for "+p.name)}
let order={id:"PR"+Date.now().toString().slice(-8),email:DB.session,name:f.get("name"),address:f.get("address")+", "+f.get("city")+" "+f.get("pin"),items:JSON.parse(JSON.stringify(cart())),total:cartTotal(),status:"Placed",date:new Date().toLocaleString("en-IN")};
order.items.forEach(i=>{DB.products.find(p=>p.id===i.id).stock[i.colour]-=i.qty});DB.orders.unshift(order);DB.carts[cartKey()]=[];save();render();show("orders");toast("Order placed: "+order.id)};
function orderHTML(o,admin){return `<div class="panel"><b>${o.id}</b> · ${o.date} · ${esc(o.name)} (${esc(o.email)})<br>${o.items.map(i=>{let p=DB.products.find(x=>x.id===i.id);return `${esc(p?p.name:"Bag")} (${i.colour}) × ${i.qty}`}).join(", ")}<br><b>${money(o.total)}</b> · Status: <b>${o.status}</b> ${admin?`<select onchange="setStatus('${o.id}',this.value)">${["Placed","Packed","Shipped","Delivered","Cancelled"].map(s=>`<option ${s===o.status?"selected":""}>${s}</option>`).join("")}</select>`:""}</div>`}
function renderOrders(){if(!user()){$("#ordersBox").innerHTML='<div class="panel">Please login to see order history. <button class="btn" onclick="openAuth()">Login / Sign up</button></div>';return}
let mine=DB.orders.filter(o=>o.email===DB.session);$("#ordersBox").innerHTML=mine.length?mine.map(o=>orderHTML(o,false)).join(""):"<div class='panel'>No orders yet.</div>"}
window.setStatus=(id,s)=>{DB.orders.find(o=>o.id===id).status=s;save();toast("Order status updated");renderAdmin()};
function renderCompare(){let list=[...compareSet].map(id=>DB.products.find(p=>p.id===id)).filter(Boolean);
$("#compareBox").innerHTML=list.length?`<div class="panel"><table><tr><th>Feature</th>${list.map(p=>`<th>${esc(p.name)}</th>`).join("")}</tr>${[["Type",p=>p.type],["Size category",p=>p.size],["Litres",p=>p.litres+" L"],["Dimensions",p=>p.dims.join("×")+" cm"],["Colours",p=>p.colours.join(", ")],["Stock",p=>totalStock(p)],["Warranty",p=>p.warranty+" years"],["Cabin fit",p=>cabinFit(p)?"Yes":"No"],["Price",p=>money(p.price)]].map(r=>`<tr><td><b>${r[0]}</b></td>${list.map(p=>`<td>${r[1](p)}</td>`).join("")}</tr>`).join("")}</table></div>`:"<div class='panel'>Tick Compare on up to 3 products in the shop.</div>"}
window.openAuth=(msg="")=>{if(user()){DB.session=null;save();syncAuth();render();show("shop");toast("Logged out");return}
let d=$("#authDialog");d.innerHTML=`<button class="close" onclick="this.closest('dialog').close()">×</button><h2>Login / Sign up</h2><p>${msg}</p><form class="form" onsubmit="auth(event)"><label>Name (sign up only)<input name="name"></label><label>Email<input required type="email" name="email"></label><label>Password<input required type="password" name="pass"></label><button class="btn">Continue</button></form><p>Demo admin: admin@packright.in / admin123<br>New email = sign up automatically.</p>`;d.showModal()};
window.auth=e=>{e.preventDefault();let f=new FormData(e.target),email=f.get("email").trim().toLowerCase(),pass=f.get("pass"),u=DB.users.find(x=>x.email===email);
if(u&&u.pass!==pass)return toast("Wrong password");
if(!u){u={name:f.get("name")||email.split("@")[0],email,pass,role:"customer"};DB.users.push(u);toast("Account created")}
let guest=DB.carts.guest||[];DB.session=email;if(guest.length&&email!=="admin@packright.in"){DB.carts[email]=(DB.carts[email]||[]).concat(guest);DB.carts.guest=[]}
save();$("#authDialog").close();syncAuth();render();toast("Welcome, "+u.name);if(u.role==="admin")show("admin")};
function renderAdmin(){let u=user();if(!u||u.role!=="admin"){$("#adminBox").innerHTML='<div class="panel">Admin only. Login as admin@packright.in / admin123. <button class="btn" onclick="openAuth()">Login</button></div>';return}
let revenue=DB.orders.reduce((a,o)=>a+o.total,0);
$("#adminBox").innerHTML=`<div class="stats"><div class="stat"><b>${DB.products.length}</b>Products</div><div class="stat"><b>${DB.orders.length}</b>Orders</div><div class="stat"><b>${money(revenue)}</b>Revenue</div><div class="stat"><b>${DB.users.length}</b>Users</div></div>
<div class="panel"><h3>Add / edit product</h3><form class="form" onsubmit="saveProduct(event)"><input type="hidden" name="id" id="pId"><label>Name<input required name="name" id="pName"></label><label>Type<select name="type" id="pType"><option>Backpack</option><option>Trolley</option><option>Duffel</option></select></label><label>Size category<select name="size" id="pSize"><option>cabin</option><option>medium</option><option>large</option></select></label><label>Litres<input required type="number" name="litres" id="pLitres" value="35"></label><label>Dimensions cm (L,W,D)<input required name="dims" id="pDims" value="55,35,22"></label><label>Price ₹<input required type="number" name="price" id="pPrice" value="3999"></label><label>Warranty years<input required type="number" name="warranty" id="pWarranty" value="2"></label><label>Colours comma separated<input required name="colours" id="pColours" value="Black,Blue"></label><label>Stock per colour<input required type="number" name="stock" id="pStock" value="10"></label><button class="btn">Save product</button></form></div>
<div class="panel"><h3>Products</h3><table><tr><th>Name</th><th>Type/Size</th><th>Litres</th><th>Stock</th><th>Price</th><th></th></tr>${DB.products.map(p=>`<tr><td>${esc(p.name)}</td><td>${p.type}/${p.size}</td><td>${p.litres}</td><td>${totalStock(p)}</td><td>${money(p.price)}</td><td><button onclick="editProduct(${p.id})">Edit</button></td></tr>`).join("")}</table></div>
<div class="panel"><h3>All orders</h3>${DB.orders.length?DB.orders.map(o=>orderHTML(o,true)).join(""):"No orders yet."}</div>`}
window.editProduct=id=>{let p=DB.products.find(x=>x.id===id);pId.value=p.id;pName.value=p.name;pType.value=p.type;pSize.value=p.size;pLitres.value=p.litres;pDims.value=p.dims.join(",");pPrice.value=p.price;pWarranty.value=p.warranty;pColours.value=p.colours.join(",");pStock.value=totalStock(p);window.scrollTo(0,300);toast("Editing "+p.name)};
window.saveProduct=e=>{e.preventDefault();let f=new FormData(e.target),id=+f.get("id"),colours=f.get("colours").split(",").map(s=>s.trim()).filter(Boolean);
let p={id:id||Math.max(0,...DB.products.map(x=>x.id))+1,name:f.get("name"),type:f.get("type"),size:f.get("size"),litres:+f.get("litres"),dims:f.get("dims").split(",").map(Number),price:+f.get("price"),warranty:+f.get("warranty"),colours,emoji:f.get("type")==="Backpack"?"🎒":f.get("type")==="Duffel"?"👜":"🧳",bg:"#dbeafe",rating:"4.8",stock:{}};
colours.forEach(c=>p.stock[c]=+f.get("stock"));p.image=img(p);
if(id)DB.products[DB.products.findIndex(x=>x.id===id)]=p;else DB.products.push(p);
save();render();renderAdmin();toast("Product saved; it now appears in shop")};
render();syncAuth();
