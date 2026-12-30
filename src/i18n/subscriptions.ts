import type { Locale } from './messages';

type SubscriptionCopy = {
  pricing: string;
  title: string;
  free: [name: string, description: string];
  benefits: [string, string];
  monthly: [name: string, interval: string];
  yearly: [name: string, interval: string, savings: string];
};

export const subscriptionPrices = { monthly: '$9', yearly: '$90' } as const;

export const subscriptions: Record<Locale, SubscriptionCopy> = {
  en: {
    free: ['Free access', 'Use CamPush for free with ads. In rooms and competitions you create, you can see the top five on the leaderboard.'],
    pricing: 'Pricing',
    title: 'Subscription',
    benefits: [
      'No ads.',
      'See the full leaderboard, beyond the top five, in the rooms and competitions you create.',
    ],
    monthly: ['Monthly', 'per month'],
    yearly: ['Yearly', 'per year', '2 months free'],
  },
  kk: {
    free: ['Тегін қолжетімділік', 'CamPush қолданбасын жарнамамен тегін пайдаланыңыз. Өзіңіз құрған бөлмелер мен жарыстарда рейтингтегі үздік бестікті көре аласыз.'],
    pricing: 'Бағалар',
    title: 'Жазылым',
    benefits: [
      'Жарнамасыз.',
      'Өзіңіз құрған бөлмелер мен жарыстарда үздік бестікпен шектелмей, толық рейтингті көріңіз.',
    ],
    monthly: ['Айлық', 'айына'],
    yearly: ['Жылдық', 'жылына', '2 ай тегін'],
  },
  ru: {
    free: ['Бесплатный доступ', 'Пользуйтесь CamPush бесплатно с рекламой. В комнатах и соревнованиях, которые вы создаёте, видны первые пять мест в таблице лидеров.'],
    pricing: 'Цены',
    title: 'Подписка',
    benefits: [
      'Без рекламы.',
      'Полная таблица лидеров в комнатах и соревнованиях, которые вы создаёте, включая участников за пределами топ-5.',
    ],
    monthly: ['Ежемесячная', 'в месяц'],
    yearly: ['Годовая', 'в год', '2 месяца бесплатно'],
  },
  hy: {
    free: ['Անվճար հասանելիություն', 'Օգտվեք CamPush-ից անվճար՝ գովազդով։ Ձեր ստեղծած սենյակներում և մրցումներում կարող եք տեսնել վարկանիշի առաջին հնգյակը։'],
    pricing: 'Գներ',
    title: 'Բաժանորդագրություն',
    benefits: [
      'Առանց գովազդի։',
      'Ձեր ստեղծած սենյակներում և մրցումներում տեսեք ամբողջ վարկանիշային աղյուսակը՝ առաջին հնգյակից դուրս գտնվող մասնակիցներով։',
    ],
    monthly: ['Ամսական', 'ամսական'],
    yearly: ['Տարեկան', 'տարեկան', '2 ամիս անվճար'],
  },
  be: {
    free: ['Бясплатны доступ', 'Карыстайцеся CamPush бясплатна з рэкламай. У створаных вамі пакоях і спаборніцтвах бачныя першыя пяць месцаў у табліцы лідараў.'],
    pricing: 'Цэны',
    title: 'Падпіска',
    benefits: [
      'Без рэкламы.',
      'Поўная табліца лідараў у створаных вамі пакоях і спаборніцтвах, у тым ліку ўдзельнікі па-за першай пяцёркай.',
    ],
    monthly: ['Штомесячная', 'у месяц'],
    yearly: ['Гадавая', 'у год', '2 месяцы бясплатна'],
  },
  ky: {
    free: ['Акысыз мүмкүнчүлүк', 'CamPush колдонмосун жарнама менен акысыз колдонуңуз. Өзүңүз түзгөн бөлмөлөрдө жана мелдештерде рейтингдеги алдыңкы бештикти көрө аласыз.'],
    pricing: 'Баалар',
    title: 'Жазылуу',
    benefits: [
      'Жарнамасыз.',
      'Өзүңүз түзгөн бөлмөлөрдө жана мелдештерде алдыңкы бештиктен тышкаркы катышуучуларды кошо толук рейтингди көрүңүз.',
    ],
    monthly: ['Айлык', 'айына'],
    yearly: ['Жылдык', 'жылына', '2 ай акысыз'],
  },
  es: {
    free: ['Acceso gratuito', 'Usa CamPush gratis con anuncios. En las salas y competiciones que crees, puedes ver los cinco primeros puestos de la clasificación.'],
    pricing: 'Precios',
    title: 'Suscripción',
    benefits: [
      'Sin anuncios.',
      'Consulta la clasificación completa, más allá de los cinco primeros puestos, en las salas y competiciones que crees.',
    ],
    monthly: ['Mensual', 'al mes'],
    yearly: ['Anual', 'al año', '2 meses gratis'],
  },
  pt: {
    free: ['Acesso gratuito', 'Usa o CamPush gratuitamente com anúncios. Nas salas e competições que criares, podes ver os cinco primeiros lugares da classificação.'],
    pricing: 'Preços',
    title: 'Subscrição',
    benefits: [
      'Sem anúncios.',
      'Vê a classificação completa, para além dos cinco primeiros lugares, nas salas e competições que criares.',
    ],
    monthly: ['Mensal', 'por mês'],
    yearly: ['Anual', 'por ano', '2 meses grátis'],
  },
  it: {
    free: ['Accesso gratuito', 'Usa CamPush gratis con pubblicità. Nelle stanze e nelle competizioni che crei puoi vedere le prime cinque posizioni in classifica.'],
    pricing: 'Prezzi',
    title: 'Abbonamento',
    benefits: [
      'Senza pubblicità.',
      'Consulta la classifica completa, oltre le prime cinque posizioni, nelle stanze e nelle competizioni che crei.',
    ],
    monthly: ['Mensile', 'al mese'],
    yearly: ['Annuale', 'all’anno', '2 mesi gratis'],
  },
  ja: {
    free: ['無料で利用', 'CamPushは広告付きで無料で利用できます。自分で作成したルームや大会では、ランキングの上位5人を確認できます。'],
    pricing: '料金',
    title: 'サブスクリプション',
    benefits: [
      '広告なし。',
      '自分で作成したルームや大会では、上位5位より下の順位も含むランキング全体を確認できます。',
    ],
    monthly: ['月額プラン', '月額'],
    yearly: ['年額プラン', '年額', '2か月分無料'],
  },
  ko: {
    free: ['무료 이용', 'CamPush를 광고와 함께 무료로 이용할 수 있습니다. 직접 만든 방과 대회에서는 순위표의 상위 5명을 볼 수 있습니다.'],
    pricing: '요금',
    title: '구독',
    benefits: [
      '광고 없음.',
      '직접 만든 방과 대회에서 상위 5명 외의 참가자까지 전체 순위표를 볼 수 있습니다.',
    ],
    monthly: ['월간', '월'],
    yearly: ['연간', '연', '2개월 무료'],
  },
  de: {
    free: ['Kostenloser Zugang', 'Nutze CamPush kostenlos mit Werbung. In deinen eigenen Räumen und Wettbewerben siehst du die ersten fünf Plätze der Rangliste.'],
    pricing: 'Preise',
    title: 'Abonnement',
    benefits: [
      'Werbefrei.',
      'Sieh in deinen eigenen Räumen und Wettbewerben die vollständige Rangliste einschließlich der Plätze ab Rang sechs.',
    ],
    monthly: ['Monatlich', 'pro Monat'],
    yearly: ['Jährlich', 'pro Jahr', '2 Monate gratis'],
  },
  ar: {
    free: ['استخدام مجاني', 'استخدم CamPush مجانًا مع الإعلانات. يمكنك رؤية المراكز الخمسة الأولى في لوحة ترتيب الغرف والمسابقات التي تنشئها.'],
    pricing: 'الأسعار',
    title: 'الاشتراك',
    benefits: [
      'بدون إعلانات.',
      'اطّلع على لوحة الترتيب كاملةً، بما فيها المراكز بعد الخمسة الأولى، في الغرف والمسابقات التي تنشئها.',
    ],
    monthly: ['شهري', 'شهريًا'],
    yearly: ['سنوي', 'سنويًا', 'شهران مجانًا'],
  },
  tr: {
    free: ['Ücretsiz erişim', 'CamPush’u reklamlarla ücretsiz kullan. Oluşturduğun oda ve yarışmalarda sıralamadaki ilk beş kişiyi görebilirsin.'],
    pricing: 'Fiyatlar',
    title: 'Abonelik',
    benefits: [
      'Reklamsız kullanım.',
      'Oluşturduğun odalarda ve yarışmalarda ilk beşin ötesindeki tüm sıralamayı gör.',
    ],
    monthly: ['Aylık', 'ayda'],
    yearly: ['Yıllık', 'yılda', '2 ay ücretsiz'],
  },
  pl: {
    free: ['Bezpłatny dostęp', 'Korzystaj z CamPush bezpłatnie z reklamami. W tworzonych przez siebie pokojach i zawodach możesz zobaczyć pierwsze pięć miejsc w rankingu.'],
    pricing: 'Cennik',
    title: 'Subskrypcja',
    benefits: [
      'Bez reklam.',
      'Zobacz pełny ranking, również miejsca poza pierwszą piątką, w pokojach i zawodach, które tworzysz.',
    ],
    monthly: ['Miesięczna', 'miesięcznie'],
    yearly: ['Roczna', 'rocznie', '2 miesiące gratis'],
  },
  ms: {
    free: ['Akses percuma', 'Gunakan CamPush secara percuma dengan iklan. Dalam bilik dan pertandingan yang kamu cipta, kamu boleh melihat lima kedudukan teratas.'],
    pricing: 'Harga',
    title: 'Langganan',
    benefits: [
      'Tanpa iklan.',
      'Lihat papan kedudukan penuh, termasuk kedudukan selepas lima teratas, dalam bilik dan pertandingan yang kamu cipta.',
    ],
    monthly: ['Bulanan', 'sebulan'],
    yearly: ['Tahunan', 'setahun', '2 bulan percuma'],
  },
  id: {
    free: ['Akses gratis', 'Gunakan CamPush secara gratis dengan iklan. Di ruang dan kompetisi yang kamu buat, kamu bisa melihat lima peringkat teratas.'],
    pricing: 'Harga',
    title: 'Langganan',
    benefits: [
      'Tanpa iklan.',
      'Lihat papan peringkat lengkap, termasuk peringkat di luar lima besar, di ruang dan kompetisi yang kamu buat.',
    ],
    monthly: ['Bulanan', 'per bulan'],
    yearly: ['Tahunan', 'per tahun', '2 bulan gratis'],
  },
};
