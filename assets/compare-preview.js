(() => {
  "use strict";
  const main=document.querySelector(".ds-wrap");
  if(main) main.setAttribute("role","main");
  const genres=document.querySelector(".genres");
  if(genres){
    genres.setAttribute("aria-label","家電ジャンル");
    const active=genres.querySelector(".active");
    active?.setAttribute("aria-current","page");
    if(active && genres.scrollWidth>genres.clientWidth)genres.scrollLeft=Math.max(0,active.offsetLeft-genres.offsetLeft-12);
  }
  const grid=document.querySelector(".genre-grid");
  if(grid){
    const dates=Array.from(grid.querySelectorAll(".gc-meta")).filter(el=>el.textContent.startsWith("価格確認日 "));
    const sharedDate=document.querySelector(".ds-updated")?.textContent.match(/価格確認日：([0-9-]+)/)?.[1];
    if(sharedDate && dates.length===grid.children.length && dates.every(el=>el.textContent.trim()==="価格確認日 "+sharedDate)) dates.forEach(el=>el.hidden=true);
    grid.querySelectorAll(".gc-meta").forEach(el=>{if(el.textContent.startsWith("マーク：買い時 "))el.textContent=el.textContent.replace("マーク：買い時 ","買い時 ").replace(" 件","件");else if(el.textContent.startsWith("掲載 "))el.textContent=el.textContent.replace(" 商品","商品");});
  }
  document.querySelectorAll(".site-nav a").forEach(a=>{
    if(a.getAttribute("href")==="kaden.html")a.textContent="家電一覧";
    if(a.getAttribute("href")==="about.html")a.textContent="サイト紹介";
  });
  const table = document.querySelector("table.price");
  const wrap = table?.closest(".table-scroll");
  if (!wrap || !table.tBodies[0]) return;
  const rows = Array.from(table.tBodies[0].rows);
  const expected = row => row.cells.length === 5 && row.cells[1].querySelector(".price-now");
  if (!rows.length || rows.some(row => !expected(row))) return;
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const list = make("ul","dn-mobile-prices");
  list.setAttribute("aria-label","価格比較");
  const cards = new Map();
  const isSold = row => row.classList.contains("soldout") || !!row.querySelector(".mark-soldout");
  const price = row => Number(row.querySelector(".price-now").textContent.replace(/[^0-9]/g,""));
  const isBuy = row => !isSold(row) && !!row.querySelector(".mark-buy");
  rows.forEach(row => {
    const [name,current,average,lowest,status] = row.cells;
    const link = name.querySelector("a");
    const title = link ? link.textContent.trim() : name.textContent.trim();
    const sold = isSold(row);
    const item = make("li","dn-price-card"+(sold?" dn-card-soldout":""));
    const head=make("div","dn-card-head");
    head.append(make("h3","dn-card-title",title));
    if(status.firstElementChild) {
      const mark=status.firstElementChild.cloneNode(true);
      if(mark.classList.contains("mark-none")) {
        mark.textContent="記録中";mark.setAttribute("aria-label","記録7日未満・判定前");status.firstElementChild.textContent="記録中";status.firstElementChild.setAttribute("aria-label","記録7日未満・判定前");
      }
      head.append(mark);
    } else head.append(make("span","mark-none",status.textContent.trim()||"判定なし"));
    item.append(head);
    const detail=make("div","dn-card-current");
    detail.append(make("span","dn-card-label",sold?"最終確認価格":"現在の価格"),current.querySelector(".price-now").cloneNode(true));
    current.querySelectorAll(".sub").forEach(s => detail.append(s.cloneNode(true)));
    item.append(detail);
    const dl=make("dl","dn-card-compare");
    for(const [label,cell] of [["平均価格",average],["最低価格",lowest]]) {
      const part=make("div","dn-card-stat");
      part.append(make("dt","dn-card-label",label));
      const dd=make("dd");
      cell.childNodes.forEach(node=>dd.append(node.cloneNode(true)));
      part.append(dd);dl.append(part);
    }
    item.append(dl);
    if(link) {
      const a=link.cloneNode(false);
      a.className="dn-card-link";
      const label=sold?"楽天で在庫を確認（PR）":"楽天で販売状況を確認（PR）";
      a.textContent=label;a.setAttribute("aria-label",title+"："+label+"（新しいタブ）");
      item.append(a);
      const hint=make("span","dn-desktop-link-label",sold?"楽天で在庫を確認":"楽天で販売状況を確認");link.append(hint);link.setAttribute("aria-label",title+"："+label+"（新しいタブ）");name.querySelector(".pr")?.setAttribute("aria-hidden","true");
    } else item.append(make("p","dn-no-link","楽天商品リンクは未掲載です。"));
    if(sold)current.prepend(make("span","dn-card-label","最終確認価格"));
    list.append(item);cards.set(row,item);
  });
  const priceHeading=wrap.previousElementSibling;
  const specWrap=document.querySelector("table.spec")?.closest(".table-scroll");
  const specHeading=specWrap?.previousElementSibling;
  if(priceHeading && specHeading) {
    priceHeading.id="compare-prices";specHeading.id="compare-specs";
    const nav=make("nav","dn-compare-jump");
    nav.setAttribute("aria-label","ページ内の比較表");
    for(const [id,label] of [["compare-prices","価格表"],["compare-specs","スペック表"]]) {
      const a=make("a","",label);a.href="#"+id;nav.append(a);
    }
    priceHeading.before(nav);
    const back=make("a","dn-spec-back","価格表に戻る");back.href="#compare-prices";specWrap.after(back);
    specHeading.after(make("p","dn-scroll-hint","スペック表は横にスクロールできます。"));
    specWrap.tabIndex=0;specWrap.setAttribute("role","region");specWrap.setAttribute("aria-label","スペック比較表（横スクロール）");
    specWrap.querySelectorAll("thead th[data-source]").forEach(th=>{
      const src=th.getAttribute("data-source");
      try { if(new URL(src).protocol!=="https:")return; } catch { return; }
      const a=make("a","dn-source","メーカー公式");
      a.href=src;a.target="_blank";a.rel="noopener";
      a.setAttribute("aria-label",th.textContent.trim()+" メーカー公式（新しいタブ）");
      th.append(a);
    });
  }
  const intro=make("p","dn-compare-intro","買い時：7日以上記録し、記録中の最安値＋3%以内。価格・送料・在庫は変動します。楽天へのリンクは広告（PR）です。");
  const tools=make("div","dn-compare-tools");
  const sortLabel=make("label","dn-sort-label","価格表の並び順");
  const select=make("select","dn-sort");
  select.id="dn-sort";sortLabel.htmlFor=select.id;
  for(const [value,label] of [["default","掲載順"],["price","価格が安い順"],["buy","買い時を先に"]]){
    const option=make("option","",label);option.value=value;select.append(option);
  }
  const filterLabel=make("label","dn-filter-label");
  const check=make("input");check.type="checkbox";check.id="dn-buy-only";
  filterLabel.append(check,document.createTextNode("買い時だけ"));
  const result=make("span","dn-result");result.setAttribute("role","status");result.textContent=rows.length+" / "+rows.length+"商品";
  tools.append(sortLabel,select,filterLabel,result);
  const empty=make("p","dn-empty","該当する商品はありません。絞り込みを解除してください。");empty.hidden=true;
  const refresh=()=>{
    const ordered=rows.slice();
    if(select.value==="price") ordered.sort((a,b)=>Number(isSold(a))-Number(isSold(b))||price(a)-price(b));
    if(select.value==="buy") ordered.sort((a,b)=>Number(isBuy(b))-Number(isBuy(a))||Number(isSold(a))-Number(isSold(b)));
    let count=0;
    ordered.forEach(row=>{
      const visible=!check.checked||isBuy(row);
      row.hidden=!visible;cards.get(row).hidden=!visible;
      table.tBodies[0].append(row);list.append(cards.get(row));if(visible)count++;
    });
    result.textContent=count+" / "+rows.length+"商品";empty.hidden=count!==0;list.hidden=count===0;
  };
  select.addEventListener("change",refresh);check.addEventListener("change",refresh);
  wrap.before(intro,tools,empty,list);wrap.classList.add("dn-price-desktop");
})();