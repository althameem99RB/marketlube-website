/**
 * Tailora's sample data: one made-up pet care centre in Kozhikode on Wednesday 28 October 2026 at 11:40 am
 * (docs/research/pets-2026-10-11/screens.md §1). Every screen, print sheet and tour frame draws from here, and
 * scripts/pets-kit.test.mjs checks that every sum holds (the totals are stated, then proved, never assumed).
 *
 * Honesty: every pet, parent and staff member is fictional; parents show as a first name and an initial with a
 * masked phone; no real business, brand, vet, groomer or supplier is named; medicines and food by kind only. The tax
 * rates on the sample bills are the sample business's own settings (only the vet treatment exemption is a fact we
 * print). Plain TypeScript, no JSX.
 */

export const PRODUCT = "Tailora";

export const BUSINESS = {
  name: "Sample Pet Care",
  place: "Nadakkavu, Kozhikode",
  label: "Sample Pet Care, Kozhikode",
  hours: "Mon to Sat 9:00 am to 8:00 pm · Sun 10:00 am to 1:00 pm",
} as const;

export const TODAY = {
  iso: "2026-10-28",
  long: "Wednesday 28 October 2026",
  short: "Wed 28 Oct",
  time: "11:40 am",
  /** minutes after midnight */
  now: 11 * 60 + 40,
  greeting: "Good morning, Dr. Anjali",
} as const;

/* ———————————————— services, kinds, tones ———————————————— */

export type Kind = "dog" | "cat" | "rabbit" | "bird";
export type ServiceKey = "vet" | "groom" | "board" | "daycare" | "shop";
/** The status chips' tones (brand.md §4.2) */
export type Tone = "due" | "overdue" | "done" | "boarding" | "neutral" | "brand";

/** Each service keeps its colour slot everywhere (brand.md §4.3) and always prints its name */
export const SERVICES: Record<ServiceKey, { label: string; short: string; slot: 1 | 2 | 3 | 4 | 5 }> = {
  vet: { label: "Vet clinic", short: "Vet", slot: 1 },
  board: { label: "Boarding", short: "Boarding", slot: 2 },
  daycare: { label: "Daycare", short: "Daycare", slot: 3 },
  groom: { label: "Grooming", short: "Grooming", slot: 4 },
  shop: { label: "Pet shop", short: "Shop", slot: 5 },
};

/* ———————————————— people ———————————————— */

export type RoleKey = "owner" | "frontDesk" | "vet" | "groomer" | "boarding" | "parent";

export const STAFF = {
  anjali: { name: "Dr. Anjali", role: "Owner and vet", initials: "AN", room: "Consult 1" },
  rahul: { name: "Dr. Rahul", role: "Vet", initials: "RA", room: "Consult 2" },
  sinan: { name: "Sinan", role: "Groomer", initials: "SI", room: "Table 1" },
  merin: { name: "Merin", role: "Groomer", initials: "ME", room: "Table 2" },
  joby: { name: "Joby", role: "Boarding lead", initials: "JO", room: "Kennels" },
  asha: { name: "Asha", role: "Boarding", initials: "AS", room: "Kennels" },
  fahad: { name: "Fahad", role: "Boarding, nights", initials: "FA", room: "Kennels" },
} as const;

/** Who is in today: 8 of the 10 on the roster (2 vets, 2 groomers, 3 boarding, 1 front desk, 2 in the shop) */
export const SHIFT = {
  roster: 10,
  on: [
    { group: "Vets", n: 2, faces: ["AN", "RA"] },
    { group: "Groomers", n: 2, faces: ["SI", "ME"] },
    { group: "Boarding", n: 2, faces: ["JO", "AS"] },
    { group: "Desk and shop", n: 2, faces: ["FD", "SH"] },
  ],
  off: ["Fahad (boarding, nights from 8:00 pm)", "Shop assistant (on leave)"],
} as const;

export type Parent = { id: string; name: string; initials: string; phone: string };

export const PARENTS = {
  arjun: { id: "arjun", name: "Arjun M.", initials: "AM", phone: "+91 98••• ••214" },
  meera: { id: "meera", name: "Meera N.", initials: "MN", phone: "+91 94••• ••386" },
  joseph: { id: "joseph", name: "Joseph K.", initials: "JK", phone: "+91 99••• ••107" },
  nikhil: { id: "nikhil", name: "Nikhil R.", initials: "NR", phone: "+91 97••• ••552" },
  divya: { id: "divya", name: "Divya S.", initials: "DS", phone: "+91 90••• ••638" },
  fathima: { id: "fathima", name: "Fathima K.", initials: "FK", phone: "+91 95••• ••871" },
  anand: { id: "anand", name: "Anand V.", initials: "AV", phone: "+91 98••• ••409" },
  hiba: { id: "hiba", name: "Hiba A.", initials: "HA", phone: "+91 96••• ••725" },
  neha: { id: "neha", name: "Neha J.", initials: "NJ", phone: "+91 70••• ••318" },
  vivek: { id: "vivek", name: "Vivek P.", initials: "VP", phone: "+91 98••• ••960" },
  sana: { id: "sana", name: "Sana F.", initials: "SF", phone: "+91 94••• ••233" },
  sneha: { id: "sneha", name: "Sneha G.", initials: "SG", phone: "+91 81••• ••547" },
  irfan: { id: "irfan", name: "Irfan M.", initials: "IM", phone: "+91 99••• ••612" },
  ajay: { id: "ajay", name: "Ajay T.", initials: "AT", phone: "+91 97••• ••184" },
  lakshmi: { id: "lakshmi", name: "Lakshmi R.", initials: "LR", phone: "+91 94••• ••095" },
  rohan: { id: "rohan", name: "Rohan P.", initials: "RP", phone: "+91 90••• ••772" },
  ali: { id: "ali", name: "Ali H.", initials: "AH", phone: "+91 98••• ••341" },
  priya: { id: "priya", name: "Priya D.", initials: "PD", phone: "+91 95••• ••468" },
  anu: { id: "anu", name: "Anu J.", initials: "AJ", phone: "+91 97••• ••903" },
  rahim: { id: "rahim", name: "Rahim K.", initials: "RK", phone: "+91 99••• ••356" },
  sruthi: { id: "sruthi", name: "Sruthi P.", initials: "SP", phone: "+91 94••• ••680" },
  george: { id: "george", name: "George T.", initials: "GT", phone: "+91 98••• ••127" },
  nimmy: { id: "nimmy", name: "Nimmy V.", initials: "NV", phone: "+91 90••• ••494" },
  akhil: { id: "akhil", name: "Akhil B.", initials: "AB", phone: "+91 96••• ••271" },
  reena: { id: "reena", name: "Reena C.", initials: "RC", phone: "+91 95••• ••830" },
  tom: { id: "tom", name: "Tom J.", initials: "TJ", phone: "+91 98••• ••552" },
  shabna: { id: "shabna", name: "Shabna R.", initials: "SR", phone: "+91 97••• ••019" },
  vinod: { id: "vinod", name: "Vinod K.", initials: "VK", phone: "+91 94••• ••743" },
  deepa: { id: "deepa", name: "Deepa L.", initials: "DL", phone: "+91 90••• ••286" },
  farhan: { id: "farhan", name: "Farhan S.", initials: "FS", phone: "+91 96••• ••605" },
  maya: { id: "maya", name: "Maya P.", initials: "MP", phone: "+91 99••• ••830" },
  suresh: { id: "suresh", name: "Suresh N.", initials: "SN", phone: "+91 95••• ••174" },
} as const satisfies Record<string, Parent>;

export type ParentId = keyof typeof PARENTS;

/* ———————————————— pets (fictional; drawn by pets.tsx) ———————————————— */

export type Pet = {
  id: string;
  name: string;
  kind: Kind;
  breed: string;
  sex: "Male" | "Female";
  age: string;
  parent: ParentId;
  /** the avatar's coat and its second colour (ears, saddle, wing) */
  coat: string;
  mark: string;
};

const pet = (id: string, name: string, kind: Kind, breed: string, sex: Pet["sex"], age: string, parent: ParentId, coat: string, mark: string): Pet => ({
  id,
  name,
  kind,
  breed,
  sex,
  age,
  parent,
  coat,
  mark,
});

export const PETS = {
  bruno: pet("bruno", "Bruno", "dog", "Labrador Retriever", "Male", "4 y 2 m", "arjun", "#D9A55B", "#B07E3C"),
  kiwi: pet("kiwi", "Kiwi", "bird", "Budgie", "Male", "1 y", "arjun", "#7FC35B", "#FFD84D"),
  luna: pet("luna", "Luna", "cat", "Persian", "Female", "3 y", "meera", "#EFE7DC", "#C9B9A6"),
  pepper: pet("pepper", "Pepper", "rabbit", "Holland Lop", "Female", "2 y", "meera", "#A9805F", "#7A5A40"),
  max: pet("max", "Max", "dog", "German Shepherd", "Male", "7 y", "joseph", "#B5793F", "#2E2433"),
  simba: pet("simba", "Simba", "dog", "Indie", "Male", "1 y 3 m", "nikhil", "#C77B3B", "#9A5524"),
  coco: pet("coco", "Coco", "dog", "Shih Tzu", "Female", "6 y", "divya", "#F1E3CF", "#9A7B5B"),
  oreo: pet("oreo", "Oreo", "dog", "Beagle", "Male", "5 y", "fathima", "#F5EFE6", "#8A5A35"),
  zara: pet("zara", "Zara", "dog", "Dachshund", "Female", "3 y", "anand", "#8A4A22", "#5C2E12"),
  leo: pet("leo", "Leo", "cat", "British Shorthair", "Male", "2 y", "hiba", "#8E95A3", "#6B7180"),
  bella: pet("bella", "Bella", "dog", "Labrador", "Female", "3 y", "neha", "#3A2F42", "#241C33"),
  rocky: pet("rocky", "Rocky", "dog", "Rottweiler", "Male", "6 y", "vivek", "#3A2F42", "#A0612A"),
  tiger: pet("tiger", "Tiger", "cat", "Indie", "Male", "4 y", "sana", "#E09A4F", "#B8702C"),
  toffee: pet("toffee", "Toffee", "dog", "Cocker Spaniel", "Female", "5 y", "sneha", "#B86B2E", "#8C4C1C"),
  bolt: pet("bolt", "Bolt", "dog", "Indie", "Male", "2 y", "irfan", "#5A4A40", "#3A2F2A"),
  ginger: pet("ginger", "Ginger", "dog", "Golden Retriever", "Female", "4 y", "ajay", "#D98E3F", "#B56E26"),
  daisy: pet("daisy", "Daisy", "dog", "Pomeranian", "Female", "8 y", "lakshmi", "#F0A85A", "#D0843A"),
  milo: pet("milo", "Milo", "dog", "Golden Retriever", "Male", "2 y", "rohan", "#E3B06A", "#C08C47"),
  mittens: pet("mittens", "Mittens", "cat", "Indie", "Female", "6 y", "ali", "#6E6878", "#F5EFE6"),
  shadow: pet("shadow", "Shadow", "cat", "Bombay", "Male", "3 y", "priya", "#2E2433", "#4A3F5E"),
  pixie: pet("pixie", "Pixie", "dog", "Maltese", "Female", "3 y", "anu", "#F7F2EA", "#D9CFC2"),
  tommy: pet("tommy", "Tommy", "dog", "Spitz", "Male", "5 y", "rahim", "#F2ECE2", "#D2C5B3"),
  bubbles: pet("bubbles", "Bubbles", "dog", "Poodle", "Female", "4 y", "sruthi", "#E7B98A", "#C9925E"),
  snowy: pet("snowy", "Snowy", "dog", "Spitz", "Female", "2 y", "george", "#FBF7F1", "#DDD3C7"),
  muffin: pet("muffin", "Muffin", "dog", "Lhasa Apso", "Male", "6 y", "nimmy", "#D8B48A", "#A8835B"),
  chikku: pet("chikku", "Chikku", "dog", "Indie", "Male", "3 y", "akhil", "#B9773E", "#8E5526"),
  rani: pet("rani", "Rani", "dog", "Indie", "Female", "2 y", "reena", "#C98B52", "#9A6232"),
  momo: pet("momo", "Momo", "cat", "Indie", "Female", "1 y", "reena", "#9C8E80", "#6F6255"),
  tuffy: pet("tuffy", "Tuffy", "dog", "Indie", "Male", "4 y", "akhil", "#E0C9A6", "#B49B76"),
  polo: pet("polo", "Polo", "dog", "Spitz", "Male", "1 y", "rahim", "#F4EEE4", "#D6C9B6"),
  lucy: pet("lucy", "Lucy", "dog", "Pug", "Female", "3 y", "anu", "#E8D0A8", "#3A2F42"),
  sheru: pet("sheru", "Sheru", "dog", "Labrador", "Male", "6 y", "george", "#E2C185", "#BE9A5C"),
  kitty: pet("kitty", "Kitty", "cat", "Persian", "Female", "5 y", "sruthi", "#F3EEE7", "#CBBFB0"),
  jimmy: pet("jimmy", "Jimmy", "dog", "Beagle", "Male", "3 y", "nimmy", "#F5EFE6", "#9A6236"),
  snoopy: pet("snoopy", "Snoopy", "dog", "Beagle", "Male", "2 y", "lakshmi", "#F5EFE6", "#7C5130"),
  tara: pet("tara", "Tara", "cat", "Indie", "Female", "1 y", "priya", "#D7A06A", "#A8723E"),
  sweety: pet("sweety", "Sweety", "dog", "Pomeranian", "Female", "4 y", "ali", "#F2C38A", "#D29A5A"),
  jackie: pet("jackie", "Jackie", "dog", "Labrador", "Male", "8 y", "tom", "#E2C185", "#BE9A5C"),
  duke: pet("duke", "Duke", "dog", "Boxer", "Male", "5 y", "shabna", "#C0783A", "#F5EFE6"),
  ruby: pet("ruby", "Ruby", "dog", "Indie", "Female", "3 y", "vinod", "#A65E2E", "#7C4220"),
  oscar: pet("oscar", "Oscar", "dog", "Golden Retriever", "Male", "6 y", "deepa", "#DDA35C", "#B9813C"),
  tyson: pet("tyson", "Tyson", "dog", "Doberman", "Male", "4 y", "farhan", "#3A2F42", "#A0612A"),
  peanut: pet("peanut", "Peanut", "dog", "Pug", "Male", "2 y", "maya", "#E3C99D", "#3A2F42"),
  rex: pet("rex", "Rex", "dog", "German Shepherd", "Male", "3 y", "suresh", "#B5793F", "#2E2433"),
  cookie: pet("cookie", "Cookie", "dog", "Shih Tzu", "Female", "4 y", "tom", "#EADBC4", "#A88B66"),
  bingo: pet("bingo", "Bingo", "dog", "Beagle", "Male", "7 y", "shabna", "#F5EFE6", "#8A5A35"),
  lily: pet("lily", "Lily", "dog", "Labrador", "Female", "2 y", "vinod", "#F1E2C6", "#CDB48A"),
  brownie: pet("brownie", "Brownie", "dog", "Indie", "Female", "5 y", "deepa", "#8F5A33", "#6A3F22"),
  misty: pet("misty", "Misty", "cat", "Persian", "Female", "4 y", "farhan", "#D9D3CB", "#A69D92"),
  simi: pet("simi", "Simi", "cat", "Indie", "Female", "2 y", "maya", "#E7C9A3", "#3A2F42"),
} as const satisfies Record<string, Pet>;

export type PetId = keyof typeof PETS;

export const petOf = (id: PetId): Pet => PETS[id];
export const parentOf = (id: PetId): Parent => PARENTS[PETS[id].parent];

/* ———————————————— today at a glance ———————————————— */

/** Vet visits today: 6 done + 1 in consult + 1 waiting + 5 to come + 1 missed = 14 */
export const VET_TODAY = { done: 6, inConsult: 1, waiting: 1, toCome: 5, missed: 1, total: 14 } as const;

/** Grooming stages, in order on the board */
export const GROOM_STAGES = ["Booked", "Checked in", "Bath", "Dry", "Style", "Ready", "Picked up"] as const;
export type GroomStage = (typeof GROOM_STAGES)[number];

/** Boarding today: 17 last night, 4 out (2 done), 3 in (1 done); now 16 of 20; tonight 16 */
export const BOARDING_TODAY = {
  capacity: { dogs: 14, cats: 6 },
  lastNight: 17,
  checkOuts: { total: 4, done: 2 },
  checkIns: { total: 3, done: 1 },
  now: { dogs: 12, cats: 4 },
  tonight: { dogs: 12, cats: 4 },
  reportCards: { sent: 9, of: 16 },
} as const;

export const DAYCARE_TODAY = { in: 11, of: 12 } as const;
/** The 11 in the daycare yard today (Milo and ten regulars) */
export const DAYCARE_PETS: readonly PetId[] = ["milo", "rani", "tuffy", "polo", "sheru", "snoopy", "jimmy", "lucy", "sweety", "chikku", "bubbles"];

/* ———————————————— the calendar (Wednesday 28 October) ———————————————— */

export type ColumnId = "anjali" | "rahul" | "surgery" | "sinan" | "merin";
export const COLUMNS: readonly { id: ColumnId; label: string; sub: string; service: ServiceKey }[] = [
  { id: "anjali", label: "Dr. Anjali", sub: "Consult 1", service: "vet" },
  { id: "rahul", label: "Dr. Rahul", sub: "Consult 2", service: "vet" },
  { id: "surgery", label: "Surgery", sub: "Dr. Rahul", service: "vet" },
  { id: "sinan", label: "Sinan", sub: "Grooming table 1", service: "groom" },
  { id: "merin", label: "Merin", sub: "Grooming table 2", service: "groom" },
];

export type BookingStatus = "done" | "inRoom" | "waiting" | "toCome" | "missed" | "unconfirmed" | "ai";

export type Booking = {
  id: string;
  col: ColumnId;
  /** minutes after midnight */
  start: number;
  dur: number;
  pet: PetId;
  service: ServiceKey;
  what: string;
  status: BookingStatus;
  /** grooming bookings: the stage on the board */
  stage?: GroomStage;
};

const bk = (id: string, col: ColumnId, hm: string, dur: number, petId: PetId, service: ServiceKey, what: string, status: BookingStatus, stage?: GroomStage): Booking => {
  const [h, m] = hm.split(":").map(Number);
  return { id, col, start: h * 60 + m, dur, pet: petId, service, what, status, ...(stage ? { stage } : {}) };
};

export const BOOKINGS: readonly Booking[] = [
  // Dr. Anjali, Consult 1
  bk("b01", "anjali", "9:00", 30, "rani", "vet", "Vaccines", "done"),
  bk("b02", "anjali", "9:30", 30, "momo", "vet", "Check-up", "done"),
  bk("b03", "anjali", "10:15", 30, "tuffy", "vet", "Skin check", "done"),
  bk("b04", "anjali", "11:00", 30, "polo", "vet", "Vaccines", "done"),
  bk("b05", "anjali", "11:45", 30, "lucy", "vet", "Check-up", "waiting"),
  bk("b06", "anjali", "15:00", 30, "leo", "vet", "Check-up", "unconfirmed"),
  bk("b07", "anjali", "16:30", 45, "bella", "vet", "First visit and vaccines", "ai"),
  // Dr. Rahul, Consult 2
  bk("b08", "rahul", "9:15", 30, "sheru", "vet", "Follow-up", "done"),
  bk("b09", "rahul", "10:00", 30, "kitty", "vet", "Vaccines", "done"),
  bk("b10", "rahul", "10:30", 30, "jimmy", "vet", "Ear check", "missed"),
  bk("b11", "rahul", "11:30", 45, "max", "vet", "Limping, left back leg", "inRoom"),
  bk("b12", "rahul", "12:30", 30, "snoopy", "vet", "Check-up", "toCome"),
  bk("b13", "rahul", "17:30", 30, "sweety", "vet", "Vaccines", "toCome"),
  // Surgery room (Dr. Rahul)
  bk("b14", "surgery", "14:00", 90, "tara", "vet", "Spay surgery", "toCome"),
  // Sinan, grooming table 1
  bk("b15", "sinan", "9:00", 45, "tommy", "groom", "Bath and brush", "done", "Picked up"),
  bk("b16", "sinan", "9:45", 60, "bubbles", "groom", "Full groom", "done", "Ready"),
  bk("b17", "sinan", "10:45", 60, "muffin", "groom", "Full groom", "inRoom", "Dry"),
  bk("b18", "sinan", "12:00", 45, "chikku", "groom", "Bath and nails", "waiting", "Checked in"),
  bk("b19", "sinan", "16:00", 90, "ginger", "groom", "Full groom", "toCome", "Booked"),
  // Merin, grooming table 2
  bk("b20", "merin", "9:00", 45, "pixie", "groom", "Bath and brush", "done", "Picked up"),
  bk("b21", "merin", "9:45", 75, "snowy", "groom", "Full groom", "inRoom", "Style"),
  bk("b22", "merin", "11:00", 90, "coco", "groom", "Full groom", "inRoom", "Bath"),
  bk("b23", "merin", "14:30", 90, "daisy", "groom", "Full groom", "toCome", "Booked"),
];

/** The calendar's hours (9 am to 7 pm) */
export const DAY_START = 9 * 60;
export const DAY_END = 19 * 60;

/** Boarding moves still to come today (the calendar's chips and the kennel map) */
export const BOARD_MOVES = [
  { pet: "zara" as PetId, kind: "in" as const, at: "4:00 pm", unit: "K7" },
  { pet: "oreo" as PetId, kind: "out" as const, at: "5:00 pm", unit: "K4" },
  { pet: "shadow" as PetId, kind: "in" as const, at: "5:30 pm", unit: "C6" },
  { pet: "mittens" as PetId, kind: "out" as const, at: "6:00 pm", unit: "C5" },
];

/** The week (Mon 26 Oct to Sun 1 Nov): bookings per day and service, and the month's busy days */
export const WEEK = [
  { day: "Mon 26", vet: 15, groom: 8, board: 2, daycare: 10 },
  { day: "Tue 27", vet: 12, groom: 7, board: 3, daycare: 11 },
  { day: "Wed 28", vet: 14, groom: 9, board: 7, daycare: 11 },
  { day: "Thu 29", vet: 13, groom: 8, board: 4, daycare: 12 },
  { day: "Fri 30", vet: 16, groom: 10, board: 5, daycare: 12 },
  { day: "Sat 31", vet: 18, groom: 14, board: 6, daycare: 9 },
  { day: "Sun 1", vet: 4, groom: 0, board: 3, daycare: 0 },
] as const;

/* ———————————————— today's follow-ups (45, 3 done) ———————————————— */

export type FollowKind = "confirm" | "vaccine" | "groom" | "bill" | "call";
export const FOLLOW_COUNTS: Record<FollowKind, number> = { confirm: 9, vaccine: 17, groom: 8, bill: 6, call: 5 };
export const FOLLOW_TOTAL = 45;
export const FOLLOW_DONE = 3;
export const FOLLOW_LABEL: Record<FollowKind, string> = {
  confirm: "Confirm",
  vaccine: "Vaccines",
  groom: "Grooms",
  bill: "Bills",
  call: "Calls",
};

export type FollowAction = "Let AI call" | "Book" | "Pay link" | "Call" | "Call back" | "View" | "WhatsApp";
export type FollowUp = { id: string; kind: FollowKind; pet?: PetId; who: string; what: string; status: string; tone: Tone; action: FollowAction; done?: boolean };

export const FOLLOW_UPS: readonly FollowUp[] = [
  { id: "f1", kind: "confirm", pet: "leo", who: "Hiba A.", what: "Vet visit today 3:00 pm, not confirmed", status: "Waiting", tone: "due", action: "Let AI call" },
  { id: "f2", kind: "vaccine", pet: "bruno", who: "Arjun M.", what: "Rabies booster due Mon 2 Nov", status: "Reminder sent", tone: "brand", action: "Book" },
  { id: "f3", kind: "groom", pet: "toffee", who: "Sneha G.", what: "Groom due: 7 weeks since the last", status: "Due", tone: "due", action: "Book" },
  { id: "f4", kind: "bill", pet: "rocky", who: "Vivek P.", what: "₹6,800 open for 34 days", status: "Link sent", tone: "overdue", action: "Pay link" },
  { id: "f5", kind: "call", pet: "simba", who: "Nikhil R.", what: "After-surgery check: eating well, wound dry", status: "Done by AI 10:00", tone: "done", action: "View", done: true },
  { id: "f6", kind: "vaccine", pet: "tiger", who: "Sana F.", what: "Tricat overdue since 10 Oct", status: "Overdue", tone: "overdue", action: "Call" },
  { id: "f7", kind: "call", who: "+91 97••• ••560", what: "Missed call at 10:52 am", status: "To return", tone: "due", action: "Call back" },
];

/* ———————————————— money ———————————————— */

export const MONEY_TODAY = {
  collected: 38640,
  byMethod: [
    { method: "UPI", amount: 24380 },
    { method: "Cash", amount: 9860 },
    { method: "Card", amount: 4400 },
  ],
  billed: 46950,
} as const;

/** Still to collect: 23 open bills by age */
export const AGEING = [
  { band: "0 to 30 days", amount: 121300 },
  { band: "31 to 60", amount: 38600 },
  { band: "61 to 90", amount: 17900 },
  { band: "Over 90", amount: 8600 },
] as const;
export const OPEN_BILLS = { count: 23, total: 186400, pastThirty: { count: 6, amount: 65100 } } as const;

/** October 1 to 28, billed by service */
export const OCTOBER_BY_SERVICE: readonly { service: ServiceKey; amount: number }[] = [
  { service: "vet", amount: 412600 },
  { service: "groom", amount: 196400 },
  { service: "board", amount: 168800 },
  { service: "daycare", amount: 71500 },
  { service: "shop", amount: 135000 },
];
export const OCTOBER = { billed: 984300, collected: 871950, throughDay: 28 } as const;

export const SIX_MONTHS = [
  { month: "May", billed: 862400, collected: 840100 },
  { month: "Jun", billed: 805900, collected: 792300 },
  { month: "Jul", billed: 788200, collected: 770400 },
  { month: "Aug", billed: 912700, collected: 895600 },
  { month: "Sep", billed: 946300, collected: 921800 },
  { month: "Oct", billed: 984300, collected: 871950 },
] as const;

export const SEPTEMBER = {
  income: 946300,
  expenses: [
    { label: "Salaries", amount: 296000 },
    { label: "Stock and medicines", amount: 214500 },
    { label: "Rent", amount: 95000 },
    { label: "Groomer commissions", amount: 25200 },
    { label: "Power and water", amount: 41600 },
    { label: "Other", amount: 86600 },
  ],
  expensesTotal: 758900,
  profit: 187400,
  margin: "19.8%",
} as const;

/** Groomer commissions at 12% */
export const COMMISSION_RATE = 0.12;
export const COMMISSIONS = {
  september: [
    { who: "Sinan", base: 112000, amount: 13440 },
    { who: "Merin", base: 98000, amount: 11760 },
  ],
  october: [
    { who: "Sinan", base: 104600, amount: 12552 },
    { who: "Merin", base: 91800, amount: 11016 },
  ],
  octoberTotal: 23568,
} as const;

export type BillLine = { label: string; qty?: number; rate?: number; amount: number; tax: "Exempt" | "GST 18%"; taxAmount: number };
export type Bill = {
  id: string;
  pet: PetId;
  date: string;
  lines: readonly BillLine[];
  total: number;
  payments: readonly { label: string; amount: number }[];
  paid: number;
  balance: number;
  services: readonly ServiceKey[];
  tone: Tone;
  status: string;
};

/** Simba's surgery bill: vet lines exempt, the cone collar at the sample business's 18% */
export const SIMBA_BILL: Bill = {
  id: "INV-2026-0942",
  pet: "simba",
  date: "Mon 26 Oct 2026",
  lines: [
    { label: "Consultation", amount: 500, tax: "Exempt", taxAmount: 0 },
    { label: "Neutering surgery", amount: 6500, tax: "Exempt", taxAmount: 0 },
    { label: "Anaesthesia and monitoring", amount: 1800, tax: "Exempt", taxAmount: 0 },
    { label: "Medicines to take home", amount: 640, tax: "Exempt", taxAmount: 0 },
    { label: "Cone collar, medium (shop)", qty: 1, rate: 350, amount: 350, tax: "GST 18%", taxAmount: 63 },
  ],
  total: 9853,
  payments: [
    { label: "Advance, Mon 26 Oct (cash)", amount: 3000 },
    { label: "UPI, today 11:12 am", amount: 4000 },
  ],
  paid: 7000,
  balance: 2853,
  services: ["vet", "shop"],
  tone: "due",
  status: "Part paid",
};

export const OREO_STAY = { pet: "oreo" as PetId, unit: "K4", nights: 9, rate: 1100, sub: 9900, gst: 1782, total: 11682, deposit: 3000, due: 8682, from: "Mon 19 Oct", to: "Wed 28 Oct, 5:00 pm" };
export const LUNA_STAY = { pet: "luna" as PetId, unit: "C2", nights: 6, rate: 700, sub: 4200, gst: 756, total: 4956, deposit: 1500, due: 3456, from: "Mon 26 Oct", to: "Sun 1 Nov, 11:00 am" };

/** The bills list on the money screen (Simba's first) */
export const BILLS: readonly { id: string; pet: PetId; what: string; total: number; paid: number; balance: number; tone: Tone; status: string; age?: string }[] = [
  { id: "INV-2026-0942", pet: "simba", what: "Surgery, medicines, cone collar", total: 9853, paid: 7000, balance: 2853, tone: "due", status: "Part paid" },
  { id: "INV-2026-0951", pet: "oreo", what: "Boarding, 9 nights (deposit held)", total: 11682, paid: 3000, balance: 8682, tone: "boarding", status: "Due at pickup" },
  { id: "INV-2026-0861", pet: "rocky", what: "Surgery", total: 14800, paid: 8000, balance: 6800, tone: "overdue", status: "34 days", age: "34 days" },
  { id: "INV-2026-0957", pet: "coco", what: "Full groom (package 3 of 6)", total: 0, paid: 0, balance: 0, tone: "done", status: "Package" },
  { id: "INV-2026-0955", pet: "polo", what: "Vaccines, deworming tablets", total: 1850, paid: 1850, balance: 0, tone: "done", status: "Paid" },
  { id: "INV-2026-0953", pet: "kitty", what: "Vaccines, cat litter", total: 2140, paid: 2140, balance: 0, tone: "done", status: "Paid" },
];

/** The membership and package lines (sample prices of the sample business) */
export const PACKAGES = [
  { name: "Grooming pack, 6 full grooms", price: 7800, note: "Coco: 3 of 6 used" },
  { name: "Wellness plan, a year", price: 6500, note: "Vaccines, 2 check-ups, deworming" },
  { name: "Daycare pass, 10 days", price: 4500, note: "Milo: 7 of 10 left" },
] as const;

/* ———————————————— vaccines and the grid ———————————————— */

export type Cell = { text: string; tone: Tone } | null;
export const VACCINE_COLS = ["Rabies", "DHPPi", "Tricat", "Deworming", "Tick and flea"] as const;

/** Due this week (Wed 28 Oct to Tue 3 Nov): 17 vaccines (rabies 8, DHPPi 5, tricat 4) and 9 dewormings; 6 vaccines overdue */
export const DUE_THIS_WEEK = { vaccines: 17, rabies: 8, dhppi: 5, tricat: 4, deworming: 9, overdue: 6 } as const;

export const VACCINE_GRID: readonly { pet: PetId; cells: readonly Cell[] }[] = [
  { pet: "bruno", cells: [{ text: "2 Nov", tone: "due" }, { text: "2 Nov", tone: "due" }, null, { text: "15 Nov", tone: "neutral" }, { text: "10 Nov", tone: "neutral" }] },
  { pet: "ginger", cells: [{ text: "29 Oct", tone: "due" }, { text: "Mar", tone: "done" }, null, { text: "Done", tone: "done" }, { text: "3 Nov", tone: "due" }] },
  { pet: "max", cells: [{ text: "30 Oct", tone: "due" }, { text: "Jan", tone: "done" }, null, { text: "1 Nov", tone: "due" }, { text: "Done", tone: "done" }] },
  { pet: "toffee", cells: [{ text: "31 Oct", tone: "due" }, { text: "Jun", tone: "done" }, null, { text: "Done", tone: "done" }, { text: "Done", tone: "done" }] },
  { pet: "bolt", cells: [{ text: "25 Oct", tone: "overdue" }, { text: "25 Oct", tone: "overdue" }, null, { text: "12 Oct", tone: "overdue" }, null] },
  { pet: "tiger", cells: [{ text: "Feb", tone: "done" }, null, { text: "10 Oct", tone: "overdue" }, { text: "2 Nov", tone: "due" }, null] },
  { pet: "luna", cells: [{ text: "Mar", tone: "done" }, null, { text: "Mar", tone: "done" }, { text: "Done", tone: "done" }, { text: "In stay", tone: "boarding" }] },
  { pet: "oreo", cells: [{ text: "Apr", tone: "done" }, { text: "Apr", tone: "done" }, null, { text: "Done", tone: "done" }, { text: "In stay", tone: "boarding" }] },
];

/* ———————————————— Bruno's record (the pet profile) ———————————————— */

export const BRUNO = {
  pet: "bruno" as PetId,
  chip: "985 1•• ••• ••4417",
  born: "Aug 2022",
  weightKg: 31.2,
  weights: [
    { at: "Nov 2024", kg: 27.8 },
    { at: "Feb 2025", kg: 28.9 },
    { at: "May 2025", kg: 29.6 },
    { at: "Aug 2025", kg: 30.4 },
    { at: "Nov 2025", kg: 30.1 },
    { at: "Feb 2026", kg: 30.8 },
    { at: "Jun 2026", kg: 31.5 },
    { at: "Sep 2026", kg: 31.2 },
  ],
  allergies: ["Chicken in food"],
  alerts: ["Nervous with nail trims", "Second pickup: Kavya M. (sister)"],
  diet: "Adult dog food, fish and rice, 2 meals of 230 g",
  timeline: [
    { label: "Rabies", given: "2 Nov 2025", due: "2 Nov 2026", tone: "due" as Tone },
    { label: "DHPPi", given: "2 Nov 2025", due: "2 Nov 2026", tone: "due" as Tone },
    { label: "Deworming", given: "15 Aug 2026", due: "15 Nov 2026", tone: "neutral" as Tone },
    { label: "Tick and flea", given: "10 Oct 2026", due: "10 Nov 2026", tone: "neutral" as Tone },
  ],
  visits: [
    { date: "12 Sep 2026", what: "Full groom", who: "Merin", service: "groom" as ServiceKey, amount: 1400 },
    { date: "3 Aug 2026", what: "Itchy ears: notes and ear drops", who: "Dr. Anjali", service: "vet" as ServiceKey, amount: 1150 },
    { date: "18 May 2026", what: "Boarding, 4 nights", who: "K2", service: "board" as ServiceKey, amount: 5192 },
    { date: "2 Nov 2025", what: "Yearly check-up and vaccines", who: "Dr. Anjali", service: "vet" as ServiceKey, amount: 2300 },
  ],
  documents: ["Vaccine certificate, Nov 2025 (PDF)", "Records from his last clinic (PDF)", "Hip X-ray, 2024 (image)"],
  nextBooking: "Sat 31 Oct, 11:00 am · Full groom with Merin",
} as const;

/* ———————————————— Max's visit (the consultation) ———————————————— */

export const MAX_VISIT = {
  pet: "max" as PetId,
  vet: "Dr. Rahul",
  started: "11:30 am",
  reason: "Limping on the left back leg since Sunday",
  vitals: [
    { label: "Temperature", value: "38.7 °C" },
    { label: "Heart rate", value: "96 a min" },
    { label: "Breathing", value: "24 a min" },
    { label: "Weight", value: "38.4 kg", note: "0.6 kg less than July" },
    { label: "Body score", value: "5 of 9" },
  ],
  notes: {
    told: "Limping on the left back leg since a run on Sunday. Eating and drinking as usual. No fall seen.",
    found: "Mild swelling at the left knee; pain when the knee is bent. X-ray of the left knee, 2 views, uploaded 11:37 am.",
    assessment: "Knee strain, left back leg. No break seen on the X-ray.",
    plan: "Rest for 2 weeks, short walks on a lead. Pain tablets for 5 days. Physio, 4 sessions. Review on Wed 11 Nov.",
  },
  estimate: [
    { label: "X-ray, left knee, 2 views", amount: 1800, state: "Done" },
    { label: "Pain tablets, 5 days", amount: 420, state: "Today" },
    { label: "Physio, 4 sessions", amount: 2400, state: "From Mon 2 Nov" },
  ],
  estimateTotal: 4620,
  prescription: "Pain tablets for dogs, 5 days, after food, as the label and the vet say",
  review: "Wed 11 Nov, 11:30 am with Dr. Rahul",
  files: ["X-ray, left knee, side view", "X-ray, left knee, front view"],
} as const;

/* ———————————————— grooming (the board) ———————————————— */

export const GROOM_PRICES = [
  { name: "Full groom, small", price: 1100 },
  { name: "Full groom, large", price: 1400 },
  { name: "Bath and brush", price: 800 },
  { name: "Nail trim", price: 250 },
  { name: "Puppy groom", price: 900 },
] as const;

/* ———————————————— boarding (the kennel map) ———————————————— */

export type UnitState = "in" | "outToday" | "inToday" | "free";
export type Unit = { id: string; kind: "dog" | "cat"; pet?: PetId; state: UnitState; note?: string };

const dogUnit = (n: number, petId: PetId | undefined, state: UnitState, note?: string): Unit => ({ id: `K${n}`, kind: "dog", ...(petId ? { pet: petId } : {}), state, ...(note ? { note } : {}) });
const catUnit = (n: number, petId: PetId | undefined, state: UnitState, note?: string): Unit => ({ id: `C${n}`, kind: "cat", ...(petId ? { pet: petId } : {}), state, ...(note ? { note } : {}) });

/** Dogs 12 of 14 (K7 and K12 free; Zara due in K7), cats 4 of 6 (C4 and C6 free; Shadow due in C6) */
export const UNITS: readonly Unit[] = [
  dogUnit(1, "jackie", "in", "Skin tablets 1:00 pm"),
  dogUnit(2, "duke", "in"),
  dogUnit(3, "ruby", "in"),
  dogUnit(4, "oreo", "outToday", "Home 5:00 pm"),
  dogUnit(5, "oscar", "in"),
  dogUnit(6, "tyson", "in", "Walk alone"),
  dogUnit(7, "zara", "inToday", "Arrives 4:00 pm"),
  dogUnit(8, "peanut", "in"),
  dogUnit(9, "rex", "in"),
  dogUnit(10, "cookie", "in"),
  dogUnit(11, "bingo", "in"),
  dogUnit(12, undefined, "free"),
  dogUnit(13, "lily", "in"),
  dogUnit(14, "brownie", "in"),
  catUnit(1, "misty", "in"),
  catUnit(2, "luna", "in", "Home Sun 1 Nov"),
  catUnit(3, "simi", "in"),
  catUnit(4, undefined, "free"),
  catUnit(5, "mittens", "outToday", "Home 6:00 pm"),
  catUnit(6, "shadow", "inToday", "Arrives 5:30 pm"),
];

export const FEEDING = [
  { at: "12:00 pm", what: "Lunch for 9 dogs, 4 cats", who: "Asha", state: "Next" },
  { at: "1:00 pm", what: "Jackie (K1): skin tablets, with food", who: "Joby", state: "Medicine" },
  { at: "2:00 pm", what: "Luna (C2): eye drops, both eyes", who: "Asha", state: "Medicine" },
  { at: "6:00 pm", what: "Dinner for 16; Oreo eats at 4:30 pm before he goes", who: "Asha", state: "Later" },
] as const;

export const OREO_CARD = {
  feeding: ["Own food, 2 meals of 250 g at 8:00 am and 6:00 pm", "Ate all his breakfast today"],
  medicine: "None",
  belongings: ["Lead and collar", "Blue blanket", "Food, 2 kg left"],
  report: "Played in the yard with Milo, walked twice, slept well.",
  reportAt: "10:30 am",
  pickup: "Fathima K. or her son Adil",
} as const;

/* ———————————————— stock and the shop counter ———————————————— */

export type StockItem = { name: string; batch?: string; qty: number; unit: string; reorder: number; expires?: string; daysLeft?: number; price: number };

export const STOCK_VALUE = 284600;

export const STOCK: readonly StockItem[] = [
  { name: "Rabies vaccine", batch: "RB2611", qty: 14, unit: "doses", reorder: 20, expires: "30 Apr 2027", price: 310 },
  { name: "DHPPi vaccine", batch: "DH2608", qty: 22, unit: "doses", reorder: 15, expires: "31 Mar 2027", price: 520 },
  { name: "Tricat vaccine", batch: "FT2605", qty: 9, unit: "doses", reorder: 8, expires: "15 Dec 2026", daysLeft: 48, price: 610 },
  { name: "Deworming tablets, dogs 10 kg", batch: "DW2512", qty: 140, unit: "tablets", reorder: 60, expires: "30 Nov 2026", daysLeft: 33, price: 45 },
  { name: "Oatmeal shampoo, 5 L", qty: 1, unit: "cans", reorder: 2, price: 1850 },
  { name: "Adult dog food, chicken, 10 kg", qty: 3, unit: "bags", reorder: 6, price: 2450 },
  { name: "Ear cleaner, 120 ml", qty: 4, unit: "bottles", reorder: 8, price: 260 },
  { name: "Cat litter, 10 L", qty: 12, unit: "bags", reorder: 6, price: 540 },
];

export const LOW_STOCK = STOCK.filter((s) => s.qty < s.reorder);

export const PURCHASE_ORDER = {
  id: "PO-2026-077",
  lines: [
    { name: "Rabies vaccine", qty: 20, rate: 310 },
    { name: "Adult dog food, chicken, 10 kg", qty: 6, rate: 2450 },
    { name: "Ear cleaner, 120 ml", qty: 10, rate: 260 },
  ],
  total: 23500,
} as const;

/** The counter's catalogue (prices include GST at the sample 18%) */
export type ShopItem = { id: string; name: string; price: number; group: "Food" | "Litter" | "Toys" | "Care" };
export const SHOP_ITEMS: readonly ShopItem[] = [
  { id: "kitten-food", name: "Kitten food, 1.5 kg", price: 890, group: "Food" },
  { id: "litter", name: "Cat litter, 10 L", price: 540, group: "Litter" },
  { id: "feather-toy", name: "Feather toy", price: 249, group: "Toys" },
  { id: "dog-food", name: "Adult dog food, 10 kg", price: 2450, group: "Food" },
  { id: "chew", name: "Rope chew toy", price: 199, group: "Toys" },
  { id: "shampoo", name: "Puppy shampoo, 200 ml", price: 320, group: "Care" },
];

/** Meera N.'s basket: kitten food + 2 litter + a feather toy = ₹2,219 */
export const CART_DEFAULT: Readonly<Record<string, number>> = { "kitten-food": 1, litter: 2, "feather-toy": 1 };
export const SHOP_GST_RATE = 0.18;

/** GST inside a price that includes it, to the paisa */
export const gstInside = (total: number, rate = SHOP_GST_RATE) => Math.round((total * rate * 100) / (1 + rate)) / 100;

/* ———————————————— Tailora Voice (19 calls by 11:40) ———————————————— */

export const CALLS_TODAY = {
  incoming: { booked: 4, moved: 2, questions: 3, handedOver: 3, total: 12 },
  outgoing: { vaccineReminders: 3, pickups: 2, afterSurgery: 1, bills: 1, total: 7 },
  total: 19,
  english: 14,
  malayalam: 5,
} as const;

export type CallRow = { at: string; dir: "In" | "Out"; who: string; what: string; outcome: string; tone: Tone; lang: "English" | "Malayalam" };
export const CALLS: readonly CallRow[] = [
  { at: "11:38 am", dir: "In", who: "Neha J. (new)", what: "Bella: first visit", outcome: "Booked, handed to desk", tone: "brand", lang: "English" },
  { at: "11:02 am", dir: "In", who: "Divya S.", what: "Is Coco ready yet?", outcome: "Answered", tone: "done", lang: "Malayalam" },
  { at: "10:41 am", dir: "In", who: "Ajay T.", what: "Ginger's groom time", outcome: "Moved to 4:00 pm", tone: "done", lang: "English" },
  { at: "10:20 am", dir: "Out", who: "Vivek P.", what: "Rocky: unpaid bill", outcome: "Will pay Friday", tone: "due", lang: "Malayalam" },
  { at: "10:00 am", dir: "Out", who: "Nikhil R.", what: "Simba: after surgery", outcome: "Fine", tone: "done", lang: "English" },
  { at: "9:42 am", dir: "In", who: "Caller, +91 97••• ••118", what: "Dog ate chocolate", outcome: "Handed to Dr. Rahul at once", tone: "overdue", lang: "Malayalam" },
  { at: "9:35 am", dir: "Out", who: "Sneha G.", what: "Toffee: rabies due 31 Oct", outcome: "Booked Fri 30 Oct", tone: "done", lang: "English" },
  { at: "9:20 am", dir: "Out", who: "Irfan M.", what: "Bolt: rabies overdue", outcome: "No answer, try tomorrow", tone: "neutral", lang: "English" },
];

export const LINED_UP = [
  { at: "1:00 pm", who: "Hiba A.", what: "Confirm Leo's 3:00 pm visit" },
  { at: "5:30 pm", who: "3 parents", what: "Pickup tomorrow: time and balance" },
  { at: "Thu 10:00 am", who: "Irfan M.", what: "Bolt's rabies booster, second try" },
] as const;

export const CALL_RULES = [
  "Says it is the centre's AI assistant, and that the call is recorded",
  "Outgoing calls 9:00 am to 6:00 pm",
  "An unanswered parent: at most once a day and twice a week",
  "Never again after a no; never offers or sales",
  "Sick, injured, poisoned or bitten: straight to a person",
] as const;

/** The featured call (11:38 am, English); marked "Sample call" wherever it shows */
export type Line = { who: "ai" | "caller" | "system"; text: string };
export const LIVE_CALL: readonly Line[] = [
  { who: "ai", text: "Hello, this is Sample Pet Care, Kozhikode. I'm the centre's AI assistant, and this call is recorded. Say staff at any time to talk to a person. How can I help?" },
  { who: "caller", text: "Hi, I'd like a check-up for my dog Bella. She's due for her vaccines." },
  { who: "ai", text: "Of course. Is this Bella's first visit with us?" },
  { who: "caller", text: "Yes, first time." },
  { who: "ai", text: "Dr. Anjali is free today at 4:30 pm, or tomorrow at 10:00 am. Which suits you?" },
  { who: "caller", text: "Today, 4:30." },
  { who: "ai", text: "Booked: Bella, first visit and vaccines, today at 4:30 pm with Dr. Anjali. Please bring her old vaccine card. I'll send the details on WhatsApp." },
  { who: "caller", text: "Also, she was sick once on our walk this morning. Is that okay?" },
  { who: "ai", text: "I can't give advice about her health, so I'm passing you to our team now. They can see your booking." },
  { who: "system", text: "Handed to the front desk at 11:40 am, with the summary" },
];

/* ———————————————— automations (34 rules; 32 in the core) ———————————————— */

export type Channel = "WhatsApp" | "SMS" | "Email" | "AI call" | "App" | "Staff";
export type Rule = { id: string; name: string; when: string; channels: readonly Channel[]; on: boolean; week?: string; addOn?: string };

export const RULES: readonly Rule[] = [
  { id: "AR-06", name: "Vaccine due", when: "7 days before the due date", channels: ["WhatsApp", "AI call"], on: true, week: "41 sent · 29 booked" },
  { id: "AR-11", name: "Grooming every 6 weeks", when: "6 weeks after the last groom", channels: ["WhatsApp"], on: true, week: "23 sent · 14 booked" },
  { id: "AR-17", name: "Boarding pickup tomorrow", when: "6:00 pm the day before", channels: ["WhatsApp", "AI call"], on: true, week: "12 sent · 12 confirmed" },
  { id: "AR-19", name: "After-surgery check-in", when: "The next day, 10:00 am", channels: ["WhatsApp", "AI call"], on: true, week: "3 checks · 3 fine" },
  { id: "AR-25", name: "Balance due", when: "3 days after the bill", channels: ["WhatsApp", "AI call"], on: true, week: "9 sent · ₹38,200 paid" },
  { id: "AR-30", name: "Pet birthday", when: "On the day, 10:00 am", channels: ["WhatsApp"], on: true, week: "6 sent" },
  { id: "AR-02", name: "Please confirm", when: "24 hours before a booking", channels: ["WhatsApp", "AI call"], on: true, week: "88 sent · 79 confirmed" },
  { id: "AR-09", name: "Deworming due", when: "3 days before", channels: ["WhatsApp"], on: true, week: "14 sent" },
  { id: "AR-14", name: "Boarding check-in reminder", when: "2 days before a stay", channels: ["WhatsApp"], on: true },
  { id: "AR-16", name: "Daily report card", when: "Each day of a stay", channels: ["WhatsApp"], on: true },
  { id: "AR-12", name: "Groom ready for pickup", when: "When the card moves to Ready", channels: ["WhatsApp"], on: true },
  { id: "AR-24", name: "Food reorder", when: "5 days before the bag runs out", channels: ["WhatsApp"], on: true },
  { id: "AR-01", name: "Booking confirmation", when: "At once", channels: ["WhatsApp", "SMS"], on: true },
  { id: "AR-03", name: "Day-of reminder", when: "3 hours before", channels: ["WhatsApp"], on: true },
  { id: "AR-04", name: "Missed booking", when: "30 minutes after the start", channels: ["WhatsApp"], on: true },
  { id: "AR-05", name: "Next visit set by the vet", when: "3 days before the date", channels: ["WhatsApp", "AI call"], on: true },
  { id: "AR-08", name: "Vaccine overdue", when: "14 and 30 days after", channels: ["WhatsApp", "Staff"], on: true },
  { id: "AR-10", name: "Tick and flea dose due", when: "On the due date", channels: ["WhatsApp"], on: true },
  { id: "AR-13", name: "Before and after photos", when: "When a groom closes", channels: ["WhatsApp"], on: true },
  { id: "AR-15", name: "Vaccines not valid for a stay", when: "At booking and 3 days before", channels: ["WhatsApp", "Staff"], on: true },
  { id: "AR-18", name: "Medicine missed in boarding", when: "30 minutes after the time", channels: ["Staff"], on: true },
  { id: "AR-20", name: "Stitch removal", when: "10 days after surgery", channels: ["WhatsApp"], on: true },
  { id: "AR-21", name: "Medicine course ending", when: "2 days before the end", channels: ["WhatsApp"], on: true },
  { id: "AR-22", name: "Lab results ready", when: "When the vet shares them", channels: ["WhatsApp", "App"], on: true },
  { id: "AR-23", name: "After-visit summary", when: "When a visit closes", channels: ["WhatsApp"], on: true },
  { id: "AR-26", name: "Package nearly used", when: "After the second last use", channels: ["WhatsApp"], on: true },
  { id: "AR-27", name: "Membership renewal", when: "14 and 3 days before", channels: ["WhatsApp"], on: false },
  { id: "AR-28", name: "Receipt", when: "When a payment comes in", channels: ["WhatsApp", "Email"], on: true },
  { id: "AR-29", name: "Feedback request", when: "2 hours after a visit", channels: ["WhatsApp"], on: false },
  { id: "AR-31", name: "Win-back, 12 months", when: "Once, with marketing consent", channels: ["WhatsApp"], on: false },
  { id: "AR-32", name: "Missed call", when: "Within 10 minutes", channels: ["AI call", "Staff"], on: true },
  { id: "AR-33", name: "Low stock and expiring batches", when: "At once; 60 and 30 days", channels: ["Staff"], on: false },
  { id: "AR-07", name: "Freed slot to the waitlist", when: "At once", channels: ["WhatsApp"], on: false, addOn: "With the waitlist" },
  { id: "AR-34", name: "Owner's day summary", when: "8:30 pm", channels: ["WhatsApp"], on: true, addOn: "Add-on" },
];

/** The vaccine rule, opened (its parts and its log in plain words) */
export const VACCINE_RULE = {
  when: "A vaccine's due date is 7 days away",
  ifs: ["The pet is not marked as passed away", "No visit is booked before the due date", "The parent agreed to WhatsApp"],
  send: ["WhatsApp, in the parent's language, with times to book", "No booking in 3 days: an AI call (Tailora Voice)", "Still nothing: a follow-up for the front desk"],
  at: ["9:00 am to 8:00 pm only", "At most 2 messages a week", "AI calls 9:00 am to 6:00 pm"],
  log: [
    "9:00 am · Bruno (Arjun M.): rabies booster due Mon 2 Nov. WhatsApp sent, read 9:14 am.",
    "9:00 am · Ginger (Ajay T.): rabies due Thu 29 Oct. Booked by the parent for Thu 10:30 am.",
    "9:20 am · Bolt (Irfan M.): no answer. Next try Thu 10:00 am, then the desk.",
    "9:35 am · Toffee (Sneha G.): no booking after 3 days. AI call: booked Fri 30 Oct.",
  ],
} as const;

/* ———————————————— Ask Tailora ———————————————— */

export type AskChip = "rabies" | "bookBruno" | "collect" | "boarding";
export const ASK_CHIPS: readonly { id: AskChip; q: string }[] = [
  { id: "rabies", q: "Which dogs are due for rabies boosters this month?" },
  { id: "bookBruno", q: "Book Bruno for grooming on Saturday at 11" },
  { id: "collect", q: "How much is still to collect?" },
  { id: "boarding", q: "Who is in boarding tonight?" },
];

export const ASK_ANSWERS: Record<AskChip, { lead: string; rows?: readonly { pet?: PetId; text: string; tone?: Tone; chip?: string }[]; lookedUp: string; actions?: readonly string[] }> = {
  rabies: {
    lead: "4 dogs still need a rabies booster in October. 3 are due by the 31st and 1 is overdue.",
    rows: [
      { pet: "ginger", text: "Ginger, Ajay T. · due Thu 29 Oct", tone: "due", chip: "Booked" },
      { pet: "max", text: "Max, Joseph K. · due Fri 30 Oct", tone: "due", chip: "Reminder sent" },
      { pet: "toffee", text: "Toffee, Sneha G. · due Sat 31 Oct", tone: "due", chip: "Booked" },
      { pet: "bolt", text: "Bolt, Irfan M. · overdue since 25 Oct", tone: "overdue", chip: "No reply" },
    ],
    lookedUp: "Vaccines · rabies · dogs · due 1 to 31 Oct · not given",
    actions: ["Ask Tailora Voice to call Irfan M.", "Send Max's parent the free times"],
  },
  bookBruno: {
    lead: "Merin is free on Saturday 31 October at 11:00 am. Here is the booking for you to check.",
    lookedUp: "Pets · Bruno (Arjun M.) · grooming slots · Sat 31 Oct",
  },
  collect: {
    lead: "₹1,86,400 is still to collect on 23 bills. 6 bills are past 30 days, ₹65,100 together. The largest is Rocky's ₹6,800.",
    rows: [
      { text: "0 to 30 days · ₹1,21,300" },
      { text: "31 to 60 days · ₹38,600" },
      { text: "61 to 90 days · ₹17,900" },
      { text: "Over 90 days · ₹8,600", tone: "overdue" },
    ],
    lookedUp: "Bills · balance above zero · by age · all services",
    actions: ["Send pay links to the 6 past 30 days"],
  },
  boarding: {
    lead: "16 pets are staying tonight: 12 dogs and 4 cats. Still to come today: 2 check-outs and 2 check-ins.",
    rows: [
      { pet: "oreo", text: "Oreo goes home 5:00 pm (K4)", tone: "boarding" },
      { pet: "mittens", text: "Mittens goes home 6:00 pm (C5)", tone: "boarding" },
      { pet: "zara", text: "Zara arrives 4:00 pm (K7)", tone: "brand" },
      { pet: "shadow", text: "Shadow arrives 5:30 pm (C6)", tone: "brand" },
    ],
    lookedUp: "Stays · tonight · Wed 28 Oct · dogs and cats",
  },
};

/** The booking the Confirm card shows */
export const BRUNO_BOOKING = {
  pet: "bruno" as PetId,
  service: "Full groom, large",
  when: "Sat 31 Oct, 11:00 am",
  who: "Merin",
  length: "90 minutes",
  price: 1400,
  alert: "Nervous with nail trims",
  message: "WhatsApp confirmation to Arjun M.",
} as const;

/* ———————————————— the pet parent app (Meera N.) ———————————————— */

export const APP = {
  parent: "meera" as ParentId,
  pets: ["luna", "pepper"] as const satisfies readonly PetId[],
  report: {
    at: "10:30 am",
    by: "Asha",
    notes: ["Ate all her breakfast", "Played with the feather toy", "Brushed, litter normal", "Eye drops at 2:00 pm as the vet asked"],
  },
  visits: [
    { when: "Sun 1 Nov, 11:00 am", what: "Luna goes home from boarding" },
    { when: "Sat 7 Nov, 10:30 am", what: "Pepper: nail trim with Sinan" },
    { when: "Fri 12 Mar 2027", what: "Luna: yearly vaccines due" },
  ],
  vaccines: [
    { pet: "luna" as PetId, label: "Tricat", given: "12 Mar 2026", due: "12 Mar 2027" },
    { pet: "luna" as PetId, label: "Rabies", given: "12 Mar 2026", due: "12 Mar 2027" },
    { pet: "pepper" as PetId, label: "Health check", given: "4 Jun 2026", due: "Jun 2027" },
  ],
  messages: [
    { from: "Sample Pet Care", text: "Luna's report card is ready, with a photo.", at: "10:31 am" },
    { from: "You", text: "Thank you! Can I pick her up at 11 on Sunday?", at: "10:40 am" },
    { from: "Sample Pet Care", text: "Yes, 11:00 am Sunday is booked.", at: "10:42 am" },
  ],
} as const;

/** The app's labels in English and Malayalam (to be read by a native speaker before any print; plan.md §12) */
export const APP_LABELS = {
  en: { pets: "My pets", today: "Today", card: "Vaccine card", visits: "Visits", bills: "Bills", book: "Book", messages: "Messages", report: "Today's report card", pay: "Pay with UPI", hello: "Hello, Meera" },
  ml: { pets: "എന്റെ പെറ്റുകൾ", today: "ഇന്ന്", card: "വാക്സിൻ കാർഡ്", visits: "സന്ദർശനങ്ങൾ", bills: "ബില്ലുകൾ", book: "ബുക്ക് ചെയ്യുക", messages: "സന്ദേശങ്ങൾ", report: "ഇന്നത്തെ റിപ്പോർട്ട്", pay: "UPI വഴി അടയ്ക്കുക", hello: "നമസ്കാരം, മീര" },
} as const;

/* ———————————————— the sums (scripts/pets-kit.test.mjs proves each) ———————————————— */

export const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);
