import { esLegal } from './locales/es';
import { ptLegal } from './locales/pt';
import { itLegal } from './locales/it';
import { jaLegal } from './locales/ja';
import { koLegal } from './locales/ko';
import { deLegal } from './locales/de';
import { arLegal } from './locales/ar';
import { trLegal } from './locales/tr';
import { plLegal } from './locales/pl';
import { msLegal } from './locales/ms';
import { idLegal } from './locales/id';

export const legalMessages = {
  legalTitle: 'Legal',
  legalIntro: 'CamPush terms, privacy policy and competition rules.',
  legalBack: 'Back to legal',
  legalEffectiveDate: 'Effective date',
  legalDatePending: 'To be confirmed',
  legalNotEffective: 'Not yet in effect',
  legalUnpublished: 'The approved edition has not been published yet.',
  legalDraft: 'Development preview · Draft for review. This edition is not in effect.',
  legalTermsOfUse: 'Terms of Use',
  legalTermsOfService: 'Terms of Service',
  legalPrivacy: 'Privacy Policy',
  legalWeeklyCompetition: 'Competition and Prize Rules',
} as const;

export type LegalMessages = { [Key in keyof typeof legalMessages]: string };

export const legalTranslations = {
  kk: {
    legalTitle: 'Құқықтық құжаттар',
    legalIntro: 'CamPush пайдалану шарттары, құпиялылық саясаты және жарыс ережелері.',
    legalBack: 'Құқықтық құжаттарға оралу',
    legalEffectiveDate: 'Күшіне ену күні',
    legalDatePending: 'Нақтыланады',
    legalNotEffective: 'Әлі күшіне енген жоқ',
    legalUnpublished: 'Бекітілген нұсқа әлі жарияланған жоқ.',
    legalDraft:
      'Әзірлеу кезіндегі алдын ала қарау · Тексеруге арналған жоба. Бұл нұсқа күшіне енген жоқ.',
    legalTermsOfUse: 'Пайдалану шарттары',
    legalTermsOfService: 'Қызмет көрсету шарттары',
    legalPrivacy: 'Құпиялылық саясаты',
    legalWeeklyCompetition: 'Жарыс және жүлделерді табыстау ережелері',
  },
  ru: {
    legalTitle: 'Правовые документы',
    legalIntro: 'Условия CamPush, политика конфиденциальности и правила соревнований.',
    legalBack: 'К правовым документам',
    legalEffectiveDate: 'Дата вступления в силу',
    legalDatePending: 'Будет уточнена',
    legalNotEffective: 'Ещё не вступила в силу',
    legalUnpublished: 'Утверждённая редакция ещё не опубликована.',
    legalDraft:
      'Предпросмотр для разработки · Проект для проверки. Эта редакция ещё не вступила в силу.',
    legalTermsOfUse: 'Условия использования',
    legalTermsOfService: 'Условия оказания услуг',
    legalPrivacy: 'Политика конфиденциальности',
    legalWeeklyCompetition: 'Правила соревнований и вручения призов',
  },
  hy: {
    legalTitle: 'Իրավական փաստաթղթեր',
    legalIntro:
      'CamPush-ի պայմանները, գաղտնիության քաղաքականությունը և մրցումների կանոնները։',
    legalBack: 'Վերադառնալ իրավական փաստաթղթերին',
    legalEffectiveDate: 'Ուժի մեջ մտնելու ամսաթիվ',
    legalDatePending: 'Կճշտվի',
    legalNotEffective: 'Դեռ ուժի մեջ չի մտել',
    legalUnpublished: 'Հաստատված խմբագրությունը դեռ չի հրապարակվել։',
    legalDraft:
      'Մշակման նախադիտում · Ստուգման համար նախատեսված նախագիծ։ Այս խմբագրությունը դեռ ուժի մեջ չի մտել։',
    legalTermsOfUse: 'Օգտագործման պայմաններ',
    legalTermsOfService: 'Ծառայությունների մատուցման պայմաններ',
    legalPrivacy: 'Գաղտնիության քաղաքականություն',
    legalWeeklyCompetition: 'Մրցումների և մրցանակների հանձնման կանոններ',
  },
  be: {
    legalTitle: 'Прававыя дакументы',
    legalIntro: 'Умовы CamPush, палітыка прыватнасці і правілы спаборніцтваў.',
    legalBack: 'Да прававых дакументаў',
    legalEffectiveDate: 'Дата ўступлення ў сілу',
    legalDatePending: 'Будзе ўдакладнена',
    legalNotEffective: 'Яшчэ не ўступіла ў сілу',
    legalUnpublished: 'Зацверджаная рэдакцыя яшчэ не апублікаваная.',
    legalDraft:
      'Папярэдні прагляд для распрацоўкі · Праект для праверкі. Гэтая рэдакцыя яшчэ не ўступіла ў сілу.',
    legalTermsOfUse: 'Умовы выкарыстання',
    legalTermsOfService: 'Умовы аказання паслуг',
    legalPrivacy: 'Палітыка прыватнасці',
    legalWeeklyCompetition: 'Правілы спаборніцтваў і ўручэння прызоў',
  },
  ky: {
    legalTitle: 'Укуктук документтер',
    legalIntro: 'CamPush шарттары, купуялык саясаты жана жумалык мелдештердин эрежелери.',
    legalBack: 'Укуктук документтерге кайтуу',
    legalEffectiveDate: 'Күчүнө кирүү күнү',
    legalDatePending: 'Такталат',
    legalNotEffective: 'Азырынча күчүнө кире элек',
    legalUnpublished: 'Бекитилген нуска азырынча жарыялана элек.',
    legalDraft:
      'Иштеп чыгуудагы алдын ала көрүү · Текшерүү үчүн долбоор. Бул нуска азырынча күчүнө кире элек.',
    legalTermsOfUse: 'Колдонуу шарттары',
    legalTermsOfService: 'Кызмат көрсөтүү шарттары',
    legalPrivacy: 'Купуялык саясаты',
    legalWeeklyCompetition: 'Мелдештердин жана сыйлыктарды тапшыруунун эрежелери',
  },
  es: esLegal,
  pt: ptLegal,
  it: itLegal,
  ja: jaLegal,
  ko: koLegal,
  de: deLegal,
  ar: arLegal,
  tr: trLegal,
  pl: plLegal,
  ms: msLegal,
  id: idLegal,
} satisfies Record<
  'kk' | 'ru' | 'hy' | 'be' | 'ky' | 'es' | 'pt' | 'it' | 'ja' | 'ko' | 'de' | 'ar' | 'tr' | 'pl' | 'ms' | 'id',
  LegalMessages
>;
