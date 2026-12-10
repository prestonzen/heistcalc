// GTA Online weekly event data, newest first. Updated each Thursday after Rockstar's weekly reset.
// Used by /gta-online-weekly-update/ and the Worker's weekly Discord summary.

export interface Week {
  start: string; // Thursday the event starts, YYYY-MM-DD
  end: string;
  title: string;
  summary: string;
  bonuses: { activity: string; reward: string }[];
  heistNotes: string[];
  discounts: { item: string; off: string }[];
  podium: string | null;
  prizeRide: string | null;
  salvageYard: string[];
  events: string[];
  gtaPlus: string[];
  pantherGuaranteed: boolean | null;
  confirmedBy: "newswire" | "third-party";
  sources: string[];
  /** Items only reported by third-party sites, not Rockstar's Newswire. */
  thirdParty?: string[];
}

export const WEEKS: Week[] = [
  {
    "start": "2026-12-10",
    "end": "2026-12-16",
    "title": "Aviation Week: 4X Junk Energy Skydives and 3X Project Overthrow",
    "summary": "Junk Energy Skydives pay quadruple and Project Overthrow missions pay triple, with several other activities doubled. The Mammoth Avenger is discounted by 40%, and the Lampadati Tigon is on the Lucky Wheel podium.",
    "bonuses": [
      {
        "activity": "Junk Energy Skydives",
        "reward": "4X GTA$ and RP"
      },
      {
        "activity": "Project Overthrow Missions",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Air Freight Cargo Sell Missions",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "LSA Operations",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Flight School Lessons",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Stockpile",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Community Race Series",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Weekly Challenge: complete one Project Overthrow mission",
        "reward": "GTA$100,000"
      }
    ],
    "heistNotes": [
      "Kortz Center Heist primary targets this week: Trust, Brother Brother and The Girl With the Pearl Necklace. No heist bonus is listed."
    ],
    "discounts": [
      {
        "item": "Mammoth Avenger and Avenger upgrades",
        "off": "40%"
      },
      {
        "item": "Lampadati Cinquemila",
        "off": "30%"
      },
      {
        "item": "Dinka RT3000",
        "off": "30%"
      },
      {
        "item": "Fathom FR36",
        "off": "30%"
      },
      {
        "item": "Vapid GB200",
        "off": "30%"
      },
      {
        "item": "Zirconium Journey II",
        "off": "30%"
      },
      {
        "item": "Bravado Gauntlet Hellfire",
        "off": "30%"
      },
      {
        "item": "Coil Brawler",
        "off": "30%"
      },
      {
        "item": "Lampadati Casco",
        "off": "30%"
      }
    ],
    "podium": "Lampadati Tigon",
    "prizeRide": "Truffade Z-Type: place top 5 in the LS Car Meet Series",
    "salvageYard": [
      "The Gangbanger Robbery: Albany Brigham",
      "The Cargo Ship Robbery: Bravado Gauntlet Hellfire",
      "The Duggan Robbery: Vysser Neo"
    ],
    "events": [
      "FIB Priority File: The Brute Force File.",
      "Premium Race: Cutting Coroners (Supers). Time Trial: Down Chiliad. HSW Time Trial: Pacific Bluffs to Mount Gordo.",
      "HSW Test Ride: Benefactor Stirling GT.",
      "Gun Van: Battle Rifle 30% off."
    ],
    "gtaPlus": [
      "Free Gun Van weapons, including the Combat Shotgun and Railgun",
      "20% off Gun Van weapons",
      "Two Lucky Wheel spins per 24 hours"
    ],
    "pantherGuaranteed": null,
    "confirmedBy": "third-party",
    "sources": [
      "https://www.igrandtheftauto.com/gtaonline/news/this-week-in-gta-online-december-10-16-2026",
      "https://www.gtaboss.gg/gta-5-online/gta-online-weekly-updates"
    ]
  },
  {
    "start": "2026-11-12",
    "end": "2026-11-18",
    "title": "Last Event Week Before GTA VI: 4X Freemode Challenges and New Kortz Center Targets",
    "summary": "Freemode Challenges pay quadruple, Stunt Races and the Community Series pay triple, and Contact Missions stay doubled. The Kortz Center Heist rotates to a new set of primary targets.",
    "bonuses": [
      {
        "activity": "Freemode Challenges",
        "reward": "4X GTA$ and RP"
      },
      {
        "activity": "Stunt Race Series",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Community Series",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Contact Missions (through December 2)",
        "reward": "2X GTA$ and RP (4X for GTA+)"
      },
      {
        "activity": "Sumo (Remix)",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Weekly Challenge: win two Stunt Races",
        "reward": "GTA$100,000"
      }
    ],
    "heistNotes": [
      "The Kortz Center Heist primary targets this week: In Excess of Success, What are Melons? and Breathless.",
      "One report says the first-completion bonus resets this week and that finishing the Kortz Center Heist without dying adds GTA$400,000."
    ],
    "discounts": [
      {
        "item": "Canis Castigator",
        "off": "30%"
      },
      {
        "item": "Declasse Hotring Sabre",
        "off": "30%"
      },
      {
        "item": "Declasse Impaler LX",
        "off": "30%"
      },
      {
        "item": "Declasse Tahoma Coupe",
        "off": "30%"
      },
      {
        "item": "Dewbauchee Vagner",
        "off": "30%"
      },
      {
        "item": "Karin Vivanite",
        "off": "30%"
      },
      {
        "item": "MTL Wastelander",
        "off": "30%"
      },
      {
        "item": "Obey I-Wagen",
        "off": "30%"
      },
      {
        "item": "Obey Tailgater S",
        "off": "30%"
      },
      {
        "item": "Übermacht Rebla GTS",
        "off": "30%"
      }
    ],
    "podium": "Karin Everon",
    "prizeRide": "Western Powersurge: place top 4 in an LS Car Meet Race two days in a row",
    "salvageYard": [
      "The Gangbanger Robbery: Canis Seminole Frontier",
      "The McTony Robbery: Karin Hotring Everon",
      "The Cargo Ship Robbery: Grotti Stinger TT"
    ],
    "events": [
      "FIB Priority File: The Brute Force File, paying double.",
      "Premium Test Ride: Weeny Issi Rally.",
      "Premium Race: Down the Drain. Time Trial: Calafia Way. HSW Time Trial: Sandy Shores to La Puerta.",
      "Gun Van: Baseball Bat and Knife free, Tactical SMG 40% off."
    ],
    "gtaPlus": [
      "Gun Van: 40% off the Combat Shotgun and 80% off Armor",
      "Two Lucky Wheel spins per 24 hours"
    ],
    "pantherGuaranteed": null,
    "confirmedBy": "third-party",
    "sources": [
      "https://www.gtabase.com/gta-online/this-week-bonuses-discounts/",
      "https://rockstarintel.com/gta-online-event-week-the-heist-event-november-12th-18th/"
    ]
  },
  {
    "start": "2026-11-05",
    "end": "2026-11-11",
    "title": "Heist Event: 2X First-Time Bonuses and a Guaranteed Panther Statue",
    "summary": "This week is all about heists. First-time completion bonuses are doubled on the Original Heists, The Doomsday Heist and The Diamond Casino Heist, the Panther Statue is guaranteed at Cayo Perico on your first approach, and The Kortz Center Heist gets its first Heist Event.",
    "bonuses": [
      {
        "activity": "Original Heists (first-time completion bonuses)",
        "reward": "2X GTA$"
      },
      {
        "activity": "The Doomsday Heist (first-time completion bonuses)",
        "reward": "2X GTA$"
      },
      {
        "activity": "The Diamond Casino Heist (first-time completion bonuses)",
        "reward": "2X GTA$"
      },
      {
        "activity": "KnoWay Out (first completion)",
        "reward": "2X GTA$"
      },
      {
        "activity": "Mansion Raid",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Community Series",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Weekly Challenge: win an Adversary Mode",
        "reward": "GTA$100,000"
      }
    ],
    "heistNotes": [
      "The Kortz Center Heist: The Outcome of Endeavour is guaranteed, a painting that was previously limited to Elitist status in the summer Fine Art Collector program.",
      "Kortz Center primary targets this week: The Outcome of Endeavour, To Beat About the Bush, Hare Oneself Think and True Love.",
      "Doubled completion bonuses only apply to your first completion, so finish each heist once before repeating any.",
      "Find a crew in #the-heist-board on the Rockstar Games Discord."
    ],
    "discounts": [
      {
        "item": "High-End Apartments",
        "off": "40%"
      },
      {
        "item": "Casino Penthouse",
        "off": "40%"
      },
      {
        "item": "Facilities",
        "off": "40%"
      },
      {
        "item": "Casino Penthouse Upgrades and Modifications",
        "off": "40%"
      },
      {
        "item": "Facility Upgrades and Modifications",
        "off": "40%"
      },
      {
        "item": "Grotti Veleno GT (first ever sale)",
        "off": "25%"
      },
      {
        "item": "Benefactor Vorschlaghammer",
        "off": "30%"
      },
      {
        "item": "Cheval Taipan",
        "off": "30%"
      },
      {
        "item": "Dinka Blista Kanjo",
        "off": "30%"
      },
      {
        "item": "Grotti Cheetah",
        "off": "30%"
      },
      {
        "item": "HVY Insurgent",
        "off": "30%"
      },
      {
        "item": "Invetero Coquette D5",
        "off": "30%"
      },
      {
        "item": "Maibatsu Penumbra FF",
        "off": "30%"
      },
      {
        "item": "Pegassi Reaper",
        "off": "30%"
      },
      {
        "item": "Western Company Besra",
        "off": "30%"
      },
      {
        "item": "Western Rampant Rocket",
        "off": "30%"
      }
    ],
    "podium": "Överflöd Entity XXR",
    "prizeRide": "Annis Hellion: place top 5 in the LS Car Meet Series three days in a row",
    "salvageYard": [
      "The Podium Robbery: Annis Hellion",
      "The Cargo Ship Robbery: Truffade Z-Type",
      "The McTony Robbery: Lampadati Cinquemila"
    ],
    "events": [
      "Free Mansion painting: play any time through November 11 to get The Great Circle Back.",
      "Coming November 12 to December 2: Contact Missions pay 2X GTA$ and RP (4X for GTA+), Freemode Challenges pay 4X, the Stunt Race Series pays 3X, Sumo (Remix) pays 2X and the Community Series pays 3X."
    ],
    "gtaPlus": [
      "Grotti Itali RSX, free to claim through December 9",
      "Monthly GTA$500,000 deposit",
      "Gun Van: 40% off the Compact EMP Launcher and 80% off Armor"
    ],
    "pantherGuaranteed": true,
    "confirmedBy": "newswire",
    "sources": [
      "https://www.rockstargames.com/newswire/article/4k17a844oakk5o/take-down-the-kortz-center-and-more-high-value-targets-in-this-week-s",
      "https://www.gtabase.com/gta-online/weekly-update-bonuses-discounts",
      "https://www.gtaboom.com/gta-online-heists-week-november-2026"
    ],
    "thirdParty": [
      "Mansion Raid and Community Series multipliers",
      "Weekly Challenge reward",
      "Kortz Center target list",
      "30% vehicle discounts",
      "podium, Prize Ride and Salvage Yard vehicles",
      "Gun Van discounts"
    ]
  },
  {
    "start": "2026-10-29",
    "end": "2026-11-04",
    "title": "Halloween Finale: 10-Wave Survival Challenge and Last Week of 40% Off Agencies",
    "summary": "The Halloween event wraps up with triple payouts still running on Survivals and Slasher. A no-death Survival challenge is the last step toward the GTA$2,000,000 October bonus, and Agencies are 40% off for the final week.",
    "bonuses": [
      {
        "activity": "Halloween Survivals (Ludendorff Cemetery, Cayo Perico, Alien Survivals)",
        "reward": "3X GTA$ and RP (6X for GTA+)"
      },
      {
        "activity": "Halloween Featured Series (Slasher, including Ramius Slasher)",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "San Andreas Super Sport Series (Hotring and Random Transform Races)",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Community Mission Series",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Bail Office Standard and Most Wanted Targets",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Dispatch Work",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "UFO Business Battles",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Jack O' Lanterns",
        "reward": "2X GTA$ and RP (4X for GTA+)"
      },
      {
        "activity": "Ghosts Exposed",
        "reward": "2X GTA$ (4X for GTA+)"
      },
      {
        "activity": "Weekly Challenge: survive 10 waves of any Survival without dying",
        "reward": "GTA$250,000 + Slasher Clown Outfit"
      },
      {
        "activity": "Complete every October Weekly Challenge",
        "reward": "GTA$2,000,000 (within 72 hours)"
      }
    ],
    "heistNotes": [
      "Kortz Center primary targets this week: I, Fruit, Until Death and Gone To Seed."
    ],
    "discounts": [
      {
        "item": "Agencies, including upgrades and modifications",
        "off": "40%"
      },
      {
        "item": "LCC Sanctus",
        "off": "40%"
      },
      {
        "item": "Albany Brigham",
        "off": "40%"
      },
      {
        "item": "Albany Lurcher",
        "off": "40%"
      },
      {
        "item": "Albany Fränken Stange",
        "off": "40%"
      },
      {
        "item": "Declasse Tornado Rat Rod",
        "off": "40%"
      },
      {
        "item": "Vapid FMJ",
        "off": "30%"
      },
      {
        "item": "MTL Dune",
        "off": "30%"
      },
      {
        "item": "Vapid Firebolt ASP",
        "off": "30%"
      },
      {
        "item": "Karin Futo GTX",
        "off": "30%"
      },
      {
        "item": "Invetero Coquette D10",
        "off": "30%"
      },
      {
        "item": "Pegassi Infernus Classic",
        "off": "30%"
      },
      {
        "item": "Übermacht Zion Classic",
        "off": "30%"
      },
      {
        "item": "Shitzu Keitora",
        "off": "30%"
      },
      {
        "item": "Bravado Gauntlet Classic",
        "off": "30%"
      },
      {
        "item": "Gun Van: Service Carbine",
        "off": "30%"
      }
    ],
    "podium": "Progen GP1",
    "prizeRide": "Karin Previon: place top 5 in the LS Car Meet Series two days in a row",
    "salvageYard": [
      "The Duggan Robbery: Albany Fränken Stange",
      "The Podium Robbery: Karin Boor",
      "The Gangbanger Robbery: Lampadati Cinquemila"
    ],
    "events": [
      "Final week of the October Halloween event.",
      "Login rewards: Brown Vintage Skull Mask, Halloween Chute Bag and Día de Muertos gifts.",
      "Gun Van: The Shocker is free."
    ],
    "gtaPlus": [
      "Gun Van: 50% off the Widowmaker, Up-n-Atomizer and Unholy Hellbringer"
    ],
    "pantherGuaranteed": null,
    "confirmedBy": "third-party",
    "sources": [
      "https://timesaver.gg/blog/gta-online-weekly-update-october-29-november-4-2026",
      "https://www.rockstargames.com/newswire/article/39a22k25434a53/experience-halloween-thrills-all-throughout-october-in-gta-online"
    ]
  },
  {
    "start": "2026-10-22",
    "end": "2026-10-28",
    "title": "Halloween Event Week 4: Short Trips Bonus and New Kortz Center Targets",
    "summary": "The Halloween event enters its fourth week with triple payouts on Survivals, Slasher and the race series. Finishing all three Short Trips pays a GTA$500,000 bonus, Agencies are 40% off, and three new Kortz Center Heist targets rotate in.",
    "bonuses": [
      {
        "activity": "Halloween Survivals (Ludendorff Cemetery, Cayo Perico, Alien Survivals)",
        "reward": "3X GTA$ and RP (6X for GTA+)"
      },
      {
        "activity": "Halloween Featured Series (Slasher, including Ramius Slasher)",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "San Andreas Super Sport Series (Hotring and Random Transform Races)",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Halloween Community Race Series",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Eight Community Missions",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "The Fine Art File (FIB Priority File)",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Bail Office Standard and Most Wanted Targets",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Dispatch Work",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "UFO Business Battles",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Jack O' Lanterns",
        "reward": "2X GTA$ and RP (4X for GTA+)"
      },
      {
        "activity": "Ghosts Exposed",
        "reward": "2X GTA$ (4X for GTA+)"
      },
      {
        "activity": "Weekly Challenge: complete all waves of a Survival",
        "reward": "GTA$150,000 + Gray Space Interloper Outfit"
      },
      {
        "activity": "Complete Seed Capital, Fire It Up and OG Kush (Short Trips)",
        "reward": "GTA$500,000 (within 72 hours)"
      }
    ],
    "heistNotes": [
      "Kortz Center primary targets this week: Stacks Study V, Trust and Brother Brother."
    ],
    "discounts": [
      {
        "item": "Agencies, including upgrades and modifications",
        "off": "40%"
      },
      {
        "item": "LCC Sanctus",
        "off": "40%"
      },
      {
        "item": "Albany Brigham",
        "off": "40%"
      },
      {
        "item": "Albany Lurcher",
        "off": "40%"
      },
      {
        "item": "Albany Fränken Stange",
        "off": "40%"
      },
      {
        "item": "Declasse Tornado Rat Rod",
        "off": "40%"
      },
      {
        "item": "Pfister Astron",
        "off": "30%"
      },
      {
        "item": "Bravado Dorado",
        "off": "30%"
      },
      {
        "item": "Karin Boor",
        "off": "30%"
      },
      {
        "item": "HVY Dump",
        "off": "30%"
      },
      {
        "item": "Annis Euros X32",
        "off": "30%"
      },
      {
        "item": "Canis Freecrawler",
        "off": "30%"
      },
      {
        "item": "Dinka Veto Classic",
        "off": "30%"
      },
      {
        "item": "Ocelot Swinger",
        "off": "30%"
      },
      {
        "item": "Vapid Desert Raid",
        "off": "30%"
      },
      {
        "item": "Vulcar Nebula Turbo",
        "off": "30%"
      },
      {
        "item": "Gun Van: Service Carbine",
        "off": "30%"
      }
    ],
    "podium": "Pfister Comet S2",
    "prizeRide": "Grotti Itali Classic: place top 2 in the LS Car Meet Series two days in a row",
    "salvageYard": [
      "The Duggan Robbery: Ocelot Virtue",
      "The Cargo Ship Robbery: Albany Fränken Stange",
      "The McTony Robbery: Vapid Caracara 4x4"
    ],
    "events": [
      "Fourth week of the October Halloween event.",
      "Play by October 28 for the White & Red Tech Demon Mask.",
      "Gun Van: The Shocker is free."
    ],
    "gtaPlus": [
      "Gun Van: 50% off the Up-n-Atomizer, Unholy Hellbringer and Widowmaker"
    ],
    "pantherGuaranteed": null,
    "confirmedBy": "third-party",
    "sources": [
      "https://timesaver.gg/blog/gta-online-weekly-update-october-22-28-2026",
      "https://www.sportskeeda.com/gta/gta-online-weekly-update-october-22-28-2026",
      "https://www.rockstargames.com/newswire/article/39a22k25434a53/experience-halloween-thrills-all-throughout-october-in-gta-online"
    ]
  },
  {
    "start": "2026-10-15",
    "end": "2026-10-21",
    "title": "Halloween Event Week 3: New Kortz Center Targets",
    "summary": "The Halloween event enters its third week with triple payouts still running on Slasher, the Halloween Survivals and the race series. A new trio of Kortz Center Heist primary targets rotates in, and the Lucky Wheel podium car is the LSCM Cheetah Classic.",
    "bonuses": [
      {
        "activity": "Slasher modes in the Halloween Featured Series (incl. Ramius – Slasher)",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Halloween Survivals (Ludendorff Cemetery, Cayo Perico, Alien Survivals)",
        "reward": "3X GTA$ and RP (6X for GTA+)"
      },
      {
        "activity": "San Andreas Super Sport Series (Hotring and Random Transform Races)",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Community Race Series",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Bail Office Standard and Most Wanted Targets",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Dispatch Work",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "UFO Business Battles",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Jack O' Lanterns",
        "reward": "2X GTA$ and RP (4X for GTA+)"
      },
      {
        "activity": "Ghosts Exposed",
        "reward": "2X GTA$ (4X for GTA+)"
      },
      {
        "activity": "Weekly Challenge: win three Races",
        "reward": "Orange Glow Skeleton Onesie + GTA$100,000"
      },
      {
        "activity": "Complete \"Don't F* With Dre\" by Oct 21",
        "reward": "GTA$500,000"
      },
      {
        "activity": "Complete all five October Weekly Challenges by Nov 4",
        "reward": "GTA$2,000,000 extra"
      }
    ],
    "heistNotes": [
      "Kortz Center Heist primary targets this week: Twindifference, Teckels, and A Cast of Characters.",
      "FIB Priority File of the week: The Brute Force File."
    ],
    "discounts": [
      {
        "item": "LCC Sanctus",
        "off": "40%"
      },
      {
        "item": "Albany Brigham",
        "off": "40%"
      },
      {
        "item": "Albany Lurcher",
        "off": "40%"
      },
      {
        "item": "Albany Fränken Stange",
        "off": "40%"
      },
      {
        "item": "Declasse Tornado Rat Rod",
        "off": "40%"
      },
      {
        "item": "Agency properties (incl. upgrades and modifications)",
        "off": "40%"
      },
      {
        "item": "Annis Hardy",
        "off": "30%"
      },
      {
        "item": "BF Raptor",
        "off": "30%"
      },
      {
        "item": "Buckingham Miljet",
        "off": "30%"
      },
      {
        "item": "Buckingham Tug",
        "off": "30%"
      },
      {
        "item": "Dinka Sugoi",
        "off": "30%"
      },
      {
        "item": "Karin Calico GTF",
        "off": "30%"
      },
      {
        "item": "Nagasaki Weaponized Dinghy",
        "off": "30%"
      },
      {
        "item": "Vapid Winky",
        "off": "30%"
      },
      {
        "item": "Western Company Annihilator",
        "off": "30%"
      }
    ],
    "podium": "Grotti LSCM Cheetah Classic",
    "prizeRide": "Dinka Kanjo SJ: place top 5 in the LS Car Meet Series",
    "salvageYard": [
      "The Gangbanger Robbery: Grotti Itali RSX",
      "The Podium Robbery: Albany Fränken Stange",
      "The Cargo Ship Robbery: BF Weevil"
    ],
    "events": [
      "Halloween event (Oct 1 – Nov 4) continues: Slashers, Phantom Car, Jack O' Lantern and Ghosts Exposed collectibles, Peyote Plants",
      "Free Butchery and Other Hobbies T-Shirt for playing through Oct 21",
      "Gun Van: The Shocker free, Service Carbine 30% off",
      "Test Track: Declasse Vamos, Dewbauchee Seven-70, Ocelot Locust; Hao's Special Works Test Ride: Maibatsu MonstroCiti"
    ],
    "gtaPlus": [
      "Free Pegassi Oppressor with the limited Skulls livery",
      "6X GTA$ and RP on Halloween Survivals; 4X on Jack O' Lanterns and Ghosts Exposed",
      "50% off Up-n-Atomizer, Widowmaker and Unholy Hellbringer at the Gun Van",
      "Free MTL Brickade 6x6 and Acid Lab Supplies, Red/Orange Flip Chameleon paints, and Halloween outfits"
    ],
    "pantherGuaranteed": null,
    "confirmedBy": "third-party",
    "sources": [
      "https://rockstarintel.com/gta-online-event-week-halloween-event-continues-october-15th-21st/",
      "https://www.sportskeeda.com/gta/gta-online-weekly-update-october-15-21-2026",
      "https://www.pcquest.com/gaming/gta-online-halloween-update-continues-for-october-15-to-21-2026-get-3x-gta-money-12677656",
      "https://www.gtaboss.gg/gta-5-online/gta-online-weekly-updates",
      "https://holdtoreset.com/gta-online-weekly-reset/"
    ]
  },
  {
    "start": "2026-10-08",
    "end": "2026-10-14",
    "title": "Halloween Event Week 2: New Kortz Center Targets",
    "summary": "Week two of the month-long Halloween event keeps triple payouts on Slasher, the Halloween Survivals and the Halloween race series. It also brings a fresh set of Kortz Center Heist primary targets with a GTA$400,000 bonus for finishing without a death, plus a free Oppressor for GTA+ members.",
    "bonuses": [
      {
        "activity": "Slasher modes in the Halloween Featured Series (incl. Ramius – Slasher)",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Halloween Survivals (Ludendorff Cemetery, Cayo Perico, Alien Survivals)",
        "reward": "3X GTA$ and RP (6X for GTA+)"
      },
      {
        "activity": "San Andreas Super Sport Series (Hotring and Random Transform Races)",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Community Race Series (incl. Zombie Town Circuit)",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Bail Office Standard and Most Wanted Targets",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Dispatch Work",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "UFO Business Battles (Spaceship Parts from Fort Zancudo)",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Jack O' Lanterns",
        "reward": "2X GTA$ and RP (4X for GTA+)"
      },
      {
        "activity": "Ghosts Exposed",
        "reward": "2X GTA$ (4X for GTA+)"
      },
      {
        "activity": "Weekly Challenge: win two Adversary modes",
        "reward": "Pink Skull Emissive Mask + GTA$100,000"
      },
      {
        "activity": "Complete five Payphone Hits by Oct 14",
        "reward": "GTA$500,000"
      },
      {
        "activity": "Complete all five October Weekly Challenges by Nov 4",
        "reward": "GTA$2,000,000 extra"
      }
    ],
    "heistNotes": [
      "Kortz Center Heist primary targets this week: Pumpkin, A Winding Road Home, and Winter, Nowhere in Particular.",
      "Kortz Center Heist first-completion bonus is reset.",
      "Finishing the Kortz Center Heist with no deaths pays an extra GTA$400,000.",
      "FIB Priority File of the week: The Black Box File."
    ],
    "discounts": [
      {
        "item": "LCC Sanctus",
        "off": "40%"
      },
      {
        "item": "Albany Brigham",
        "off": "40%"
      },
      {
        "item": "Albany Lurcher",
        "off": "40%"
      },
      {
        "item": "Albany Fränken Stange",
        "off": "40%"
      },
      {
        "item": "Declasse Tornado Rat Rod",
        "off": "40%"
      },
      {
        "item": "Agency properties (incl. upgrades and modifications)",
        "off": "40%"
      },
      {
        "item": "Annis Remus",
        "off": "30%"
      },
      {
        "item": "Benefactor Terrorbyte",
        "off": "30%"
      },
      {
        "item": "BF Club",
        "off": "30%"
      },
      {
        "item": "Bravado Greenwood",
        "off": "30%"
      },
      {
        "item": "Dinka Jester RR",
        "off": "30%"
      },
      {
        "item": "Emperor ETR1",
        "off": "30%"
      },
      {
        "item": "Grotti Itali GTO",
        "off": "30%"
      },
      {
        "item": "Karin Hotring Everon",
        "off": "30%"
      },
      {
        "item": "Pegassi Tempesta",
        "off": "30%"
      },
      {
        "item": "Übermacht SC1",
        "off": "30%"
      },
      {
        "item": "Gun Van: Service Carbine",
        "off": "30%"
      }
    ],
    "podium": "Annis Savestra",
    "prizeRide": "Declasse Walton L35: place top 4 in LS Car Meet races two days in a row",
    "salvageYard": [
      "The McTony Robbery: Pfister Growler",
      "The Gangbanger Robbery: Albany Fränken Stange",
      "The Podium Robbery: Willard Eudora"
    ],
    "events": [
      "Halloween event (Oct 1 – Nov 4): free-roam Slashers incl. the Clone Slasher, Phantom Car, Jack O' Lantern and Ghosts Exposed collectibles, Peyote Plants",
      "Free Twilight Knife T-Shirt for playing this week",
      "Gun Van: Baseball Bat and The Shocker free",
      "Photograph all 10 ghosts in Ghosts Exposed to unlock the Ghosts Exposed Jacket"
    ],
    "gtaPlus": [
      "Free Pegassi Oppressor with the limited Skulls livery (The Vinewood Car Club)",
      "6X GTA$ and RP on Halloween Survivals; 4X on Jack O' Lanterns and Ghosts Exposed",
      "50% off Up-n-Atomizer, Widowmaker and Unholy Hellbringer at the Gun Van",
      "Free MTL Brickade 6x6 and Acid Lab Supplies, Red/Orange Flip Chameleon paints, and Halloween outfits"
    ],
    "pantherGuaranteed": null,
    "confirmedBy": "newswire",
    "sources": [
      "https://www.rockstargames.com/newswire/article/39a22k25434a53/experience-halloween-thrills-all-throughout-october-in-gta-online",
      "https://www.rockstargames.com/newswire/article/1788115957a317/claim-a-free-pegassi-oppressor-with-gta",
      "https://rockstarintel.com/?p=43605",
      "https://www.gtaboom.com/gta-online-halloween-update-october-8-14-8d53",
      "https://timesaver.gg/blog/gta-online-weekly-update-october-8-14-2026",
      "https://gtaintel.com/news/gta-online-event-week-oct-8-2026"
    ],
    "thirdParty": [
      "Kortz Center targets, first-completion reset and GTA$400,000 no-death bonus",
      "Payphone Hits GTA$500,000 bonus",
      "Agency 40% discount and the 30% vehicle list",
      "Podium vehicle, Prize Ride, Salvage Yard targets, Gun Van Service Carbine/free items",
      "FIB Black Box File"
    ]
  },
  {
    "start": "2026-10-01",
    "end": "2026-10-07",
    "title": "Halloween Event Begins",
    "summary": "Rockstar opened its five-week Halloween event with triple rewards on Slasher, Halloween Survivals and the themed race series, plus a GTA$2M bonus for clearing every October Weekly Challenge. The Kortz Center Heist got its first set of Halloween primary targets and a GTA$400,000 no-death bonus.",
    "bonuses": [
      {
        "activity": "Slasher modes in the Halloween Featured Series (incl. Ramius – Slasher)",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Halloween Survivals (Ludendorff Cemetery, Cayo Perico, Alien Survivals)",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "San Andreas Super Sport Series (Hotring and Random Transform Races)",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Community Race Series (incl. Zombie Town Circuit)",
        "reward": "3X GTA$ and RP"
      },
      {
        "activity": "Bail Office Standard and Most Wanted Targets",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Dispatch Work",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "UFO Business Battles",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Jack O' Lanterns",
        "reward": "2X GTA$ and RP"
      },
      {
        "activity": "Ghosts Exposed",
        "reward": "2X GTA$"
      },
      {
        "activity": "Weekly Challenge: secure two Bail Office Bounties",
        "reward": "Green Vintage Skull Mask + GTA$100,000"
      },
      {
        "activity": "Complete five Security Contracts by Oct 7",
        "reward": "GTA$500,000"
      },
      {
        "activity": "Complete all five October Weekly Challenges by Nov 4",
        "reward": "GTA$2,000,000 extra"
      }
    ],
    "heistNotes": [
      "Kortz Center Heist primary targets this week: Chat on Fruit, Juiced, and The Downfall of Rome.",
      "Kortz Center Heist first-completion bonus is reset.",
      "Finishing the Kortz Center Heist with no deaths pays an extra GTA$400,000.",
      "FIB Priority File of the week: The Project Breakaway File."
    ],
    "discounts": [
      {
        "item": "LCC Sanctus",
        "off": "40%"
      },
      {
        "item": "Albany Brigham",
        "off": "40%"
      },
      {
        "item": "Albany Lurcher",
        "off": "40%"
      },
      {
        "item": "Albany Fränken Stange",
        "off": "40%"
      },
      {
        "item": "Declasse Tornado Rat Rod",
        "off": "40%"
      },
      {
        "item": "Agency properties (incl. upgrades)",
        "off": "40%"
      },
      {
        "item": "Declasse Vigero ZX",
        "off": "30%"
      },
      {
        "item": "Sea Sparrow",
        "off": "30%"
      },
      {
        "item": "Nagasaki Buzzard Attack Chopper",
        "off": "30%"
      },
      {
        "item": "Lampadati Komoda",
        "off": "30%"
      },
      {
        "item": "Western Powersurge",
        "off": "30%"
      },
      {
        "item": "Benefactor Schlagen GT",
        "off": "30%"
      },
      {
        "item": "Ocelot Ardent",
        "off": "30%"
      },
      {
        "item": "Nagasaki Ultralight",
        "off": "30%"
      },
      {
        "item": "Grotti Brioso 300",
        "off": "30%"
      },
      {
        "item": "Gun Van: Service Carbine",
        "off": "30%"
      }
    ],
    "podium": "Lampadati Cinquemila",
    "prizeRide": "Vapid Dominator GTT: place top 5 in LS Car Meet races three days in a row",
    "salvageYard": [
      "The Cargo Ship Robbery: Bravado Buffalo EVX",
      "The McTony Robbery: Karin Everon",
      "The Duggan Robbery: Albany Fränken Stange"
    ],
    "events": [
      "Halloween event launches (runs to Nov 4): free-roam Slashers incl. the Clone Slasher, Phantom Car, Jack O' Lanterns, Ghosts Exposed, Peyote Plants, and Ludendorff Cemetery Survival returns",
      "Free Cheerleader Massacre 3 T-Shirt for playing this week",
      "Gun Van: Baseball Bat and The Shocker free"
    ],
    "gtaPlus": [
      "Free Pegassi Horus supercar from The Vinewood Car Club (through Oct 7)",
      "50% off Up-n-Atomizer, Widowmaker and Unholy Hellbringer at the Gun Van"
    ],
    "pantherGuaranteed": null,
    "confirmedBy": "newswire",
    "sources": [
      "https://www.rockstargames.com/newswire/article/39a22k25434a53/experience-halloween-thrills-all-throughout-october-in-gta-online",
      "https://www.gtaboss.gg/gta-5-online/gta-online-weekly-updates/2026-10-01",
      "https://timesaver.gg/blog/gta-online-halloween-event-2026-rewards-payouts",
      "https://rockstarintel.com/?p=43491"
    ],
    "thirdParty": [
      "Kortz Center targets, first-completion reset and GTA$400,000 no-death bonus",
      "Security Contracts GTA$500,000 bonus",
      "Agency 40% discount",
      "Podium vehicle, Prize Ride, Salvage Yard targets, Gun Van items and discounts",
      "FIB Project Breakaway File"
    ]
  }
];
