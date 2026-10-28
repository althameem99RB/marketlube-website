import type { ConceptEntry } from "../concept-builds";

const entry: ConceptEntry = {
  slug: "gym-website-kuwait",
  brand: "Shadd Athletic Club",
  brandAr: "نادي شَدّ الرياضي",
  tagline: "Put your strength into it.",
  industry: "Fitness",
  kind: "gym website",
  city: "Salmiya",
  country: "Kuwait",
  market: "kuwait",
  title: "Gym Website Design for Kuwait: Concept Build",
  description:
    "A class timetable with places left, a Ramadan week and a membership builder in dinars: our concept build of a gym website for a fictional Salmiya club.",
  kicker: "Gym website design for Salmiya, a concept build",
  summary:
    "Shadd Athletic Club is an imaginary strength and fitness club in Salmiya, Kuwait, with a men's floor, a separate ladies' floor and kids classes. Its coaches, classes and prices exist only in the demo, yet the homepage behaves the way a club's own site should: the weekly timetable filters, the Ramadan switch swaps the whole week, a trial hold takes a place off the count and the membership builder totals a plan in Kuwaiti dinar.",
  decisions: [
    {
      title: "The timetable is the hero",
      body: "People choosing a gym in Salmiya want to know whether a class fits their week before they read anything else. So the hero points straight at the week, and the timetable follows it: seven numbered day columns with times, coaches, levels and a bar showing the places left. On a phone it becomes a day picker that opens on today, with the filters folded into one row.",
    },
    {
      title: "One colour for each floor",
      body: "Red always means the men's floor, steel blue the ladies' floor and black the kids and family classes, in the timetable, the floor cards and the booking form alike. A visitor can scan the week for their own floor without reading a label. The ladies' floor then gets its own band on women coaches, private changing rooms, no cameras inside and a separate side-street entrance.",
    },
    {
      title: "A real Ramadan week",
      body: "In Kuwait the gym year changes shape for a month, with training moved to the hours after iftar. A switch on the timetable swaps in the late-night Ramadan week, turns the poster band black, updates the opening hours in the builder and remembers the choice for the next visit. The Ramadan band lists the hours before iftar and after it, floor by floor.",
    },
    {
      title: "Pinned to the club noticeboard",
      body: "The page is designed like a sports poster pinned to a club noticeboard: solid blocks of track red, steel blue and black on chalk, tall condensed Big Shoulders Display type and huge numerals. The photographs show the floors and classes from behind, with no faces.",
    },
  ],
  sections: [
    "Hero and weekly timetable",
    "Two floors",
    "Ladies' floor",
    "Membership and builder",
    "Free trial booking",
    "Personal training",
    "The floor",
    "Ramadan nights",
    "Kids and family",
    "Visit and map",
    "Health note and FAQ",
    "Closing call to action",
  ],
  features: [
    "Weekly timetable of 32 classes with filters for floor, time of day, class type and level, a live count of what is showing and an animated reshuffle as filters change",
    "Ramadan switch that swaps in the late-night week, changes the hours shown and is remembered on the next visit",
    "Day picker on phones that opens on today, with arrow-key navigation, and a 'Filter classes' row that folds the filters away",
    "Tap any class to hold a trial place: a short form opens, the places left drop by one and the held class appears in the membership builder (nothing is sent)",
    "Membership builder for term, floor, personal training, extra freeze days and a kids pass, with the total in Kuwaiti dinar and the two-part instalment shown on 6 and 12-month plans",
    "Four-step free trial booking that offers the real classes on the chosen floor and day, plus personal training and corporate enquiry forms (none of them send anything)",
    "Headlines that rise in line by line, timetable numerals and capacity bars that fill on arrival, and smooth scrolling, all of which stay still on a phone or computer set to reduce motion",
  ],
  languages: ["English"],
  palette: [
    { hex: "#F4F2EC", name: "Chalk" },
    { hex: "#C33A2C", name: "Track red" },
    { hex: "#4D6B82", name: "Steel blue" },
    { hex: "#191919", name: "Rubber black" },
    { hex: "#C9C7C1", name: "Concrete" },
  ],
  fonts: ["Big Shoulders Display", "Barlow", "Cairo"],
  stack: [
    "Hand-built HTML, CSS and JavaScript, no framework",
    "GSAP 3.15.0 with ScrollTrigger, SplitText and Flip",
    "Lenis 1.3.26 smooth scrolling",
    "Photographs generated with Higgsfield (Nano Banana Pro), served as WebP, with AVIF for the hero",
    "Big Shoulders Display and Barlow from Google Fonts, with Cairo loaded only for the letters of the Arabic name",
    "Homepage weight about 650 KB on desktop and about 440 KB on a phone, measured on our machine on 28 Oct 2026",
  ],
  countryPage: "/website-development-company-kuwait",
  faqs: [
    {
      question: "How should a gym in Kuwait show its classes and prices online?",
      answer:
        "Put the class timetable high on the homepage, with times, coaches, levels and how many places are left, and give the prices in Kuwaiti dinar with what each plan includes. Then cover the opening hours for each floor, the free trial or day pass, parking and how to find the club. A short health note and a FAQ answer the questions the front desk hears every day.",
      informational: true,
    },
    {
      question: "How should a gym website in Kuwait present a ladies' floor?",
      answer:
        "Give it its own section rather than a line in the facilities list. Women deciding on a club look for a separate entrance, women coaches, private changing rooms and whether anyone can see in, so say each of these plainly. A separate contact for the ladies' team and a way to book a visit to the floor before joining help too.",
      informational: true,
    },
    {
      question: "Should a gym website in Kuwait have a Ramadan timetable?",
      answer:
        "Yes, if the club changes its hours for the month, which most do. Members want to see the sessions before iftar, the late-night classes and the closing times for each floor without calling. A switch that changes the whole timetable keeps one page up to date instead of a separate notice that goes stale.",
      informational: true,
    },
  ],
  added: "2026-10-27",
};

export default entry;
