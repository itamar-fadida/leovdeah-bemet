/**
 * Single source of truth for all content on the page.
 * Edit values here to update the site — no need to touch components.
 */

export const yeshiva = {
  name: 'לעבדך באמת',
  fullName: 'ישיבה גבוהה "לעבדך באמת"',
  nameEn: "Yeshivat Le'Avdecha Be'Emet",
  location: 'ישוב נריה',
  region: 'גוש טלמונים',
  founded: 'אלול תשפ"ו',
  foundedISO: '2026-09', // for schema.org
  roshYeshiva: 'הרב שי הירש',
  phone: '052-8836373',
  phoneInternational: '+972528836373', // for tel: links and wa.me
  email: 'kolhatora@gmail.com',
  domain: 'https://leovdeah-bemet.vercel.app',
};

export const registrationUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLSdDJzNrF_4Q7zU3v5NcCtoGq7iI2CC0OkD3sBU4NxP_GPh2lg/viewform';

// Pre-filled WhatsApp message
export const whatsappMessage = encodeURIComponent(
  `שלום, ראיתי את האתר של ישיבת "לעבדך באמת" ואני מעוניין לקבל פרטים`
);

export const whatsappLink = `https://wa.me/${yeshiva.phoneInternational.replace('+', '')}?text=${whatsappMessage}`;
export const telLink = `tel:${yeshiva.phoneInternational}`;
export const emailLink = `mailto:${yeshiva.email}`;

// Hero section
export const hero = {
  eyebrow: 'פתיחה אלול תשפ"ו · מחזור מייסד',
  titleStart: 'ישיבה גבוהה',
  titleAccent: '"לעבדך באמת"',
  titleEnd: 'בא להכיר ישיבה - עם נשמה יתירה!',
  subtitle:
    'ישיבה גבוהה תורנית-לאומית בישוב נריה, לאור משנת מרן הראי"ה קוק זצ"ל. לבוגרי ישיבות תיכוניות ותורניות שמחפשים לימוד עמוק, בניין אמונה, וחיבור לכלל ישראל.',
  cardQuote:
    'לגדול בתורה בשמחה, להשקיע בבניין האמונה והמידות, ולמצוא את החלק שלך בתורה',
  cardQuoteCite: 'משימת הישיבה',
  badge: {
    title: 'גוש טלמונים',
    text: '20 דקות ממודיעין · 40 ממרכז',
  },
  trustLine: 'בברכת הרב יעקב שפירא שליט"א, ראש ישיבת מרכז הרב',
  backgroundImage: '/rabbi_shay2.jpg',
};

// "For whom" section
export const forWhom = {
  eyebrow: 'למי הישיבה',
  title: 'למי הישיבה מיועדת',
  lead: 'הישיבה מיועדת לבחורים יראי שמיים, אידיאליסטים, ובעלי צימאון רוחני. אם הזיהוי הזה מדבר אליך — אתה בדיוק מי שאנחנו מחפשים.',
  cards: [
    {
      icon: 'flame',
      title: 'ירא שמיים ואידיאליסט',
      body: 'אתה רוצה ללמוד תורה ברצינות ובעומק, ולא רק לסמן וי. הלימוד מבעיר אותך.',
    },
    {
      icon: 'flag',
      title: 'בוגר ישיבה תורנית או תיכונית',
      body: 'אתה רוצה לבנות את עצמך כתלמיד חכם המחובר לכלל ישראל, ולתהליך הגאולה.',
    },
    {
      icon: 'book',
      title: 'צמא לתורת ארץ ישראל',
      body: 'מחובר לתורת הגאולה ולפנימיות התורה ורוצה ללמוד אותן כראוי',
    },
  ],
};

// Video section
export const video = {
  eyebrow: 'דברי ראש הישיבה',
  title: 'שמע מהרב שי הירש',
  lead: '2 דקות שיסבירו לך למה הקמנו את הישיבה, מה ייחודי בה, ולמי היא מתאימה.',
  youtubeId: '4N49fpK7sHE',
};

// Pillars
export const pillars = {
  eyebrow: 'משנת הישיבה',
  title: 'מה מיוחד בישיבה?',
  lead: 'מה ייחודי בישיבה? איך נראה לימוד אמיתי לאור משנת הרב קוק? אלו הדגשים שיעצבו את שנת הלימוד שלך.',
  items: [
    { num: '1', title: 'אווירה משפחתית', body: 'יחס אישי, אווירה חמה ומשפחתית, שמחה בעבודת ה\' וחיבור לצדיקים. הישיבה היא בית — לא רק מקום לימוד.' },
    { num: '2', title: 'כל חלקי התורה', body: 'גמרא בעיון ובבקיאות, הלכה, אמונה, בניין הנפש, פנימיות התורה — שאיפה להקפת כל חלקי התורה יחד עם לימוד "במקום שלבו חפץ".' },
    { num: '3', title: 'בניין האישיות', body: 'עיסוק בתורת ה"אתחלתא דגאולה" ומשמעויות התקופה. בניין האישיות וכוחות הנפש לאור משנת הרב קוק.' },
    { num: '4', title: 'תורת האתחלתא דגאולה', body: 'לימוד משנתם של גדולי התורה שראו עין בעין בשוב ה\' ציון בדורנו — לאורם של הראי"ה קוק וממשיכי דרכו.' },
    { num: '5', title: 'בניין אמונה מסודר', body: 'לימוד מסודר ושיטתי של מדע האמונה, ודעת אלוקים לאורה של תורת ארץ ישראל, על פי תוכנית מסודרת במהלך השנים.' },
    { num: '6', title: 'הלכות ארץ ישראל', body: 'חיבור תורה ומדינה — הלכות מדינה, צבא וחברה. לימוד יסודי בתחום זה, והכרות עם הספרות שנכתבה על ידי גדולי תורה ורבנים ידועים.' },
  ],
};

// Schedule
export const schedule = {
  eyebrow: 'סדר היום',
  title: 'איך נראה יום בישיבה',
  lead: 'מסגרת רצינית של לימוד, מבוססת על שלושה סדרים יומיים — בוקר, צהריים וערב.',
  items: [
    { time: '09:00\n10:00', title: 'תכנית "בניין אמונה"', body: 'שיעור יסוד באמונה — משנתם של הראי"ה קוק וגדולי התורה', featured: true },
    { time: '10:00\n12:00', title: 'סדר בוקר — גמרא בעיון', body: 'לימוד מסודר ושיטתי בדרך התורה המקובלת' },
    { time: '12:00\n13:00', title: 'שיעור כללי', body: 'הלכות מדינה וחברה / שיעור עיון', featured: true },
    { time: '13:15', title: 'מנחה וארוחת צהריים', body: '' },
    { time: '15:30\n18:30', title: 'סדר צהריים — גפ"ת בקיאות', body: 'בניית בקיאות רחבה בעולם הגמרא' },
    { time: '18:30\n19:30', title: 'שיעור ערב', body: 'אורות / מהר"ל / שיחות הרצי"ה / פרשת שבוע', featured: true },
    { time: '19:30\n20:30', title: 'ארוחת ערב וערבית', body: '' },
    { time: '20:30\n22:00', title: 'סדר ערב — בקיאות', body: 'המשך לימוד עם חברותא' },
    { time: '22:00', title: 'בית-חם ושו"ת עם ראש הישיבה', body: 'שיחה אישית, שאלות, וקרבת לבבות', featured: true },
  ],
};

// Rabbis
export const rabbis = {
  eyebrow: 'צוות הישיבה',
  title: 'הרבנים שילוו אותך',
  lead: 'צוות הישיבה משלב ניסיון תורני עמוק עם הוראה אישית וקרבה לתלמידים.',
  items: [
    { initials: 'ש"ה', image: '/avatar_rabbi_shay.jpg', name: 'הרב שי הירש', role: 'ראש הישיבה', body: 'בוגר ישיבת מרכז הרב, מייסד מכון תורת שלמה ע"ש הרב שלמה גורן זצ"ל, מחבר ספרים בתחומי אמונה והגות.' },
    { initials: 'י"ט', image: '/avatar_rabbi_yosef.jpg',name: 'הרב יוסף טהר', role: 'מרא דאתרא', body: 'רב הישוב נריה. יוביל את תכנית לימוד ההלכה ויהיה דמות משמעותית בצוות הישיבה.' },
    { initials: 'ד"ב', image: '/avatar_rabbi_dovev.jpg',name: 'הרב דובב בינדיגר', role: 'ר"מ אמונה', body: 'רב המרכז הרפואי "הלל יפה", רב משיב באגף "קדושת החיים" של מכון פוע"ה.' },
    { initials: 'ה"ד', image: '/avatar_rabbi_harel.jpg',name: 'הרב הראל דביר', role: 'ר"מ הלכה', body: 'תלמיד חכם בולט בתחומי המחקר התורני וחוקר במכון "צומת".' },
  ],
};

// Haskama
export const haskama = {
  // לשנות לציטוט רלוונטי
  text: 'ידידי היקר הרב שי הירש שליט״א עוסק רבות בשנים בענייני חינוך ע״פ דרכם של רבותינו, מרן הרב זצ״ל והבאים אחריו, ידידי הנ״ל מוכר לי שנים רבות מעת הסתופפו בחצרות אלוקינו בבהמ״ד שבישיבת מרכז הרב וזכה גם לשמש את רבותינו זצ״ל ומאז ועד הנה ממשיך לעסוק בעבודת הקודש של ליבון ובירור עניינים באמונה ובדרכי החינוך',
  author: 'הרב יעקב שפירא שליט"א',
  authorRole: 'ראש ישיבת מרכז הרב · חבר מועצת הרבנות הראשית לישראל',
  image: '/haskama_scan.jpg',
};

// Gallery
export const gallery = {
  eyebrow: 'מבט מקרוב',
  title: 'להרגיש את בית המדרש',
  items: [
    { src: '/rabbi_shay2.jpg', alt: 'הרב שי הירש בשיחה עם תלמידים' },
    { src: '/rabbi_shay3.jpg', alt: 'הרב שי הירש עם ספר תורני בבית מדרש' },
    { src: '/rabbi_shay1.jpg', alt: 'הרב שי הירש בשיעור' },
    { src: '/rabbi_shay4.jpg', alt: 'הרב שי הירש בשיעור' },
    { src: '/yeshiva_poster.jpg', alt: 'הודעת ההיכרות של ישיבת לעבדך באמת' },
  ],
};

// Books
export const books = {
  eyebrow: 'ספרי ראש הישיבה',
  title: 'תורה שיצאה לאור',
  lead: 'ספרים שכתב הרב שי הירש על אמונה, חינוך, ומשנת גדולי ישראל.',
  items: [
    { title: 'שירת רש', meta: 'מאמרים באמונה וחינוך', image: '/books1.jpg' },
    { title: 'ודור יקום', meta: 'שיחות לחיזוק רוח הלחימה', image: '/books2.jpg' },
    { title: 'עטרת שלמה', meta: 'משנת הרב גורן זצ"ל' ,image: '/books3.jpg'},
    { title: 'אוזר ישראל בגבורה', meta: 'תורה ומלחמה',image: '/books4.jpg' },
    { title: 'המחזיר שכינתו לציון', meta: 'ליום ירושלים' ,image: '/books5.jpg'},
    { title: 'ונתנה תוקף', meta: 'מלחמת יום הכיפורים' ,image: '/books6.jpg'},
  ],
};

// Selected lessons and talks
export const lessons = {
  eyebrow: 'שיעורים ושיחות',
  title: 'טעימה מסגנון הלימוד',
  lead: 'לפני שמגיעים לשבת היכרות אפשר לשמוע את הרב שי הירש בשיעורים מלאים, ולהכיר את השפה, העומק והכיוון הרוחני של בית המדרש.',
  items: [
    {
      youtubeId: '7bm9DY6EfEA',
      title: 'שיעור מהרב שי הירש',
      meta: 'שיעור עומק מלא',
      url: 'https://www.youtube.com/watch?v=7bm9DY6EfEA',
    },
    {
      youtubeId: 'l9IsMoqjtFY',
      title: 'שיחה תורנית מהרב שי הירש',
      meta: 'טעימה מעולם התוכן',
      url: 'https://www.youtube.com/watch?v=l9IsMoqjtFY',
    },
    {
      youtubeId: '8gr7Kb355dQ',
      title: 'שיעור נוסף מהרב שי הירש',
      meta: 'לימוד אמונה ותורה',
      url: 'https://www.youtube.com/watch?v=8gr7Kb355dQ',
    },
  ],
};

// FAQ
export const faq = {
  eyebrow: 'שאלות נפוצות',
  title: 'כל מה שרצית לדעת',
  items: [
    { q: 'מתי נפתחת הישיבה?', a: 'אלול תשפ"ו זה המחזור המייסד של הישיבה, ויש לכך משמעות מיוחדת — אתה חלק מהבסיס.' },
    { q: 'איפה ממוקמת הישיבה?', a: 'בישוב נריה, גוש טלמונים. כ-20 דקות ממודיעין, כ-40 דקות מתל אביב. נוף הררי, אווירה תורנית-לאומית, סביבה תומכת.' },
    { q: 'האם יש פנימייה?', a: 'כן. הישיבה כוללת מגורים, ארוחות, וכל הנדרש לסדר יום מלא של לימוד. שבתות ישיבה ושבתות חופשיות לסירוגין.' },
    { q: 'מה עלות הלימודים?', a: 'פרטים מלאים יימסרו בריאיון האישי. הישיבה משתדלת לסייע לכל בחור מתאים שאינו יכול לעמוד בעלות.' },
    { q: 'איך נרשמים לישיבה?', a: 'ההרשמה מתחילה בשבת גיבוש ובריאיון אישי עם ראש הישיבה. ניתן למלא טופס באתר או ליצור קשר ישירות בטלפון או בוואטסאפ.' },
  ],
};

// Shabbat Gibush (registration CTA)
export const shabbat = {
  eyebrow: 'שבת גיבוש והיכרות',
  title: 'פרשת וארא, א׳ שבט',
  lead: 'בוא להכיר את הישיבה, את בית המדרש ואת הצוות, ולחוות שבת של לימוד, תפילה והיכרות אישית.',
  details: [

  ],
  dateText: 'שבת פרשת וארא · א׳ שבט תשפ״ז · 9 בינואר 2027',
  dateISO: '2027-01-09',
  urgencyText: 'מספר המקומות מוגבל — מומלץ להירשם מראש',
  primaryCta: 'לפתיחת טופס הרשמה',
  secondaryCta: 'שאלה קצרה בוואטסאפ',
};

// Invitation
export const invitation = {
  title: 'בואו לשמוע עלינו',
  image: '/invitation.jpeg',
  alt: 'הזמנה לישיבת לעבדך באמת',
};

// Contact
export const contact = {
  eyebrow: 'יצירת קשר',
  title: 'מעדיף לדבר ישירות?',
  lead: 'כל שאלה, בכל זמן — נשמח לענות.',
  map: {
    label: 'ישוב נריה, גוש טלמונים',
    lat: 31.9531972,
    lng: 35.1257,
    embedUrl: 'https://www.google.com/maps?q=%D7%99%D7%A9%D7%95%D7%91%20%D7%A0%D7%A8%D7%99%D7%94%2C%20%D7%92%D7%95%D7%A9%20%D7%98%D7%9C%D7%9E%D7%95%D7%A0%D7%99%D7%9D&z=15&output=embed',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=%D7%99%D7%A9%D7%95%D7%91%20%D7%A0%D7%A8%D7%99%D7%94%2C%20%D7%92%D7%95%D7%A9%20%D7%98%D7%9C%D7%9E%D7%95%D7%A0%D7%99%D7%9D',
  },
};
