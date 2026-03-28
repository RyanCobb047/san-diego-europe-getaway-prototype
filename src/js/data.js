export const datasetMeta = {
  updatedAt: "2026-03-27T08:20:00-07:00",
  updatedLabel: "March 27, 2026 at 8:20 AM PT",
  coverageLabel: "10 curated routes, SAN + LAX only, economy sample itineraries",
  supportedAirports: ["SAN", "LAX"],
  defaultAirport: "SAN",
  budgetFloor: 450,
  budgetCeiling: 750
};

export const periodOptions = [
  { value: "any", label: "Any month" },
  { value: "spring", label: "Spring" },
  { value: "summer", label: "Summer" },
  { value: "fall", label: "Fall" },
  { value: "April", label: "April" },
  { value: "May", label: "May" },
  { value: "June", label: "June" },
  { value: "September", label: "September" },
  { value: "October", label: "October" }
];

export const tripBandOptions = [
  { value: "any", label: "Any getaway length" },
  { value: "6-7", label: "6-7 nights" },
  { value: "8-9", label: "8-9 nights" }
];

export const sortOptions = [
  { value: "cheapest", label: "Cheapest first" },
  { value: "best-value", label: "Best value" },
  { value: "soonest", label: "Soonest departure" }
];

export const destinations = [
  {
    id: "lisbon",
    city: "Lisbon",
    country: "Portugal",
    eyebrow: "Atlantic value",
    deck: "Late sunsets, tram hills, and one of the softest transatlantic price points in the current board.",
    story:
      "Lisbon is the sort of route that makes the whole premise feel believable: a sub-USD 550 San Diego sample, a still-cheaper LAX fallback, and enough shoulder-season softness to justify a fast decision.",
    whyNow: "Mild weather, long daylight, and a route that usually prices higher than this when spring weekends fill up.",
    bestFor: "Design-forward travelers who want a compact city, strong food, and no need to over-program.",
    neighborhood: "Base in Principe Real or Baixa if you want the first days to feel easy.",
    tone: "lisbon",
    practicalNotes: [
      "Most samples in this route set include one stop in each direction.",
      "LAX saves the most here, but SAN is still meaningfully below its recent baseline."
    ],
    routeOptions: [
      {
        origin: "SAN",
        price: 534,
        baselinePrice: 704,
        depart: "2026-04-21",
        return: "2026-04-28",
        nights: 7,
        tripBand: "6-7",
        month: "April",
        season: "spring",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      },
      {
        origin: "LAX",
        price: 468,
        baselinePrice: 655,
        depart: "2026-04-22",
        return: "2026-04-29",
        nights: 7,
        tripBand: "6-7",
        month: "April",
        season: "spring",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      }
    ],
    altDateWindows: {
      SAN: [
        { label: "Apr 14 - Apr 21", depart: "2026-04-14", return: "2026-04-21", price: 566 },
        { label: "Apr 28 - May 5", depart: "2026-04-28", return: "2026-05-05", price: 549 },
        { label: "May 5 - May 12", depart: "2026-05-05", return: "2026-05-12", price: 582 }
      ],
      LAX: [
        { label: "Apr 15 - Apr 22", depart: "2026-04-15", return: "2026-04-22", price: 454 },
        { label: "Apr 29 - May 6", depart: "2026-04-29", return: "2026-05-06", price: 479 },
        { label: "May 6 - May 13", depart: "2026-05-06", return: "2026-05-13", price: 505 }
      ]
    }
  },
  {
    id: "madrid",
    city: "Madrid",
    country: "Spain",
    eyebrow: "Big-city bargain",
    deck: "A warm-weather capital break that stays under the line where the trip starts feeling indulgent.",
    story:
      "Madrid reads as the cleanest urban bargain in May: museums, late dinners, and a fair shot at sub-USD 550 from SAN if your dates stay midweek-ish.",
    whyNow: "May keeps the shoulder-season energy without the heavier summer fare pressure.",
    bestFor: "Travelers who want a first Europe trip that still feels easy to navigate.",
    neighborhood: "Look near Cortes or Chamberi for a calmer home base.",
    tone: "madrid",
    practicalNotes: [
      "LAX has the sharper bargain here, but the SAN number is still stronger than the route usually looks.",
      "The current sample beats the next two SAN date windows."
    ],
    routeOptions: [
      {
        origin: "SAN",
        price: 549,
        baselinePrice: 742,
        depart: "2026-05-05",
        return: "2026-05-12",
        nights: 7,
        tripBand: "6-7",
        month: "May",
        season: "spring",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      },
      {
        origin: "LAX",
        price: 499,
        baselinePrice: 679,
        depart: "2026-05-06",
        return: "2026-05-13",
        nights: 7,
        tripBand: "6-7",
        month: "May",
        season: "spring",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      }
    ],
    altDateWindows: {
      SAN: [
        { label: "May 12 - May 19", depart: "2026-05-12", return: "2026-05-19", price: 575 },
        { label: "May 19 - May 26", depart: "2026-05-19", return: "2026-05-26", price: 588 },
        { label: "May 26 - Jun 2", depart: "2026-05-26", return: "2026-06-02", price: 562 }
      ],
      LAX: [
        { label: "May 13 - May 20", depart: "2026-05-13", return: "2026-05-20", price: 512 },
        { label: "May 20 - May 27", depart: "2026-05-20", return: "2026-05-27", price: 535 },
        { label: "May 27 - Jun 3", depart: "2026-05-27", return: "2026-06-03", price: 521 }
      ]
    }
  },
  {
    id: "barcelona",
    city: "Barcelona",
    country: "Spain",
    eyebrow: "Late-summer coast",
    deck: "The board's best warm-water compromise if you want city energy and a beach within the same week.",
    story:
      "Barcelona is not the absolute cheapest route, but it keeps a believable September entry point for travelers who want a single trip to cover both city time and coast time.",
    whyNow: "September still feels alive while the most punishing summer fares ease.",
    bestFor: "Travelers who want architecture, late dinners, and daylight without heavy itinerary planning.",
    neighborhood: "Stay in Eixample if you want clean transit and quieter nights.",
    tone: "barcelona",
    practicalNotes: [
      "The current SAN fare is respectable, but nearby date shifts can do slightly better.",
      "LAX creates the more convincing value line for this route."
    ],
    routeOptions: [
      {
        origin: "SAN",
        price: 612,
        baselinePrice: 765,
        depart: "2026-09-09",
        return: "2026-09-17",
        nights: 8,
        tripBand: "8-9",
        month: "September",
        season: "fall",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      },
      {
        origin: "LAX",
        price: 548,
        baselinePrice: 705,
        depart: "2026-09-10",
        return: "2026-09-18",
        nights: 8,
        tripBand: "8-9",
        month: "September",
        season: "fall",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      }
    ],
    altDateWindows: {
      SAN: [
        { label: "Sep 2 - Sep 10", depart: "2026-09-02", return: "2026-09-10", price: 588 },
        { label: "Sep 16 - Sep 24", depart: "2026-09-16", return: "2026-09-24", price: 655 },
        { label: "Sep 23 - Oct 1", depart: "2026-09-23", return: "2026-10-01", price: 634 }
      ],
      LAX: [
        { label: "Sep 3 - Sep 11", depart: "2026-09-03", return: "2026-09-11", price: 539 },
        { label: "Sep 17 - Sep 25", depart: "2026-09-17", return: "2026-09-25", price: 571 },
        { label: "Sep 24 - Oct 2", depart: "2026-09-24", return: "2026-10-02", price: 586 }
      ]
    }
  },
  {
    id: "dublin",
    city: "Dublin",
    country: "Ireland",
    eyebrow: "Short-hop favorite",
    deck: "A compact, pub-dense city break with spring fares that still clear the plausibility bar.",
    story:
      "Dublin works well for travelers who want the least intimidating Europe week on the board: a direct-feeling city core, familiar logistics, and a current fare that looks disciplined.",
    whyNow: "Shoulder-season hotel prices are still manageable and the route avoids peak-summer compression.",
    bestFor: "First-time Europe travelers or anyone prioritizing ease over maximal sun.",
    neighborhood: "Smithfield or Merrion Square keeps you central without the heaviest nightlife spillover.",
    tone: "dublin",
    practicalNotes: [
      "The SAN fare is only modestly behind LAX and still holds up against adjacent SAN windows.",
      "Rain is always possible; this is a city-first route, not a weather bet."
    ],
    routeOptions: [
      {
        origin: "SAN",
        price: 589,
        baselinePrice: 736,
        depart: "2026-05-01",
        return: "2026-05-08",
        nights: 7,
        tripBand: "6-7",
        month: "May",
        season: "spring",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      },
      {
        origin: "LAX",
        price: 559,
        baselinePrice: 688,
        depart: "2026-05-02",
        return: "2026-05-09",
        nights: 7,
        tripBand: "6-7",
        month: "May",
        season: "spring",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      }
    ],
    altDateWindows: {
      SAN: [
        { label: "May 8 - May 15", depart: "2026-05-08", return: "2026-05-15", price: 612 },
        { label: "May 15 - May 22", depart: "2026-05-15", return: "2026-05-22", price: 607 },
        { label: "May 22 - May 29", depart: "2026-05-22", return: "2026-05-29", price: 595 }
      ],
      LAX: [
        { label: "May 9 - May 16", depart: "2026-05-09", return: "2026-05-16", price: 548 },
        { label: "May 16 - May 23", depart: "2026-05-16", return: "2026-05-23", price: 577 },
        { label: "May 23 - May 30", depart: "2026-05-23", return: "2026-05-30", price: 585 }
      ]
    }
  },
  {
    id: "paris",
    city: "Paris",
    country: "France",
    eyebrow: "Classic splurge softened",
    deck: "Not cheap in an absolute sense, but unusually reachable for a route that often holds the line much higher.",
    story:
      "Paris belongs in the set because it tests the product at the high end: can the prototype still make a premium route feel interpretable rather than just expensive? Here, the answer is yes, but only cautiously.",
    whyNow: "October often keeps the city lively while the loudest summer pricing backs off.",
    bestFor: "Travelers willing to pay a bit more for a canonical Europe week.",
    neighborhood: "Stay near the 9th or Canal Saint-Martin for better value than the central postcard core.",
    tone: "paris",
    practicalNotes: [
      "This is one of the routes where another date window undercuts the current sample.",
      "The label stays conservative because the comparison board shows softer alternatives."
    ],
    routeOptions: [
      {
        origin: "SAN",
        price: 648,
        baselinePrice: 742,
        depart: "2026-10-06",
        return: "2026-10-13",
        nights: 7,
        tripBand: "6-7",
        month: "October",
        season: "fall",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      },
      {
        origin: "LAX",
        price: 628,
        baselinePrice: 728,
        depart: "2026-10-07",
        return: "2026-10-14",
        nights: 7,
        tripBand: "6-7",
        month: "October",
        season: "fall",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      }
    ],
    altDateWindows: {
      SAN: [
        { label: "Oct 13 - Oct 20", depart: "2026-10-13", return: "2026-10-20", price: 603 },
        { label: "Oct 20 - Oct 27", depart: "2026-10-20", return: "2026-10-27", price: 689 },
        { label: "Oct 27 - Nov 3", depart: "2026-10-27", return: "2026-11-03", price: 672 }
      ],
      LAX: [
        { label: "Oct 14 - Oct 21", depart: "2026-10-14", return: "2026-10-21", price: 601 },
        { label: "Oct 21 - Oct 28", depart: "2026-10-21", return: "2026-10-28", price: 641 },
        { label: "Oct 28 - Nov 4", depart: "2026-10-28", return: "2026-11-04", price: 659 }
      ]
    }
  },
  {
    id: "rome",
    city: "Rome",
    country: "Italy",
    eyebrow: "Cultural heavyweight",
    deck: "A slightly pricier read, but still in the frame if food and history matter more than bottom-dollar fares.",
    story:
      "Rome stays in the MVP because it keeps the discovery board grounded in real traveler desire. The current fare is fine, but the nearby comparisons make it harder to push as a decisive book-now call.",
    whyNow: "September remains warm and busy enough to feel lively without the most punishing August fare pressure.",
    bestFor: "Travelers who want a food trip with a heavy art and architecture ratio.",
    neighborhood: "Prati keeps logistics easy without throwing you into the busiest center every night.",
    tone: "rome",
    practicalNotes: [
      "A later date window and the LAX option both come in lower.",
      "This is the sort of route where flexibility matters more than speed."
    ],
    routeOptions: [
      {
        origin: "SAN",
        price: 671,
        baselinePrice: 802,
        depart: "2026-09-15",
        return: "2026-09-23",
        nights: 8,
        tripBand: "8-9",
        month: "September",
        season: "fall",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      },
      {
        origin: "LAX",
        price: 619,
        baselinePrice: 778,
        depart: "2026-09-16",
        return: "2026-09-24",
        nights: 8,
        tripBand: "8-9",
        month: "September",
        season: "fall",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      }
    ],
    altDateWindows: {
      SAN: [
        { label: "Sep 22 - Sep 30", depart: "2026-09-22", return: "2026-09-30", price: 629 },
        { label: "Sep 29 - Oct 7", depart: "2026-09-29", return: "2026-10-07", price: 702 },
        { label: "Oct 6 - Oct 14", depart: "2026-10-06", return: "2026-10-14", price: 689 }
      ],
      LAX: [
        { label: "Sep 23 - Oct 1", depart: "2026-09-23", return: "2026-10-01", price: 598 },
        { label: "Sep 30 - Oct 8", depart: "2026-09-30", return: "2026-10-08", price: 641 },
        { label: "Oct 7 - Oct 15", depart: "2026-10-07", return: "2026-10-15", price: 652 }
      ]
    }
  },
  {
    id: "amsterdam",
    city: "Amsterdam",
    country: "Netherlands",
    eyebrow: "Canal-season value",
    deck: "Strong spring shoulder-season pricing for a city that often feels more expensive than its peers.",
    story:
      "Amsterdam sits in the middle of the board for price but high on value, especially for travelers who want a polished city break with reliable transit and little planning friction.",
    whyNow: "May keeps the city lively while fares still land below the heavier summer ceiling.",
    bestFor: "Travelers who want a tidy, low-stress city with good museum density.",
    neighborhood: "Try Oud-West or De Pijp for a calmer stay than the central canal crush.",
    tone: "amsterdam",
    practicalNotes: [
      "The current fare holds its own, though LAX can still save a little.",
      "This route is better on overall balance than on pure cheapest-ticket bragging rights."
    ],
    routeOptions: [
      {
        origin: "SAN",
        price: 642,
        baselinePrice: 781,
        depart: "2026-05-19",
        return: "2026-05-27",
        nights: 8,
        tripBand: "8-9",
        month: "May",
        season: "spring",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      },
      {
        origin: "LAX",
        price: 604,
        baselinePrice: 744,
        depart: "2026-05-20",
        return: "2026-05-28",
        nights: 8,
        tripBand: "8-9",
        month: "May",
        season: "spring",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      }
    ],
    altDateWindows: {
      SAN: [
        { label: "May 12 - May 20", depart: "2026-05-12", return: "2026-05-20", price: 615 },
        { label: "May 26 - Jun 3", depart: "2026-05-26", return: "2026-06-03", price: 663 },
        { label: "Jun 2 - Jun 10", depart: "2026-06-02", return: "2026-06-10", price: 658 }
      ],
      LAX: [
        { label: "May 13 - May 21", depart: "2026-05-13", return: "2026-05-21", price: 589 },
        { label: "May 27 - Jun 4", depart: "2026-05-27", return: "2026-06-04", price: 622 },
        { label: "Jun 3 - Jun 11", depart: "2026-06-03", return: "2026-06-11", price: 631 }
      ]
    }
  },
  {
    id: "copenhagen",
    city: "Copenhagen",
    country: "Denmark",
    eyebrow: "Nordic summer read",
    deck: "Higher absolute fares, but a cleaner seasonal opening if you care more about long daylight than bargain-basement pricing.",
    story:
      "Copenhagen acts as the board's upper-middle test case. It is not a slam-dunk buy, but the route becomes persuasive for travelers chasing summer light and a more design-forward city break.",
    whyNow: "June is when the city starts paying off in daylight hours without July's heaviest prices.",
    bestFor: "Travelers willing to pay more for walkability, design hotels, and easy day structure.",
    neighborhood: "Vesterbro or Christianshavn keeps the city stylish without maximum hotel pain.",
    tone: "copenhagen",
    practicalNotes: [
      "This route depends more heavily on season fit than on the headline fare alone.",
      "LAX helps, but neither origin lands in obvious steal territory."
    ],
    routeOptions: [
      {
        origin: "SAN",
        price: 688,
        baselinePrice: 819,
        depart: "2026-06-03",
        return: "2026-06-10",
        nights: 7,
        tripBand: "6-7",
        month: "June",
        season: "summer",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      },
      {
        origin: "LAX",
        price: 641,
        baselinePrice: 789,
        depart: "2026-06-04",
        return: "2026-06-11",
        nights: 7,
        tripBand: "6-7",
        month: "June",
        season: "summer",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      }
    ],
    altDateWindows: {
      SAN: [
        { label: "Jun 10 - Jun 17", depart: "2026-06-10", return: "2026-06-17", price: 645 },
        { label: "Jun 17 - Jun 24", depart: "2026-06-17", return: "2026-06-24", price: 716 },
        { label: "Jun 24 - Jul 1", depart: "2026-06-24", return: "2026-07-01", price: 703 }
      ],
      LAX: [
        { label: "Jun 11 - Jun 18", depart: "2026-06-11", return: "2026-06-18", price: 624 },
        { label: "Jun 18 - Jun 25", depart: "2026-06-18", return: "2026-06-25", price: 659 },
        { label: "Jun 25 - Jul 2", depart: "2026-06-25", return: "2026-07-02", price: 674 }
      ]
    }
  },
  {
    id: "berlin",
    city: "Berlin",
    country: "Germany",
    eyebrow: "Strong SAN story",
    deck: "One of the few routes where SAN already looks like the cleanest answer.",
    story:
      "Berlin earns its place because it proves the product is not simply an LAX detour finder. SAN is the stronger read here, and the surrounding windows do not meaningfully improve on it.",
    whyNow: "October keeps hotel prices calmer while the city still has enough cultural calendar energy to carry a full week.",
    bestFor: "Travelers who want nightlife, museum density, and a little edge without a giant price jump.",
    neighborhood: "Prenzlauer Berg or Kreuzberg works well if you want an all-day neighborhood feel.",
    tone: "berlin",
    practicalNotes: [
      "SAN is already better than LAX on the current sample.",
      "This is one of the clearest Book Now calls on the board."
    ],
    routeOptions: [
      {
        origin: "SAN",
        price: 604,
        baselinePrice: 768,
        depart: "2026-10-20",
        return: "2026-10-27",
        nights: 7,
        tripBand: "6-7",
        month: "October",
        season: "fall",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      },
      {
        origin: "LAX",
        price: 611,
        baselinePrice: 721,
        depart: "2026-10-21",
        return: "2026-10-28",
        nights: 7,
        tripBand: "6-7",
        month: "October",
        season: "fall",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      }
    ],
    altDateWindows: {
      SAN: [
        { label: "Oct 13 - Oct 20", depart: "2026-10-13", return: "2026-10-20", price: 629 },
        { label: "Oct 27 - Nov 3", depart: "2026-10-27", return: "2026-11-03", price: 621 },
        { label: "Nov 3 - Nov 10", depart: "2026-11-03", return: "2026-11-10", price: 648 }
      ],
      LAX: [
        { label: "Oct 14 - Oct 21", depart: "2026-10-14", return: "2026-10-21", price: 638 },
        { label: "Oct 28 - Nov 4", depart: "2026-10-28", return: "2026-11-04", price: 624 },
        { label: "Nov 4 - Nov 11", depart: "2026-11-04", return: "2026-11-11", price: 646 }
      ]
    }
  },
  {
    id: "london",
    city: "London",
    country: "United Kingdom",
    eyebrow: "Low-entry classic",
    deck: "The easiest headline under USD 550 from SAN, with enough demand resilience to make the current fare notable.",
    story:
      "London is the board's lead story because it lets the homepage make a strong promise immediately. It is familiar, useful on a one-week trip, and one of the few routes with a truly low SAN headline fare.",
    whyNow: "Mid-April keeps the route from tipping into early-summer pricing while still giving the city enough daylight to feel open.",
    bestFor: "Travelers who want museums, theater, and maximal flight frequency once they are ready to shop for real.",
    neighborhood: "Bloomsbury or Clerkenwell splits the difference between central and livable.",
    tone: "london",
    practicalNotes: [
      "LAX is a little cheaper, but the SAN fare already clears the bar for a decisive recommendation.",
      "This is the cleanest homepage example of the value proposition."
    ],
    routeOptions: [
      {
        origin: "SAN",
        price: 517,
        baselinePrice: 648,
        depart: "2026-04-14",
        return: "2026-04-21",
        nights: 7,
        tripBand: "6-7",
        month: "April",
        season: "spring",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      },
      {
        origin: "LAX",
        price: 489,
        baselinePrice: 606,
        depart: "2026-04-15",
        return: "2026-04-22",
        nights: 7,
        tripBand: "6-7",
        month: "April",
        season: "spring",
        cabin: "Economy",
        routing: "1 stop",
        sourceLabel: "Curated March 27 snapshot"
      }
    ],
    altDateWindows: {
      SAN: [
        { label: "Apr 7 - Apr 14", depart: "2026-04-07", return: "2026-04-14", price: 524 },
        { label: "Apr 21 - Apr 28", depart: "2026-04-21", return: "2026-04-28", price: 549 },
        { label: "Apr 28 - May 5", depart: "2026-04-28", return: "2026-05-05", price: 538 }
      ],
      LAX: [
        { label: "Apr 8 - Apr 15", depart: "2026-04-08", return: "2026-04-15", price: 501 },
        { label: "Apr 22 - Apr 29", depart: "2026-04-22", return: "2026-04-29", price: 523 },
        { label: "Apr 29 - May 6", depart: "2026-04-29", return: "2026-05-06", price: 514 }
      ]
    }
  }
];
