import { WeddingConfig } from "@/types/wedding";

export const INITIAL_WEDDING_CONFIG: WeddingConfig = {
  version: 2,
  couple: {
    brideName: "زویا محمود",
    groomName: "عاریش خان",
    monogram: "ن & ع",
    blessingLine: "بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ",
    parentsLine: "آرائیں خاندان کی جانب سے پُرخلوص دعوت",
    invitationText:
      "ہماری خوشیوں میں آپ کی شرکت اور دعائیں ہمارے نئے سفر کا سب سے خوبصورت تحفہ ہیں۔",
    weddingDateDisplay: "5 – 7 October 2027",
    mainVenue: "مہر محمد بوٹا",
    city: "ڈگری",
  },
  story: [
    {
      id: "story-2024-1",
      year: "2024",
      title: "پہلی ملاقات",
      note: "ایک پُرسکون شام اور پہلی مختصر گفتگو سے آغاز ہوا۔",
    },
    {
      id: "story-2024-2",
      year: "2024",
      title: "رشتے کی بات",
      note: "دونوں خاندانوں کی باہمی رضامندی اور دعاؤں کے ساتھ قدم بڑھا۔",
    },
    {
      id: "story-2026",
      year: "2026",
      title: "منگنی",
      note: "اپنوں کے درمیان محبت اور مسکراہٹوں بھری تقریب۔",
    },
    {
      id: "story-2027",
      year: "2027",
      title: "نکاح",
      note: "اب ہمیشہ کے خوبصورت سفر کا باقاعدہ آغاز ہونے جا رہا ہے۔",
    },
  ],
  events: [
    {
      id: "event-mehndi",
      title: "مہندی",
      dateDisplay: "منگل، 5 جنوری 2027",
      timeDisplay: "رات 8:00 بجے",
      venueName: "مہر محمد بوٹا",
      mapUrl: "",
      isoStart: "",
      isoEnd: "",
    },
    {
      id: "event-nikah",
      title: "نکاح",
      dateDisplay: "بدھ، 6 جنوری 2027",
      timeDisplay: "دوپہر 12:00 بجے",
      venueName: "مہر محمد بوٹا",
      mapUrl: "",
      isoStart: "",
      isoEnd: "",
    },
    {
      id: "event-walima",
      title: "ولیمہ",
      dateDisplay: "جمعرات، 7 جنوری 2027",
      timeDisplay: "دوپہر 1:00 بجے",
      venueName: "دی کنزرویٹری اسٹیٹ، کینال روڈ",
      mapUrl: "",
      isoStart: "",
      isoEnd: "",
    },
  ],
  guests: [],
  updatedAt: "2026-12-17T14:00:00.000Z",
};
