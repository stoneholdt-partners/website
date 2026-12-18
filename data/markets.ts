export type City = {
  name: string;
  /** State abbreviation when it differs from the market's (multi-state markets like the DMV). */
  abbr?: string;
  /** One-line description of the local market. */
  summary: string;
  /** Genuinely local context (keep specific; thin text hurts SEO). */
  paragraphs: string[];
};

export type StateMarket = {
  slug: string;
  name: string;
  abbr: string;
  /** Name as used mid-sentence ("in the DMV"); defaults to name. */
  inText?: string;
  /** States covered, for structured data; defaults to name. */
  states?: string[];
  /** Short line for cards and meta descriptions. */
  summary: string;
  intro: string[];
  cities: City[];
  /** Lifestyle photo in /public/cover-photos used on the page hero. */
  image: string;
  imageAlt: string;
};

/**
 * Markets are organized by state, with cities covered inside each state page. Add a city
 * only when there is real local content to write; thin text is an SEO liability.
 */
export const STATES: StateMarket[] = [
  {
    slug: "washington",
    name: "Washington",
    abbr: "WA",
    summary: "Eastside redevelopment, including Bellevue, Kirkland and Clyde Hill.",
    intro: [
      "Washington's Eastside is one of the strongest redevelopment markets in the country. Many neighborhoods are filled with mid-century and 1970s to 1990s homes on lots that support significantly larger new construction, and builders actively look for them.",
      "We have recently acquired Bellevue properties for redevelopment (see our portfolio). Whether your home is dated and tired or well kept and larger than most, we can make a direct, as-is offer.",
    ],
    cities: [
      {
        name: "Bellevue",
        summary: "Enatai, Northwest Bellevue, Eastgate and Bridle Trails.",
        paragraphs: [
          "Bellevue's most valuable inventory is often its oldest: mid-century ramblers and 1960s to 1980s homes on generous lots in Enatai, Northwest Bellevue, Eastgate and the Bridle Trails area. In many of these neighborhoods the land is worth more than the structure, and new custom construction is the natural next chapter.",
        ],
      },
      {
        name: "Kirkland",
        summary: "Market, Juanita, Houghton and close-in streets.",
        paragraphs: [
          "Kirkland's waterfront-adjacent neighborhoods and close-in streets have seen steady teardown and rebuild activity as older homes give way to new construction. Homes that need substantial work are often better sold as-is than renovated, and well-kept homes on strong lots can appeal to builders too.",
        ],
      },
      {
        name: "Clyde Hill",
        summary: "A small, high-value city beside Bellevue.",
        paragraphs: [
          "Clyde Hill is a compact, entirely residential city next to Bellevue, known for larger lots, view properties and some of the Eastside's highest home values. Much of its housing was built decades ago, and owners often weigh a costly renovation against selling to a builder who values the lot.",
        ],
      },
    ],
    image: "/cover-photos/CO.jpg",
    imageAlt: "Modern luxury home lit at dusk",
  },
  {
    slug: "dmv",
    name: "DMV",
    abbr: "DMV",
    inText: "the DMV",
    states: ["Maryland", "Virginia"],
    summary: "Close-in D.C. suburbs in Maryland and Northern Virginia.",
    intro: [
      "The close-in suburbs of Washington, D.C., in Maryland and Northern Virginia, combine high land values with a large stock of older homes on lots that support much larger new construction. Builders are steadily replacing mid-century houses, and sellers benefit from that demand.",
      "Owners of long-held properties often face a choice between a major update and selling to a builder. Local rules on demolition, historic districts and new construction differ from one town or section to the next, so we look closely at each lot before making a direct, as-is offer.",
    ],
    cities: [
      {
        name: "Bethesda",
        abbr: "MD",
        summary: "Older homes inside the Beltway on valuable lots.",
        paragraphs: [
          "Bethesda's close-in neighborhoods are full of mid-century and older homes on lots that support significantly larger new construction, a pattern that has driven steady teardown and rebuild activity for years. Proximity to Washington, D.C. keeps land values high. Sellers of dated properties, estates and even well-kept homes on strong lots often prefer a direct as-is sale to renovating and listing.",
        ],
      },
      {
        name: "Chevy Chase",
        abbr: "MD",
        summary: "Established neighborhoods along the D.C. line.",
        paragraphs: [
          "Chevy Chase, Maryland sits directly on the Washington, D.C. line and is made up of several incorporated villages and sections, each with its own local rules on demolition and new construction. Many of the homes are older, on mature lots, and in some of the most sought-after addresses in the region. That mix of high land value and aging housing makes it a natural market for redevelopment.",
          "Because requirements can differ from one section to the next, local experience matters. We evaluate each property on its lot and location, and make a direct, as-is offer for well-kept homes as well as ones that need work.",
        ],
      },
      {
        name: "McLean",
        abbr: "VA",
        summary: "Established homes on large lots, many ready for rebuild.",
        paragraphs: [
          "McLean is defined by large lots and substantial residences, with many 1950s to 1980s homes sitting on land that supports much larger new houses. We make direct as-is offers and handle the sale privately, with no listing and no showings, and with flexible closing for sellers who need time to plan a move.",
        ],
      },
      {
        name: "Arlington",
        abbr: "VA",
        summary: "Post-war neighborhoods minutes from D.C.",
        paragraphs: [
          "Arlington's neighborhoods are dominated by post-war homes, many built in the 1940s and 1950s on modest lots, and its location minutes from Washington, D.C. keeps land values high. Neighborhoods such as Lyon Park, Cherrydale, Waverly Hills and the areas near Donaldson Run have seen steady replacement of older houses with larger new homes.",
          "Some parts of the county carry local historic designations that affect what can be changed, so each property needs a close look. We make direct as-is offers on Arlington homes, including those that are well kept, and we close on your timeline.",
        ],
      },
      {
        name: "Vienna",
        abbr: "VA",
        summary: "Older homes on generous in-town lots.",
        paragraphs: [
          "The Town of Vienna has a large stock of 1950s to 1970s ramblers and split-levels on lots that support much larger new homes, and builders have been replacing them steadily for years. The town reviews zoning and site plans on its own, so what can be built depends on the specific lot. We make direct as-is offers, with no repairs, no listing and no showings.",
        ],
      },
      {
        name: "Great Falls",
        abbr: "VA",
        summary: "Acre-plus lots and older custom homes.",
        paragraphs: [
          "Great Falls is known for large wooded lots, often an acre or more, and many custom homes built in the 1970s and 1980s. Owners of long-held properties often weigh a costly update against selling to a builder who values the land. We evaluate each property on its lot, setbacks and site conditions, and close on your timeline.",
        ],
      },
      {
        name: "Falls Church",
        abbr: "VA",
        summary: "A small, close-in city with high land values.",
        paragraphs: [
          "The City of Falls Church is a compact independent city between Arlington and Fairfax County, with older homes on valuable lots and strong demand for new construction. We buy Falls Church homes as-is, including estates and long-held properties, and handle the sale privately.",
        ],
      },
      {
        name: "Alexandria",
        abbr: "VA",
        summary: "Close-in neighborhoods outside Old Town.",
        paragraphs: [
          "Alexandria's close-in neighborhoods mix post-war homes with steady new construction. Parts of the city, including Old Town, are historic districts with added review for demolition, so where a home sits matters a great deal. We look closely at each property's lot and local rules before making a direct as-is offer.",
        ],
      },
    ],
    image: "/cover-photos/WA.jpg",
    imageAlt: "Modern luxury home with glass balconies and landscaped garden",
  },
  {
    slug: "north-carolina",
    name: "North Carolina",
    abbr: "NC",
    summary: "Charlotte and Raleigh: established neighborhoods with strong rebuild demand.",
    intro: [
      "Charlotte and Raleigh both have established, close-in neighborhoods where older homes sit on lots that builders value for new construction. Local rules, including tree, historic and conservation overlays, vary by neighborhood, which makes experience matter.",
    ],
    cities: [
      {
        name: "Charlotte",
        summary: "Myers Park, Eastover, Dilworth and SouthPark.",
        paragraphs: [
          "Charlotte's established neighborhoods, including Myers Park, Eastover, Dilworth and SouthPark, mix older homes with newer construction, and many mid-century properties sit on lots that support a larger rebuild. We evaluate each property on its lot and location and make a direct as-is offer, so you do not have to repair, stage or list the home.",
        ],
      },
      {
        name: "Raleigh",
        summary: "Five Points, Hayes Barton, Oberlin, Budleigh and North Hills.",
        paragraphs: [
          "Raleigh's inside-the-Beltline neighborhoods, including Five Points, Hayes Barton, Oberlin, Budleigh and North Hills, are full of older cottages and ranches on lots where builders are putting up larger new homes. Some streets sit in Neighborhood Conservation Overlay Districts or historic districts that shape what can be built, so each lot needs a close look.",
          "We make direct as-is offers on Raleigh homes, whether the house is dated, needs major work or is simply more valuable as land, and we close on your timeline.",
        ],
      },
    ],
    image: "/cover-photos/CO.jpg",
    imageAlt: "Modern luxury home lit at dusk",
  },
  {
    slug: "georgia",
    name: "Georgia",
    abbr: "GA",
    summary: "North Atlanta suburbs: Alpharetta and East Cobb.",
    intro: [
      "Atlanta's northern suburbs have strong demand for new luxury homes, and in the most established neighborhoods builders are replacing older houses on large lots. Values and rules differ street by street, so we look at each property on its own.",
    ],
    cities: [
      {
        name: "Alpharetta",
        summary: "Downtown Alpharetta, Alpha Park and close-in streets.",
        paragraphs: [
          "Close-in Alpharetta, from the streets around downtown and Canton Street to Alpha Park, has many older ranches and split-levels on lots of a third of an acre or more. Walkability to downtown has made these lots some of the most sought-after in the area for new construction. We buy Alpharetta homes as-is, with no repairs, no listing and no showings.",
        ],
      },
      {
        name: "East Cobb",
        summary: "Indian Hills, Tall Pines and established Marietta neighborhoods.",
        paragraphs: [
          "East Cobb's established neighborhoods, including Indian Hills, Vestavia Estates, Tall Pines and the Blackland area, combine top-rated schools with older homes on generous, wooded lots. New homes are replacing some of them, and owners of long-held properties often prefer a direct sale to a major renovation.",
          "We evaluate each East Cobb property on its lot and street, make a direct as-is offer and close with a local closing attorney on your timeline.",
        ],
      },
    ],
    image: "/cover-photos/CO.jpg",
    imageAlt: "Modern luxury home lit at dusk",
  },
  {
    slug: "florida",
    name: "Florida",
    abbr: "FL",
    summary: "South Tampa, St. Petersburg, Sarasota, Naples, West Palm Beach, Fort Lauderdale and Miami.",
    intro: [
      "Florida's coastal markets are land-driven. Older homes are regularly replaced by new construction, and flood-zone and elevation requirements, storm damage and rising insurance costs often make renovating an older house impractical. For many owners, selling as-is is the simpler path.",
    ],
    cities: [
      {
        name: "South Tampa",
        summary: "Hyde Park, Palma Ceia, Beach Park and Davis Islands.",
        paragraphs: [
          "South Tampa's older bungalows and mid-century homes sit on some of the area's most sought-after land. Flood-zone and elevation requirements, hurricane damage and insurance costs make renovating an older house expensive. We buy South Tampa homes in any condition, including storm-damaged and deferred-maintenance properties, with no repair requests and no commissions.",
        ],
      },
      {
        name: "St. Petersburg",
        summary: "Snell Isle, Old Northeast, Shore Acres and Kenwood.",
        paragraphs: [
          "St. Petersburg has a deep stock of older bungalows and mid-century homes in neighborhoods such as Snell Isle, the Old Northeast, Shore Acres and Historic Kenwood. Recent hurricanes brought flooding and storm damage to many waterfront and low-lying streets, and elevation and rebuilding requirements can make repairing an older house costly.",
          "We buy St. Petersburg homes as-is, including storm-affected properties, and we price each one on its lot and what it can become. Some areas are historic districts with added review, so we look closely at where a home sits.",
        ],
      },
      {
        name: "Sarasota",
        summary: "Siesta Key, Lido Key, Bird Key and close-in neighborhoods.",
        paragraphs: [
          "Sarasota's barrier islands and close-in neighborhoods mix mid-century homes, some of architectural interest, with strong demand for new luxury construction. Waterfront lots, flood-zone requirements and storm damage all shape what makes sense for an older house, and many owners find a direct as-is sale simpler than renovating.",
          "We buy privately, with no listing or showings, and we are comfortable with both well-kept homes and ones that need substantial work.",
        ],
      },
      {
        name: "Naples",
        summary: "Older and waterfront homes on high-value lots.",
        paragraphs: [
          "Naples is one of Florida's most land-driven luxury markets. Many older homes, especially near the water, are bought for their lots and then rebuilt, and post-storm rebuilding rules and elevation requirements can make renovating an older property impractical. We buy privately and as-is, with no listing or showings.",
        ],
      },
      {
        name: "West Palm Beach",
        summary: "El Cid, Flamingo Park, Northwood and nearby areas.",
        paragraphs: [
          "West Palm Beach combines older neighborhoods with strong demand from the island and the coast. Some areas, such as certain historic districts, have additional review requirements for demolition and changes, so what can be done with a property depends heavily on where it sits. We evaluate each property's lot, location and local constraints before making an as-is offer.",
        ],
      },
      {
        name: "Fort Lauderdale",
        summary: "Las Olas Isles, Rio Vista, Victoria Park and Coral Ridge.",
        paragraphs: [
          "Fort Lauderdale's canal-front and close-in neighborhoods, from the Las Olas Isles to Rio Vista, Victoria Park and Coral Ridge, include many 1950s and 1960s homes on valuable lots. Waterfront seawall and elevation requirements, along with rising insurance costs, often push owners toward selling rather than renovating.",
          "We buy Fort Lauderdale homes as-is and on your timeline, whether the house is dated, damaged or simply no longer the right fit.",
        ],
      },
      {
        name: "Miami",
        summary: "Coconut Grove, Miami Shores, Morningside and close-in areas.",
        paragraphs: [
          "Miami's close-in neighborhoods, including Coconut Grove, Miami Shores and Morningside, combine older homes with intense demand for new construction. Land values are high, flood and elevation rules shape what can be built, and some areas carry historic designations with additional review.",
          "We make direct as-is offers on Miami homes, including well-kept and larger properties, and we look carefully at each lot and its local requirements before we do.",
        ],
      },
    ],
    image: "/cover-photos/WA.jpg",
    imageAlt: "Modern luxury home with glass balconies and landscaped garden",
  },
];

export function getState(slug: string) {
  return STATES.find((s) => s.slug === slug);
}

export function cityList(s: StateMarket) {
  return s.cities.map((c) => c.name).join(", ");
}

/** Short list for meta descriptions (first few cities, then "and more"). */
export function cityListShort(s: StateMarket, max = 4) {
  const names = s.cities.map((c) => c.name);
  return names.length <= max ? names.join(", ") : `${names.slice(0, max).join(", ")} and more`;
}

/**
 * Compact list for preview cards, kept to one line: as many cities as fit in `budget`
 * characters, then "+ more".
 */
export function cityCardList(s: StateMarket, budget = 28) {
  const names = s.cities.map((c) => c.name);
  if (names.join(", ").length <= budget) return names.join(", ");
  const shown = [names[0]];
  for (const n of names.slice(1)) {
    if ([...shown, n].join(", ").length + " + more".length > budget) break;
    shown.push(n);
  }
  return `${shown.join(", ")} + more`;
}

/** The market's name as used mid-sentence ("in the DMV"). */
export function inText(s: StateMarket) {
  return s.inText ?? s.name;
}

export function citySlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
