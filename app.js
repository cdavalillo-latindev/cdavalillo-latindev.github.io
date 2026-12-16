(function () {
  const screens = Array.from(document.querySelectorAll('.screen'));
  const goButtons = Array.from(document.querySelectorAll('[data-go]'));
  const musicToggle = document.getElementById('musicToggle');
  const bgMusic = document.getElementById('bgMusic');
  const randomBtn = document.getElementById('randomBtn');
  const randomImg = document.getElementById('randomCatImg');
  const randomMessage = document.getElementById('randomMessage');
  const restartBtn = document.getElementById('restartBtn');

  const allTenorEmbeds = [
    '<div class="tenor-gif-embed" data-postid="7956809724572065030" data-share-method="host" data-aspect-ratio="0.639535" data-width="100%"><a href="https://tenor.com/view/cute-staring-cat-big-eyes-gif-7956809724572065030">Cute Staring Cat GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="7100427414218931166" data-share-method="host" data-aspect-ratio="0.566265" data-width="100%"><a href="https://tenor.com/view/cat-tiktok-ai-stare-kitty-gif-7100427414218931166">Cat Tiktok GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="7523542997650649169" data-share-method="host" data-aspect-ratio="1.04622" data-width="100%"><a href="https://tenor.com/view/cat-cat-dance-kitten-kitten-dance-vibe-gif-7523542997650649169">Cat Cat Dance GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="2480080388844349831" data-share-method="host" data-aspect-ratio="0.564257" data-width="100%"><a href="https://tenor.com/view/cat-cateat-catchip-catphone-cat-on-phone-gif-2480080388844349831">Cat Cateat GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="3157603318690431765" data-share-method="host" data-aspect-ratio="0.907631" data-width="100%"><a href="https://tenor.com/view/cat-gif-3157603318690431765">Cat GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="17601668648809214970" data-share-method="host" data-aspect-ratio="0.803213" data-width="100%"><a href="https://tenor.com/view/cute-cats-gif-17601668648809214970">Cute Cats Meme</a></div>',
    '<div class="tenor-gif-embed" data-postid="4424448896696217124" data-share-method="host" data-aspect-ratio="1" data-width="100%"><a href="https://tenor.com/view/hello-kitty-gif-4424448896696217124">Hello Kitty GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="6626206948479756645" data-share-method="host" data-aspect-ratio="1.14286" data-width="100%"><a href="https://tenor.com/view/cat-cat-meme-cat-dance-cat-ears-cute-cat-gif-6626206948479756645">Cat Cat Meme GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="10037982063326545735" data-share-method="host" data-aspect-ratio="0.714859" data-width="100%"><a href="https://tenor.com/view/mickey-gif-10037982063326545735">Mickey GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="12777307700590236451" data-share-method="host" data-aspect-ratio="0.5625" data-width="100%"><a href="https://tenor.com/view/cat-cats-rigby-rigby-the-cat-rigby-cat-gif-12777307700590236451">Cat Cats GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="8497857605479022448" data-share-method="host" data-aspect-ratio="0.8" data-width="100%"><a href="https://tenor.com/view/bleh-cat-gif-8497857605479022448">Bleh Cat GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="11418701745311519652" data-share-method="host" data-aspect-ratio="1.01266" data-width="100%"><a href="https://tenor.com/view/%D1%87%D1%91-gif-11418701745311519652">чё GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="13079209280045621140" data-share-method="host" data-aspect-ratio="0.566265" data-width="100%"><a href="https://tenor.com/view/car-cat-cute-baby-cat-baby-cat-dance-gif-13079209280045621140">Car Cat GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="9837406246035022184" data-share-method="host" data-aspect-ratio="0.564257" data-width="100%"><a href="https://tenor.com/view/cat-drive-car-cat-monkey-drift-gif-9837406246035022184">Cat Drive Car Cat Monkey Drift GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="24560723" data-share-method="host" data-aspect-ratio="0.565625" data-width="100%"><a href="https://tenor.com/view/cat-cats-love-cats-cute-cat-cute-cats-gif-24560723">Cat Cats Love GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="1329793309840054179" data-share-method="host" data-aspect-ratio="0.763052" data-width="100%"><a href="https://tenor.com/view/kitty-kitty-reaching-reaching-out-let-it-go-leaving-the-past-behind-gif-1329793309840054179">Kitty Kitty Reaching GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="4396179874930877370" data-share-method="host" data-aspect-ratio="1" data-width="100%"><a href="https://tenor.com/view/cute-cat-tiny-cat-ribbon-cat-cat-with-sword-warrior-cat-gif-4396179874930877370">Cute Cat Tiny Cat GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="15200709228311784747" data-share-method="host" data-aspect-ratio="0.646586" data-width="100%"><a href="https://tenor.com/view/backedoo-backo-cat-fruit-kitty-gif-15200709228311784747">Backedoo Backo GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="9546490895978525554" data-share-method="host" data-aspect-ratio="0.502008" data-width="100%"><a href="https://tenor.com/view/kittycore-kitty-cat-cat-meme-silly-cat-gif-9546490895978525554">Kittycore Cat GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="2736159427430157895" data-share-method="host" data-aspect-ratio="0.635945" data-width="100%"><a href="https://tenor.com/view/kittycore-cat-cat-meme-funny-cat-kitty-gif-2736159427430157895">Kittycore Cat GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="10642699639678269922" data-share-method="host" data-aspect-ratio="1" data-width="100%"><a href="https://tenor.com/view/cat-kitten-kitty-cute-uwu-gif-10642699639678269922">Cat Kitten GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="12229490219152085803" data-share-method="host" data-aspect-ratio="1" data-width="100%"><a href="https://tenor.com/view/pufferfish-cat-fish-animal-water-gif-12229490219152085803">Pufferfish Cat GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="1541926039684706626" data-share-method="host" data-aspect-ratio="1" data-width="100%"><a href="https://tenor.com/view/7tv-cat-meme-cat-tsmpo-pmo-gif-1541926039684706626">7tv Cat Meme GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="571120407745596451" data-share-method="host" data-aspect-ratio="1" data-width="100%"><a href="https://tenor.com/view/oi-gif-571120407745596451">Oi GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="6976428749945202927" data-share-method="host" data-aspect-ratio="0.564257" data-width="100%"><a href="https://tenor.com/view/orange-cat-cat-pushing-things-off-gif-6976428749945202927">Orange Cat Pushing Things Off GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="2745719316163357325" data-share-method="host" data-aspect-ratio="1" data-width="100%"><a href="https://tenor.com/view/cat-orange-spin-hat-one-brain-cell-gif-2745719316163357325">Cat Orange GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="5014759958056476391" data-share-method="host" data-aspect-ratio="0.564257" data-width="100%"><a href="https://tenor.com/view/confused-cat-gif-5014759958056476391">Confused Cat GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="6393636979990315672" data-share-method="host" data-aspect-ratio="0.566265" data-width="100%"><a href="https://tenor.com/view/cat-orange-cat-money-counting-money-dollar-cat-gif-6393636979990315672">Cat Orange Cat GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="18339456921165514838" data-share-method="host" data-aspect-ratio="0.903614" data-width="100%"><a href="https://tenor.com/view/cat-cat-meme-cats-funny-cat-cat-funny-gif-18339456921165514838">Cat Cat Meme GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="8693943777052857071" data-share-method="host" data-aspect-ratio="1.1" data-width="100%"><a href="https://tenor.com/view/angry-gif-8693943777052857071">Angry GIF</a></div>',
    '<div class="tenor-gif-embed" data-postid="4765579134019103588" data-share-method="host" data-aspect-ratio="0.5625" data-width="100%"><a href="https://tenor.com/view/cat-driving-a-race-car-driving-crushed-gif-4765579134019103588">Cat Driving A Race Car GIF</a></div>'
  ];

  const randomMessages = [
    'Espero que puedas pagar todas las cuotas de Cashea y subir de nivel.',
    'Que tengas un sueter calientico para estos dias de Pacheco.',
    'Cuando veas un punto de venta recuerda que trabajas en Latin.',
    'Cuidado, no te vayan a cobrar de mas en el transporte publico.',
    'Aprovecha tus dias y ve una serie que te guste.',
    'Come bastante, que barriga llena corazon contento.',
    'Usa muy bien tu perfume para el cabello, mira que huele rico.',
    'Come y duerme para que seas grande y fuerte, o eso dicen.',
    'cAshEaloOOOo',
    'Te envidio tu bufanda para cubrirte del frio.',
    'Bonitos lentes que tienes.',
    'merrYYyY ChrisSsTmAsSS (feliz Navidad por si no eres bilingue).',
    'Sigue dandolo todo: antes estabas en recepcion y ahora en administracion, eres lo maximo. Vamos por mas.',
    'No se, se me acabaron las ideas... pero igual te mereces algo bonito.',
    'Perdon por el primer dia darte puros dulces y una bolsa fea. Te juro que no recordaba que ese era el dia ni estaba en el grupo de WhatsApp.',
    'Te juro que queria comer la chucheria que te di, se veia divina y yo tenia hambre.',
    'LATIN PAGOS',
    'holAaAAa',
    'Te gusta el pan?',
    'Queria darte mas regalos, pero la economia esta potente.',
    'hellOoOoOO',
    'miau',
    'Sabes que pasa si le tiras una piedra a un pajaro? ... Lo matas? No, porque es el pajaro come piedras, ja ja ja.',
    'Rosado o morado?',
    'Cual es el pais que rie y explota? JA-PON.',
    'Prince Royce o Romeo Santos?',
    'No se que mas decir, pero espero que te guste este detallito.'
  ];

  let musicOn = false;
  let giftShuffle = [];
  let msgShuffle = [];

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function nextMessage() {
    if (!msgShuffle.length) msgShuffle = shuffle(randomMessages.map((_, i) => i));
    const idx = msgShuffle.pop();
    return randomMessages[idx];
  }

  function nextGiftEmbed() {
    if (!giftShuffle.length) giftShuffle = shuffle(allTenorEmbeds.map((_, i) => i));
    const idx = giftShuffle.pop();
    return allTenorEmbeds[idx];
  }

  function setGiftEmbed(container) {
    if (!container) return;
    container.innerHTML = nextGiftEmbed();
    reloadTenorEmbeds();
  }

  function reloadTenorEmbeds() {
    if (window.Tenor && typeof window.Tenor.reload === 'function') {
      try { window.Tenor.reload(); } catch (e) {}
    } else {
      const old = document.querySelector('script[data-tenor-loader="1"]');
      if (old) old.remove();
      const s = document.createElement('script');
      s.src = 'https://tenor.com/embed.js';
      s.async = true;
      s.setAttribute('data-tenor-loader', '1');
      document.body.appendChild(s);
    }
  }

  function showScreen(num) {
    const target = String(num);
    screens.forEach((s) => s.classList.toggle('active', s.dataset.screen === target));
    // GIF aleatorio en cada tarjeta con contenedor gift*
    document.querySelectorAll('.screen.active .gif-box[id^="gift"]').forEach((box) => {
      setGiftEmbed(box);
    });
    if (target === '5') launchConfetti();
    setTimeout(reloadTenorEmbeds, 150);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function randomIndex(max, prev) {
    if (max <= 1) return 0;
    let idx = Math.floor(Math.random() * max);
    while (idx === prev) idx = Math.floor(Math.random() * max);
    return idx;
  }

  function launchConfetti() {
    if (typeof window.confetti !== 'function') return;
    const duration = 1800;
    const end = Date.now() + duration;
    (function frame() {
      window.confetti({
        particleCount: 5,
        angle: 60,
        spread: 70,
        origin: { x: 0 },
        colors: ['#ff7aa2', '#ffd6e7', '#e9d5ff', '#dff7e8', '#ffb88c']
      });
      window.confetti({
        particleCount: 5,
        angle: 120,
        spread: 70,
        origin: { x: 1 },
        colors: ['#ff7aa2', '#ffd6e7', '#e9d5ff', '#dff7e8', '#ffb88c']
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  goButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const go = btn.getAttribute('data-go');
      if (go) showScreen(go);
      if (musicOn && bgMusic.paused) {
        bgMusic.play().catch(() => {});
      }
    });
  });

  // Agrega aquí los nombres de tus archivos .mp3 dentro de assets/
  const playlist = [
    'assets/music-1.mp3',
    'assets/music-2.mp3',
    'assets/music-3.mp3'
  ];
  let currentTrack = -1;

  function pickRandomTrack() {
    if (!playlist.length) return null;
    let idx = Math.floor(Math.random() * playlist.length);
    if (playlist.length > 1 && idx === currentTrack) {
      idx = (idx + 1) % playlist.length;
    }
    currentTrack = idx;
    return playlist[idx];
  }

  function loadRandomTrack() {
    if (!bgMusic || !playlist.length) return false;
    const track = pickRandomTrack();
    if (!track) return false;
    bgMusic.src = track;
    bgMusic.load();
    return true;
  }

  if (musicToggle && bgMusic) {
    bgMusic.volume = 0.18;
    bgMusic.loop = true;
    musicToggle.addEventListener('click', async () => {
      try {
        if (!musicOn) {
          if (!bgMusic.src || !bgMusic.src.length) loadRandomTrack();
          await bgMusic.play();
          musicOn = true;
          musicToggle.textContent = '🔊 Cambiar musica';
        } else {
          loadRandomTrack();
          await bgMusic.play();
          musicOn = true;
          musicToggle.textContent = '🔊 Cambiar musica';
        }
      } catch (e) {
        alert('No se pudo reproducir audio. Revisa que los archivos existan en assets/ (ej. assets/music-1.mp3).');
      }
    });
  }

  // Intentar activar música al abrir la vibra (gesto del usuario)
  document.querySelectorAll('[data-go="2"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (bgMusic && !musicOn) {
        try {
          if (!bgMusic.src) loadRandomTrack();
          await bgMusic.play();
          musicOn = true;
          if (musicToggle) musicToggle.textContent = '🔊 Música';
        } catch (e) {}
      }
    });
  });

  if (randomBtn) {
    randomBtn.addEventListener('click', () => {
      if (randomGifBox) {
        setGiftEmbed(randomGifBox);
      }
      if (randomMessage) {
        randomMessage.textContent = nextMessage();
      }
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener('click', () => showScreen(1));
  }
})();