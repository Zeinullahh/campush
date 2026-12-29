import type { Locale } from './messages';

type SubscriptionCopy = {
  title: string;
  benefits: [string, string];
  monthly: [name: string, interval: string];
  yearly: [name: string, interval: string, savings: string];
};

export const subscriptions: Record<Locale, SubscriptionCopy> = {
  en: {
    title: 'Subscription',
    benefits: [
      'No ads.',
      'See the full leaderboard, beyond the top five, in the rooms and competitions you create.',
    ],
    monthly: ['Monthly', 'per month'],
    yearly: ['Yearly', 'per year', '2 months free'],
  },
  kk: {
    title: 'Жазылым',
    benefits: [
      'Жарнамасыз.',
      'Өзіңіз құрған бөлмелер мен жарыстарда үздік бестікпен шектелмей, толық рейтингті көріңіз.',
    ],
    monthly: ['Айлық', 'айына'],
    yearly: ['Жылдық', 'жылына', '2 ай тегін'],
  },
  ru: {
    title: 'Подписка',
    benefits: [
      'Без рекламы.',
      'Полная таблица лидеров в комнатах и соревнованиях, которые вы создаёте, включая участников за пределами топ-5.',
    ],
    monthly: ['Ежемесячная', 'в месяц'],
    yearly: ['Годовая', 'в год', '2 месяца бесплатно'],
  },
  hy: {
    title: 'Բաժանորդագրություն',
    benefits: [
      'Առանց գովազդի։',
      'Ձեր ստեղծած սենյակներում և մրցումներում տեսեք ամբողջ վարկանիշային աղյուսակը՝ առաջին հնգյակից դուրս գտնվող մասնակիցներով։',
    ],
    monthly: ['Ամսական', 'ամսական'],
    yearly: ['Տարեկան', 'տարեկան', '2 ամիս անվճար'],
  },
  be: {
    title: 'Падпіска',
    benefits: [
      'Без рэкламы.',
      'Поўная табліца лідараў у створаных вамі пакоях і спаборніцтвах, у тым ліку ўдзельнікі па-за першай пяцёркай.',
    ],
    monthly: ['Штомесячная', 'у месяц'],
    yearly: ['Гадавая', 'у год', '2 месяцы бясплатна'],
  },
  ky: {
    title: 'Жазылуу',
    benefits: [
      'Жарнамасыз.',
      'Өзүңүз түзгөн бөлмөлөрдө жана мелдештерде алдыңкы бештиктен тышкаркы катышуучуларды кошо толук рейтингди көрүңүз.',
    ],
    monthly: ['Айлык', 'айына'],
    yearly: ['Жылдык', 'жылына', '2 ай акысыз'],
  },
  es: {
    title: 'Suscripción',
    benefits: [
      'Sin anuncios.',
      'Consulta la clasificación completa, más allá de los cinco primeros puestos, en las salas y competiciones que crees.',
    ],
    monthly: ['Mensual', 'al mes'],
    yearly: ['Anual', 'al año', '2 meses gratis'],
  },
  pt: {
    title: 'Subscrição',
    benefits: [
      'Sem anúncios.',
      'Vê a classificação completa, para além dos cinco primeiros lugares, nas salas e competições que criares.',
    ],
    monthly: ['Mensal', 'por mês'],
    yearly: ['Anual', 'por ano', '2 meses grátis'],
  },
  it: {
    title: 'Abbonamento',
    benefits: [
      'Senza pubblicità.',
      'Consulta la classifica completa, oltre le prime cinque posizioni, nelle stanze e nelle competizioni che crei.',
    ],
    monthly: ['Mensile', 'al mese'],
    yearly: ['Annuale', 'all’anno', '2 mesi gratis'],
  },
  ja: {
    title: 'サブスクリプション',
    benefits: [
      '広告なし。',
      '自分で作成したルームや大会では、上位5位より下の順位も含むランキング全体を確認できます。',
    ],
    monthly: ['月額プラン', '月額'],
    yearly: ['年額プラン', '年額', '2か月分無料'],
  },
  ko: {
    title: '구독',
    benefits: [
      '광고 없음.',
      '직접 만든 방과 대회에서 상위 5명 외의 참가자까지 전체 순위표를 볼 수 있습니다.',
    ],
    monthly: ['월간', '월'],
    yearly: ['연간', '연', '2개월 무료'],
  },
  de: {
    title: 'Abonnement',
    benefits: [
      'Werbefrei.',
      'Sieh in deinen eigenen Räumen und Wettbewerben die vollständige Rangliste einschließlich der Plätze ab Rang sechs.',
    ],
    monthly: ['Monatlich', 'pro Monat'],
    yearly: ['Jährlich', 'pro Jahr', '2 Monate gratis'],
  },
  ar: {
    title: 'الاشتراك',
    benefits: [
      'بدون إعلانات.',
      'اطّلع على لوحة الترتيب كاملةً، بما فيها المراكز بعد الخمسة الأولى، في الغرف والمسابقات التي تنشئها.',
    ],
    monthly: ['شهري', 'شهريًا'],
    yearly: ['سنوي', 'سنويًا', 'شهران مجانًا'],
  },
  tr: {
    title: 'Abonelik',
    benefits: [
      'Reklamsız kullanım.',
      'Oluşturduğun odalarda ve yarışmalarda ilk beşin ötesindeki tüm sıralamayı gör.',
    ],
    monthly: ['Aylık', 'ayda'],
    yearly: ['Yıllık', 'yılda', '2 ay ücretsiz'],
  },
  pl: {
    title: 'Subskrypcja',
    benefits: [
      'Bez reklam.',
      'Zobacz pełny ranking, również miejsca poza pierwszą piątką, w pokojach i zawodach, które tworzysz.',
    ],
    monthly: ['Miesięczna', 'miesięcznie'],
    yearly: ['Roczna', 'rocznie', '2 miesiące gratis'],
  },
  ms: {
    title: 'Langganan',
    benefits: [
      'Tanpa iklan.',
      'Lihat papan kedudukan penuh, termasuk kedudukan selepas lima teratas, dalam bilik dan pertandingan yang kamu cipta.',
    ],
    monthly: ['Bulanan', 'sebulan'],
    yearly: ['Tahunan', 'setahun', '2 bulan percuma'],
  },
  id: {
    title: 'Langganan',
    benefits: [
      'Tanpa iklan.',
      'Lihat papan peringkat lengkap, termasuk peringkat di luar lima besar, di ruang dan kompetisi yang kamu buat.',
    ],
    monthly: ['Bulanan', 'per bulan'],
    yearly: ['Tahunan', 'per tahun', '2 bulan gratis'],
  },
};
