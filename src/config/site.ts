/**
 * HVACLists site config, brand, domain, inbox, cities, and services.
 * Theme tokens live here so a rebrand is one file.
 */

import { siteTheme } from "@/theme/tokens";

export const site = {
  name: "HVACLists",
  legalName: "HVACLists",
  domain: "hvaclists.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hvaclists.com",
  email: "owner@ateamcontractings.com",
  leadsEmail: "owner@ateamcontractings.com",
  /** Native HTML POST to Formsubmit. No fetch/XHR, no API key. */
  formAction: "https://formsubmit.co/owner@ateamcontractings.com",
  formRedirect: "https://hvaclists.com/request-sent/",
  /** Live Stripe Payment Link for Featured. Do not recreate or change this product. */
  featuredCheckoutUrl: "https://buy.stripe.com/00w4gAfl34z2bSJ97Fdwc0c",
  tagline: "A directory of HVAC companies. Not a contractor.",
  /** Year label in titles, H1s and link text (2027 seasonal refresh, draft 01). */
  year: 2027,
  /**
   * Footer copyright year: the build year in US Eastern time, never earlier
   * than 2026 (2027 seasonal refresh, draft 01).
   */
  copyrightYear: Math.max(
    2026,
    Number(
      new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        year: "numeric",
      }).format(new Date()),
    ),
  ),
  description:
    "HVAC company directory with city pages, labeled paid placements, and quote routing. We are not an HVAC contractor.",
  disclosure:
    "HVACLists is a directory of HVAC companies. Paid spots are labeled. We are not an HVAC contractor.",
  /** HVAC niche palette, consumer shell v3. Keep these tokens on a shell copy. */
  /** Theme tokens live in src/theme/tokens.ts (accent, logo, hero). */
  theme: siteTheme,
} as const;

export type ListingTier = "standard" | "featured" | "exclusive";

export type CityStatus = "live" | "coming_soon";

export type City = {
  slug: string;
  name: string;
  state: string;
  stateAbbr: string;
  status: CityStatus;
  nearbySlugs: string[];
  parentSlug?: string;
  setting: string;
  utility: string;
  housing: string;
  winter: string;
  summer: string;
  localNote: string;
};

export type Service = {
  slug: string;
  name: string;
  formValue: string;
  blurb: string;
};

export const services: Service[] = [
  {
    slug: "ac-repair",
    name: "AC Repair",
    formValue: "ac repair",
    blurb:
      "A cooling system that is not keeping up, short-cycling, or icing in Miami Valley heat, diagnosis and a written repair scope.",
  },
  {
    slug: "furnace",
    name: "Furnace",
    formValue: "furnace",
    blurb:
      "Heat that will not start, a cracked-heat-exchanger worry, or an older furnace that needs a honest repair-vs-replace talk.",
  },
  {
    slug: "hvac-installation",
    name: "HVAC Installation",
    formValue: "hvac installation",
    blurb:
      "A full system or matched furnace-and-AC changeout: load, duct, and a written scope, not a same-day upsell.",
  },
  {
    slug: "emergency-hvac",
    name: "Emergency HVAC",
    formValue: "emergency",
    blurb:
      "No heat in a freeze, no cooling in a heat wave, or a smell or leak that cannot wait for a weekday slot.",
  },
];

export const formServiceTypes = [
  { value: "ac repair", label: "AC repair" },
  { value: "furnace", label: "Furnace" },
  { value: "hvac installation", label: "HVAC installation" },
  { value: "emergency", label: "Emergency HVAC" },
  { value: "other", label: "Other" },
] as const;

export const formTimings = [
  { value: "emergency", label: "Emergency, need someone now" },
  { value: "this_week", label: "This week" },
  { value: "this_month", label: "This month" },
  { value: "planning", label: "Planning, no rush" },
] as const;

export const formPropertyTypes = [
  { value: "", label: "Prefer not to say" },
  { value: "house", label: "House" },
  { value: "duplex", label: "Duplex / townhome" },
  { value: "apartment", label: "Apartment / condo" },
  { value: "commercial", label: "Commercial" },
  { value: "hoa", label: "HOA / common area" },
  { value: "vacant", label: "Vacant lot" },
  { value: "other", label: "Other" },
] as const;

export const cities: City[] = [
  {
    slug: "dayton-oh",
    name: "Dayton",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "kettering-oh",
      "west-carrollton-oh",
      "bellbrook-oh",
      "moraine-oh",
      "brookville-oh",
    ],
    setting:
      "Dayton sits in the Miami Valley with older city lots, bungalows, two-stories, and mid-century houses. AES Ohio is the usual electric utility on the bill.",
    utility: "AES Ohio",
    housing:
      "Victorian, Craftsman, and 1940s–60s bungalows on tighter lots than the suburbs, attics and closets that hide older furnaces.",
    winter:
      "Miami Valley ice and freeze–thaw cycles punish older heat exchangers, inducer motors, and condensate lines that were never meant for a long ice event.",
    summer:
      "August AC load on older brick and uninsulated attics is why many Dayton calls start as “the unit runs and the house still feels warm.”",
    localNote:
      "Oregon District and St. Anne’s Hill add tight access and older duct runs that a new subdivision does not have. AES Ohio peak summer bills are a reason people ask about repair vs replace, not a local price we invented.",
  },
  {
    slug: "kettering-oh",
    name: "Kettering",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "bellbrook-oh",
      "centerville-oh",
      "moraine-oh",
      "springboro-oh",
    ],
    setting:
      "Kettering is a southern Dayton suburb of post-war streets, ranches, and split-levels. AES Ohio serves most homes.",
    utility: "AES Ohio",
    housing:
      "1950s–70s ranches and split-levels with crawlspaces or low attics and furnaces that have often outlived the original homeowners.",
    winter:
      "Ice dams and cold snaps show up as no-heat calls on ranches whose original furnaces were never sized for today’s sealed windows.",
    summer:
      "Long, low ranch roofs soak heat; an aging condenser in the side yard is a common mid-summer Kettering story.",
    localNote:
      "Mature maples along the parkways shade condensers and change airflow. That is a site condition, not a Kettering-only dollar figure.",
  },
  {
    slug: "beavercreek-oh",
    name: "Beavercreek",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "kettering-oh",
      "fairborn-oh",
      "xenia-oh",
      "bellbrook-oh",
    ],
    setting:
      "Beavercreek sits east of Dayton near Wright-Patterson Air Force Base, with later subdivisions and wider lots than the city core. AES Ohio is the typical utility.",
    utility: "AES Ohio",
    housing:
      "1960s–2000s colonials and two-stories, plus some older farmhouse leftovers on the edges.",
    winter:
      "Open lots catch more wind-driven ice than a tree-lined Dayton street; outdoor units and intake screens ice over faster.",
    summer:
      "Larger, less-shaded roofs mean higher solar gain. Summer AC load is a capacity question, not a reason to invent a Beavercreek price.",
    localNote:
      "HOA architectural rules come up more often here than in the city. Confirm the bill is AES Ohio before anyone talks about a high-efficiency changeout.",
  },
  {
    slug: "centerville-oh",
    name: "Centerville",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "kettering-oh",
      "oakwood-oh",
      "bellbrook-oh",
      "springboro-oh",
    
      "franklin-oh",
    ],
    setting:
      "Centerville mixes a historic downtown with 1970s–90s colonials in and around Washington Township. AES Ohio is the usual electric utility.",
    utility: "AES Ohio",
    housing:
      "Two-story colonials, some HOA streets, and a compact historic core with tighter lots and older mechanical closets.",
    winter:
      "North-facing valleys and complex roofs hold ice; older furnaces in two-story colonials short-cycle when returns are undersized.",
    summer:
      "Multi-level houses stack cooling load. A single aging evaporator often cannot keep upstairs bedrooms comfortable in July.",
    localNote:
      "A four-plane colonial is a different duct and load problem than a Kettering ranch, even when both sit on AES Ohio.",
  },
  {
    slug: "huber-heights-oh",
    name: "Huber Heights",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "vandalia-oh",
      "fairborn-oh",
      "riverside-oh",
      "troy-oh",
    ],
    setting:
      "Huber Heights is a northern Dayton suburb known for brick ranches on AES Ohio. Lots are often wider than inner-city Dayton.",
    utility: "AES Ohio",
    housing:
      "1950s–70s Huber brick ranches and later infill. Simple footprints, older furnaces, and crawl or slab mechanicals.",
    winter:
      "Low-pitch attics and original furnaces make ice-season no-heat calls common. Condensate freeze is a recurring Miami Valley winter issue.",
    summer:
      "Brick ranches hold heat after sundown. An undersized or dirty coil shows up as a long run time on AES Ohio’s summer peak.",
    localNote:
      "A long ranch plane is easy to service if the unit is accessible. Age of the furnace, not lot size, is the usual constraint.",
  },
  {
    slug: "fairborn-oh",
    name: "Fairborn",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "beavercreek-oh",
      "huber-heights-oh",
      "riverside-oh",
      "xenia-oh",
    ],
    setting:
      "Fairborn sits next to Wright-Patterson Air Force Base with an older downtown and military-adjacent housing. AES Ohio serves the city.",
    utility: "AES Ohio",
    housing:
      "1940s–80s stock near the base and an older commercial/residential core. Furnace age varies block to block.",
    winter:
      "Ice and wind off more open corridors near the base area; older heat exchangers and cracked flues are a first-visit question.",
    summer:
      "A mix of window units and aging central AC. Summer AC load on an unrestored older roof is a different job than a later subdivision.",
    localNote:
      "Some Fairborn systems need replacement before another repair makes sense. That is a written diagnosis, not a slogan.",
  },
  {
    slug: "miamisburg-oh",
    name: "Miamisburg",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "west-carrollton-oh",
      "centerville-oh",
      "moraine-oh",
      "springboro-oh",
      "germantown-oh",
    
      "franklin-oh",
    ],
    setting:
      "Miamisburg follows the Great Miami River south of Dayton, with hillside lots and a historic downtown. AES Ohio is the typical utility.",
    utility: "AES Ohio",
    housing:
      "Historic downtown two-stories plus later hillside and subdivision houses. Basement furnaces and steep-lot outdoor units are common.",
    winter:
      "North slopes hold ice; hillside access in a freeze changes how a crew stages, not the national cost range.",
    summer:
      "River humidity plus hillside sun makes AC work harder than a flat Huber ranch. Condensate and coil cleaning come up often.",
    localNote:
      "A river-adjacent lot is not automatically a harder job. Access, equipment age, and AES Ohio usage matter more than the zip code.",
  },
  {
    slug: "xenia-oh",
    name: "Xenia",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "beavercreek-oh",
      "fairborn-oh",
      "centerville-oh",
      "bellbrook-oh",
      "dayton-oh",
    ],
    setting:
      "Xenia is the Greene County seat east of Dayton, with older stock and blocks rebuilt after historic wind events. AES Ohio is the usual utility.",
    utility: "AES Ohio",
    housing:
      "Older in-town streets plus later rebuilds and subdivision edges. Replacement history after storms is part of the first questions.",
    winter:
      "Ice plus open-lot wind. Older furnaces that survived a wind event still need a heat-exchanger check before another heating season.",
    summer:
      "More open lots mean condensers sit in sun and wind. Summer AC load is a filter-and-coil conversation as often as a compressor one.",
    localNote:
      "A newer post-storm house can have a recent system. An unrestored older house may not. We do not invent a Xenia-only price for either.",
  },
  {
    slug: "vandalia-oh",
    name: "Vandalia",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "clayton-oh",
      "huber-heights-oh",
      "troy-oh",
      "englewood-oh",
      "tipp-city-oh",
    ],
    setting:
      "Vandalia sits north of Dayton near the airport corridor, with 1960s–80s housing on AES Ohio.",
    utility: "AES Ohio",
    housing:
      "1960s–80s ranches and tri-levels; fewer historic mechanical closets than Springfield or downtown Dayton.",
    winter:
      "Airport-area wind and ice on low-pitch attics. Snow load on a condenser pad is a design note, not a local price list.",
    summer:
      "Tri-levels stack heat upstairs. An aging evaporator in a ranch-to-upper return is a common Vandalia summer complaint.",
    localNote:
      "Simpler roof and duct geometry helps. Remaining furnace life and the AES Ohio bill still come first.",
  },
  {
    slug: "springfield-oh",
    name: "Springfield",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "fairborn-oh",
      "huber-heights-oh",
      "vandalia-oh",
      "xenia-oh",
    ],
    setting:
      "Springfield is a Clark County city northeast of Dayton with older industrial-era housing. Confirm AES Ohio or the utility printed on your bill.",
    utility: "AES Ohio or the utility printed on your bill",
    housing:
      "Older city stock, brick, two-stories, and houses that have seen decades of ice seasons and older furnaces.",
    winter:
      "Ice storms are a regular Miami Valley and Clark County story. Heat-exchanger condition is the gate, not a slogan.",
    summer:
      "Aging central AC and window-unit leftovers. Summer AC load on a brick two-story is not the same job as a later Fairborn ranch.",
    localNote:
      "We do not invent a Springfield-only dollar figure. National published ranges are the only numbers on this site.",
  },
  {
    slug: "tipp-city-oh",
    name: "Tipp City",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "vandalia-oh",
      "clayton-oh",
      "englewood-oh",
      "troy-oh",
    ],
    setting:
      "Tipp City sits in Miami County north of Dayton along the I-75 corridor, with a compact historic downtown and later subdivisions. AES Ohio is the usual electric utility.",
    utility: "AES Ohio",
    housing:
      "Canal-era downtown two-stories plus 1970s–2000s ranches and colonials on wider lots than inner-city Dayton.",
    winter:
      "Ice and freeze–thaw hit older downtown furnaces and flue paths; open subdivision lots catch more wind-driven snow than a tree-lined Dayton street.",
    summer:
      "Downtown two-stories stack cooling load; later Tipp subdivision ranches are simpler but still see Miami Valley August peaks.",
    localNote:
      "A Main Street two-story is a different access and duct problem than a later Tipp subdivision ranch, even when both sit on AES Ohio.",
  },
  {
    slug: "oakwood-oh",
    name: "Oakwood",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "kettering-oh",
      "centerville-oh",
      "west-carrollton-oh",
      "miamisburg-oh",
    ],
    setting:
      "Oakwood is a small inner-ring city immediately south of Dayton, with tree-lined streets and early 20th-century two-stories. AES Ohio is the usual electric utility.",
    utility: "AES Ohio",
    housing:
      "Tudor, colonial, and foursquare houses on shaded lots, unfinished basements or short crawlspaces, not a 1990s slab subdivision.",
    winter:
      "Mature shade and older crawlspaces freeze first after a Miami Valley ice event; older furnaces and condensate lines on early 20th-century stock take the hit.",
    summer:
      "Tree-lined streets shade condensers the way Kettering maples do, but a Tudor attic and tighter lot change airflow. August AC load on older brick is a capacity question, not an Oakwood price.",
    localNote:
      "A foursquare mechanical closet is a different access and duct problem than a later Kettering ranch, even when both sit on AES Ohio. We do not invent an Oakwood-only dollar figure.",
  },
  {
    slug: "west-carrollton-oh",
    name: "West Carrollton",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "miamisburg-oh",
      "kettering-oh",
      "moraine-oh",
      "springboro-oh",
      "germantown-oh",
    
      "franklin-oh",
    ],
    setting:
      "West Carrollton sits on the Great Miami River immediately south of Dayton and north of Miamisburg, along the I-75 / Dixie Drive corridor. AES Ohio is the usual electric utility.",
    utility: "AES Ohio",
    housing:
      "Postwar 1950s–70s ranches and split-levels plus older downtown stock on flatter river-valley lots, crawlspaces and unfinished basements, not a Tudor street or a hillside two-story.",
    winter:
      "River-valley crawlspaces and unheated garage walls freeze first after a Miami Valley ice event; furnaces and condensate lines on postwar Dixie Drive stock take the hit.",
    summer:
      "River humidity along I-75 loads coils harder than a tree-lined inner-ring street. August AC load on a West Carrollton ranch is a condensate and capacity question, not a city price.",
    localNote:
      "A Dixie Drive ranch on a river-valley lot is a different access and duct problem than a hillside downtown or an early-20th-century foursquare, even when both sit on AES Ohio. We do not invent a West Carrollton-only dollar figure.",
  },
  {
    slug: "trotwood-oh",
    name: "Trotwood",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "vandalia-oh",
      "brookville-oh",
      "clayton-oh",
      "englewood-oh",
    ],
    setting:
      "Trotwood sits on the northwest Dayton inner-ring along the Salem Avenue / SR 49 corridor, on flatter lots than a Miamisburg hillside. AES Ohio is the usual electric utility.",
    utility: "AES Ohio",
    housing:
      "Postwar 1950s–70s ranches and modest two-stories on flatter lots, crawlspaces and garage closets, not a Tudor street or a river-bluff two-story.",
    winter:
      "Flatter-lot crawlspaces and unheated garage walls freeze first after a Miami Valley ice event; furnaces and condensate lines on postwar Salem Avenue stock take the hit.",
    summer:
      "More open northwest lots load coils harder than a tree-lined inner-ring street. August AC load on a Trotwood ranch is a condensate and capacity question, not a city price.",
    localNote:
      "A Salem Avenue ranch on a flatter northwest lot is a different access and duct problem than a hillside downtown or an early-20th-century foursquare, even when both sit on AES Ohio. We do not invent a Trotwood-only dollar figure.",
  },
  {
    slug: "englewood-oh",
    name: "Englewood",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "vandalia-oh",
      "troy-oh",
      "dayton-oh",
      "clayton-oh",
      "brookville-oh",
    ],
    setting:
      "Englewood sits northwest of Dayton where I-70 meets the National Road (US-40), with a small older downtown core along US-40 next to later interstate-adjacent subdivisions, not a Salem Avenue ranch town, not an airport-corridor tri-level suburb, and not a south I-75 river-valley city. AES Ohio is the usual electric utility.",
    utility: "AES Ohio",
    housing:
      "Older National Road two-stories and modest downtown stock versus later I-70-adjacent subdivisions, basements or crawlspaces in the core, slabs and garage utility walls on later streets.",
    winter:
      "National Road crawlspaces freeze first after a Miami Valley polar-vortex; later lots fail at hose bibs and unheated garage walls, a different pattern than a Trotwood Salem-corridor ranch.",
    summer:
      "I-70-adjacent pads sit in more sun and interstate wind than the older US-40 downtown core. August AC load on a National Road two-story stacks upstairs; later subdivision slabs fail at a tired condenser on an unshaded lot. That is a coil and capacity question, not an Englewood price.",
    localNote:
      "A National Road downtown two-story is a different access and duct problem than a later I-70 subdivision slab or garage-wall closet, even when both sit on AES Ohio. We do not invent an Englewood-only dollar figure.",
  },
  {
    slug: "riverside-oh",
    name: "Riverside",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "huber-heights-oh",
      "fairborn-oh",
      "beavercreek-oh",
      "kettering-oh",
    ],
    setting:
      "Riverside sits on Dayton's east inner-ring along the Springfield Street (SR 4) / Airway Road / Harshman corridor, against the Wright-Patterson fence-line and the Mad River / Huffman Dam valley, not a National Road / I-70 northwest town, not a Salem Avenue ranch suburb, and not a south I-75 river-valley city. AES Ohio is the usual electric utility.",
    utility: "AES Ohio",
    housing:
      "1940s–60s military-adjacent stock and Page Manor-era streets versus later east-side infill, crawlspaces and garage closets near the base, tighter lots along Springfield Street, not a later Beavercreek subdivision or a Huber brick-ranch grid.",
    winter:
      "Mad River flats and open base-adjacent lots freeze first after a Miami Valley ice event; older furnaces and condensate lines on postwar Airway / Harshman stock take the hit, a different pattern than an Englewood National Road crawlspace or a Trotwood Salem-corridor ranch.",
    summer:
      "Wright-Patt-adjacent pads sit in more sun and runway-corridor wind than a tree-lined inner-ring street. August AC load on a Springfield Street two-story stacks upstairs; later infill fails at a tired condenser on an unshaded lot. That is a coil and capacity question, not a Riverside price.",
    localNote:
      "A Page Manor-era or Springfield Street house is a different access and duct problem than a later Beavercreek subdivision or a Huber Heights brick ranch, even when both sit on AES Ohio. We do not invent a Riverside-only dollar figure.",
  },
  {
    slug: "moraine-oh",
    name: "Moraine",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "west-carrollton-oh",
      "kettering-oh",
      "miamisburg-oh",
      "oakwood-oh",
    ],
    setting:
      "Moraine is Dayton's south inner-ring city on the Dixie Drive and I-75 corridor, on the Great Miami River industrial flats, west of Kettering and Oakwood, north of West Carrollton and Miamisburg. Sellman, Pinnacle, Moraine Road, and Dryden Road sit beside the former GM Moraine Assembly and Delphi plants, not the Wright-Patterson / Springfield Street fence-line, not the National Road / I-70 northwest edge, and not the Salem Avenue ranch corridor. AES Ohio is the usual electric utility.",
    utility: "AES Ohio",
    housing:
      "Postwar ranch and tri-level houses on Dixie and industrial-adjacent streets, plus later south-Dayton infill. Crawlspaces and garage closets are the usual mechanicals, not an Oakwood Tudor basement and not a Centerville colonial attic.",
    winter:
      "River-flat and industrial-corridor houses freeze first after Miami Valley ice. Condensate on older furnaces in crawlspaces and garage closets is the recurring no-heat note, a different failure than an east-side base-adjacent lot or a northwest National Road core.",
    summer:
      "I-75 and Dixie pads take more sun and highway wind than a shaded inner-ring street. Upstairs AC load on two-stories stacks in August; a tired condenser on an unshaded industrial-adjacent lot is a coil and capacity question, not a Moraine price.",
    localNote:
      "A house on Sellman, Pinnacle, Moraine Road, or Dryden next to the former assembly corridor is a different access and duct job than a Kettering ranch or a later south-Dayton infill pad, even when both sit on AES Ohio. We do not invent a Moraine-only dollar figure.",
  },
  {
    slug: "bellbrook-oh",
    name: "Bellbrook",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "centerville-oh",
      "kettering-oh",
      "beavercreek-oh",
      "dayton-oh",
      "springboro-oh",
    ],
    setting:
      "Bellbrook is an eastern Greene County suburb southeast of Dayton, Kettering, and Centerville, on the Sugarcreek Township side of Little Sugar Creek. AES Ohio is the usual electric utility. Historic downtown houses along Franklin Street and the Feedwire Road corridor sit next to later subdivision streets toward Centerville, not a Dixie Drive / I-75 industrial flat like Moraine, not a Wright-Patterson / Springfield Street fence-line like Riverside, and not a National Road / I-70 northwest town. Winter freeze hits unfinished basements on the older village stock first, then hose bibs and unheated garage walls on later lots.",
    utility: "AES Ohio",
    housing:
      "Older village two-stories and modest downtown houses along Franklin Street sit next to later Sugarcreek Township subdivision lots toward Centerville, unfinished basements or short crawlspaces in the historic core, slabs and garage utility walls on later streets. Not an Oakwood Tudor basement and not a Centerville colonial attic as the default.",
    winter:
      "Older village basements and crawlspaces along Franklin Street and Little Sugar Creek freeze first after a Miami Valley ice event; later subdivision lots toward Centerville fail at hose bibs and unheated garage walls, a different pattern than a Moraine river-flat crawlspace or a Riverside Mad River / base-adjacent lot.",
    summer:
      "Little Sugar Creek and Franklin Street two-stories stack upstairs cooling load in August; later Sugarcreek Township pads take more sun than the shaded village core. A tired condenser on an unshaded subdivision lot is a coil and capacity question, not a Bellbrook price.",
    localNote:
      "A Franklin Street or Feedwire Road village house is a different access and duct problem than a later Sugarcreek Township slab toward Centerville, even when both sit on AES Ohio. We do not invent a Bellbrook-only dollar figure.",
  },
  {
    slug: "springboro-oh",
    name: "Springboro",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "centerville-oh",
      "miamisburg-oh",
      "dayton-oh",
      "kettering-oh",
      "west-carrollton-oh",
      "germantown-oh",
    
      "franklin-oh",
    ],
    setting:
      "Springboro is a southern Warren County suburb between Centerville/Miamisburg and Franklin on the I-75 / OH-73 corridor, on the Clearcreek Township side. AES Ohio is the usual electric utility. Historic downtown houses along Main Street / OH-73 sit next to later subdivision streets toward Centerville and the Austin Road / I-75 interchange, not Bellbrook's Franklin Street / Little Sugar Creek Greene County village, not a Dixie Drive / I-75 industrial flat like Moraine, and not a West Carrollton river-valley ranch suburb. Winter freeze hits unfinished basements on the older village stock first, then hose bibs and unheated garage walls on later lots.",
    utility: "AES Ohio",
    housing:
      "Older village two-stories and modest downtown houses along Main Street / OH-73 sit next to later Clearcreek Township subdivision lots toward Centerville and the Austin Road / I-75 interchange, unfinished basements or short crawlspaces in the historic core, slabs and garage utility walls on later streets. Not an Oakwood Tudor basement and not a Centerville colonial attic as the default.",
    winter:
      "Older village basements and crawlspaces along Main Street / OH-73 freeze first after a Miami Valley ice event; later subdivision lots toward Centerville and Austin Road fail at hose bibs and unheated garage walls, a different pattern than a Bellbrook Franklin Street / Little Sugar Creek crawlspace or a Moraine river-flat industrial corridor.",
    summer:
      "Main Street / OH-73 two-stories stack upstairs cooling load in August; later Clearcreek Township pads toward Austin Road / I-75 take more sun and highway wind than the shaded village core. A tired condenser on an unshaded subdivision lot is a coil and capacity question, not a Springboro price.",
    localNote:
      "A Main Street / OH-73 village house is a different access and duct problem than a later Clearcreek Township slab toward Centerville or Austin Road, even when both sit on AES Ohio. We do not invent a Springboro-only dollar figure.",
  },
  {
    slug: "troy-oh",
    name: "Troy",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "tipp-city-oh",
      "vandalia-oh",
      "huber-heights-oh",
      "englewood-oh",
      "dayton-oh",
    ],
    setting:
      "Troy is the Miami County seat north of Tipp City on the I-75 corridor, built around a downtown Public Square and the Great Miami River levee. AES Ohio is the usual electric utility. Victorian and early-1900s houses on the blocks off the square and West Main Street sit next to later subdivision streets out toward the I-75 / OH-41 and OH-55 interchanges, not Tipp City's canal-era Main Street, not a Huber Heights brick-ranch grid, and not a south I-75 Warren County village like Springboro. Winter freeze hits stone and block basements in the older core first, then hose bibs and unheated garage walls on later lots.",
    utility: "AES Ohio",
    housing:
      "Older two-and-a-half-story houses with stone or block basements around the Public Square and West Main Street sit next to 1960s–2000s ranches, split-levels, and colonials on later streets toward the I-75 interchanges, tight basement stairs and older duct runs downtown, slabs and garage utility walls on later lots. Not a Tipp City canal-era two-story and not a Huber Heights brick ranch as the default.",
    winter:
      "Stone and block basements near the Public Square and the Great Miami River freeze first after a Miami Valley ice event; open subdivision lots out toward I-75 catch more wind-driven snow and fail at hose bibs and unheated garage walls, a different pattern than a Tipp City downtown flue path or a Springboro village crawlspace.",
    summer:
      "Tall downtown houses off the square stack upstairs cooling load in August; later pads near the I-75 / OH-41 interchange take more sun and highway wind than the tree-lined older blocks. A tired condenser on an unshaded subdivision lot is a coil and capacity question, not a Troy price.",
    localNote:
      "A Public Square or West Main Street house with a stone basement is a different access and duct problem than a later Troy subdivision slab near the I-75 interchanges, even when both sit on AES Ohio. We do not invent a Troy-only dollar figure.",
  },
  {
    slug: "clayton-oh",
    name: "Clayton",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "englewood-oh",
      "trotwood-oh",
      "dayton-oh",
      "vandalia-oh",
      "brookville-oh",
    ],
    setting:
      "Clayton is in northwest Montgomery County, in the Northmont area, and most homes are on AES Ohio. The city was formed in 1998 from the old village of Clayton and Randolph Township. For heating and cooling, that means two common jobs: older farmhouses near Old Salem Road, and later subdivision houses toward I-70, Englewood, Union, and Trotwood.",
    utility: "AES Ohio",
    housing:
      "Clayton farmhouses often have crawlspaces, old basements, and ductwork added long after they were built. The later subdivisions are mostly 1980s–2000s ranches, two-stories, and colonials.",
    winter:
      "In an ice storm, wind off the open fields chills farmhouse crawlspaces and long duct runs first. Newer houses more often lose heat to a frozen condensate line or a cold garage furnace closet.",
    summer:
      "In August, unshaded farmhouses run warm upstairs, and newer houses in full sun wear out condensers. That is a coil and capacity question, not a Clayton price.",
    localNote:
      "Need HVAC repair in Clayton? Tell us if the house is an older farmhouse near Old Salem Road or a later Northmont subdivision house near I-70, what fuel heats it, and about how old the furnace and AC are. That tells the company that calls you what access, ductwork, and parts to plan for. Both kinds of house are usually on AES Ohio, and we do not invent a Clayton-only dollar figure.",
  },

  {
    slug: "brookville-oh",
    name: "Brookville",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "clayton-oh",
      "englewood-oh",
      "trotwood-oh",
      "dayton-oh",
    ],
    setting:
      "Brookville is a small western Montgomery County city on I-70 at the SR 49 exit, about 15 miles west of downtown Dayton in the old Perry Township farm belt. AES Ohio is typical. A compact older downtown around Market Street sits next to later subdivision streets and rural-edge lots out toward the Preble County line, not Clayton's merged Randolph Township subdivisions, not Englewood's National Road core, and not Trotwood's Salem Avenue inner-ring ranches. For heating and cooling, that means two common jobs: older downtown and farmhouse systems with crawlspaces or unfinished basements, and later subdivision houses near the interchange.",
    utility: "AES Ohio",
    housing:
      "Older downtown houses with crawlspaces and unfinished basements, Perry Township farmhouses on larger parcels, and later subdivision ranches and two-stories near the I-70 / SR 49 interchange, tight older access and add-on ducts versus slabs and garage utility walls on newer streets.",
    winter:
      "Downtown crawlspaces and long duct runs on rural-edge farmhouses chill first after a Miami Valley ice storm; later subdivision lots near I-70 more often lose heat to a frozen condensate line or a cold garage furnace closet, not a Clayton township, Englewood National Road, or Trotwood Salem-corridor pattern.",
    summer:
      "In August, unshaded farmhouses and tall older downtown houses run warm upstairs, and later pads near I-70 take full sun and highway wind on the condenser. That is a coil and capacity question, not a Brookville price.",
    localNote:
      "Need HVAC repair in Brookville? Tell us if the house is an older downtown or Perry Township farmhouse near Market Street, or a later subdivision house near the I-70 / SR 49 interchange, what fuel heats it, and about how old the furnace and AC are. That tells the company that calls you what access, ductwork, and parts to plan for. Both kinds of house are usually on AES Ohio, and we do not invent a Brookville-only dollar figure.",
  },
  {
    slug: "germantown-oh",
    name: "Germantown",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "miamisburg-oh",
      "springboro-oh",
      "west-carrollton-oh",
      "dayton-oh",
    
      "franklin-oh",
    ],
    setting:
      "Germantown is a small southwest Montgomery County city on Twin Creek along SR 4 and SR 725, west of Miamisburg and the I-75 corridor in the old German Township farm belt. AES Ohio is typical. A compact historic downtown sits next to later subdivision streets and rural-edge lots on well and septic out toward Farmersville and the Butler and Preble county lines, not Miamisburg's Great Miami River hillsides, not Springboro's OH-73 Warren County village, and not West Carrollton's Dixie Drive river-valley ranches. For heating and cooling, that means two common jobs: older downtown and farmhouse systems with crawlspaces or unfinished basements, and later subdivision houses on the edges of town.",
    utility: "AES Ohio",
    housing:
      "Older downtown two-stories and cottages with unfinished basements or crawlspaces, German Township farmhouses on larger parcels (some on private wells and septic, and some on propane), and later subdivision ranches and two-stories on the edges of town, tight older access and add-on ducts versus slabs and garage utility walls on newer streets.",
    winter:
      "Older downtown crawlspaces and long duct runs on rural-edge farmhouses chill first after a Miami Valley ice storm; later subdivision lots more often lose heat to a frozen condensate line or a cold garage furnace closet, rather than a Miamisburg hillside, Springboro OH-73 village, or West Carrollton river-valley pattern.",
    summer:
      "In August, unshaded farmhouses and tall older downtown houses run warm upstairs, and later pads on the edges of town take full sun on the condenser. That is a coil and capacity question, not a Germantown price.",
    localNote:
      "Need HVAC repair in Germantown? Tell us if the house is an older downtown house, a German Township farmhouse toward Farmersville, or a later subdivision house on the edge of town, what fuel heats it (including propane on some rural lots), and about how old the furnace and AC are. That tells the company that calls you what access, ductwork, and parts to plan for. Both kinds of house are usually on AES Ohio, and we do not invent a Germantown-only dollar figure.",
  },

  {
    slug: "franklin-oh",
    name: "Franklin",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "springboro-oh",
      "miamisburg-oh",
      "germantown-oh",
      "west-carrollton-oh",
      "centerville-oh",
    ],
    setting:
      "Franklin is a Warren County mill town on the Great Miami River, just west of I-75, south of Miamisburg and Springboro toward the Middletown and Carlisle side of the valley. Duke Energy is the typical electric utility. The City of Franklin electric aggregation page (https://www.franklinohio.org/residents/electric_aggregation.php) says residents receive a monthly bill from Duke Energy, which is a different utility than the AES Ohio cities immediately north. A compact older downtown and river-adjacent streets sit next to later subdivision edges toward Springboro, not Springboro's Main Street / OH-73 village core, not Miamisburg's hillside river town, and not Germantown's Twin Creek / German Township farm-edge pattern. For heating and cooling, that means two common jobs: older downtown and river-adjacent systems in basements or crawlspaces, and later subdivision houses toward Springboro with garage utility walls or slabs.",
    utility: "Duke Energy",
    housing:
      "Older mill-town two-stories and cottages near the river and downtown, mid-century houses on the central streets, and later subdivision ranches and two-stories on the edges toward Springboro, unfinished basements or crawlspaces on the older stock, slabs and garage utility walls on newer streets.",
    winter:
      "Older downtown and river-adjacent basements and crawlspaces chill first after a Miami Valley ice storm; later subdivision lots toward Springboro more often lose heat to a frozen condensate line or a cold garage furnace closet, rather than a Springboro OH-73 village, Miamisburg hillside, or Germantown Twin Creek farm-edge pattern.",
    summer:
      "In August, older downtown and river-adjacent two-stories run warm upstairs, and later pads toward Springboro take full sun on the condenser. That is a coil and capacity question, not a Franklin price.",
    localNote:
      "Need HVAC repair in Franklin? Tell us if the house is an older downtown or river-adjacent house, a mid-century house on a central street, or a later subdivision house toward Springboro, what fuel heats it, and about how old the furnace and AC are. That tells the company that calls you what access, ductwork, and parts to plan for. Franklin houses are typically on Duke Energy, which is a different utility than the AES Ohio cities immediately north, and we do not invent a Franklin-only dollar figure.",
  },

];

export const liveCitySlugs = cities
  .filter((city) => city.status === "live")
  .map((city) => city.slug);

export function getCity(slug: string): City | undefined {
  return cities.find((city) => city.slug === slug);
}

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getNearbyCities(city: City): City[] {
  return city.nearbySlugs
    .map((slug) => getCity(slug))
    .filter((item): item is City => Boolean(item));
}

export function getParentCity(city: City): City | undefined {
  return city.parentSlug ? getCity(city.parentSlug) : undefined;
}

/** Site-relative path with a trailing slash. Home is `/`. Hash-only paths are unchanged. */
export function withTrailingSlash(path: string): string {
  if (!path || path === "/") return "/";
  if (path.startsWith("#") || path.startsWith("mailto:") || path.startsWith("tel:")) {
    return path;
  }
  const [withoutHash, hash] = path.split("#");
  const [withoutQuery, query] = withoutHash.split("?");
  const slashed = withoutQuery.endsWith("/") ? withoutQuery : `${withoutQuery}/`;
  return `${slashed}${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`;
}

/** Absolute site URL with a trailing slash (homepage is `https://hvaclists.com/`). */
export function absoluteUrl(path = "/"): string {
  const origin = site.url.replace(/\/$/, "");
  const rel = withTrailingSlash(path);
  return `${origin}${rel}`;
}

export function cityPath(city: City | string): string {
  const slug = typeof city === "string" ? city : city.slug;
  return withTrailingSlash(`/${slug}`);
}

export function servicePath(
  city: City | string,
  service: Service | string
): string {
  const citySlug = typeof city === "string" ? city : city.slug;
  const serviceSlug = typeof service === "string" ? service : service.slug;
  return withTrailingSlash(`/${citySlug}/${serviceSlug}`);
}

/** Pages with fewer verified listings than this are noindexed, dropped from the sitemap, and lose "Best" in the title (Anthony 2026-10-21). */
export const MIN_INDEXABLE_LISTINGS = 3;

/** Plain title/H1 for a page that does not yet have enough verified listings. */
export function plainTitle(service: Service, city: City): string {
  return `${serviceTitleNoun[service.slug] ?? service.name} in ${city.name}, ${city.stateAbbr}`;
}

export function lockedH1(service: Service, city: City): string {
  return `Best ${serviceTitleNoun[service.slug] ?? service.name} in ${city.name}, ${city.stateAbbr} (${site.year})`;
}

/** City hub title: descriptive and keeps "Best" (Anthony 10/16). Falls back to shorter forms for long city names. */
export function hubTitle(city: City): string {
  const options = [
    `Best HVAC Companies in ${city.name}, ${city.stateAbbr}: Heating & AC Compared`,
    `Best HVAC Companies in ${city.name}, ${city.stateAbbr}: Compare Local Pros`,
    `Best HVAC Companies in ${city.name}, ${city.stateAbbr}: Heating & AC`,
  ];
  return options.find((title) => title.length <= 60) ?? `Best HVAC Companies in ${city.name}, ${city.stateAbbr}`;
}

/** Search-style noun per service for title tags ("Best Plumbers", not "Best Plumbing"). */
const serviceTitleNoun: Record<string, string> = {
  "ac-repair": "AC Repair Companies",
  "furnace": "Furnace Repair & Replacement",
  "hvac-installation": "HVAC Installation Companies",
  "emergency-hvac": "Emergency HVAC Repair",
};

/** Title tag: "Best <noun> in City, ST, year", keeping "Best" (Anthony 10/16); shorter fallbacks for long names. */
export function pageTitle(service: Service, city: City): string {
  const noun = serviceTitleNoun[service.slug] ?? service.name;
  const options = [
    `Best ${noun} in ${city.name}, ${city.stateAbbr} (${site.year})`,
    `Best ${noun} in ${city.name}, ${city.stateAbbr}`,
    `Best ${service.name} in ${city.name}, ${city.stateAbbr} (${site.year})`,
    `Best ${service.name} in ${city.name}, ${city.stateAbbr}`,
  ];
  const base = options.find((title) => title.length <= 60) ?? `Best ${service.name} in ${city.name}`;
  if (base.length >= 50) return base;
  // Bing flags titles under 50 characters: add the site name, dropping the year if that is what keeps it in range.
  const withoutYear = base.replace(` (${site.year})`, "");
  const candidates = [`${base} | ${site.name}`, `${withoutYear} | ${site.name}`];
  return candidates.find((t) => t.length >= 50 && t.length <= 60) ?? base;
}

export const costGuide = {
  line: "HVAC replacement typically $5,000–$22,000, average about $7,500.",
  sourceName: "Angi 2026 HVAC replacement guide",
  sourceUrl:
    "https://www.angi.com/articles/insider-s-price-guide-new-heating-and-cooling-system.htm",
  repairLine:
    "HVAC repair averages about $350 nationally (published range about $100–$3,000).",
  repairSourceName: "Angi 2026 HVAC repair guide",
  repairSourceUrl: "https://www.angi.com/articles/how-much-hvac-repair-cost.htm",
  furnaceLine:
    "Furnace repair is published nationally from about $64–$1,475.",
  furnaceSourceName: "Angi 2026 furnace repair guide",
  furnaceSourceUrl:
    "https://www.angi.com/articles/how-much-does-common-furnace-repair-cost.htm",
  disclaimer:
    "These are national published ranges, not a Dayton-area or city-specific survey. HVACLists does not invent city-specific dollar amounts.",
} as const;

/**
 * Site identity (AIO, 2026-12-11). One sentence that says what the site is,
 * where it covers, and how companies get listed. Used on the homepage,
 * About, How we list, llms.txt and the Organization JSON-LD.
 *
 * TODO(Anthony): set `operator` to who runs HVACLists (person or company
 * name, as you want it shown). Left null on purpose so nothing is invented;
 * while null, the sentence simply leaves the "run by" part out.
 * TODO(Anthony): add real profile URLs to `sameAs` (Google Business Profile,
 * LinkedIn, Facebook) once they exist. None were found on 2026-12-11.
 */
export const identity = {
  operator: null as string | null,
  areaLabel: "Dayton and the Miami Valley, Ohio",
  areaServed: ["Dayton, OH", "Miami Valley, OH"],
  listingMethod:
    "A company is listed only after we match it to the City of Dayton Registered Heating Contractors list or a published Ohio HVAC license, and to its own website. Standard listings are free; paid Featured spots are labeled.",
  /** Look-alike site that ChatGPT and Perplexity pulled into HVACLists answers (week-8 audit, 2026-12-10). */
  notAffiliatedWith: ["HVACListing.com"],
  sameAs: [] as string[],
};

export function identitySentence() {
  const runBy = identity.operator ? `, run by ${identity.operator},` : "";
  return `${site.name} (${site.domain})${runBy} is an independent directory of heating and air conditioning companies serving ${identity.areaLabel}. ${identity.listingMethod}`;
}

export function notAffiliatedLine() {
  return identity.notAffiliatedWith.length
    ? `Not affiliated with ${identity.notAffiliatedWith.join(" or ")}.`
    : "";
}
