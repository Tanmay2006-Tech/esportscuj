// Phase 1 content mirrored from the original SITE object in public/home.html.
// Keep event names, placements, participant names, and records aligned with that source.
export const siteData = {
  eventSummary: [
    { label: "Dominion 2026", value: "Completed" },
    { label: "Anantkhel 2026", value: "Completed" },
    { label: "2026 competitions", value: "Seven across two events" },
    { label: "Dominion venue", value: "Pre-Fabricated Building" },
  ],
  dominion: {
    name: "Dominion 2026",
    occasion: "Engineering Day 2026",
    date: "15 September 2026",
    venue: "Pre-Fabricated Building",
    games: [
      { name: "BGMI", winner: "Team Economics" },
      { name: "Free Fire", winner: "Team NOTS (CSE)" },
    ],
  },
  anantkhel: {
    results: [
      {
        game: "BGMI",
        category: "Open",
        places: [
          { place: 1, medal: "Gold", department: "Mathematics" },
          { place: 2, medal: "Silver", department: "Economics" },
        ],
      },
      {
        game: "Call of Duty",
        category: "Open",
        places: [
          {
            place: 1,
            medal: "Gold",
            department: "Computer Science and Engineering (CSE)",
          },
          {
            place: 2,
            medal: "Silver",
            department: "Computer Science and Engineering (CSE)",
          },
        ],
      },
      {
        game: "Free Fire",
        category: "Open",
        places: [
          {
            place: 1,
            medal: "Gold",
            department: "Computer Science and Engineering (CSE)",
          },
          {
            place: 2,
            medal: "Silver",
            department: "Computer Science and Engineering (CSE)",
          },
        ],
      },
      {
        game: "Valorant",
        category: "Open",
        places: [
          {
            place: 1,
            medal: "Gold",
            department: "Electronic and Communication Engineering (ECE)",
          },
          {
            place: 2,
            medal: "Silver",
            department: "Computer Science and Engineering (CSE)",
          },
        ],
      },
    ],
    tekken8: [
      {
        category: "Women's Category",
        participants: [
          { name: "Anandi Mahajan", department: "CSE" },
          { name: "Ujjaini Balwal", department: "CSE" },
          { name: "Pooja Choudhary", department: "CSE" },
        ],
      },
      {
        category: "Open Category",
        participants: [
          { name: "Himanshu Singh Jamwal", department: "Zoology" },
          { name: "Samanpreet Singh", department: "ECE" },
          { name: "Tanvir Singh", department: "Economics" },
        ],
      },
    ],
  },
  ticker: [
    "Dominion 2026",
    "Engineering Day 2026",
    "BGMI · Team Economics",
    "Free Fire · Team NOTS (CSE)",
    "Anantkhel 2026",
    "BGMI · Call of Duty · Free Fire · Valorant · Tekken 8",
  ],
  stats: [
    { v: "05", l: "Tournament events held" },
    { v: "07", l: "Game competitions in 2026" },
    { v: "02", l: "Organizing committee" },
    { v: "04", l: "Inter-college titles" },
  ],
  achievements: [
    {
      pos: "1",
      posLabel: "Champions",
      gold: true,
      title: "BGMI — Champions",
      host: "Convoquer '25, IIT Jammu",
      year: "2025",
    },
    {
      pos: "3",
      posLabel: "Bronze",
      gold: false,
      title: "Valorant — Bronze",
      host: "Convoquer '25, IIT Jammu",
      year: "2025",
    },
    {
      pos: "1",
      posLabel: "1st Place",
      gold: true,
      title: "Free Fire — Champions",
      host: "Convoquer '26, IIT Jammu",
      year: "2026",
    },
    {
      pos: "3",
      posLabel: "Bronze",
      gold: false,
      title: "BGMI — Third Position",
      host: "Convoquer '26, IIT Jammu",
      year: "2026",
    },
  ],
  archive: [
    {
      year: "2024",
      title: "Tyrants League",
      game: "Valorant",
      date: "22 February 2024",
      venue: "PMMM IT Lab",
      note: "Run as part of UDAAN 2024 with the Office of the Dean, Students' Welfare.",
    },
    {
      year: "2024",
      title: "Scholars — Survival",
      game: "BGMI",
      date: "15 September 2024",
      venue: "Central University of Jammu",
      note: "An Engineers' Day tournament, run with the Department of CSE.",
    },
    {
      year: "2025",
      title: "Headshot Havoc",
      game: "Valorant",
      date: "23–24 September 2025",
      venue: "PMMM IT Lab",
      note: "5v5, open to all departments, with PCs provided for the university matches.",
    },
  ],
  committee: [
    { name: "Naman Khajuria", roll: "24BECSE33", year: "3rd Year", role: "President & Convener" },
    { name: "Laksh Jamwal", roll: "23BECSE29", year: "4th Year", role: "Vice President & Co-Convener" },
  ],
  volunteers: [
    { name: "Mahi Priyadarshi", roll: "24BECSE26", year: "3rd Year" },
    { name: "Rudrakshi Choudhary", roll: "24BECSE31", year: "3rd Year" },
    { name: "Ruhaan Fariz", roll: "24BECSE49", year: "3rd Year" },
    { name: "Sahil Khanna", roll: "24BECSE50", year: "3rd Year" },
    { name: "Sahil Verma", roll: "24BECSE51", year: "3rd Year" },
  ],
  faculty: ["Dr. Neerendra Kumar", "Dr. Gourav Kumar", "Mr. Arun Kumar Sharma"],
  principles: [
    { w: "Compete", d: "Run tournaments on campus that people actually want to win." },
    { w: "Create", d: "Posters, casts, clips and coverage made by students." },
    { w: "Connect", d: "A room, a server, and a reason for players across departments to meet." },
  ],
} as const;

export const games = ["BGMI", "Free Fire", "Valorant", "Call of Duty"] as const;

// Add each game's active registration URL when a tournament is accepting entries.
export const gameRegistrationUrls: Record<(typeof games)[number], string | null> = {
  BGMI: null,
  "Free Fire": null,
  Valorant: null,
  "Call of Duty": null,
};
