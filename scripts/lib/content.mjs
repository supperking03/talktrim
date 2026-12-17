// What the site says, in each language: the guide topics the bot can write about (intent ×
// tool), how a guide reads, and the slugs. Shared by the bot (to classify search suggestions)
// and the builder (to render the pages). Nothing here is invented about other apps: the
// "by hand" steps are the split / delete / close-the-gap workflow every editor has.

export const SITE = 'https://talk-trim.com';
export const BRAND = 'TalkTrim';
/** The app's App Store id; the link without a country opens each visitor's own store. */
export const APP_STORE_ID = '6847702633';
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
/** English leads (the x-default and the root), then the other markets. */
export const LANGS = ['en', 'es', 'vi'];
export const LOCALE = { en: 'en_US', es: 'es_ES', vi: 'vi_VN' };
export const HREFLANG = { en: 'en', es: 'es', vi: 'vi-VN' };
export const LANG_NAME = { en: 'English', es: 'Español', vi: 'Tiếng Việt' };

/** What a search is about. `match` runs on the lowercased, accent-stripped suggestion. */
export const INTENTS = {
  filler: {
    match: /\b(filler|um+s?|uh+s?|ums and uhs|erm|ah+s?|like words|muletillas?|palabras de relleno|eh+|mmm+|tu dem|tieng a|tieng u|tu thua|a u|u a)\b/,
  },
  silence: {
    match: /\b(silence|silent|pause|pauses|dead air|quiet parts|gaps?|silencios?|pausas?|espacios en blanco|khoang lang|im lang|doan lang|cat lang|khoang trong)\b/,
  },
  stumble: {
    match: /\b(mistakes?|stutter|stumble|repeated words?|bad takes?|retakes?|false starts?|errores|equivocaciones|tartamudeo|palabras repetidas|noi vap|noi lap|vap|lap tu|noi sai|cat loi)\b/,
  },
  jumpcut: { match: /\b(jump ?cuts?|auto ?cut|autocut|cortes? rapidos?|cat nhanh|jumpcut)\b/ },
  captions: { match: /\b(captions?|subtitles?|subs|subtitulos?|phu de|chu chay|sub)\b/ },
  audio: {
    match: /\b(background noise|noise|echo|reverb|voice clarity|clean audio|enhance (?:voice|audio)|ruido de fondo|ruido|eco|mejorar (?:el )?audio|tap am|on nen|tieng vang|loc am|khu on|lam ro giong)\b/,
  },
  talking: {
    match: /\b(talking head|talking video|talking-head|vlog|video hablando|cabeza parlante|video noi|quay noi|video talking)\b/,
  },
};

/** Where or how: an editor, a platform, or a constraint ("free", "online"). */
export const TOOLS = {
  capcut: { match: /\bcap ?cut\b/, en: 'in CapCut', es: 'en CapCut', vi: 'trên CapCut', name: 'CapCut' },
  premiere: { match: /\bpremiere\b/, en: 'in Premiere Pro', es: 'en Premiere Pro', vi: 'trong Premiere Pro', name: 'Premiere Pro' },
  finalcut: { match: /\bfinal cut\b/, en: 'in Final Cut Pro', es: 'en Final Cut Pro', vi: 'trong Final Cut Pro', name: 'Final Cut Pro' },
  davinci: { match: /\b(davinci|resolve)\b/, en: 'in DaVinci Resolve', es: 'en DaVinci Resolve', vi: 'trong DaVinci Resolve', name: 'DaVinci Resolve' },
  imovie: { match: /\bimovie\b/, en: 'in iMovie', es: 'en iMovie', vi: 'trên iMovie', name: 'iMovie' },
  descript: { match: /\bdescript\b/, en: 'in Descript', es: 'en Descript', vi: 'trong Descript', name: 'Descript' },
  tiktok: { match: /\btik ?tok\b/, en: 'for TikTok', es: 'para TikTok', vi: 'đăng TikTok', name: 'TikTok' },
  reels: { match: /\b(reels?|instagram)\b/, en: 'for Instagram Reels', es: 'para Instagram Reels', vi: 'đăng Instagram Reels', name: 'Instagram' },
  shorts: { match: /\bshorts\b/, en: 'for YouTube Shorts', es: 'para YouTube Shorts', vi: 'đăng YouTube Shorts', name: 'YouTube Shorts' },
  youtube: { match: /\byoutube\b/, en: 'for YouTube', es: 'para YouTube', vi: 'đăng YouTube', name: 'YouTube' },
  podcast: { match: /\bpodcasts?\b/, en: 'for podcasts', es: 'para pódcast', vi: 'khi làm podcast', name: 'podcast' },
  zoom: { match: /\bzoom\b/, en: 'from Zoom recordings', es: 'de grabaciones de Zoom', vi: 'từ bản ghi Zoom', name: 'Zoom' },
  iphone: { match: /\b(iphone|ios|ipad)\b/, en: 'on iPhone', es: 'en iPhone', vi: 'trên iPhone', name: 'iPhone' },
  ai: { match: /\b(ai|a\.i\.|automatic(?:ally)?|auto|ia|automaticamente|automatico|tu dong)\b/, en: 'with AI', es: 'con IA', vi: 'bằng AI', name: 'AI' },
  free: { match: /\b(free|gratis|mien phi)\b/, en: 'for free', es: 'gratis', vi: 'miễn phí', name: 'free' },
  online: { match: /\bonline\b/, en: 'without uploading', es: 'sin subir el video', vi: 'không cần tải lên mạng', name: 'online' },
};

/** Searches the app can't honestly answer: skipped by the bot. */
export const SKIP = /\b(android|windows|pc|chromebook|linux|crack|apk|mod|download free full|torrent|song|lyrics|game)\b/;

export function plain(s) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9.\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function slugify(s) {
  return plain(s).replace(/[.\s]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
}

export function classify(query) {
  const p = plain(query);
  if (SKIP.test(p)) return null;
  const intent = Object.keys(INTENTS).find((k) => INTENTS[k].match.test(p));
  if (!intent) return null;
  // the most specific tool wins: an editor before a platform before a constraint
  const tool = Object.keys(TOOLS).find((k) => TOOLS[k].match.test(p)) ?? null;
  return { intent, tool };
}

// ---------------------------------------------------------------------------------------------
// Guide copy

const T = {
  en: {
    title: {
      filler: 'How to Remove Filler Words (Um, Uh) from a Video',
      silence: 'How to Cut Silences and Long Pauses from a Video',
      stumble: 'How to Remove Mistakes and Repeated Words from a Video',
      jumpcut: 'How to Make Jump Cuts in a Talking Video',
      captions: 'How to Add Word-by-Word Captions to a Talking Video',
      audio: 'How to Remove Background Noise and Echo from a Video',
      talking: 'How to Edit a Talking Head Video Fast',
    },
    what: {
      filler: '“um”, “uh”, “erm” and the other sounds we make while we think',
      silence: 'the silences and long pauses between sentences',
      stumble: 'false starts, stutters and words said twice',
      jumpcut: 'the dead moments between your sentences, cut so the talk runs on',
      captions: 'captions that follow every word you say',
      audio: 'background noise, room echo and uneven volume',
      talking: 'the ums, the pauses and the stumbles in a talking video',
    },
    why: {
      filler:
        'Filler words are normal when we talk, but on video they add up. A one-minute clip can carry ten or more of them, and each one makes the speaker sound less sure and the video feel slower. Viewers on short-video apps decide in seconds whether to keep watching.',
      silence:
        'Pauses that feel natural in a conversation feel long on screen. Every second of quiet is a moment for the viewer to swipe away, and long gaps make even a strong message feel slow.',
      stumble:
        'Almost nobody gets a take perfect. A restarted sentence or a word said twice is easy to miss while recording and hard to unhear when watching. Cutting them makes you sound prepared without re-recording.',
      jumpcut:
        'Jump cuts are the classic talking-head edit: the gaps and fumbles between sentences are removed so the video moves at the pace of the ideas, not the pace of the recording.',
      captions:
        'Most short videos are watched with the sound off at first. Captions that light up word by word keep viewers reading, and they make your video accessible to people who can’t hear it.',
      audio:
        'People forgive average picture quality much more easily than bad sound. Hum, traffic, fans and the echo of a bare room make a video tiring to listen to, even when the content is good.',
      talking:
        'A talking video is mostly about pace: the ums, the long pauses and the restarted sentences are what make a raw recording feel raw. Removing them is most of the edit.',
    },
    bullets: {
      filler: ['They make the speaker sound less confident.', 'They slow the video down.', 'They are the first thing viewers notice on a re-watch.'],
      silence: ['Quiet moments give viewers time to swipe.', 'Tight pacing holds attention on short videos.', 'A natural pause still helps: keep a short breath, cut the dead air.'],
      stumble: ['No need to record the whole take again.', 'You keep the energy of the first take.', 'The message comes across as planned and clear.'],
      jumpcut: ['Faster pace, more watch time.', 'The speaker looks sharp and prepared.', 'It works for vlogs, tutorials, reviews and podcasts clips.'],
      captions: ['Viewers follow the video with the sound off.', 'Key words stand out on screen.', 'More people can understand the video.'],
      audio: ['Clear speech keeps people listening.', 'Even volume means nobody reaches for the volume button.', 'A clean voice sounds more professional.'],
      talking: ['Tighter pace, higher watch time.', 'You sound more confident.', 'Editing stops being the slow part of posting.'],
    },
    byHand: (tool) => `Doing it by hand${tool ? ` ${tool}` : ''}`,
    handSteps: {
      filler: [
        'Play the clip and stop at each “um” or “uh”. Zooming the timeline into the audio waveform helps you see where the sound starts and ends.',
        'Split the clip right before and right after the filler sound.',
        'Delete the small piece and close the gap so the next word follows on.',
        'Play the join back. If a word is clipped, move the cut a few frames.',
      ],
      silence: [
        'Look at the audio waveform: silences show as flat stretches between the louder speech.',
        'Split at the start and end of each long pause, leaving a short breath on each side.',
        'Delete the quiet piece and close the gap.',
        'Watch the result once more and put back any pause that was there on purpose.',
      ],
      stumble: [
        'Watch the take and note each place you restarted a sentence or repeated a word.',
        'Keep the last, clean version of the sentence and split around the first try.',
        'Delete the stumble and close the gap.',
        'Check the join: the sentence should read as if you said it once.',
      ],
      jumpcut: [
        'Find the gaps, fillers and fumbles between your sentences.',
        'Split around each one and delete it.',
        'Close every gap so the clips sit back to back.',
        'Smooth any jumpy cut, for example with a short cross-dissolve or a slight zoom.',
      ],
      captions: [
        'Get a transcript of the video, typed or generated.',
        'Split it into short lines and time each line to the speech.',
        'Style the text so it is readable on a phone screen.',
        'Re-check the timing after every edit to the video.',
      ],
      audio: [
        'Find a few seconds where only the background noise is heard.',
        'Use a noise reduction or de-noise effect and set it from that piece.',
        'Add a de-reverb or EQ for the echo, and a compressor or loudness tool for even volume.',
        'Listen on earphones: too much clean-up makes the voice sound robotic.',
      ],
      talking: [
        'Cut the long pauses at the start, the end and between sentences.',
        'Remove the ums, uhs and false starts one by one.',
        'Clean up the sound if the room was noisy or echoey.',
        'Add captions so the video works with the sound off.',
      ],
    },
    handNote: (tool) =>
      `This works in every video editor${tool ? `, ${tool} included` : ''}, but it is slow: you have to find each moment by ear and cut it by hand, and every edit can shift what comes after it. Editors also add their own automatic tools over time, so check what your version offers.`,
    oneTap: 'The one-tap way with TalkTrim',
    oneTapIntro: {
      filler: 'TalkTrim hears the filler sounds in your speech, strikes them in the transcript and cuts them for you. It works on the iPhone, with the video never leaving your phone.',
      silence: 'TalkTrim finds every silence and shortens it to a natural pause, so the talk runs on without sounding breathless. It works on the iPhone, with the video never leaving your phone.',
      stumble: 'TalkTrim listens for false starts and repeated words and keeps the clean take. It works on the iPhone, with the video never leaving your phone.',
      jumpcut: 'TalkTrim makes the jump cuts for you: it removes the pauses, ums and stumbles in one tap, and can soften each cut with a short dissolve. It works on the iPhone, with the video never leaving your phone.',
      captions: 'TalkTrim writes word-by-word captions from your speech, in your style, and keeps them in sync with every cut. It works on the iPhone, with the video never leaving your phone.',
      audio: 'TalkTrim cleans the sound in the same pass: noise and echo removed, a clearer voice and even volume. It works on the iPhone, with the video never leaving your phone.',
      talking: 'TalkTrim does the whole first edit in one tap: silences, ums and stumbles cut, sound cleaned, captions ready. It works on the iPhone, with the video never leaving your phone.',
    },
    steps: [
      ['Pick your video', 'Open TalkTrim and choose a talking video from your photos.'],
      ['Tap Create', 'Leave on what you want cut: pauses, ums and stumbles, studio sound, smooth cuts.'],
      ['Check the transcript', 'Every cut is struck through in the text. Tap a word to bring it back.'],
      ['Export', 'Save the edited video and post it anywhere.'],
    ],
    tipsTitle: 'Tips for a natural result',
    tips: {
      filler: ['Keep a short breath where the filler was, so sentences don’t crash into each other.', 'Some fillers carry meaning (“um… no”): put those back.', 'Record with a quiet room: it makes the ums easier to find.', 'Watch the edit once at normal speed before posting.'],
      silence: ['Don’t remove every pause: a short one after a key point helps it land.', 'Cut the dead air at the very start and end first.', 'Keep pauses even across the video so the rhythm feels natural.', 'Check that no word lost its first or last sound.'],
      stumble: ['Say the whole sentence again when you trip: a clean retake is easy to keep.', 'Leave a short pause before a retake so the cut has room.', 'Keep the version with the best energy, not only the last one.', 'Read the transcript: repeats are easier to see in text.'],
      jumpcut: ['Frame yourself a little wider: a slight zoom on cuts then looks intentional.', 'Keep your head position steady between takes.', 'A short dissolve hides small jumps in posture.', 'Don’t cut mid-word: cut in the quiet between words.'],
      captions: ['Short lines of a few words read best on a phone.', 'Highlight the word being spoken.', 'Keep captions clear of the app buttons at the bottom of the screen.', 'Fix names and brand words once in the transcript.'],
      audio: ['Record close to the mic: it beats any clean-up.', 'Soft furnishings cut echo more than any effect.', 'Clean the sound before you set the final volume.', 'Compare before and after on earphones.'],
      talking: ['Plan three key points before recording.', 'Record in one take and let the edit fix the stumbles.', 'Light your face from the front, near a window.', 'Add captions: most viewers start with the sound off.'],
    },
    fitTitle: 'When TalkTrim fits best',
    fit: 'TalkTrim is made for talking videos: vlogs, tutorials, product reviews, course lessons, podcast clips and anything filmed to camera. It hears 99 languages, does the edit on your iPhone without uploading the video, and every cut stays editable in the transcript.',
    faqTitle: 'Frequently asked questions',
    faq: (topic, toolName) => {
      const q = [
        [`Can I ${T.en.what[topic.intent].startsWith('captions') ? 'add' : 'remove'} ${T.en.what[topic.intent]} automatically?`, `Yes. TalkTrim does it in one tap on the iPhone, and shows every change in the transcript so you can undo any of them.`],
        ['Is my video uploaded?', 'No. TalkTrim does the work on your iPhone; the video is never uploaded.'],
        ['Which languages does it hear?', 'The speech model hears 99 languages, with filler words tuned for English and Spanish and the shared “uh / um / hmm” sounds in the others.'],
      ];
      if (toolName && !['AI', 'free', 'online', 'iPhone'].includes(toolName)) {
        q.push([`Do I still need ${toolName}?`, `You can keep using ${toolName} for the rest of your edit. Export the trimmed video from TalkTrim first, then bring it in.`]);
      }
      return q;
    },
    cta: 'Cut the ums. Keep the story.',
    ctaText: 'TalkTrim cuts the pauses, filler words and stumbles from your talking videos in one tap, right on your iPhone.',
    related: 'Related guides',
    readGuide: 'Read guide',
    updated: 'Updated',
    desc: (title) => `${title}: the quick way and the manual way, with tips for a natural result. TalkTrim cuts ums, pauses and stumbles in one tap on iPhone.`,
    quick: (topic, toolPhrase) =>
      `To remove ${T.en.what[topic.intent]}${toolPhrase ? ` ${toolPhrase}` : ''}, you can cut each moment by hand on the timeline, or let an app find them for you. TalkTrim does it in one tap on the iPhone and shows every cut in the transcript, so you can undo any of them.`,
  },
  vi: {
    title: {
      filler: 'Cách xoá tiếng “ừm, à” (từ đệm) khỏi video',
      silence: 'Cách cắt khoảng lặng và đoạn ngập ngừng trong video',
      stumble: 'Cách cắt chỗ nói vấp, nói lặp trong video',
      jumpcut: 'Cách làm jump cut cho video nói chuyện',
      captions: 'Cách thêm phụ đề chạy theo từng chữ cho video',
      audio: 'Cách lọc tạp âm và tiếng vang trong video',
      talking: 'Cách edit video nói chuyện (talking head) thật nhanh',
    },
    what: {
      filler: 'tiếng “ừm”, “à”, “ờ” và những tiếng đệm khi đang nghĩ',
      silence: 'khoảng lặng và những đoạn ngập ngừng giữa các câu',
      stumble: 'chỗ nói vấp, nói lại từ đầu và từ bị lặp',
      jumpcut: 'những khoảng chết giữa các câu, để lời nói chạy liền mạch',
      captions: 'phụ đề chạy theo từng chữ bạn nói',
      audio: 'tạp âm, tiếng vang phòng và âm lượng lúc to lúc nhỏ',
      talking: 'tiếng ừm à, khoảng lặng và chỗ nói vấp trong video nói chuyện',
    },
    why: {
      filler:
        'Nói “ừm, à” là chuyện bình thường, nhưng lên video thì cộng lại rất nhiều. Một clip một phút có thể có cả chục tiếng đệm, mỗi tiếng làm người nói kém tự tin hơn và video chậm hơn. Trên TikTok hay Reels, người xem quyết định lướt hay không chỉ trong vài giây.',
      silence:
        'Khoảng nghỉ nghe tự nhiên khi nói chuyện lại thấy dài khi lên màn hình. Mỗi giây im lặng là một giây người xem có thể lướt đi, và những đoạn ngập ngừng dài làm nội dung hay cũng thành chậm.',
      stumble:
        'Hầu như không ai quay một lần là chuẩn. Câu nói lại từ đầu hay từ bị lặp thì lúc quay khó để ý, nhưng lúc xem lại rất dễ nghe ra. Cắt chúng đi giúp bạn nghe như đã chuẩn bị kỹ mà không phải quay lại.',
      jumpcut:
        'Jump cut là kiểu dựng kinh điển của video nói chuyện: bỏ hết khoảng trống và chỗ lúng túng giữa các câu, để video chạy theo nhịp ý tưởng chứ không theo nhịp lúc quay.',
      captions:
        'Phần lớn video ngắn được xem khi tắt tiếng lúc đầu. Phụ đề sáng lên theo từng chữ giữ người xem đọc tiếp, và giúp cả những người không nghe được hiểu video.',
      audio:
        'Người xem dễ bỏ qua hình chưa đẹp hơn nhiều so với tiếng xấu. Tiếng ù, tiếng xe, tiếng quạt và tiếng vang của phòng trống làm video nghe mệt, dù nội dung hay.',
      talking:
        'Video nói chuyện chủ yếu là nhịp: tiếng ừm à, khoảng lặng dài và câu nói lại là thứ làm bản quay thô trông thô. Cắt chúng đi là gần xong phần dựng.',
    },
    bullets: {
      filler: ['Người nói nghe kém tự tin.', 'Video chậm hẳn đi.', 'Là thứ người xem để ý đầu tiên khi xem lại.'],
      silence: ['Khoảng lặng cho người xem thời gian lướt đi.', 'Nhịp gọn giữ chân người xem video ngắn.', 'Vẫn nên giữ một hơi thở ngắn, chỉ cắt phần chết.'],
      stumble: ['Không cần quay lại cả đoạn.', 'Giữ được năng lượng của lần quay đầu.', 'Thông điệp rõ ràng, như đã soạn trước.'],
      jumpcut: ['Nhịp nhanh hơn, người xem ở lại lâu hơn.', 'Người nói trông gọn gàng, chuyên nghiệp.', 'Hợp cho vlog, hướng dẫn, review và clip podcast.'],
      captions: ['Người xem theo được video khi tắt tiếng.', 'Từ khoá nổi bật trên màn hình.', 'Nhiều người hiểu video hơn.'],
      audio: ['Giọng rõ giữ người xem nghe tiếp.', 'Âm lượng đều, không ai phải chỉnh tiếng.', 'Giọng sạch nghe chuyên nghiệp hơn.'],
      talking: ['Nhịp gọn, thời gian xem cao hơn.', 'Bạn nghe tự tin hơn.', 'Khâu dựng không còn là phần tốn thời gian nhất.'],
    },
    byHand: (tool) => `Làm thủ công${tool ? ` ${tool}` : ''}`,
    handSteps: {
      filler: [
        'Phát clip và dừng ở mỗi tiếng “ừm”, “à”. Phóng to dạng sóng âm thanh trên timeline sẽ dễ thấy tiếng bắt đầu và kết thúc ở đâu.',
        'Cắt (split) ngay trước và ngay sau tiếng đệm.',
        'Xoá đoạn nhỏ đó và kéo liền khoảng trống để chữ sau nối vào.',
        'Nghe lại chỗ nối. Nếu một chữ bị lẹm, dời điểm cắt vài khung hình.',
      ],
      silence: [
        'Nhìn dạng sóng âm thanh: khoảng lặng là những đoạn phẳng giữa phần nói.',
        'Cắt ở đầu và cuối mỗi khoảng lặng dài, chừa một hơi thở ngắn mỗi bên.',
        'Xoá đoạn im lặng và kéo liền khoảng trống.',
        'Xem lại một lượt và trả lại những khoảng nghỉ cố ý.',
      ],
      stumble: [
        'Xem lại và đánh dấu mỗi chỗ bạn nói lại câu hoặc lặp từ.',
        'Giữ lần nói sạch nhất, cắt quanh lần nói vấp.',
        'Xoá chỗ vấp và kéo liền khoảng trống.',
        'Nghe lại chỗ nối: câu phải nghe như nói một mạch.',
      ],
      jumpcut: [
        'Tìm khoảng trống, tiếng đệm và chỗ lúng túng giữa các câu.',
        'Cắt quanh từng chỗ và xoá đi.',
        'Kéo liền mọi khoảng trống để các đoạn nối sát nhau.',
        'Làm mềm chỗ cắt bị giật, ví dụ bằng hiệu ứng mờ chuyển ngắn hoặc phóng nhẹ.',
      ],
      captions: [
        'Lấy bản chép lời của video, gõ tay hoặc tạo tự động.',
        'Chia thành dòng ngắn và canh thời gian từng dòng theo lời nói.',
        'Chỉnh kiểu chữ cho dễ đọc trên điện thoại.',
        'Canh lại thời gian sau mỗi lần sửa video.',
      ],
      audio: [
        'Tìm vài giây chỉ có tiếng nền.',
        'Dùng hiệu ứng giảm ồn (noise reduction) và lấy mẫu từ đoạn đó.',
        'Thêm de-reverb hoặc EQ cho tiếng vang, và compressor hoặc chuẩn hoá âm lượng cho tiếng đều.',
        'Nghe bằng tai nghe: lọc quá tay giọng sẽ nghe như robot.',
      ],
      talking: [
        'Cắt khoảng lặng dài ở đầu, cuối và giữa các câu.',
        'Xoá từng tiếng ừm, à và chỗ nói lại.',
        'Lọc âm nếu phòng ồn hay vang.',
        'Thêm phụ đề để video xem được khi tắt tiếng.',
      ],
    },
    handNote: (tool) =>
      `Cách này làm được trên mọi app dựng video${tool ? `, kể cả ${tool}` : ''}, nhưng rất lâu: phải nghe để tìm từng chỗ rồi cắt tay, mà mỗi lần sửa có thể làm lệch phần phía sau. Các app dựng cũng hay thêm công cụ tự động theo thời gian, nên hãy xem bản bạn đang dùng có gì.`,
    oneTap: 'Cách 1 chạm với TalkTrim',
    oneTapIntro: {
      filler: 'TalkTrim nghe ra những tiếng đệm trong lời nói, gạch chúng trong bản chép lời và cắt giúp bạn. Mọi thứ chạy trên iPhone, video không rời khỏi máy.',
      silence: 'TalkTrim tìm mọi khoảng lặng và rút về độ dài một nhịp nghỉ tự nhiên, để lời nói liền mạch mà không hụt hơi. Mọi thứ chạy trên iPhone, video không rời khỏi máy.',
      stumble: 'TalkTrim nghe ra chỗ nói lại và từ bị lặp, giữ lại lần nói sạch. Mọi thứ chạy trên iPhone, video không rời khỏi máy.',
      jumpcut: 'TalkTrim làm jump cut giúp bạn: cắt khoảng lặng, tiếng ừm à và chỗ vấp trong 1 chạm, và có thể làm mềm mỗi chỗ cắt bằng hiệu ứng mờ chuyển ngắn. Mọi thứ chạy trên iPhone, video không rời khỏi máy.',
      captions: 'TalkTrim tạo phụ đề theo từng chữ từ lời nói, theo kiểu bạn chọn, và luôn khớp sau mỗi chỗ cắt. Mọi thứ chạy trên iPhone, video không rời khỏi máy.',
      audio: 'TalkTrim lọc âm ngay trong cùng một lượt: bỏ tạp âm và tiếng vang, giọng rõ hơn, âm lượng đều. Mọi thứ chạy trên iPhone, video không rời khỏi máy.',
      talking: 'TalkTrim làm xong bản dựng đầu tiên trong 1 chạm: cắt khoảng lặng, tiếng ừm à và chỗ vấp, lọc âm, có sẵn phụ đề. Mọi thứ chạy trên iPhone, video không rời khỏi máy.',
    },
    steps: [
      ['Chọn video', 'Mở TalkTrim và chọn một video nói chuyện trong thư viện ảnh.'],
      ['Bấm Tạo', 'Bật những gì muốn cắt: khoảng lặng, tiếng ừm à và chỗ vấp, âm thanh studio, mượt chỗ cắt.'],
      ['Xem bản chép lời', 'Mỗi chỗ cắt được gạch trong chữ. Chạm một chữ để lấy lại.'],
      ['Xuất video', 'Lưu video đã dựng và đăng ở bất cứ đâu.'],
    ],
    tipsTitle: 'Mẹo để video tự nhiên',
    tips: {
      filler: ['Chừa một hơi thở ngắn chỗ tiếng đệm, để các câu không dính vào nhau.', 'Có tiếng đệm mang ý (“ừm… không”): giữ lại những chỗ đó.', 'Quay ở phòng yên tĩnh: tiếng ừm à dễ nhận ra hơn.', 'Xem lại một lượt ở tốc độ thường trước khi đăng.'],
      silence: ['Đừng cắt hết mọi khoảng nghỉ: một nhịp ngắn sau ý chính giúp người xem thấm.', 'Cắt phần chết ở đầu và cuối video trước.', 'Giữ các khoảng nghỉ đều nhau để nhịp tự nhiên.', 'Kiểm tra không chữ nào bị mất âm đầu hay âm cuối.'],
      stumble: ['Khi vấp, nói lại cả câu: lần nói lại trọn câu rất dễ giữ.', 'Ngừng một chút trước khi nói lại để có chỗ cắt.', 'Giữ lần nói có năng lượng tốt nhất, không chỉ lần cuối.', 'Đọc bản chép lời: chỗ lặp nhìn bằng chữ dễ thấy hơn.'],
      jumpcut: ['Quay khung rộng một chút: phóng nhẹ ở chỗ cắt trông có chủ ý.', 'Giữ vị trí đầu ổn định giữa các câu.', 'Hiệu ứng mờ chuyển ngắn che được những thay đổi tư thế nhỏ.', 'Đừng cắt giữa chữ: cắt ở khoảng lặng giữa hai chữ.'],
      captions: ['Dòng ngắn vài chữ dễ đọc nhất trên điện thoại.', 'Làm nổi chữ đang được nói.', 'Đặt phụ đề tránh các nút của app ở cuối màn hình.', 'Sửa tên riêng, tên thương hiệu một lần trong bản chép lời.'],
      audio: ['Để mic gần miệng: hơn mọi bộ lọc.', 'Rèm, thảm, gối giảm vang tốt hơn mọi hiệu ứng.', 'Lọc âm trước, chỉnh âm lượng cuối cùng sau.', 'So sánh trước và sau bằng tai nghe.'],
      talking: ['Lên trước ba ý chính trước khi quay.', 'Quay một mạch, để khâu dựng sửa chỗ vấp.', 'Chiếu sáng mặt từ phía trước, gần cửa sổ.', 'Thêm phụ đề: phần lớn người xem bắt đầu khi tắt tiếng.'],
    },
    fitTitle: 'Khi nào TalkTrim hợp nhất',
    fit: 'TalkTrim làm cho video nói chuyện: vlog, hướng dẫn, review sản phẩm, bài giảng, clip podcast và mọi video nói trước camera. App nghe được 99 ngôn ngữ, dựng ngay trên iPhone không cần tải video lên mạng, và mọi chỗ cắt đều sửa lại được trong bản chép lời.',
    faqTitle: 'Câu hỏi thường gặp',
    faq: (topic, toolName) => {
      const q = [
        [`Có cách nào xử lý ${T.vi.what[topic.intent]} tự động không?`, 'Có. TalkTrim làm trong 1 chạm trên iPhone và hiện mọi thay đổi trong bản chép lời để bạn hoàn tác bất kỳ chỗ nào.'],
        ['Video có bị tải lên mạng không?', 'Không. TalkTrim xử lý ngay trên iPhone; video không bao giờ được tải lên.'],
        ['App nghe được những ngôn ngữ nào?', 'Mô hình giọng nói nghe được 99 ngôn ngữ, có tiếng Việt; từ đệm được tinh chỉnh riêng cho tiếng Anh và tiếng Tây Ban Nha, các ngôn ngữ khác dùng chung các tiếng “ừm, à, ờ”.'],
      ];
      if (toolName && !['AI', 'free', 'online', 'iPhone'].includes(toolName)) {
        q.push([`Vẫn cần dùng ${toolName} chứ?`, `Bạn vẫn dùng ${toolName} cho phần dựng còn lại. Xuất video đã cắt từ TalkTrim trước, rồi đưa vào ${toolName}.`]);
      }
      return q;
    },
    cta: 'Cắt tiếng ừm à. Giữ câu chuyện.',
    ctaText: 'TalkTrim cắt khoảng lặng, tiếng đệm và chỗ nói vấp khỏi video nói chuyện trong 1 chạm, ngay trên iPhone.',
    related: 'Bài liên quan',
    readGuide: 'Đọc bài',
    updated: 'Cập nhật',
    desc: (title) => `${title}: cách nhanh và cách thủ công, kèm mẹo để video tự nhiên. TalkTrim cắt tiếng ừm à, khoảng lặng và chỗ vấp trong 1 chạm trên iPhone.`,
    quick: (topic, toolPhrase) =>
      `Để xử lý ${T.vi.what[topic.intent]}${toolPhrase ? ` ${toolPhrase}` : ''}, bạn có thể cắt tay từng chỗ trên timeline, hoặc để app tự tìm. TalkTrim làm trong 1 chạm trên iPhone và hiện mọi chỗ cắt trong bản chép lời, để bạn hoàn tác chỗ nào cũng được.`,
  },
  es: {
    title: {
      filler: 'Cómo quitar las muletillas (eh, este, mmm) de un video',
      silence: 'Cómo cortar los silencios y las pausas largas de un video',
      stumble: 'Cómo quitar errores y palabras repetidas de un video',
      jumpcut: 'Cómo hacer jump cuts en un video hablando a cámara',
      captions: 'Cómo poner subtítulos palabra por palabra a un video hablado',
      audio: 'Cómo quitar el ruido de fondo y el eco de un video',
      talking: 'Cómo editar rápido un video hablando a cámara',
    },
    what: {
      filler: 'las muletillas como “eh”, “este” o “mmm” que decimos mientras pensamos',
      silence: 'los silencios y las pausas largas entre frases',
      stumble: 'los arranques en falso, los tartamudeos y las palabras dichas dos veces',
      jumpcut: 'los momentos muertos entre frases, para que la charla fluya',
      captions: 'subtítulos que siguen cada palabra que dices',
      audio: 'el ruido de fondo, el eco de la sala y el volumen desigual',
      talking: 'las muletillas, las pausas y los tropiezos de un video hablado',
    },
    why: {
      filler:
        'Las muletillas son normales al hablar, pero en video se acumulan. Un clip de un minuto puede tener diez o más, y cada una hace que suenes menos seguro y que el video se sienta más lento. En TikTok o Reels, la gente decide en segundos si sigue mirando.',
      silence:
        'Las pausas que suenan naturales en una conversación se sienten largas en pantalla. Cada segundo de silencio es un momento para deslizar al siguiente video, y los huecos largos hacen lento hasta un buen mensaje.',
      stumble:
        'Casi nadie graba una toma perfecta. Una frase empezada de nuevo o una palabra repetida pasa desapercibida al grabar, pero se nota al ver el video. Quitarlas te hace sonar preparado sin volver a grabar.',
      jumpcut:
        'El jump cut es la edición clásica de los videos hablados: se quitan los huecos y los titubeos entre frases para que el video avance al ritmo de las ideas, no al de la grabación.',
      captions:
        'La mayoría de los videos cortos se ven al principio sin sonido. Los subtítulos que se iluminan palabra por palabra mantienen a la gente leyendo y hacen tu video accesible para quien no puede oírlo.',
      audio:
        'La gente perdona una imagen normalita mucho antes que un mal sonido. El zumbido, el tráfico, el ventilador y el eco de una sala vacía cansan al oyente aunque el contenido sea bueno.',
      talking:
        'Un video hablado depende sobre todo del ritmo: las muletillas, las pausas largas y las frases repetidas son lo que hace que una grabación se vea en bruto. Quitarlas es casi toda la edición.',
    },
    bullets: {
      filler: ['Hacen que suenes menos seguro.', 'Hacen el video más lento.', 'Es lo primero que se nota al volver a verlo.'],
      silence: ['Los silencios dan tiempo para deslizar.', 'Un ritmo ágil retiene la atención en videos cortos.', 'Una pausa natural ayuda: deja una respiración corta y quita el tiempo muerto.'],
      stumble: ['No hace falta grabar toda la toma otra vez.', 'Conservas la energía de la primera toma.', 'El mensaje llega claro, como si estuviera planeado.'],
      jumpcut: ['Más ritmo, más tiempo de visualización.', 'Te ves ágil y preparado.', 'Sirve para vlogs, tutoriales, reseñas y clips de pódcast.'],
      captions: ['Se puede seguir el video sin sonido.', 'Las palabras clave destacan en pantalla.', 'Más gente entiende el video.'],
      audio: ['Una voz clara hace que sigan escuchando.', 'Con el volumen parejo nadie toca el botón de volumen.', 'Una voz limpia suena más profesional.'],
      talking: ['Ritmo más ágil, más tiempo de visualización.', 'Suenas más seguro.', 'Editar deja de ser lo más lento de publicar.'],
    },
    byHand: (tool) => `Hacerlo a mano${tool ? ` ${tool}` : ''}`,
    handSteps: {
      filler: [
        'Reproduce el clip y para en cada “eh” o “mmm”. Ampliar la forma de onda del audio en la línea de tiempo ayuda a ver dónde empieza y acaba el sonido.',
        'Divide el clip justo antes y justo después de la muletilla.',
        'Borra ese trozo y cierra el hueco para que la palabra siguiente quede pegada.',
        'Escucha la unión. Si una palabra queda cortada, mueve el corte unos fotogramas.',
      ],
      silence: [
        'Mira la forma de onda: los silencios se ven como tramos planos entre la voz.',
        'Divide al inicio y al final de cada pausa larga, dejando una respiración corta a cada lado.',
        'Borra el trozo en silencio y cierra el hueco.',
        'Vuelve a verlo y recupera las pausas que eran intencionadas.',
      ],
      stumble: [
        'Mira la toma y anota cada sitio donde empezaste de nuevo una frase o repetiste una palabra.',
        'Quédate con la última versión limpia de la frase y divide alrededor del primer intento.',
        'Borra el tropiezo y cierra el hueco.',
        'Revisa la unión: la frase debe sonar como si la hubieras dicho una sola vez.',
      ],
      jumpcut: [
        'Busca los huecos, las muletillas y los titubeos entre frases.',
        'Divide alrededor de cada uno y bórralo.',
        'Cierra todos los huecos para que los clips queden seguidos.',
        'Suaviza los cortes bruscos, por ejemplo con un fundido corto o un ligero zoom.',
      ],
      captions: [
        'Consigue una transcripción del video, escrita a mano o generada.',
        'Divídela en líneas cortas y ajusta el tiempo de cada línea a la voz.',
        'Elige un estilo de texto legible en la pantalla del móvil.',
        'Vuelve a ajustar los tiempos después de cada cambio en el video.',
      ],
      audio: [
        'Busca unos segundos donde solo se oiga el ruido de fondo.',
        'Usa un efecto de reducción de ruido y ajústalo con ese trozo.',
        'Añade un de-reverb o un ecualizador para el eco, y un compresor o normalizador para el volumen.',
        'Escucha con auriculares: limpiar de más hace que la voz suene robótica.',
      ],
      talking: [
        'Corta las pausas largas al principio, al final y entre frases.',
        'Quita una a una las muletillas y los arranques en falso.',
        'Limpia el sonido si la sala tenía ruido o eco.',
        'Añade subtítulos para que el video funcione sin sonido.',
      ],
    },
    handNote: (tool) =>
      `Esto funciona en cualquier editor de video${tool ? `, incluido ${tool}` : ''}, pero es lento: hay que encontrar cada momento de oído y cortarlo a mano, y cada cambio puede mover lo que viene después. Los editores también añaden herramientas automáticas con el tiempo, así que revisa lo que ofrece tu versión.`,
    oneTap: 'La forma de un toque con TalkTrim',
    oneTapIntro: {
      filler: 'TalkTrim oye las muletillas de tu voz, las tacha en la transcripción y las corta por ti. Funciona en el iPhone y el video nunca sale de tu teléfono.',
      silence: 'TalkTrim encuentra cada silencio y lo acorta a una pausa natural, para que la charla fluya sin sonar acelerada. Funciona en el iPhone y el video nunca sale de tu teléfono.',
      stumble: 'TalkTrim detecta los arranques en falso y las palabras repetidas y se queda con la toma limpia. Funciona en el iPhone y el video nunca sale de tu teléfono.',
      jumpcut: 'TalkTrim hace los jump cuts por ti: quita pausas, muletillas y tropiezos con un toque, y puede suavizar cada corte con un fundido corto. Funciona en el iPhone y el video nunca sale de tu teléfono.',
      captions: 'TalkTrim escribe subtítulos palabra por palabra a partir de tu voz, con tu estilo, y los mantiene sincronizados con cada corte. Funciona en el iPhone y el video nunca sale de tu teléfono.',
      audio: 'TalkTrim limpia el sonido en la misma pasada: sin ruido ni eco, voz más clara y volumen parejo. Funciona en el iPhone y el video nunca sale de tu teléfono.',
      talking: 'TalkTrim hace la primera edición con un toque: silencios, muletillas y tropiezos cortados, sonido limpio y subtítulos listos. Funciona en el iPhone y el video nunca sale de tu teléfono.',
    },
    steps: [
      ['Elige tu video', 'Abre TalkTrim y elige un video hablado de tus fotos.'],
      ['Toca Crear', 'Deja activado lo que quieres cortar: pausas, muletillas y tropiezos, sonido de estudio, cortes suaves.'],
      ['Revisa la transcripción', 'Cada corte aparece tachado en el texto. Toca una palabra para recuperarla.'],
      ['Exporta', 'Guarda el video editado y publícalo donde quieras.'],
    ],
    tipsTitle: 'Consejos para un resultado natural',
    tips: {
      filler: ['Deja una respiración corta donde estaba la muletilla para que las frases no choquen.', 'Algunas muletillas aportan sentido (“eh… no”): recupéralas.', 'Graba en una sala silenciosa: así se detectan mejor.', 'Mira la edición una vez a velocidad normal antes de publicar.'],
      silence: ['No quites todas las pausas: una corta después de una idea clave ayuda a que cale.', 'Corta primero el tiempo muerto del principio y del final.', 'Mantén pausas parecidas en todo el video para un ritmo natural.', 'Comprueba que ninguna palabra pierda su primer o último sonido.'],
      stumble: ['Cuando te equivoques, repite la frase entera: una toma limpia es fácil de conservar.', 'Haz una pausa breve antes de repetir para dejar espacio al corte.', 'Quédate con la versión con más energía, no solo con la última.', 'Lee la transcripción: las repeticiones se ven mejor en texto.'],
      jumpcut: ['Encuádrate un poco más abierto: un ligero zoom en los cortes parece intencionado.', 'Mantén la posición de la cabeza estable entre tomas.', 'Un fundido corto disimula pequeños saltos de postura.', 'No cortes a mitad de palabra: corta en el silencio entre palabras.'],
      captions: ['Las líneas cortas de pocas palabras se leen mejor en el móvil.', 'Resalta la palabra que se está diciendo.', 'Aleja los subtítulos de los botones de la app en la parte de abajo.', 'Corrige nombres y marcas una sola vez en la transcripción.'],
      audio: ['Graba cerca del micrófono: es mejor que cualquier limpieza.', 'Cortinas, alfombras y cojines quitan más eco que cualquier efecto.', 'Limpia el sonido antes de fijar el volumen final.', 'Compara antes y después con auriculares.'],
      talking: ['Prepara tres ideas clave antes de grabar.', 'Graba de un tirón y deja que la edición arregle los tropiezos.', 'Ilumina tu cara de frente, cerca de una ventana.', 'Añade subtítulos: la mayoría empieza a ver sin sonido.'],
    },
    fitTitle: 'Cuándo encaja mejor TalkTrim',
    fit: 'TalkTrim está hecho para videos hablados: vlogs, tutoriales, reseñas de productos, clases, clips de pódcast y todo lo grabado a cámara. Entiende 99 idiomas, con las muletillas del español afinadas, edita en tu iPhone sin subir el video, y cada corte se puede deshacer en la transcripción.',
    faqTitle: 'Preguntas frecuentes',
    faq: (topic, toolName) => {
      const q = [
        [`¿Se pueden quitar ${T.es.what[topic.intent]} automáticamente?`, 'Sí. TalkTrim lo hace con un toque en el iPhone y muestra cada cambio en la transcripción para que puedas deshacer cualquiera.'],
        ['¿Se sube mi video?', 'No. TalkTrim trabaja en tu iPhone; el video nunca se sube.'],
        ['¿Qué idiomas entiende?', 'El modelo de voz entiende 99 idiomas, con las muletillas afinadas para el español y el inglés, y los sonidos comunes “eh / mmm” en los demás.'],
      ];
      if (toolName && !['AI', 'free', 'online', 'iPhone'].includes(toolName)) {
        q.push([`¿Sigo necesitando ${toolName}?`, `Puedes seguir usando ${toolName} para el resto de la edición. Exporta primero el video recortado desde TalkTrim y luego impórtalo.`]);
      }
      return q;
    },
    cta: 'Corta las muletillas. Quédate con la historia.',
    ctaText: 'TalkTrim corta las pausas, las muletillas y los tropiezos de tus videos hablados con un toque, en tu iPhone.',
    related: 'Guías relacionadas',
    readGuide: 'Leer guía',
    updated: 'Actualizado',
    desc: (title) => `${title}: la forma rápida y la manual, con consejos para un resultado natural. TalkTrim corta muletillas, pausas y tropiezos con un toque en iPhone.`,
    quick: (topic, toolPhrase) =>
      `Para quitar ${T.es.what[topic.intent]}${toolPhrase ? ` ${toolPhrase}` : ''}, puedes cortar cada momento a mano en la línea de tiempo o dejar que una app los encuentre. TalkTrim lo hace con un toque en el iPhone y muestra cada corte en la transcripción, para que puedas deshacer cualquiera.`,
  },
};

export const COPY = T;

/** The title of a guide: the intent's title, with where / how ("in CapCut", "for free"). */
export function guideTitle(lang, intent, tool) {
  const base = T[lang].title[intent];
  const phrase = tool ? TOOLS[tool][lang] : '';
  return phrase ? `${base} ${phrase}` : base;
}
