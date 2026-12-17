export interface CoupleDetails {
  brideName: string;
  groomName: string;
  monogram: string;
  blessingLine: string;
  parentsLine: string;
  invitationText: string;
  weddingDateDisplay: string;
  mainVenue: string;
  city: string;
}

export interface StoryMilestone {
  id: string;
  year: string;
  title: string;
  note: string;
}

export interface WeddingEvent {
  id: string;
  title: string;
  dateDisplay: string;
  timeDisplay: string;
  venueName: string;
  mapUrl: string;
  isoStart: string;
  isoEnd: string;
}

export interface GuestVisitEntry {
  id: string;
  name: string;
  visitedAt: string;
}

export interface WeddingConfig {
  version: number;
  couple: CoupleDetails;
  story: StoryMilestone[];
  events: WeddingEvent[];
  guests: GuestVisitEntry[];
  updatedAt: string;
}
