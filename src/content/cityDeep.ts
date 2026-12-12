import type { Faq } from "./types";

/**
 * Deep local content for major-metro city hubs (content batch 1, 2026-12-12).
 * Rendered by CityView when present: extra sections after "Local issues",
 * plus city-specific FAQs appended to the hub FAQ list.
 * Write real local material only — housing era, climate, utility and permit
 * specifics that can be verified. Never swap city names between entries.
 */
export type CityDeep = {
  sections: { heading: string; body: string[] }[];
  faqs: Faq[];
};

export const cityDeep: Record<string, CityDeep> = {
  "GA/atlanta": {
    sections: [
      {
        heading: "What Atlanta homeowners actually call about",
        body: [
          "In-town Atlanta is a city of layered renovations. A Kirkwood or Grant Park bungalow may have its original wiring in the attic, a 1990s kitchen addition on modern cable, and a finished basement wired by a third owner. When a breaker trips or half a room goes dead, the electrician often has to trace which era of work they are looking at before they can fix anything. That is also why panel labels in older Atlanta homes are so often wrong: the panel was replaced, but nobody relabeled the circuits to match the house as it exists now.",
          "The other steady source of calls is the tree canopy. Atlanta's mature oaks and pines grow over service drops all across the city, and a summer thunderstorm can pull a weatherhead off a house or leave a mast bent without cutting power completely. A partially detached service is dangerous even when the lights still work, because the conductors can arc against the house or drop lower over a walkway. If your mast or meter base moved in a storm, treat it as urgent rather than cosmetic.",
        ],
      },
      {
        heading: "Planning a project in Atlanta",
        body: [
          "Basement finishes, EV chargers and detached garage or ADU conversions are the projects that most often expose a small service. Many mid-century ranches in areas like East Atlanta and West End still run on 100 or 150 amp panels that were sized before central air was universal. A load calculation, not a guess, decides whether the existing service can carry a charger and a finished basement at the same time.",
          "Permit jurisdiction depends on the exact address. The City of Atlanta permits work inside city limits, but much of what people call Atlanta is actually Decatur, Brookhaven, Sandy Springs, East Point or unincorporated Fulton or DeKalb County, each with its own building department. Georgia licenses electrical contractors at the state level, so ask for the state license number and confirm who pulls the permit before work starts. Georgia Power handles the meter and service drop for most of the metro, while some neighborhoods are served by an electric membership corporation with its own scheduling process.",
        ],
      },
    ],
    faqs: [
      {
        q: "A tree limb pulled on the wires to my Atlanta house. Who fixes what?",
        a: "Generally the utility owns the service drop from the pole, and the homeowner owns the weatherhead, mast and meter base attached to the house. If the mast is bent or pulled away from the wall, an electrician repairs that part and the utility reconnects. Never touch a downed or low-hanging line yourself; call Georgia Power or your EMC first if a line is on the ground.",
      },
      {
        q: "My older Atlanta bungalow has a mix of wiring from different decades. Is that a problem by itself?",
        a: "Not by itself, if each part was installed correctly and is protected by the right breaker size. The problems electricians find are usually specific: buried junction boxes, circuits extended without a ground, or old wire spliced into new work inside a wall. A safety inspection can map what you have before you renovate.",
      },
    ],
  },
  "MA/boston": {
    sections: [
      {
        heading: "Triple-deckers, brownstones and shared services",
        body: [
          "Boston's housing stock makes electrical work a building question, not just a unit question. In a Dorchester or Jamaica Plain triple-decker, each floor may have its own small panel in the basement, fed from a shared meter bank and a single service drop. Upgrading one unit for a heat pump or an induction range can mean checking whether the building service and the meter bank can carry the added load, and coordinating with the other owners in a condo association. Work that looks simple from inside the apartment often is not.",
          "Knob-and-tube wiring is still common in pre-1940 homes, and it usually has no ground conductor. That matters for modern electronics, for GFCI protection in kitchens and baths, and for insurance: some insurers ask about knob-and-tube directly and price or decline policies based on the answer. If you are buying in Charlestown, Roslindale or West Roxbury, ask the inspector specifically whether any active knob-and-tube remains and where.",
        ],
      },
      {
        heading: "Heat pumps and electrification in Boston",
        body: [
          "Massachusetts has pushed heat pumps hard, and Boston homeowners feel that as an electrical question first. A cold-climate heat pump with electric backup heat can draw more than an old 60 or 100 amp service can spare once the rest of the house is counted. Many projects therefore start with a service upgrade and a new panel, scheduled around Eversource, which owns the meter and service drop and has to disconnect and reconnect for the changeover.",
          "Mass Save, the statewide efficiency program, has offered heat-pump rebates and related incentives, but the offerings and amounts change over time. Check what is currently available before you sign a contract, and confirm whether the electrical work itself qualifies or only the heating equipment does. Permits inside the city come from Boston Inspectional Services, and Massachusetts requires the work to be done by a licensed electrician; condo buildings often add their own rules about work hours, insurance certificates and common-area access.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I add a heat pump to my Boston triple-decker unit without upgrading the service?",
        a: "Sometimes, but it depends on the size of your unit's panel, the building's total service and what else runs on electricity. An electrician should do a load calculation for your unit and look at the meter bank before anyone promises. In many older triple-deckers the honest answer is that a service upgrade comes first.",
      },
      {
        q: "Is knob-and-tube wiring in a Boston home automatically unsafe?",
        a: "No. Knob-and-tube that is intact, correctly fused and not buried in insulation can still be in service. The real problems are damaged insulation on the wires, amateur splices, over-fusing, and insulation blown over it in an attic. It also has no ground, which limits what you can safely plug in. An inspection tells you which situation you have.",
      },
    ],
  },
  "IL/chicago": {
    sections: [
      {
        heading: "Chicago's conduit code changes the job",
        body: [
          "Chicago is unusual in the United States: the city has its own electrical code, and most new wiring must run in metal conduit rather than the plastic-sheathed cable used in most suburbs. That makes adding a circuit in a Logan Square two-flat or a Beverly bungalow slower and more labor-intensive than the same job in Oak Park or Evanston, and it is why quotes from outside the city sometimes miss the mark. It also means a handyman-style cable run through a basement ceiling is not just sloppy here; it is non-compliant.",
          "The older building stock compounds this. Greystones and two-flats in Bridgeport, Rogers Park and Portage Park often have two small basement services, sometimes still on fuses, serving units that now run central air, laundry and home offices. A 60 amp fuse service that was adequate for lights and a refrigerator is not adequate for that load, and fuse boxes invite the classic mistake of installing a larger fuse than the wire can carry.",
        ],
      },
      {
        heading: "Basements, water and winter load",
        body: [
          "Chicago basements hold the panel, the meters, the laundry and often the sump pump, and heavy summer rain can put water on that floor fast. Outlets and equipment that have been under water should not be re-energized until they have been checked; corrosion inside a breaker or receptacle can cause failures weeks later. A sump pump belongs on its own circuit so a tripped breaker elsewhere does not stop it during a storm, and a battery backup covers the outage that often comes with the same storm.",
          "Winter is the other stress test. Furnaces and boilers need power for blowers and controls, and space heaters on old circuits are a frequent cause of tripping and overheated outlets in January. If a space heater trips a breaker, the answer is a properly sized circuit, not a bigger breaker. ComEd handles the meter and service drop; permits come from the Chicago Department of Buildings, and the contractor must be licensed and registered with the city.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why does electrical work cost more inside Chicago than in the suburbs?",
        a: "Mainly the conduit requirement. Running metal conduit, bending it and pulling wire through it takes more labor than stapling plastic-sheathed cable, which is standard in most suburbs. Older buildings with plaster walls and small basement services add time as well. The permit and inspection process is also the city's own.",
      },
      {
        q: "My Chicago basement flooded around the panel. What should I do?",
        a: "Stay out of standing water near electrical equipment and do not touch the panel with wet hands or while standing in water. If you can safely reach the main breaker from dry ground, turn it off; otherwise call ComEd or an electrician. Equipment that was submerged usually needs inspection and often replacement before it is used again.",
      },
    ],
  },
  "TX/dallas": {
    sections: [
      {
        heading: "Ranch homes, pools and the 100 amp ceiling",
        body: [
          "Much of Dallas was built in one big post-war wave, and the electrical systems in Lake Highlands, Oak Cliff and Preston Hollow ranch homes reflect it: 100 amp services, panels with every breaker space filled, and kitchens with far fewer outlets than a modern cook expects. The ceiling shows up when owners add a pool, a larger AC system or an EV charger and discover there is neither the capacity nor the physical space for another two-pole breaker. At that point the choice is a panel upgrade, a service upgrade, or load management, and a load calculation decides which.",
          "Some Dallas homes built in the late 1960s and early 1970s used aluminum branch-circuit wiring. Aluminum wire itself is not the whole problem; the connections are. Aluminum expands and contracts more than copper, and terminations that were not made with devices rated for it can loosen and overheat over years. Warm outlet covers, flickering lights on one circuit, or a burning smell near a receptacle in a home of that era deserve prompt attention.",
        ],
      },
      {
        heading: "Storms, hail and backup power",
        body: [
          "North Texas spring storms are hard on the outside of the electrical system. Hail cracks meter bases and damages weatherheads and AC disconnects, wind works service masts loose, and lightning surges travel into AC control boards, pool equipment and garage door openers. Whole-home surge protection at the panel does not stop a direct strike, but it reduces the damage from the far more common nearby-strike and utility-switching surges.",
          "Since the February 2021 winter storm, generator inlets with interlock kits have become a standard request in Dallas, alongside standby generators for larger homes. The interlock matters: it physically prevents your generator from backfeeding the utility lines, which can kill a lineworker and destroy the generator when power returns. Dallas is in Texas's deregulated market, so you buy electricity from a retail provider while Oncor owns the lines and meters and handles outages, disconnects and reconnections. Permits inside the city come from Dallas Development Services; Plano, Garland, Irving and other suburbs issue their own, and Texas electricians are licensed by TDLR.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know if my Dallas home has aluminum wiring?",
        a: "Homes built roughly from the mid-1960s to the mid-1970s are the candidates. An electrician can check the wire markings at the panel and at outlets; aluminum branch wire is usually marked AL and is silver-colored rather than copper-colored. Do not open the panel yourself to look. If it is present, the usual fix is proper rated connections or pigtailing at devices, not necessarily a full rewire.",
      },
      {
        q: "Do I need a permit for a generator inlet in Dallas?",
        a: "Yes, adding a generator inlet and interlock is electrical work that normally requires a permit and inspection inside city limits, and the interlock must be listed for your panel. The permit protects you as well: it documents that the setup cannot backfeed the grid, which matters for safety and for insurance after a storm.",
      },
    ],
  },
  "TX/houston": {
    sections: [
      {
        heading: "Water is the defining electrical risk in Houston",
        body: [
          "Houston floods in ways that reach inside houses, from hurricane storm surge near Clear Lake to bayou and street flooding in Meyerland, Westchase and other low-lying neighborhoods during heavy rain. Electrical equipment that has been under water is not made safe by drying out. Silt and corrosion inside breakers, outlets and splices create resistance that heats up under load, sometimes months later. The standard practice after flooding is inspection of everything that got wet, and replacement of submerged devices and often the panel itself if water reached it.",
          "Humidity is the slower version of the same problem. Outdoor disconnects, meter bases and panels in garages corrode, and AC systems that run most of the year expose loose connections by heating them daily. A breaker that trips only on the hottest afternoons, or an AC disconnect that is warm to the touch, is telling you something about a connection that needs attention before it fails completely.",
        ],
      },
      {
        heading: "Generators and the CenterPoint split",
        body: [
          "After Hurricane Harvey and the 2021 freeze, backup power moved from luxury to planning assumption for many Houston homeowners. The two common routes are a standby generator with an automatic transfer switch, sized for some or all of the house, and a portable generator with a proper inlet and interlock. Either way, the transfer equipment is the safety-critical part: it keeps generator power from backfeeding CenterPoint's lines. Running a generator in a garage or near windows is a carbon monoxide hazard even with the door open; it belongs outside, well away from openings.",
          "Houston's deregulated market confuses people during projects. Your retail provider sells you electricity, but CenterPoint Energy owns the poles, wires and meters, so outages, service upgrades and reconnections are scheduled with CenterPoint regardless of who sends your bill. Permits inside city limits come from the City of Houston; unincorporated Harris County and suburbs like Katy, Pearland and Pasadena have their own rules, and Texas licenses electricians through TDLR. In older suburbs with 1960s and 1970s housing, expect the electrician to also flag original panels and limited breaker space when you add a generator or EV charger.",
        ],
      },
    ],
    faqs: [
      {
        q: "Flood water reached my outlets but not the panel. Can I just let them dry?",
        a: "No. Outlets, switches and splices that were submerged should be inspected and usually replaced, because contaminated water leaves conductive residue and corrosion inside devices. Keep those circuits off until an electrician has checked them, especially in kitchens, baths and garages where GFCI protection matters most.",
      },
      {
        q: "Who do I call for an outage versus a panel problem in Houston?",
        a: "If the whole street is out or a line is down, that is CenterPoint Energy, which owns the lines and meters. If your neighbors have power and you do not, or a single circuit is dead, warm or sparking, that is an electrician's job inside your home. Your retail electricity provider does not repair either one.",
      },
    ],
  },
  "NV/las-vegas": {
    sections: [
      {
        heading: "Heat is a load problem and an equipment problem",
        body: [
          "In Las Vegas the air conditioner is not an appliance; it is the house's main electrical load for months at a time, running through afternoons well past 110 degrees. That constant draw heats every connection in the path: the breaker, the disconnect by the condenser, and the lugs in the panel. A connection that is slightly loose becomes a hot spot, and heat-baked disconnects and breakers that trip on the hottest day of the year are a familiar summer call in Summerlin, Spring Valley and Enterprise. If your AC breaker trips repeatedly in extreme heat, do not keep resetting it and hoping; repeated tripping under load is a symptom worth diagnosing.",
          "Most of the valley's housing is post-1980 tract construction on slabs, with panels in garages or on exterior walls where they bake in the sun. Builder-grade panels from the growth years often have little spare capacity, which shows up when owners add a pool, a spa, an EV charger or a second AC zone. Older neighborhoods closer to downtown have a different profile: smaller services and wiring that predates central air altogether.",
        ],
      },
      {
        heading: "Solar, pools and monsoon season",
        body: [
          "Rooftop solar is common across the valley, and adding solar, a battery or an EV charger to an original panel frequently requires a panel upgrade or a main-breaker adjustment so the panel bus is not overloaded by combined utility and solar power. NV Energy handles interconnection approval and the meter work, and the sequence matters: the system should not be switched on until the utility has approved it. Pools add their own requirements, including GFCI protection and bonding of pool equipment, pumps and nearby metal, which an electrician checks whenever pool equipment is replaced.",
          "Monsoon season, roughly July through September, brings dust storms, lightning and short outages that surge electronics and AC control boards. Whole-home surge protection is a reasonable layer in the valley, alongside keeping outdoor equipment sealed against wind-driven dust and water. Permits come from the City of Las Vegas or Clark County depending on the address, with Henderson and North Las Vegas issuing their own; much of what is called Las Vegas, including the Strip and Paradise, is actually unincorporated Clark County.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why does my AC breaker trip only on the hottest Las Vegas afternoons?",
        a: "Extreme heat raises the current the compressor draws and also heats the breaker itself, especially if the panel is in a hot garage or on a sun-baked wall. A weak breaker, a loose connection or an aging compressor can all tip over only at peak temperature. An electrician can check connections and breaker condition; an HVAC tech checks the compressor. Do not solve it by installing a larger breaker.",
      },
      {
        q: "Can I add solar and an EV charger to my original Las Vegas panel?",
        a: "Often not without changes. Solar backfeeds the panel, so code limits how much combined power the panel bus can carry, and an EV charger is a large continuous load. A load calculation and a look at the panel's rating decide whether you need a panel upgrade, a smaller charger setting, or load management. NV Energy approval is part of the solar process either way.",
      },
    ],
  },
  "CA/los-angeles": {
    sections: [
      {
        heading: "Electrification meets 1920s and post-war wiring",
        body: [
          "Los Angeles electrical work is increasingly about adding electric loads to houses that were built for gas. A Silver Lake craftsman or a Westchester tract home may start with a 60 or 100 amp service, then gain a heat pump, an induction range, an EV charger and rooftop solar within a few years. Each addition is reasonable; together they can exceed what the original service and panel can carry. The honest sequence is a load calculation first, then a decision among a service upgrade, a smart panel or load management, and phased projects.",
          "Older neighborhoods still turn up fuse panels and Zinsco equipment. Zinsco breakers have a documented history of failing to trip reliably, which is why insurers and electricians flag them during inspections and home sales. If a home inspection in Highland Park, Van Nuys or San Pedro mentions Zinsco or Federal Pacific equipment, budget for a panel replacement rather than treating it as a negotiating footnote.",
        ],
      },
      {
        heading: "Which LA are you in? Permits and utilities",
        body: [
          "Los Angeles County contains dozens of cities, and the permit office and utility depend on the exact address. Inside the City of Los Angeles, LADBS issues electrical permits and LADWP is the utility. In most other cities in the county, a local building department permits the work and Southern California Edison owns the lines and meters. Unincorporated county areas have their own process again. An electrician who works across the county should be able to tell you which jurisdiction your address falls in before quoting.",
          "Two regional risks shape planning. Earthquakes can damage service masts, panels and conduit, and equipment that shifted or cracked in a quake should be inspected even if power stayed on. Santa Ana wind events raise wildfire risk, and utilities may shut off power in high-risk canyon and hillside areas, which is why battery storage and generator inlets are increasingly common there. California also has specific rules for EV charger and solar installations, including utility interconnection approval, so the paperwork sequence is part of the job, not an afterthought.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a panel upgrade to add an EV charger in Los Angeles?",
        a: "Not always. If your panel has capacity and space, a charger can often be added, sometimes with a lower charging rate or a load-management device that pauses charging when the house is using a lot of power. Older 60 and 100 amp services with electric appliances are the cases that usually need an upgrade. A load calculation gives a real answer for your house.",
      },
      {
        q: "What is wrong with a Zinsco panel if everything works?",
        a: "The concern is not day-to-day operation; it is that Zinsco breakers may fail to trip during an overload or short circuit, which removes the protection the panel exists to provide. Because the failure is silent, electricians and many insurers recommend replacement even when nothing has gone wrong yet.",
      },
    ],
  },
  "FL/miami": {
    sections: [
      {
        heading: "Salt air, corrosion and condo rules",
        body: [
          "Miami's electrical enemy is corrosion. Salt air and constant humidity attack outdoor panels, meter bases, AC disconnects and exterior outlets, especially near the coast and the bay. Corroded connections resist current flow, heat up under load, and fail in ways that look mysterious: lights that flicker when the AC starts, a disconnect that is warm, breakers that trip without an obvious overload. In Little Havana, Allapattah and Coral Way, many 1950s to 1970s homes still have original panels and wiring, so corrosion and age arrive together.",
          "A large share of Miami housing is condos, and condo electrical work has a second layer of rules. Associations commonly require licensed and insured contractors, permits, and approval before work inside a unit, and they restrict generators on balconies. Older condo and co-op buildings also face Miami-Dade County's building recertification program, which requires structural and electrical inspections as buildings age, with corrective electrical work done under permit. If your association mentions recertification, the electrical report is not paperwork for its own sake; it drives real repair deadlines.",
        ],
      },
      {
        heading: "Hurricane season preparation",
        body: [
          "Generator planning is a normal part of homeownership in Miami-Dade. The safe versions are a standby generator with a transfer switch or a portable generator connected through a proper inlet and interlock, never a cord backfed through a dryer outlet. Portable generators must run outdoors, away from windows and doors, because carbon monoxide kills people after storms every year. Surge protection matters here too: the region's frequent lightning and the surges that come when power is restored after an outage damage AC boards and appliances.",
          "After a storm, floodwater and storm surge change the rules. Panels, outlets and AC equipment that were under salt water should be inspected before being energized, and salt-water-damaged equipment usually needs replacement rather than cleaning. Florida Power and Light serves most of the county and handles meters, service drops and restoration; permits come from the City of Miami, Miami-Dade County for unincorporated areas, or the other municipalities in the county, each with its own building department.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I run a portable generator at my Miami condo during an outage?",
        a: "Usually not on a balcony, and many associations prohibit generators entirely because of carbon monoxide and fire risk. Check your association rules before hurricane season, not during a storm. In a single-family home, a portable generator should run outdoors, well away from openings, connected through a proper inlet and interlock rather than extension cords through a window.",
      },
      {
        q: "Why do outdoor electrical boxes corrode so fast in Miami?",
        a: "Salt in the air plus constant humidity forms a corrosive film on metal parts, and dissimilar metals in connections accelerate it. Coastal homes see it fastest, but it happens inland too. Using weather-rated equipment, sealed fittings and corrosion-resistant materials, and replacing pitted disconnects and meter bases before they fail, is part of normal maintenance here.",
      },
    ],
  },
  "NY/new-york": {
    sections: [
      {
        heading: "The building is the electrical system",
        body: [
          "In New York City, the apartment is only the end of a chain. Power comes through the building service, up a riser, through a meter, and along a feeder to the apartment panel, and any link in that chain can be the limit. A prewar co-op in Manhattan or a brownstone in Brooklyn may have a small apartment panel that could be replaced easily, but a riser that cannot carry another air conditioner or an induction range. That is why the first question for a big appliance is often for the managing agent or the building's engineer, not the electrician.",
          "Older wiring adds its own complications. BX armored cable from the early 1900s relied on its metal armor as the ground path, and decades of corrosion and loose fittings can make that ground unreliable. Cloth-insulated wire in hot cellars dries out and cracks. Two-prong outlets in prewar apartments are a sign of an ungrounded system, and simply swapping in three-prong outlets without a ground or GFCI protection creates a false sense of safety for electronics and appliances.",
        ],
      },
      {
        heading: "Boards, permits and summer load",
        body: [
          "Co-op and condo boards typically require licensed and insured contractors, an alteration agreement, and proof of filings before electrical work starts, and buildings may limit work hours and elevator use. Electrical work in the city is filed with the Department of Buildings by a licensed master electrician, and the paperwork is part of doing the job correctly, especially since boards and lenders ask about it at sale time. Unfiled work discovered during a sale can delay or complicate the transaction.",
          "Summer is when the system is tested. Window air conditioners on shared 15 amp circuits trip breakers and warm up outlets, and extension cords and power strips pressed into service for AC units are a genuine fire risk. A dedicated circuit for a through-wall or window unit, where the building allows it, is one of the most worthwhile small upgrades in an older apartment. Con Edison serves most of the city and owns the meters and underground network; the Rockaways are served by PSEG Long Island. Detached homes in Staten Island, Queens and parts of Brooklyn and the Bronx look more like suburban work, with driveways that make EV chargers and generators practical.",
        ],
      },
    ],
    faqs: [
      {
        q: "My co-op board wants paperwork before electrical work. Is that normal?",
        a: "Yes. Most co-op and condo boards require an alteration agreement, a licensed and insured contractor, and Department of Buildings filings where the work requires them. It protects the building's shared systems and creates a record for future sales. An electrician who works in the city regularly will expect this process rather than resist it.",
      },
      {
        q: "Can I replace two-prong outlets with three-prong outlets in a prewar apartment?",
        a: "Only with a real ground or with GFCI protection, and GFCI-protected replacements must be labeled as having no equipment ground. Swapping the outlet alone gives you a three-prong shape with no added safety. An electrician can test whether the metal box and BX armor provide a usable ground in your building.",
      },
    ],
  },
  "AZ/phoenix": {
    sections: [
      {
        heading: "When the panel lives in the heat",
        body: [
          "Phoenix panels often sit in garages or on exterior walls that reach extreme temperatures, and breakers are calibrated assuming much cooler surroundings. Heat makes breakers trip earlier, ages insulation, and punishes loose connections: a lug that is slightly under-torqued heats under the near-constant AC load, oxidizes, heats more, and eventually fails, sometimes taking the breaker or the bus bar with it. Burnt smells near the panel, a breaker that is hot to the touch, or AC circuits that trip in the late afternoon are all reasons to have the panel opened and inspected by an electrician rather than repeatedly reset.",
          "The housing stock adds a second layer. Slab-on-grade ranches from the 1960s through the 1980s in Maryvale, North Central and Deer Valley often have original panels, and some late-1960s and early-1970s homes have aluminum branch wiring, whose connections need devices rated for aluminum. Arcadia and Ahwatukee homes add pools, spas and outdoor kitchens, each with bonding and GFCI requirements that have to be right, not approximate, because water and electricity meet there.",
        ],
      },
      {
        heading: "Solar, batteries and two utilities",
        body: [
          "Rooftop solar is everywhere in the valley, and the electrical question is usually the panel. Solar power backfeeds the panel bus, so code limits the combined utility and solar supply; adding solar, a battery and an EV charger to an older panel often means a panel upgrade, a main-breaker derate, or a supply-side connection. Which solution fits depends on the panel rating, the service size and your loads, and it should be settled before panels go on the roof, not discovered at inspection.",
          "Phoenix is split between APS and SRP depending on the address, and the two utilities have different interconnection rules, rate plans and processes for service upgrades. Confirm which utility serves you before signing a solar or battery contract, because the approval sequence runs through them. Monsoon season, roughly mid-June through September, adds lightning, dust storms and sudden outages; whole-home surge protection and properly sealed outdoor equipment earn their keep here. Permits come from the City of Phoenix or the surrounding cities, each running its own building department.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why does my Phoenix AC breaker trip in the afternoon but not the morning?",
        a: "By afternoon the panel and the compressor are both at peak temperature and peak load. A marginal breaker, a loose connection or an aging compressor that copes in the morning can trip at 110 degrees. Because heat damage compounds, repeated afternoon tripping should be diagnosed rather than reset all summer.",
      },
      {
        q: "APS or SRP: why does it matter for my solar or panel project?",
        a: "The utility that serves your address approves solar interconnection, sets the rate plan your system operates under, and schedules meter work and disconnects for service upgrades. APS and SRP run those processes differently, so the same project can have different paperwork and timing depending on which side of a street you live on.",
      },
    ],
  },
  "OR/portland": {
    sections: [
      {
        heading: "Knob-and-tube, insulation and insurance",
        body: [
          "Portland's early-1900s bungalows in Sellwood, Hawthorne, Alberta and Montavilla frequently still have active knob-and-tube wiring in attics and walls. The wiring itself, if intact and correctly fused, is not automatically a violation, but it has no ground conductor and it was designed to shed heat into open air. Burying it under blown-in attic insulation traps that heat, which is why Oregon rules and weatherization programs require the wiring to be inspected and certified, defects repaired, or the circuits replaced before insulation goes in. Foam insulation over knob-and-tube is not allowed.",
          "Insurance is the other pressure. Some insurers ask about knob-and-tube and older panels when writing or renewing a policy, and a sale can stall when a buyer's insurer objects. If you are buying or selling an older Portland home, find out early whether active knob-and-tube remains and get an electrician's assessment in writing, rather than discovering it between offer and closing.",
        ],
      },
      {
        heading: "Heat pumps, ice storms and hotter summers",
        body: [
          "Portland homes were built for a milder climate, and many never had air conditioning. The June 2021 heat wave changed expectations, and heat pumps have become the standard way to add cooling while replacing gas or oil heat. Electrically, that often means a service upgrade: a 60 or 100 amp service in a Laurelhurst or St. Johns home may not carry a heat pump with backup heat, an EV charger and the rest of the house. Planning the electrical work together with the heating project avoids a heat pump that cannot be switched on.",
          "Winter brings the opposite problem. Ice storms in February 2021 and January 2024 left many Portland homes without power for days, and generator inlets with interlocks have become a common request since. A generator must run outdoors away from windows, and the interlock prevents backfeeding PGE or Pacific Power lines, depending on which utility serves your address. Permits in the city come through Portland's permitting office, and Oregon requires licensed electrical contractors; the supervising electrician on the license is the person responsible for the work.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I insulate my Portland attic if it has knob-and-tube wiring?",
        a: "Not by simply blowing insulation over it. Oregon's rules allow insulation around knob-and-tube only after the wiring is inspected and certified safe, defects are repaired, and conditions such as no foam insulation are met. Many homeowners instead replace the attic circuits first, which also removes the insurance question. Get the electrical assessment before the insulation quote.",
      },
      {
        q: "Will a heat pump work with my older Portland home's electrical service?",
        a: "It depends on the service size and your other loads. Many early-1900s homes have 60 or 100 amp services that need upgrading before a heat pump with electric backup heat can be added, especially alongside an EV charger. A load calculation, done before you sign the heating contract, tells you whether electrical work is part of the project.",
      },
    ],
  },
  "CA/sacramento": {
    sections: [
      {
        heading: "Bungalows, tudors and 100-degree summers",
        body: [
          "Sacramento's older neighborhoods, including Land Park, East Sacramento, Curtis Park and Oak Park, hold bungalows and tudors from the 1910s to the 1940s, many with 60 or 100 amp services, some knob-and-tube wiring, and far fewer outlets than modern life expects. The post-war suburbs around them have larger services but original panels that are now decades old. In both cases, summer is the test: long runs of 100-degree days keep air conditioning running for hours, and marginal connections and tired breakers show themselves as afternoon tripping and warm panel covers.",
          "Electrification is the growth area. Heat pumps replacing gas furnaces, EV chargers, induction ranges and rooftop solar all land on the same original panel, and the order of projects matters. Doing a load calculation once, with the end state in mind, is cheaper than upgrading the panel twice. Where a full service upgrade is not yet justified, load-management devices that pause EV charging when the house is busy can be a legitimate middle step.",
        ],
      },
      {
        heading: "SMUD, permits and flood awareness",
        body: [
          "Sacramento is served by SMUD, a publicly owned utility, rather than the investor-owned utilities that cover most of California. SMUD handles meters, service upgrades and solar interconnection, and it has run its own programs encouraging heat pumps, EV charging and electrification. Program offerings and amounts change, so check SMUD's current offerings before planning a project around an incentive. Permits inside city limits come from the City of Sacramento, unincorporated areas from Sacramento County, and suburbs such as Elk Grove, Citrus Heights and Rancho Cordova run their own building departments.",
          "The city sits at the meeting of the Sacramento and American rivers, behind levees, and winter storms bring heavy rain and wind. Most homes will never flood, but low-lying areas and basements do take water, and any panel, outlet or equipment that has been submerged should be inspected before use. Storm outages also drive interest in generator inlets and battery storage, which pair naturally with the rooftop solar many Sacramento homes already have.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does SMUD offer anything for heat pumps or EV chargers in Sacramento?",
        a: "SMUD has run rebate and incentive programs for electrification measures such as heat pumps and EV charging, but the specific offerings change over time. Check SMUD's current program pages or ask your contractor to confirm eligibility before you sign, and make sure any required pre-approval happens before installation.",
      },
      {
        q: "My Sacramento bungalow has a 60 amp service. What can I actually run?",
        a: "Lights, refrigeration and modest appliances, but not much modern load at once: central AC, an EV charger, an electric range and a dryer will exceed it in combination. A load calculation shows exactly where you stand, and most owners of 60 amp homes who are adding cooling or charging end up upgrading the service and panel together.",
      },
    ],
  },
  "TX/san-antonio": {
    sections: [
      {
        heading: "Historic homes and north-side growth",
        body: [
          "San Antonio's electrical work splits by era. In King William, Monte Vista and Tobin Hill, Victorian and early-1900s homes carry wiring from several generations of renovation, and exterior changes may need historic-district design review on top of the electrical permit. A service upgrade that moves a meter or mast on a historic facade is not just an electrical decision. In the inner suburbs, 1950s and 1960s ranch houses often have 100 amp panels with no spare space, which becomes the constraint when owners add a pool, an outdoor kitchen or an EV charger.",
          "On the north side, in areas like Stone Oak, newer subdivisions have larger services but builder-grade panels that fill up quickly with the same additions. Wherever the house is, the load that dominates is air conditioning: summers are long, triple-digit afternoons are routine, and AC circuits, disconnects and panels work hard from May into October. A disconnect that is warm, buzzing or rusted deserves attention before the peak of summer rather than during it.",
        ],
      },
      {
        heading: "CPS Energy and storm preparation",
        body: [
          "Unlike Dallas and Houston, San Antonio is not in Texas's deregulated retail market. CPS Energy, the city-owned utility, both sells the power and owns the lines and meters, so service upgrades, solar interconnection and reconnection all go through one organization. That simplifies projects, but it also means CPS Energy's current rules and any solar or efficiency rebates it offers are the ones that matter; check them before planning, since offerings change from year to year.",
          "The February 2021 winter storm, with its rolling and extended outages, changed how San Antonio homeowners think about backup power, and generator inlets with interlocks and standby generators are now steady requests. Spring hail and severe thunderstorms add surge and mast-damage calls. Permits inside city limits come from San Antonio Development Services, suburban cities issue their own, and Texas electricians are licensed by TDLR. If your home is in a historic district, ask early whether exterior electrical changes need design review so the project is not delayed after the permit is pulled.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is San Antonio in Texas's deregulated electricity market?",
        a: "No. CPS Energy, owned by the city, is the electric utility for San Antonio: it sells the power and owns the poles, wires and meters. That means one point of contact for outages, service upgrades and solar interconnection, rather than a retail provider plus a separate wires company as in Dallas or Houston.",
      },
      {
        q: "Does a historic district affect electrical work on my San Antonio home?",
        a: "It can, mainly for exterior changes such as moving a meter, mast or panel where it is visible from the street. Interior wiring and like-for-like repairs are usually simpler. Ask the city's historic preservation office or your electrician early in the project so design review, if needed, runs alongside the permit rather than after it.",
      },
    ],
  },
  "CA/san-diego": {
    sections: [
      {
        heading: "Solar country meets original panels",
        body: [
          "San Diego has some of the highest rooftop solar adoption in the country, and the limiting factor is often the panel the solar connects to. Craftsman homes in North Park and Kensington, post-war tracts in Clairemont and Mira Mesa, and older homes in Point Loma frequently have original 60 or 100 amp panels. Adding solar, a battery, an EV charger and a heat pump to that panel requires a load calculation and often a panel or service upgrade, or a main-breaker adjustment so the panel bus is not overloaded by combined utility and solar power.",
          "California's net-billing rules changed the economics of solar: exported power is credited at much lower values than the retail rate at many times of day, which is why many new San Diego solar owners pair panels with a battery to use their own power in the evening. Electrically, a battery adds a backup panel, transfer equipment and decisions about which circuits stay live in an outage. Those choices are easier to make during the solar design than as an afterthought.",
        ],
      },
      {
        heading: "Coast, inland heat and Santa Ana winds",
        body: [
          "San Diego's climate splits by distance from the ocean. Coastal neighborhoods like La Jolla and Point Loma are mild and many older homes there were built without air conditioning, but salt air corrodes meters, outdoor panels and exterior outlets. Inland and East County homes face real summer heat, and late-summer heat waves push cooling loads up across the region. Adding AC or a heat pump to a coastal home that never had it is an electrical project as much as a mechanical one, starting with whether the service can carry it.",
          "Fall Santa Ana winds raise wildfire risk, and SDG&E may shut off power in high-risk backcountry areas during extreme conditions. That is part of why batteries and generator inlets are common inland. SDG&E serves most of the county and handles meters, solar interconnection and service upgrades; permits inside the city come from San Diego Development Services, with other cities and unincorporated areas running their own building departments. California's energy code also adds requirements for some electrical projects, which a local electrician should factor into the quote.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why do San Diego solar quotes so often include a battery now?",
        a: "Under California's net-billing rules, power you export to the grid is credited at lower values than the price of power you buy back in the evening. A battery lets you store daytime solar and use it at night, and it can also keep selected circuits running during an outage. Whether it pays off depends on your usage pattern, so ask for the assumptions behind any savings claim.",
      },
      {
        q: "My coastal San Diego home has no AC and a small panel. What is involved in adding cooling?",
        a: "First a load calculation: many older coastal homes have 60 or 100 amp services that cannot carry central AC or a heat pump alongside existing loads. The project may include a service and panel upgrade, a dedicated circuit and disconnect for the equipment, and permits. A heat pump is often chosen because it provides heating as well as cooling.",
      },
    ],
  },
  "FL/tampa": {
    sections: [
      {
        heading: "Lightning, surge and salt water",
        body: [
          "The Tampa Bay area sees some of the most frequent lightning in the United States, and summer afternoon storms are close to daily. Surges from nearby strikes and from power restoration after outages damage AC control boards, pool equipment, garage door openers and electronics. A whole-home surge protector at the panel, backed by point-of-use protection for sensitive equipment, is basic infrastructure here rather than an upgrade. It will not save equipment from a direct strike, but direct strikes are rare compared with the surges that arrive through the lines.",
          "Storm surge is the other defining risk. Hurricanes Helene and Milton in 2024 pushed surge into low-lying neighborhoods around the bay, flooding homes in areas that had not flooded in memory. Panels, outlets, AC equipment and wiring that have been under salt water should be inspected before being energized, and salt-water-damaged equipment generally needs replacement: corrosion continues inside devices even after they dry. If your home took surge water, keep affected circuits off until an electrician has checked them.",
        ],
      },
      {
        heading: "Bungalows, block homes and generator planning",
        body: [
          "Tampa's housing mixes 1910s and 1920s bungalows in Seminole Heights and Tampa Heights, mid-century concrete-block homes across the city, and newer suburban construction in New Tampa and beyond. The bungalows may have original or mixed-era wiring and small services; the block homes often have limited outlets and panels that were sized before central AC was standard. Renovations in Ybor City and Hyde Park add historic-district considerations for exterior work. In all of them, heat and humidity keep cooling loads high for most of the year, so AC circuits and disconnects deserve the same attention as the panel.",
          "Generator planning is routine in Tampa. The safe options are a standby generator with a transfer switch or a portable generator on a proper inlet with an interlock; backfeeding through a dryer outlet is dangerous and illegal. Portable generators belong outdoors, far from windows and doors, because carbon monoxide poisoning follows every major storm. Tampa Electric serves the city and most of Hillsborough County and handles meters and post-storm restoration. Permits come from the City of Tampa inside city limits, Hillsborough County in unincorporated areas, and Temple Terrace and Plant City run their own.",
        ],
      },
    ],
    faqs: [
      {
        q: "Storm surge flooded my Tampa home. When can I turn the power back on?",
        a: "Not until the electrical system has been inspected. Salt water corrodes breakers, outlets and splices from the inside, and energizing damaged equipment can cause fires or shocks. An electrician will check the panel, devices and wiring that got wet and replace what salt water reached. Tampa Electric may also require an inspection before reconnecting a damaged service.",
      },
      {
        q: "Is whole-home surge protection worth it in Tampa?",
        a: "In an area with this much lightning, generally yes. A panel-mounted surge protector reduces damage from the common surges that travel in through utility lines and from restoration after outages. It works best combined with point-of-use protectors on sensitive electronics, and it does not replace unplugging equipment during a severe storm if you can do so safely.",
      },
    ],
  },
};
