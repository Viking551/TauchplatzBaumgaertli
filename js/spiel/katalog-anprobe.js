/* Katalogfenster und Anziehen */
function shop() {
  const tl = $('tabs').scrollLeft;
  $('tabs').innerHTML = TABS.map(([k, n]) => `<button data-k="${k}" aria-pressed="${k === tab}">${n}</button>`).join('');
  $('cur').innerHTML =
    cur && fitNow()[cur.slot] === cur.id
      ? `<b>${cur.name}</b>${cur.price}${groesse(cur) ? `<small class="gr">${groesse(cur)}</small>` : ''}${cur.u ? `<br><a href="${cur.url}" target="_blank" rel="noopener">Im Shop ansehen</a>` : ''}`
      : '<b>Was ziehst du an?</b>Antippen zum Anprobieren';
  $('tabs').scrollLeft = tl;
  {
    const b = $('tabs').querySelector('[aria-pressed=true]');
    if (b && (b.offsetLeft < tl || b.offsetLeft + b.offsetWidth > tl + $('tabs').clientWidth))
      $('tabs').scrollLeft = b.offsetLeft - 60;
  }
  const sw = (k, a) =>
    a
      .map(
        (c, i) =>
          `<button data-${k}="${i}" aria-label="${k === 'skin' ? 'Hautton' : 'Haarfarbe'} ${i + 1}" aria-pressed="${(k === 'skin' ? save.skin : lookNow().hair) === i}" style="background:${c}"></button>`,
      )
      .join('');
  $('goods').innerHTML =
    tab === 'figur'
      ? `<div class="sw"><h3>Figur</h3><div><button class="txt" data-sex="f" aria-pressed="${save.sex === 'f'}">Frau</button><button class="txt" data-sex="m" aria-pressed="${save.sex === 'm'}">Mann</button><button class="txt" data-sex="k" aria-pressed="${save.sex === 'k'}">Kind</button></div></div><div class="sw"><h3>Frisur</h3><div>${STYLES.map(([k, n]) => `<button class="txt" data-style="${k}" aria-pressed="${lookNow().style === k}">${n}</button>`).join('')}${save.sex === 'm' ? `<button class="txt" data-bart="1" aria-pressed="${save.bart}">Bart</button>` : ''}</div></div><div class="sw"><h3>Hautton</h3><div>${sw('skin', SKINT)}</div></div><div class="sw"><h3>Haarfarbe</h3><div>${sw('hair', HAIR)}</div></div>`
      : KATALOG.filter((p) => p.tab === tab)
          .map(
            (p) =>
              `<button data-id="${p.id}" aria-pressed="${fitNow()[p.slot] === p.id}"><img src="${BILD[p.id]}" alt="" decoding="async">${p.name}<small>${p.price}</small></button>`,
          )
          .join('');
}
$('tabs').onclick = (e) => {
  const k = e.target.dataset.k;
  if (k) {
    tab = k;
    shop();
    $('goods').scrollTop = 0;
  }
};
let spin = 0;
function wear(p) {
  if (FL) FL.ende();
  const body = p.slot === 'oben' || p.slot === 'beine' || p.slot === 'anzug';
  if (body)
    save.sex =
      p.tab === 'kind'
        ? 'k'
        : save.sex === 'k'
          ? /Bra|Damen|Badeanzug/.test(p.name)
            ? 'f'
            : /Herren/.test(p.name)
              ? 'm'
              : save.adult
          : save.sex;
  const F = fitNow(),
    an = F[p.slot] !== p.id,
    hood = () => !F.anzug && save.sex !== 'k' && !!byId[F.oben]?.s.bio;
  if (p.id === 'tanks' && an && !hood()) {
    mia.say(
      save.sex === 'k'
        ? 'Kinder-Hoodies haben keine Kordeln. Die Tanks passen nur an die grossen Hoodies.'
        : !F.anzug && byId[F.oben]?.s.k === 'hoodie'
          ? 'Die Kordeln hier sind zu dick. Die Tanks passen nur auf die dünnen Kordeln der Bio-Hoodies.'
          : 'Die Tanks fädle ich auf die Kordeln. Zieh zuerst einen Bio-Hoodie an!',
      5,
    );
    return;
  }
  if (an) {
    if (p.slot === 'anzug');
    else if (p.slot === 'oben' || p.slot === 'beine' || p.slot === 'fuss') delete F.anzug;
    F[p.slot] = p.id;
    cur = p;
  } else delete F[p.slot];
  const ab = F.extra === 'tanks' && !hood();
  if (ab) delete F.extra;
  spin = an ? (mode === 'shop' && p.s.b && p.s.b[0] !== 'logob' ? Math.PI * 3 : Math.PI * 2) : 0;
  if (mode === 'shop') me.root.rotation.y = 0;
  apply();
  me.build();
  keep();
  if (an)
    mia.lobe(
      p,
      ['oben', 'beine', 'kopf', 'fuss'].every((k) => F[k]),
    );
  else mia.say('Kein Problem, ich hänge es zurück.', 3);
  if (ab && p.id !== 'tanks') mia.say('Die Hoodie Tanks habe ich dir abgenommen. Sie halten nur an einem Bio-Hoodie.', 4);
}
$('goods').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.id) {
    const y = $('goods').scrollTop;
    wear(byId[d.id]);
    shop();
    $('goods').scrollTop = y;
    return;
  }
  if (d.sex) {
    save.sex = d.sex;
    if (d.sex !== 'k') save.adult = d.sex;
  } else if (d.skin) save.skin = +d.skin;
  else if (d.hair) save.look[save.sex] = { ...lookNow(), hair: +d.hair };
  else if (d.style) save.look[save.sex] = { ...lookNow(), style: d.style };
  else if (d.bart) save.bart = !save.bart;
  else return;
  apply();
  me.build();
  keep();
  if (!d.skin) mia.say(d.sex ? 'Hoi! Schön, dich kennenzulernen.' : 'Oh, das steht dir ausgezeichnet!', 3);
  const y = $('goods').scrollTop;
  shop();
  $('goods').scrollTop = y;
};
