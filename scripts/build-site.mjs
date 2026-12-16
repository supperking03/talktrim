// Builds the whole static site from data/topics.json: the home page in each language, the
// guides index and every guide, sitemap.xml, robots.txt, llms.txt and the root language chooser.
//   node scripts/build-site.mjs
import fs from 'node:fs';
import path from 'node:path';

import { APP_STORE_URL, BRAND, COPY, HREFLANG, LANGS, LOCALE, SITE, TOOLS, guideTitle } from './lib/content.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const topics = JSON.parse(fs.readFileSync(path.join(root, 'data/topics.json'), 'utf8'));
const CSS_V = '20261216';

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
const write = (rel, text) => {
  const f = path.join(root, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, text);
};

// ---------------------------------------------------------------------------------------------
// Home copy

const HOME = {
  en: {
    title: 'TalkTrim | AI Video Trimmer: Cut Ums, Pauses & Stumbles',
    desc: 'TalkTrim cuts the silences, filler words (um, uh) and stumbles from your talking videos in one tap, right on your iPhone. Edit by text, studio sound, auto captions.',
    nav: { how: 'How it works', guides: 'Guides', support: 'Support' },
    eyebrow: 'AI video trimmer · iPhone',
    h1: ['Cut the ums.', 'Keep the story.'],
    lead: 'Pick a talking video and tap once. TalkTrim cuts the silences, filler words and stumbles, cleans the sound and writes the captions, right on your iPhone.',
    chips: ['One tap', 'No upload', '99 languages', 'Edit by text'],
    soon: 'Coming soon on the',
    store: 'App Store',
    get: 'Download on the',
    marquee: 'Hears 99 languages',
    featKicker: 'What it cuts',
    featTitle: 'Every part that slows your video down',
    featLead: 'TalkTrim listens to the whole video and marks every change in the transcript, so you see exactly what goes.',
    feats: [
      ['Silences', 'Long pauses shortened to a natural breath, dead air at the start and end gone.'],
      ['Ums and uhs', 'Filler sounds heard and struck, in English, Spanish and the shared “uh / um / hmm” of 99 languages.'],
      ['Stumbles', 'False starts and words said twice: the clean take is kept.'],
    ],
    guidesKicker: 'Guides',
    guidesTitle: 'Editing guides for talking videos',
    guidesLead: 'Step-by-step answers to what creators search for most.',
    seeAll: 'See all',
    moreKicker: 'Did you know?',
    moreTitle: 'The edit stays yours',
    moreLead: 'TalkTrim does the boring part, you keep the last word. Everything runs on your iPhone; your video is never uploaded.',
    more: [
      ['Edit by text', 'Every cut is struck through in the transcript. Tap a word to bring it back.'],
      ['Studio sound', 'Noise and echo removed, a clearer voice and even volume.'],
      ['Auto captions', 'Word-by-word captions in your style, anywhere on the video.'],
      ['Smooth cuts', 'A short dissolve at each cut, so jump cuts don’t jump.'],
    ],
    howKicker: 'How it works',
    howTitle: 'From raw take to ready to post',
    how: [
      ['Pick your video', 'Choose a talking video from your photos.'],
      ['Tap Create', 'The AI listens, cuts and cleans while you watch.'],
      ['Check and export', 'Undo any cut in the transcript, then save the video.'],
    ],
    whyKicker: 'Why creators use it',
    whyTitle: 'Why TalkTrim',
    why: [
      ['Faster than cutting by hand', 'Finding every um on a timeline takes ages. TalkTrim does it in one pass.'],
      ['Private by design', 'The speech model runs on your iPhone. Nothing is uploaded.'],
      ['Natural, not robotic', 'Pauses are shortened, not erased; cuts land in the quiet between words.'],
      ['Made for talking videos', 'Vlogs, tutorials, reviews, lessons and podcast clips.'],
    ],
    ctaTitle: 'Cut the ums. Keep the story.',
    ctaText: 'One tap from raw take to a clean, captioned talking video.',
    faqTitle: 'Questions',
    faq: [
      ['What does TalkTrim cut?', 'Silences and long pauses, filler sounds like “um” and “uh”, false starts and repeated words. Each one can be turned on or off before you start.'],
      ['Is my video uploaded?', 'No. TalkTrim runs the speech model on your iPhone, so the video never leaves your phone.'],
      ['Can I undo a cut?', 'Yes. Every cut is struck through in the transcript; tap a word to bring it back.'],
      ['Which languages does it understand?', 'The speech model hears 99 languages, with filler words tuned for English and Spanish.'],
      ['Is there an Android version?', 'Not yet. TalkTrim is made for iPhone.'],
    ],
    footer: { support: 'Support', privacy: 'Privacy Policy', guides: 'Guides' },
    allGuides: 'All guides',
    guidesIndexTitle: 'TalkTrim Guides: Editing Talking Videos',
    guidesIndexDesc: 'Guides for cutting filler words, silences and stumbles from talking videos, adding captions and cleaning up sound.',
    home: 'Home',
  },
  vi: {
    title: 'TalkTrim | App cắt tiếng ừm à, khoảng lặng trong video bằng AI',
    desc: 'TalkTrim cắt khoảng lặng, tiếng đệm (ừm, à) và chỗ nói vấp khỏi video nói chuyện trong 1 chạm, ngay trên iPhone. Sửa bằng chữ, âm thanh studio, phụ đề tự động.',
    nav: { how: 'Cách dùng', guides: 'Hướng dẫn', support: 'Hỗ trợ' },
    eyebrow: 'Cắt video bằng AI · iPhone',
    h1: ['Cắt tiếng ừm à.', 'Giữ câu chuyện.'],
    lead: 'Chọn một video nói chuyện và chạm một lần. TalkTrim cắt khoảng lặng, tiếng đệm và chỗ nói vấp, lọc âm và tạo phụ đề, ngay trên iPhone.',
    chips: ['1 chạm', 'Không tải lên mạng', '99 ngôn ngữ', 'Sửa bằng chữ'],
    soon: 'Sắp có trên',
    store: 'App Store',
    get: 'Tải trên',
    marquee: 'Nghe được 99 ngôn ngữ',
    featKicker: 'Cắt những gì',
    featTitle: 'Mọi thứ làm video chậm lại',
    featLead: 'TalkTrim nghe cả video và đánh dấu mọi thay đổi trong bản chép lời, để bạn thấy rõ cắt những gì.',
    feats: [
      ['Khoảng lặng', 'Khoảng nghỉ dài rút về một nhịp thở tự nhiên, bỏ phần chết ở đầu và cuối.'],
      ['Tiếng ừm, à', 'Nghe ra tiếng đệm và gạch đi, có tiếng Việt và 99 ngôn ngữ.'],
      ['Chỗ nói vấp', 'Câu nói lại và từ bị lặp: giữ lại lần nói sạch.'],
    ],
    guidesKicker: 'Hướng dẫn',
    guidesTitle: 'Hướng dẫn dựng video nói chuyện',
    guidesLead: 'Trả lời từng bước những gì người làm nội dung hay tìm nhất.',
    seeAll: 'Xem tất cả',
    moreKicker: 'Bạn có biết?',
    moreTitle: 'Bản dựng vẫn là của bạn',
    moreLead: 'TalkTrim làm phần nhàm chán, bạn quyết định cuối cùng. Mọi thứ chạy trên iPhone; video không bao giờ được tải lên.',
    more: [
      ['Sửa bằng chữ', 'Mỗi chỗ cắt được gạch trong bản chép lời. Chạm một chữ để lấy lại.'],
      ['Âm thanh studio', 'Bỏ tạp âm và tiếng vang, giọng rõ hơn, âm lượng đều.'],
      ['Phụ đề tự động', 'Phụ đề chạy theo từng chữ, theo kiểu bạn chọn, đặt ở đâu cũng được.'],
      ['Mượt chỗ cắt', 'Mờ chuyển ngắn ở mỗi chỗ cắt, jump cut không còn giật.'],
    ],
    howKicker: 'Cách dùng',
    howTitle: 'Từ bản quay thô đến sẵn sàng đăng',
    how: [
      ['Chọn video', 'Chọn một video nói chuyện trong thư viện ảnh.'],
      ['Bấm Tạo', 'AI nghe, cắt và lọc âm ngay trước mắt bạn.'],
      ['Xem lại và xuất', 'Hoàn tác chỗ cắt bất kỳ trong bản chép lời, rồi lưu video.'],
    ],
    whyKicker: 'Vì sao chọn TalkTrim',
    whyTitle: 'Vì sao dùng TalkTrim',
    why: [
      ['Nhanh hơn cắt tay', 'Tìm từng tiếng ừm trên timeline mất cả buổi. TalkTrim làm trong một lượt.'],
      ['Riêng tư từ đầu', 'Mô hình giọng nói chạy trên iPhone. Không gì bị tải lên.'],
      ['Tự nhiên, không máy móc', 'Khoảng nghỉ được rút ngắn chứ không xoá sạch; chỗ cắt rơi vào khoảng lặng giữa hai chữ.'],
      ['Làm cho video nói chuyện', 'Vlog, hướng dẫn, review, bài giảng và clip podcast.'],
    ],
    ctaTitle: 'Cắt tiếng ừm à. Giữ câu chuyện.',
    ctaText: 'Một chạm từ bản quay thô đến video nói chuyện gọn gàng, có phụ đề.',
    faqTitle: 'Câu hỏi',
    faq: [
      ['TalkTrim cắt những gì?', 'Khoảng lặng và đoạn ngập ngừng, tiếng đệm như “ừm”, “à”, câu nói lại và từ bị lặp. Mỗi loại bật hoặc tắt được trước khi bắt đầu.'],
      ['Video có bị tải lên mạng không?', 'Không. TalkTrim chạy mô hình giọng nói ngay trên iPhone, video không rời khỏi máy.'],
      ['Có hoàn tác chỗ cắt được không?', 'Được. Mỗi chỗ cắt được gạch trong bản chép lời; chạm một chữ để lấy lại.'],
      ['App hiểu những ngôn ngữ nào?', 'Mô hình giọng nói nghe được 99 ngôn ngữ, có tiếng Việt; từ đệm được tinh chỉnh riêng cho tiếng Anh và tiếng Tây Ban Nha.'],
      ['Có bản Android không?', 'Chưa có. TalkTrim làm cho iPhone.'],
    ],
    footer: { support: 'Hỗ trợ', privacy: 'Chính sách quyền riêng tư', guides: 'Hướng dẫn' },
    allGuides: 'Tất cả hướng dẫn',
    guidesIndexTitle: 'Hướng dẫn TalkTrim: dựng video nói chuyện',
    guidesIndexDesc: 'Hướng dẫn cắt tiếng ừm à, khoảng lặng và chỗ nói vấp trong video nói chuyện, thêm phụ đề và lọc âm.',
    home: 'Trang chủ',
  },
};

/** Languages the app hears, shown in the scrolling band. */
const SPOKEN = [
  'English', 'Español', 'Tiếng Việt', '中文', 'Deutsch', 'Русский', '한국어', 'Français', '日本語', 'Português',
  'Türkçe', 'Polski', 'Nederlands', 'العربية', 'Svenska', 'Italiano', 'Bahasa Indonesia', 'हिन्दी', 'Suomi',
  'עברית', 'Українська', 'Ελληνικά', 'Bahasa Melayu', 'Čeština', 'Română', 'Dansk', 'Magyar', 'தமிழ்', 'Norsk', 'ไทย',
];

// ---------------------------------------------------------------------------------------------
// Shared bits

const ICON = {
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C12.9 7.2 16.8 11.1 24 12C16.8 12.9 12.9 16.8 12 24C11.1 16.8 7.2 12.9 0 12C7.2 11.1 11.1 7.2 12 0Z"/></svg>',
  apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1zM13.9 4.9c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z"/></svg>',
};

function storeButton(t, big = false) {
  const inner = `${ICON.apple}<span><small>${esc(APP_STORE_URL ? t.get : t.soon)}</small>${esc(t.store)}</span>`;
  return APP_STORE_URL
    ? `<a class="store${big ? ' big' : ''}" href="${esc(APP_STORE_URL)}" rel="noopener">${inner}</a>`
    : `<span class="store soon${big ? ' big' : ''}" aria-label="${esc(`${t.soon} ${t.store}`)}">${inner}</span>`;
}

function head({ lang, title, desc, url, type = 'website', ld = [], alternates = null, image = `${SITE}/assets/og.png` }) {
  const alt = alternates
    ? Object.entries(alternates)
        .map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${u}">`)
        .join('\n')
    : '';
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
${alt}
<link rel="icon" href="/assets/icon.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#1C1C24">
<meta property="og:site_name" content="${BRAND}">
<meta property="og:locale" content="${LOCALE[lang]}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${image}">
<link rel="alternate" type="text/plain" title="LLM guide" href="/llms.txt">
<link rel="privacy-policy" href="/privacy/">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Unbounded:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css?v=${CSS_V}">
${ld.map((o) => `<script type="application/ld+json">${json(o)}</script>`).join('\n')}
</head>`;
}

function header(lang, active = '') {
  const t = HOME[lang];
  const other = lang === 'en' ? 'vi' : 'en';
  return `<header class="top">
  <a class="brand" href="/${lang}/"><img src="/assets/icon.png" alt="" width="34" height="34"><span>${BRAND}</span></a>
  <nav>
    <a href="/${lang}/#how"${active === 'how' ? ' class="on"' : ''}>${esc(t.nav.how)}</a>
    <a href="/${lang}/guides/"${active === 'guides' ? ' class="on"' : ''}>${esc(t.nav.guides)}</a>
    <a href="/support/">${esc(t.nav.support)}</a>
  </nav>
  <a class="lang" href="/${other}/" hreflang="${HREFLANG[other]}">${other === 'vi' ? 'Tiếng Việt' : 'English'}</a>
</header>`;
}

function footer(lang) {
  const t = HOME[lang];
  return `<footer class="foot">
  <div><a class="brand" href="/${lang}/"><img src="/assets/icon.png" alt="" width="28" height="28"><span>${BRAND}</span></a></div>
  <nav><a href="/${lang}/guides/">${esc(t.footer.guides)}</a><a href="/support/">${esc(t.footer.support)}</a><a href="/privacy/">${esc(t.footer.privacy)}</a></nav>
  <p>© ${new Date().getFullYear()} ${BRAND}</p>
</footer>`;
}

const ORG = {
  '@type': 'Organization',
  name: BRAND,
  url: SITE,
  logo: `${SITE}/assets/icon.png`,
  email: 'supperking03@gmail.com',
};

const guideUrl = (t) => `${SITE}/${t.lang}/guides/${t.slug}.html`;
const byNewest = (a, b) => (b.date || '').localeCompare(a.date || '') || b.score - a.score;

// ---------------------------------------------------------------------------------------------
// Phone mockups (HTML, so they stay sharp and light)

function phoneEdit(lang) {
  const words =
    lang === 'vi'
      ? [['Chào', 0], ['mọi', 0], ['người.', 0], ['Ừm,', 1], ['hôm', 0], ['nay', 0], ['mình', 0], ['…0,9s…', 2], ['sẽ', 0], ['sẽ', 1], ['chỉ', 0], ['các', 0], ['bạn', 0], ['cách', 0], ['à,', 1], ['quay', 0], ['video.', 0]]
      : [['Hey', 0], ['everyone.', 0], ['Um,', 1], ['welcome', 0], ['to', 0], ['…0.9s…', 2], ['my', 0], ['my', 1], ['garage.', 0], ['Uh,', 1], ['today', 0], ['I’ll', 0], ['show', 0], ['you', 0], ['how', 0], ['I', 0], ['edit.', 0]];
  const text = words
    .map(([w, k]) => (k === 1 ? `<s>${esc(w)}</s>` : k === 2 ? `<i>${esc(w)}</i>` : esc(w)))
    .join(' ');
  return `<div class="phone">
  <div class="screen">
    <div class="bar"><span>9:41</span><span class="dots"></span></div>
    <div class="result"><b>−6.3s</b><span>${lang === 'vi' ? '6 ừm · 4 khoảng lặng' : '6 ums · 4 silences'}</span></div>
    <p class="script">${text}</p>
  </div>
</div>`;
}

function phoneVideo(lang) {
  return `<div class="phone back">
  <div class="screen video">
    <div class="bar"><span>9:41</span><span class="dots"></span></div>
    <div class="frame"><div class="face"></div><div class="cap">${lang === 'vi' ? 'hôm nay mình sẽ <em>chỉ</em> bạn' : 'today I’ll <em>show</em> you'}</div></div>
    <div class="wave">${Array.from({ length: 28 }, (_, i) => `<span style="height:${[30, 60, 80, 45, 20, 8, 6, 50, 90, 70, 40, 65, 30, 6, 5, 55, 85, 60, 35, 75, 50, 25, 7, 6, 45, 80, 55, 30][i]}%"${[5, 6, 13, 14, 22, 23].includes(i) ? ' class="cut"' : ''}></span>`).join('')}</div>
    <div class="btn">${lang === 'vi' ? 'Tạo' : 'Create'}</div>
  </div>
</div>`;
}

// ---------------------------------------------------------------------------------------------
// Pages

function homePage(lang) {
  const t = HOME[lang];
  const url = `${SITE}/${lang}/`;
  const guides = topics.filter((g) => g.lang === lang).sort(byNewest).slice(0, 6);
  const marquee = [...SPOKEN, ...SPOKEN].map((n) => `<span>${esc(n)}</span>`).join('');
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: BRAND,
      url: SITE,
      inLanguage: LANGS.map((l) => HREFLANG[l]),
      publisher: ORG,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: BRAND,
      operatingSystem: 'iOS',
      applicationCategory: 'MultimediaApplication',
      description: t.desc,
      url,
      image: `${SITE}/assets/icon.png`,
      ...(APP_STORE_URL ? { downloadUrl: APP_STORE_URL } : {}),
      publisher: ORG,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ];
  const alternates = Object.fromEntries([...LANGS.map((l) => [HREFLANG[l], `${SITE}/${l}/`]), ['x-default', `${SITE}/en/`]]);

  return `${head({ lang, title: t.title, desc: t.desc, url, ld, alternates })}
<body>
${header(lang)}
<main>
<section class="hero">
  <div class="hero-text">
    <div class="eyebrow">${ICON.star}${esc(t.eyebrow)}</div>
    <h1>${esc(t.h1[0])}<br><em>${esc(t.h1[1])}</em></h1>
    <p class="lead">${esc(t.lead)}</p>
    <div class="cta-row">${storeButton(t)}</div>
    <ul class="chips">${t.chips.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
  </div>
  <div class="hero-art" aria-hidden="true">${phoneVideo(lang)}${phoneEdit(lang)}</div>
</section>

<section class="band" aria-label="${esc(t.marquee)}">
  <div class="band-title">${esc(t.marquee)}</div>
  <div class="marquee"><div class="track">${marquee}</div></div>
</section>

<section class="block">
  <div class="kicker">${esc(t.featKicker)}</div>
  <h2>${esc(t.featTitle)}</h2>
  <p class="sub">${esc(t.featLead)}</p>
  <div class="cards three">
    ${t.feats
      .map(
        ([h, p], i) => `<article class="card feat">
      <div class="demo d${i}" aria-hidden="true">${
        i === 0
          ? `<span>${lang === 'vi' ? 'xong rồi' : 'done.'}</span><i>${lang === 'vi' ? '…1,8s…' : '…1.8s…'}</i><span>${lang === 'vi' ? 'Tiếp' : 'Next'}</span>`
          : i === 1
            ? `<span>${lang === 'vi' ? 'Chào,' : 'Hey,'}</span><s>${lang === 'vi' ? 'ừm,' : 'um,'}</s><span>${lang === 'vi' ? 'hôm nay' : 'today'}</span>`
            : `<s>${lang === 'vi' ? 'mình sẽ' : 'I will'}</s><span>${lang === 'vi' ? 'mình sẽ chỉ' : 'I will show'}</span>`
      }</div>
      <h3>${esc(h)}</h3><p>${esc(p)}</p>
    </article>`,
      )
      .join('\n    ')}
  </div>
</section>
${
  guides.length
    ? `
<section class="block">
  <div class="row-head"><div><div class="kicker">${esc(t.guidesKicker)}</div><h2>${esc(t.guidesTitle)}</h2><p class="sub">${esc(t.guidesLead)}</p></div><a class="more" href="/${lang}/guides/">${esc(t.seeAll)} →</a></div>
  <div class="cards guides">
    ${guides.map((g) => guideCard(g)).join('\n    ')}
  </div>
</section>`
    : ''
}
<section class="block split">
  <div>
    <div class="kicker">${esc(t.moreKicker)}</div>
    <h2>${esc(t.moreTitle)}</h2>
    <p class="sub">${esc(t.moreLead)}</p>
  </div>
  <div class="cards two">
    ${t.more.map(([h, p]) => `<article class="card"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('\n    ')}
  </div>
</section>

<section class="block" id="how">
  <div class="kicker">${esc(t.howKicker)}</div>
  <h2>${esc(t.howTitle)}</h2>
  <ol class="steps">
    ${t.how.map(([h, p], i) => `<li><span class="num">${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('\n    ')}
  </ol>
</section>

<section class="block">
  <div class="kicker">${esc(t.whyKicker)}</div>
  <h2>${esc(t.whyTitle)}</h2>
  <div class="cards two">
    ${t.why.map(([h, p]) => `<article class="card"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('\n    ')}
  </div>
</section>

<section class="cta-card">
  <img src="/assets/icon.png" alt="" width="72" height="72">
  <h2>${esc(t.ctaTitle)}</h2>
  <p>${esc(t.ctaText)}</p>
  ${storeButton(t, true)}
</section>

<section class="block faq">
  <h2>${esc(t.faqTitle)}</h2>
  ${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n  ')}
</section>
</main>
${footer(lang)}
</body>
</html>
`;
}

function guideCard(g) {
  return `<a class="card guide" href="/${g.lang}/guides/${g.slug}.html"><span class="tag">${esc(tagOf(g))}</span><h3>${esc(g.title)}</h3><span class="read">${esc(COPY[g.lang].readGuide)} →</span></a>`;
}

function tagOf(g) {
  const tags = {
    en: { filler: 'Filler words', silence: 'Silences', stumble: 'Stumbles', jumpcut: 'Jump cuts', captions: 'Captions', audio: 'Sound', talking: 'Talking videos' },
    vi: { filler: 'Tiếng đệm', silence: 'Khoảng lặng', stumble: 'Nói vấp', jumpcut: 'Jump cut', captions: 'Phụ đề', audio: 'Âm thanh', talking: 'Video nói chuyện' },
  };
  return tags[g.lang][g.intent];
}

function guidesIndex(lang) {
  const t = HOME[lang];
  const url = `${SITE}/${lang}/guides/`;
  const list = topics.filter((g) => g.lang === lang).sort(byNewest);
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: t.guidesIndexTitle,
      url,
      inLanguage: HREFLANG[lang],
      hasPart: list.map((g) => ({ '@type': 'Article', headline: g.title, url: guideUrl(g) })),
    },
    breadcrumbs([[t.home, `${SITE}/${lang}/`], [t.nav.guides, url]]),
  ];
  return `${head({ lang, title: `${t.guidesIndexTitle} | ${BRAND}`, desc: t.guidesIndexDesc, url, ld })}
<body>
${header(lang, 'guides')}
<main class="narrow">
  <nav class="crumbs"><a href="/${lang}/">${esc(t.home)}</a> › <span>${esc(t.nav.guides)}</span></nav>
  <h1 class="page-title">${esc(t.guidesIndexTitle)}</h1>
  <p class="sub">${esc(t.guidesIndexDesc)}</p>
  <div class="cards guides">
    ${list.map((g) => guideCard(g)).join('\n    ') || ''}
  </div>
</main>
${footer(lang)}
</body>
</html>
`;
}

function breadcrumbs(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  };
}

function guidePage(g) {
  const c = COPY[g.lang];
  const t = HOME[g.lang];
  const url = guideUrl(g);
  const tool = g.tool ? TOOLS[g.tool] : null;
  const toolPhrase = tool ? tool[g.lang] : '';
  const desc = c.desc(g.title);
  const handSteps = c.handSteps[g.intent];
  const faq = c.faq(g, tool?.name);
  const related = topics
    .filter((o) => o.lang === g.lang && o.slug !== g.slug)
    .sort((a, b) => (a.intent === g.intent ? 0 : 1) - (b.intent === g.intent ? 0 : 1) || byNewest(a, b))
    .slice(0, 4);
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: g.title,
      description: desc,
      inLanguage: HREFLANG[g.lang],
      datePublished: g.date,
      dateModified: g.date,
      mainEntityOfPage: url,
      image: `${SITE}/assets/og.png`,
      author: ORG,
      publisher: ORG,
      keywords: g.keyword,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: `${c.oneTap}: ${g.title}`,
      step: c.steps.map(([name, text], i) => ({ '@type': 'HowToStep', position: i + 1, name, text })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    breadcrumbs([[t.home, `${SITE}/${g.lang}/`], [t.nav.guides, `${SITE}/${g.lang}/guides/`], [g.title, url]]),
  ];
  return `${head({ lang: g.lang, title: `${g.title} | ${BRAND}`, desc, url, type: 'article', ld })}
<body>
${header(g.lang, 'guides')}
<main class="narrow article">
  <nav class="crumbs"><a href="/${g.lang}/">${esc(t.home)}</a> › <a href="/${g.lang}/guides/">${esc(t.nav.guides)}</a></nav>
  <span class="tag">${esc(tagOf(g))}</span>
  <h1 class="page-title">${esc(g.title)}</h1>
  <p class="meta">${esc(c.updated)} <time datetime="${g.date}">${g.date}</time></p>
  <div class="answer">${esc(c.quick(g, toolPhrase))}</div>

  <h2>${esc(g.lang === 'vi' ? 'Vì sao nên cắt' : 'Why it matters')}</h2>
  <p>${esc(c.why[g.intent])}</p>
  <ul>${c.bullets[g.intent].map((b) => `<li>${esc(b)}</li>`).join('')}</ul>

  <h2>${esc(c.byHand(toolPhrase))}</h2>
  <ol>${handSteps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
  <p class="note">${esc(c.handNote(tool && !['AI', 'free', 'online'].includes(tool.name) ? tool.name : ''))}</p>

  <h2>${esc(c.oneTap)}</h2>
  <p>${esc(c.oneTapIntro[g.intent])}</p>
  <ol class="steps small">${c.steps.map(([h, p], i) => `<li><span class="num">${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ol>

  <h2>${esc(c.tipsTitle)}</h2>
  <ul>${c.tips[g.intent].map((s) => `<li>${esc(s)}</li>`).join('')}</ul>

  <h2>${esc(c.fitTitle)}</h2>
  <p>${esc(c.fit)}</p>

  <section class="faq">
    <h2>${esc(c.faqTitle)}</h2>
    ${faq.map(([q, a]) => `<details open><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n    ')}
  </section>

  <section class="cta-card">
    <img src="/assets/icon.png" alt="" width="64" height="64">
    <h2>${esc(c.cta)}</h2>
    <p>${esc(c.ctaText)}</p>
    ${storeButton(t, true)}
  </section>
${
  related.length
    ? `
  <h2>${esc(c.related)}</h2>
  <div class="cards guides">${related.map((o) => guideCard(o)).join('')}</div>`
    : ''
}
</main>
${footer(g.lang)}
</body>
</html>
`;
}

function chooser() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${BRAND} | AI Video Trimmer for Talking Videos</title>
<meta name="description" content="${esc(HOME.en.desc)}">
<link rel="canonical" href="${SITE}/">
${LANGS.map((l) => `<link rel="alternate" hreflang="${HREFLANG[l]}" href="${SITE}/${l}/">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${SITE}/en/">
<link rel="icon" href="/assets/icon.png" type="image/png">
<meta property="og:title" content="${esc(HOME.en.title)}">
<meta property="og:description" content="${esc(HOME.en.desc)}">
<meta property="og:image" content="${SITE}/assets/og.png">
<link rel="stylesheet" href="/assets/site.css?v=${CSS_V}">
<script>
  (function () {
    if (new URLSearchParams(location.search).has('no_redirect')) return;
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    var vi = tz === 'Asia/Ho_Chi_Minh' || tz === 'Asia/Saigon' || langs.some(function (l) { return /^vi\\b/i.test(l); });
    location.replace(vi ? '/vi/' : '/en/');
  })();
</script>
</head>
<body>
<main class="narrow chooser">
  <a class="brand" href="/en/"><img src="/assets/icon.png" alt="" width="48" height="48"><span>${BRAND}</span></a>
  <h1 class="page-title">Choose your language</h1>
  <div class="cards two">
    <a class="card guide" href="/en/"><h3>English</h3><span class="read">talk-trim.com/en →</span></a>
    <a class="card guide" href="/vi/"><h3>Tiếng Việt</h3><span class="read">talk-trim.com/vi →</span></a>
  </div>
</main>
</body>
</html>
`;
}

function sitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    ...LANGS.map((l) => ({ loc: `${SITE}/${l}/`, lastmod: today, alt: LANGS.map((x) => [HREFLANG[x], `${SITE}/${x}/`]) })),
    ...LANGS.map((l) => ({ loc: `${SITE}/${l}/guides/`, lastmod: today })),
    ...topics.map((g) => ({ loc: guideUrl(g), lastmod: g.date })),
    { loc: `${SITE}/support/`, lastmod: today },
    { loc: `${SITE}/privacy/`, lastmod: today },
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    (u) =>
      `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod>${(u.alt || [])
        .map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${h}"/>`)
        .join('')}</url>`,
  )
  .join('\n')}
</urlset>
`;
}

function llms() {
  const lines = [
    `# ${BRAND}`,
    '',
    `> ${HOME.en.desc}`,
    '',
    '## App',
    '- Platform: iPhone (iOS). No Android version.',
    '- What it does: cuts silences, filler words (um, uh) and stumbles (false starts, repeated words) from talking videos in one tap; edit by text (tap a word to restore it); studio sound (noise and echo removal, clearer voice, even volume); word-by-word auto captions; smooth cuts (short dissolve).',
    '- Privacy: the speech model runs on the iPhone; videos are never uploaded.',
    '- Languages: hears 99 languages; filler words tuned for English and Spanish.',
    '',
    '## Pages',
    `- [Home (English)](${SITE}/en/)`,
    `- [Trang chủ (Tiếng Việt)](${SITE}/vi/)`,
    `- [Support](${SITE}/support/)`,
    `- [Privacy Policy](${SITE}/privacy/)`,
    '',
    '## Guides',
    ...topics.sort(byNewest).map((g) => `- [${g.title}](${guideUrl(g)})`),
    '',
  ];
  return lines.join('\n');
}

// ---------------------------------------------------------------------------------------------

for (const lang of LANGS) {
  write(`${lang}/index.html`, homePage(lang));
  write(`${lang}/guides/index.html`, guidesIndex(lang));
}
const live = new Set();
for (const g of topics) {
  g.title ||= guideTitle(g.lang, g.intent, g.tool);
  write(`${g.lang}/guides/${g.slug}.html`, guidePage(g));
  live.add(`${g.lang}/guides/${g.slug}.html`);
}
// a guide taken out of topics.json is taken off the site too
for (const lang of LANGS) {
  const dir = path.join(root, lang, 'guides');
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    if (f !== 'index.html' && f.endsWith('.html') && !live.has(`${lang}/guides/${f}`)) fs.rmSync(path.join(dir, f));
  }
}
write('index.html', chooser());
write('sitemap.xml', sitemap());
write(
  'robots.txt',
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
);
write('llms.txt', llms());
write(
  'site.webmanifest',
  JSON.stringify(
    { name: BRAND, short_name: BRAND, start_url: '/', display: 'standalone', background_color: '#1C1C24', theme_color: '#1C1C24', icons: [{ src: '/assets/icon.png', sizes: '1024x1024', type: 'image/png' }] },
    null,
    2,
  ),
);
console.log(`Built ${LANGS.length} home pages, ${topics.length} guides, sitemap with ${topics.length + LANGS.length * 2 + 2} URLs.`);
