/* ============================================================
   tattoo-art.js — portfolio cards with real tattoo photography
   + subtle SVG line-art ornament. Calm, non-buggy animations.
   ============================================================ */
(function(){
  // Curated tattoo photos by style. Each entry uses Pexels (worked previously
  // in this sandbox). Fallback color is set behind the image.
  // Tag-filtered stock photos via loremflickr — returns actual tattoo photography
  // matching each style's tags. `lock` makes each card show the same photo on reload.
  // For production: replace these with the studio's real portfolio shots.
  var FLASH = [
    { n:'01', label:'Fineline',    style:'Cienka linia',
      img:'https://loremflickr.com/900/1200/tattoo,fineline,minimal/all?lock=21' },
    { n:'02', label:'Blackwork',   style:'Czerń wypełniona',
      img:'https://loremflickr.com/900/1200/tattoo,blackwork,sleeve/all?lock=22' },
    { n:'03', label:'Dotwork',     style:'Mandala · punkt',
      img:'https://loremflickr.com/900/1200/tattoo,mandala,dotwork/all?lock=23' },
    { n:'04', label:'Realizm',     style:'Portret · detal',
      img:'https://loremflickr.com/900/1200/tattoo,realism,portrait/all?lock=24' },
    { n:'05', label:'Cover-up',    style:'Nowa historia',
      img:'https://loremflickr.com/900/1200/tattoo,coverup,arm/all?lock=25' },
    { n:'06', label:'Linework',    style:'Linia ciągła',
      img:'https://loremflickr.com/900/1200/tattoo,linework,outline/all?lock=26' },
    { n:'07', label:'Geometria',   style:'Forma · symetria',
      img:'https://loremflickr.com/900/1200/tattoo,geometric,symmetry/all?lock=27' },
    { n:'08', label:'Floral',      style:'Botanika',
      img:'https://loremflickr.com/900/1200/tattoo,floral,flower/all?lock=28' },
    { n:'09', label:'Piercing',    style:'Tytan medyczny',
      img:'https://loremflickr.com/900/1200/piercing,ear,jewelry/all?lock=29' }
  ];

  // Tiny decorative corner glyphs — different ornament per style.
  // Stay still (no draw-loop) to avoid the previous buggy redraw artefacts.
  var ORNAMENTS = [
    '<svg viewBox="0 0 60 60" fill="none"><path d="M30 8 V52 M8 30 H52 M14 14 L46 46 M46 14 L14 46" stroke="currentColor" stroke-width="1"/></svg>',
    '<svg viewBox="0 0 60 60" fill="none"><polygon points="30,8 52,46 8,46" stroke="currentColor" stroke-width="1"/><circle cx="30" cy="34" r="6" stroke="currentColor" stroke-width="1"/></svg>',
    '<svg viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="3" fill="currentColor"/><circle cx="30" cy="30" r="12" stroke="currentColor" stroke-width="1"/><circle cx="30" cy="30" r="22" stroke="currentColor" stroke-width="1" stroke-dasharray="2 4"/></svg>',
    '<svg viewBox="0 0 60 60" fill="none"><path d="M10 50 Q30 10 50 50" stroke="currentColor" stroke-width="1"/><circle cx="30" cy="30" r="3" fill="currentColor"/></svg>',
    '<svg viewBox="0 0 60 60" fill="none"><path d="M8 30 Q30 8 52 30 Q30 52 8 30 Z" stroke="currentColor" stroke-width="1"/><path d="M20 30 Q30 22 40 30 Q30 38 20 30 Z" stroke="currentColor" stroke-width="1"/></svg>',
    '<svg viewBox="0 0 60 60" fill="none"><path d="M8 30 Q20 18 30 30 T52 30" stroke="currentColor" stroke-width="1"/><path d="M8 38 Q20 26 30 38 T52 38" stroke="currentColor" stroke-width="1"/></svg>',
    '<svg viewBox="0 0 60 60" fill="none"><rect x="14" y="14" width="32" height="32" stroke="currentColor" stroke-width="1"/><rect x="20" y="20" width="20" height="20" stroke="currentColor" stroke-width="1" transform="rotate(45 30 30)"/></svg>',
    '<svg viewBox="0 0 60 60" fill="none"><path d="M30 12 C 18 18 18 30 30 30 C 42 30 42 18 30 12 Z" stroke="currentColor" stroke-width="1"/><path d="M30 30 V 50" stroke="currentColor" stroke-width="1"/><path d="M30 38 Q 22 36 18 30" stroke="currentColor" stroke-width="1"/><path d="M30 42 Q 38 40 42 34" stroke="currentColor" stroke-width="1"/></svg>',
    '<svg viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="14" stroke="currentColor" stroke-width="1"/><circle cx="30" cy="30" r="22" stroke="currentColor" stroke-width="1"/><circle cx="30" cy="14" r="2" fill="currentColor"/></svg>'
  ];

  var grid = document.getElementById('flashGrid');
  if(!grid) return;

  FLASH.forEach(function(item, i){
    var el = document.createElement('div');
    el.className = 'flash reveal' + (i%3===1 ? ' d1' : (i%3===2 ? ' d2' : ''));
    el.innerHTML =
      '<div class="photo" style="background-image:url(\''+item.img+'\')"></div>' +
      '<div class="art" aria-hidden="true">'+ ORNAMENTS[i % ORNAMENTS.length] +'</div>' +
      '<div class="corner"><b>'+item.n+'</b> · '+item.style+'</div>' +
      '<div class="label"><em>'+item.label+'</em><span>'+item.style+'</span></div>';
    grid.appendChild(el);
  });

  // gentle parallax on cursor — no draw-loop artefacts
  grid.querySelectorAll('.flash').forEach(function(card){
    card.addEventListener('mousemove', function(e){
      var r = card.getBoundingClientRect();
      var mx = (e.clientX - r.left) / r.width  - 0.5;
      var my = (e.clientY - r.top)  / r.height - 0.5;
      var photo = card.querySelector('.photo');
      var art   = card.querySelector('.art');
      if(photo) photo.style.transform = 'scale(1.06) translate('+(mx*-10)+'px,'+(my*-10)+'px)';
      if(art)   art.style.transform   = 'translate('+(mx*12)+'px,'+(my*12)+'px)';
    });
    card.addEventListener('mouseleave', function(){
      var photo = card.querySelector('.photo');
      var art   = card.querySelector('.art');
      if(photo) photo.style.transform = '';
      if(art)   art.style.transform   = '';
    });
  });
})();
