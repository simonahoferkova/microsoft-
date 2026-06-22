const fortunes = [
  {
    text: 'Kočka říká: dnes se ti otevře dveře tam, kde jsi je nečekal.',
    imageType: 'door',
    alt: 'Obrázek dveří jako symbol otevření cesty'
  },
  {
    text: 'Dnes budeš mít štěstí ve všem, co začneš jemně a s trpělivostí.',
    imageType: 'star',
    alt: 'Obrázek hvězdy jako symbol štěstí'
  },
  {
    text: 'Malé náhody tě povedou k něčemu opravdu důležitému.',
    imageType: 'compass',
    alt: 'Obrázek kompasu jako symbol správného směru'
  },
  {
    text: 'Když si dnes něco přeješ, dej tomu čas a nebuď v tom sám.',
    imageType: 'wish',
    alt: 'Obrázek srdce jako symbol přání'
  },
  {
    text: 'Černá kočka ti radí: důvěřuj svému prvnímu náznaku.',
    imageType: 'eye',
    alt: 'Obrázek oka jako symbol intuice'
  },
  {
    text: 'Něco, co dnes zavrhneš, se ti zítra bude hodit víc, než čekáš.',
    imageType: 'return',
    alt: 'Obrázek šipky zpět jako symbol návratu'
  },
  {
    text: 'Dnes je vhodný den na rozhovor, který dlouho odkládáš.',
    imageType: 'bubble',
    alt: 'Obrázek mluvící bubliny jako symbol hovoru'
  },
  {
    text: 'Ať už jdeš kamkoliv, dej si pozor na drobné znaky kolem sebe.',
    imageType: 'footprints',
    alt: 'Obrázek stop jako symbol znamení na cestě'
  }
];

const fortuneButton = document.getElementById('fortuneButton');
const fortuneOutput = document.getElementById('fortuneOutput');
const fortuneImage = document.getElementById('fortuneImage');

function createMiniIcon(type) {
  const icons = {
    door: `<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="120" rx="28" fill="#FFF7D6"/><rect x="42" y="20" width="36" height="80" rx="10" fill="#B98B5A"/><rect x="50" y="28" width="20" height="64" rx="5" fill="#FFF7D6"/><rect x="56" y="54" width="8" height="18" rx="4" fill="#B98B5A"/><circle cx="65" cy="58" r="3.5" fill="#B98B5A"/></svg>`,
    star: `<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="120" rx="28" fill="#FFF7D6"/><path d="M60 18L69 46L99 48L76 66L84 96L60 81L36 96L44 66L21 48L51 46L60 18Z" fill="#F5B94B"/><circle cx="60" cy="58" r="7" fill="#FFF7D6"/></svg>`,
    compass: `<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="120" rx="28" fill="#FFF7D6"/><circle cx="60" cy="60" r="29" stroke="#B98B5A" stroke-width="6"/><path d="M60 24L74 60L60 96L46 60L60 24Z" fill="#B98B5A"/><path d="M60 36L66 54L60 72L54 54L60 36Z" fill="#FFF7D6"/><circle cx="60" cy="60" r="4.5" fill="#F5B94B"/></svg>`,
    wish: `<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="120" rx="28" fill="#FFF7D6"/><path d="M60 92C48 82 32 66 32 49C32 36 41 28 53 28C59 28 64 31 60 37C64 31 69 28 75 28C87 28 96 36 96 49C96 66 80 82 60 92Z" fill="#F28A8A"/><circle cx="48" cy="45" r="4" fill="#FFF7D6"/><circle cx="72" cy="45" r="4" fill="#FFF7D6"/><path d="M52 58C55 62 65 62 68 58" stroke="#FFF7D6" stroke-width="3" stroke-linecap="round"/></svg>`,
    eye: `<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="120" rx="28" fill="#FFF7D6"/><ellipse cx="60" cy="60" rx="26" ry="18" fill="#B98B5A"/><circle cx="60" cy="60" r="9" fill="#FFF7D6"/><circle cx="60" cy="60" r="4" fill="#3A2B1F"/><path d="M28 60C34 46 46 36 60 36C74 36 86 46 92 60C86 74 74 84 60 84C46 84 34 74 28 60Z" stroke="#F5B94B" stroke-width="5"/></svg>`,
    return: `<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="120" rx="28" fill="#FFF7D6"/><path d="M38 64C38 48 50 36 66 36H70C86 36 98 48 98 64V66C98 82 86 94 70 94H50C42 94 36 88 36 80V64H38Z" fill="#8AB6E8"/><path d="M46 58L28 44L46 30" stroke="#FFF7D6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 44H62C76 44 88 56 88 70" stroke="#FFF7D6" stroke-width="6" stroke-linecap="round"/></svg>`,
    bubble: `<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="120" rx="28" fill="#FFF7D6"/><path d="M32 38C32 31 37 26 44 26H76C83 26 88 31 88 38V52C88 59 83 64 76 64H58L44 78V64H44C37 64 32 59 32 52V38Z" fill="#8AB6E8"/><path d="M48 44H72M48 54H66" stroke="#FFF7D6" stroke-width="5" stroke-linecap="round"/></svg>`,
    footprints: `<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="120" rx="28" fill="#FFF7D6"/><circle cx="38" cy="76" r="9" fill="#B98B5A"/><circle cx="86" cy="58" r="7" fill="#B98B5A"/><circle cx="58" cy="90" r="6" fill="#F5B94B"/><path d="M34 93C38 86 46 82 54 83" stroke="#B98B5A" stroke-width="5" stroke-linecap="round"/><path d="M78 69C82 62 90 58 98 60" stroke="#B98B5A" stroke-width="5" stroke-linecap="round"/></svg>`
  };

  const svg = icons[type] || icons.star;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

fortuneButton.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * fortunes.length);
  const selectedFortune = fortunes[randomIndex];
  fortuneOutput.textContent = selectedFortune.text;
  fortuneImage.src = createMiniIcon(selectedFortune.imageType);
  fortuneImage.alt = selectedFortune.alt;
});
