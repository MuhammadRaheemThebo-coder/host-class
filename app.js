

  const palette = ['#465c40', '#8a3a2b', '#b4842c', '#333f2c', '#5c6b8a', '#6b4a3c', '#7a5c8a'];

  const books = [
    {t:"The Marrow Season", a:"Inés Calder", p:"$18", cat:"Fiction"},
    {t:"Salt & Static", a:"R. Okonkwo", p:"$22", cat:"Fiction"},
    {t:"A Grammar of Weather", a:"June Halvorsen", p:"$16", cat:"Poetry"},
    {t:"Everything I Owe the Sea", a:"M. Farrow", p:"$14", cat:"Poetry"},
    {t:"The Unhurried Mind", a:"Dr. P. Adeyemi", p:"$24", cat:"Nonfiction"},
    {t:"How Rivers Remember", a:"L. Bertrand", p:"$26", cat:"Nonfiction"},
    {t:"The Tin Fox's Promise", a:"S. Wren", p:"$13", cat:"Children's"},
    {t:"Bramblewick Bay", a:"O. Turnstone", p:"$15", cat:"Children's"},
    {t:"First Folio Fragments", a:"Anon., ed. Hale", p:"$140", cat:"Rare & Used"},
    {t:"Letters from the Quiet War", a:"C. Voss", p:"$45", cat:"Rare & Used"},
    {t:"The Cartographer's Daughter", a:"N. Ibarra", p:"$20", cat:"Fiction"},
    {t:"Small Gods of the Kitchen", a:"F. Delacroix-Sim", p:"$19", cat:"Nonfiction"}
  ];

  const misc = [
    {tag:"Stationery", title:"Fountain pens, ink, and stubborn erasers"},
    {tag:"Reading Aids", title:"Brass bookmarks & foldable reading lamps"},
    {tag:"Tote & Totem", title:"Canvas totes stitched by a regular customer"},
    {tag:"Coffee Corner", title:"Drip coffee, loose tea, and one good scone"}
  ];

  const categories = ["All", ...new Set(books.map(b=>b.cat))];
  let activeCat = "All";
  let cartCount = 0;

  function renderSpines(){
    const wrap = document.getElementById('shelfSpines');
    wrap.innerHTML = '';
    categories.filter(c=>c!=="All").forEach((c,i)=>{
      const el = document.createElement('a');
      el.href = "#shop";
      el.className = "spine";
      el.style.background = palette[i % palette.length];
      el.style.flex = (1 + (i%3)*0.15);
      el.innerHTML = `<span>${c}</span>`;
      el.addEventListener('click', ()=>{ setActive(c); });
      wrap.appendChild(el);
    });
  }

  function renderTabs(){
    const wrap = document.getElementById('tabs');
    wrap.innerHTML = '';
    categories.forEach(c=>{
      const b = document.createElement('button');
      b.className = 'tab' + (c===activeCat ? ' active' : '');
      b.textContent = c;
      b.addEventListener('click', ()=> setActive(c));
      wrap.appendChild(b);
    });
  }

  function setActive(c){
    activeCat = c;
    renderTabs();
    renderBooks();
  }

  function renderBooks(){
    const grid = document.getElementById('bookGrid');
    grid.innerHTML = '';
    const filtered = activeCat === "All" ? books : books.filter(b=>b.cat===activeCat);
    filtered.forEach((b,i)=>{
      const color = palette[categories.indexOf(b.cat)%palette.length] || palette[0];
      const card = document.createElement('div');
      card.className = 'book-card';
      card.innerHTML = `
        <div class="cover" style="background:${color}">
          <div>
            <div class="cover-title">${b.t}</div>
            <div class="cover-author">${b.a}</div>
          </div>
        </div>
        <div class="book-meta">
          <div class="title">${b.t}</div>
          <div class="author">${b.a} · ${b.cat}</div>
          <div class="book-row">
            <span class="price">${b.p}</span>
            <button class="add-btn">Add to cart</button>
          </div>
        </div>
      `;
      card.querySelector('.add-btn').addEventListener('click', ()=>{
        cartCount++;
        document.getElementById('cartCount').textContent = cartCount;
        showToast(`Added “${b.t}” to your cart.`);
      });
      grid.appendChild(card);
    });
  }

  function renderMisc(){
    const grid = document.getElementById('miscGrid');
    grid.innerHTML = '';
    misc.forEach(m=>{
      const card = document.createElement('div');
      card.className = 'misc-card';
      card.innerHTML = `<span class="mono">${m.tag}</span><h3>${m.title}</h3>`;
      grid.appendChild(card);
    });
  }

  let toastTimer;
  function showToast(msg){
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=> t.classList.remove('show'), 2200);
  }

  document.getElementById('cartBtn').addEventListener('click', ()=>{
    showToast(cartCount === 0 ? "Your cart is empty — go pull a spine." : `${cartCount} item(s) in your cart.`);
  });

  renderSpines();
  renderTabs();
  renderBooks();
  renderMisc();

