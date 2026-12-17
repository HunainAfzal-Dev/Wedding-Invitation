import { WeddingConfig } from "@/types/wedding";

export const INITIAL_WEDDING_CONFIG: WeddingConfig = {
  version: 2,
  couple: {
    brideName: "زویا محمود",
    groomName: "عاریش خان",
    monogram: "ز & ع",
    blessingLine: "بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ",
    parentsLine: "محمود اور خان خاندان کی جانب سے پُرخلوص دعوت",
    invitationText:
      "ہماری خوشیوں میں آپ کی شرکت اور دعائیں ہمارے نئے سفر کا سب سے خوبصورت تحفہ ہیں۔",
    weddingDateDisplay: "۲۲ تا ۲۴ اکتوبر ۲۰۲۷",
    mainVenue: "دی رائل پویلین، گلبرگ",
    city: "لاہور",
  },
  story: [
    {
      id: "story-2019",
      year: "۲۰۱۹",
      title: "پہلی ملاقات",
      note: "ایک پُرسکون شام اور پہلی مختصر گفتگو سے آغاز ہوا۔",
    },
    {
      id: "story-2023",
      year: "۲۰۲۳",
      title: "رشتے کی بات",
      note: "دونوں خاندانوں کی باہمی رضامندی اور دعاؤں کے ساتھ قدم بڑھا۔",
    },
    {
      id: "story-2026",
      year: "۲۰۲۶",
      title: "منگنی",
      note: "اپنوں کے درمیان محبت اور مسکراہٹوں بھری تقریب۔",
    },
    {
      id: "story-2027",
      year: "۲۰۲۷",
      title: "نکاح",
      note: "اب ہمیشہ کے خوبصورت سفر کا باقاعدہ آغاز ہونے جا رہا ہے۔",
    },
  ],
  events: [
    {
      id: "event-mehndi",
      title: "مہندی",
      dateDisplay: "جمعہ، ۲۲ اکتوبر ۲۰۲۷",
      timeDisplay: "شام ۷:۰۰ بجے",
      venueName: "باغِ ظفر لانز، گلبرگ",
      mapUrl: "https://maps.google.com/?q=Gulberg+III+Lahore",
      isoStart: "2027-10-22T19:00:00+05:00",
      isoEnd: "2027-10-22T23:00:00+05:00",
    },
    {
      id: "event-nikah",
      title: "نکاح",
      dateDisplay: "ہفتہ، ۲۳ اکتوبر ۲۰۲۷",
      timeDisplay: "شام ۶:۳۰ بجے",
      venueName: "دی رائل پویلین، گلبرگ",
      mapUrl: "https://maps.google.com/?q=Noor+Jehan+Road+Gulberg+Lahore",
      isoStart: "2027-10-23T18:30:00+05:00",
      isoEnd: "2027-10-23T20:00:00+05:00",
    },
    {
      id: "event-barat",
      title: "بارات",
      dateDisplay: "ہفتہ، ۲۳ اکتوبر ۲۰۲۷",
      timeDisplay: "رات ۸:۰۰ بجے",
      venueName: "دی رائل پویلین، گلبرگ",
      mapUrl: "https://maps.google.com/?q=Noor+Jehan+Road+Gulberg+Lahore",
      isoStart: "2027-10-23T20:00:00+05:00",
      isoEnd: "2027-10-23T23:30:00+05:00",
    },
    {
      id: "event-walima",
      title: "ولیمہ",
      dateDisplay: "اتوار، ۲۴ اکتوبر ۲۰۲۷",
      timeDisplay: "دوپہر ۱:۳۰ بجے",
      venueName: "دی کنزرویٹری اسٹیٹ، کینال روڈ",
      mapUrl: "https://maps.google.com/?q=Canal+Bank+Road+Lahore",
      isoStart: "2027-10-24T13:30:00+05:00",
      isoEnd: "2027-10-24T17:00:00+05:00",
    },
  ],
  guests: [
    {
      id: "guest-seed-1",
      name: "سلمان رضا",
      visitedAt: "2026-12-16T14:20:00.000Z",
    },
    {
      id: "guest-seed-2",
      name: "حمزہ قریشی",
      visitedAt: "2026-12-16T18:05:00.000Z",
    },
  ],
  updatedAt: "2026-12-17T07:50:00.000Z",
};
