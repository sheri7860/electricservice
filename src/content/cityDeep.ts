import type { Faq } from "./types";

/**
 * Deep local content for major-metro city hubs (content batches 1-2, 11, 12 and 13, 2026-12-12/13, 2026-12-27, 2026-12-29 and 2026-12-31).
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
  "FL/orlando": {
    sections: [
      {
        heading: "Storms, surges and pool equipment in Orlando",
        body: [
          "Orlando sits in one of the most lightning-active parts of the country, and the summer pattern of near-daily afternoon thunderstorms means surges are a routine cause of dead AC control boards, pool pump timers, garage door openers and irrigation controllers. A whole-home surge protector at the panel is the first line of defense, but pool and spa equipment deserves its own look: pumps, heaters and salt systems live outdoors in heat and humidity, and corroded disconnects, failed GFCI protection and deteriorated bonding around pool equipment are safety issues, not just repair bills. If a pool pump trips its breaker repeatedly after storms, the cause is worth finding rather than resetting.",
          "Hurricanes are the other Orlando reality. Ian in 2022 and Milton in 2024 both crossed Central Florida, and even inland neighborhoods saw wind damage, flooding and multi-day outages. Homes that took water need the electrical system inspected before circuits are re-energized, because floodwater leaves contamination and corrosion inside outlets, splices and panels that keeps working after everything looks dry.",
        ],
      },
      {
        heading: "Older neighborhoods, newer subdivisions and who permits what",
        body: [
          "Housing here spans 1920s bungalows in College Park and Thornton Park, mid-century block homes across the city, and large waves of newer subdivisions toward Lake Nona, Horizon West and the suburbs of Orange, Seminole and Osceola counties. The older homes often have small services and limited circuits for kitchens that now run induction ranges and home offices; the newer ones more often need EV chargers, generator inlets and added outdoor living circuits. Aluminum branch wiring also turns up in some homes built in the late 1960s and 1970s, and it needs connectors and devices rated for it rather than ordinary replacements.",
          "Electric service is split: Orlando Utilities Commission serves the city and parts of Orange County, while Duke Energy covers much of the surrounding area, and each handles its own meter and service work. Permits come from the City of Orlando, Orange County or the relevant suburb depending on the address, and Florida licenses electrical contractors at the state level, so ask for the state license number and confirm who pulls the permit before work starts.",
        ],
      },
    ],
    faqs: [
      {
        q: "Lightning storms keep killing electronics in my Orlando home. What actually helps?",
        a: "A panel-mounted whole-home surge protector, backed by point-of-use protection for sensitive equipment, handles the common surges that arrive through utility lines. It cannot stop a direct strike, and equipment on outdoor circuits like pool pumps and irrigation controllers may need protection at the equipment too. An electrician can also check that your grounding and bonding are intact, because surge protection depends on them.",
      },
      {
        q: "Can I run a portable generator for my Orlando home during a hurricane outage?",
        a: "Yes, with a proper inlet box and an interlock or transfer switch installed by an electrician, so generator power can never backfeed into utility lines. Never plug a generator into a dryer outlet. Run it outdoors, well away from windows and doors, because carbon monoxide poisoning follows every major storm. Plan which circuits you actually need — refrigerator, a few lights, maybe one AC zone — rather than trying to power the whole house.",
      },
    ],
  },
  "NC/charlotte": {
    sections: [
      {
        heading: "A fast-growing city with two housing eras",
        body: [
          "Charlotte has grown quickly for decades, so electrical work splits between two very different stocks. In older neighborhoods like Dilworth, Plaza Midwood and NoDa, early-1900s and mid-century homes may have small panels, ungrounded outlets and wiring layered over by several renovations. In the newer subdivisions spreading through south Charlotte, Ballantyne and the surrounding counties, the panels are modern but the loads keep growing: EV chargers, finished basements, outdoor kitchens, pools and home offices added to homes that were wired for a lighter life.",
          "Mature tree canopy is the other local factor. Charlotte's oaks and poplars grow over service drops across the older city, and ice storms and summer thunderstorms regularly pull weatherheads and masts away from houses. A bent mast or a meter base pulled off the wall is urgent even if power still works, because damaged service conductors can arc or drop. The utility owns the drop from the pole; the mast, weatherhead and meter base on the house are the homeowner's side, repaired by an electrician before the utility reconnects.",
        ],
      },
      {
        heading: "EV chargers, heat pumps and Duke Energy territory",
        body: [
          "Duke Energy serves Charlotte and most of the metro, and its territory is where panel capacity questions come up most: a 100 or 150 amp service in a 1970s ranch may not carry a heat pump with electric backup, an EV charger and a finished basement at once. The honest answer comes from a load calculation, not a guess, and sometimes the right sequence is a service upgrade first and the charger second. Duke and state programs for efficiency and electrification change over time, so check what is currently offered before signing a contract that assumes a rebate.",
          "North Carolina licenses electrical contractors through a state board, with license classes that limit the size of job a contractor may take, so confirm the license covers your project. Permits inside the city and much of the county run through Charlotte-Mecklenburg's code enforcement, while suburbs like Huntersville, Matthews and Concord have their own processes. If your home is in an HOA community, exterior work like a generator pad or a charger visible from the street may also need association approval.",
        ],
      },
    ],
    faqs: [
      {
        q: "A tree pulled the wires loose from my Charlotte house. Who fixes what?",
        a: "Duke Energy owns the service drop from the pole to your house; you own the weatherhead, mast and meter base attached to the building. If the mast is bent or pulled away, an electrician repairs that side and Duke reconnects. If a line is on the ground or hanging low, stay clear and call Duke first.",
      },
      {
        q: "My Charlotte home has a 100 amp panel. Can I add an EV charger?",
        a: "Sometimes. It depends on your existing loads — especially electric heat, AC size, water heating and cooking — and a load calculation gives the real answer. Options range from a charger with load management that pauses when the house is busy, to a panel or service upgrade. Be wary of anyone who answers without looking at the panel and the loads.",
      },
    ],
  },
  "CA/san-jose": {
    sections: [
      {
        heading: "Older valley homes meeting an electrification push",
        body: [
          "San Jose's housing is a layered record of the valley's growth: Victorian and Craftsman homes near downtown and Naglee Park, postwar ranch neighborhoods like Willow Glen and Cambrian, and newer construction toward Evergreen and North San Jose. The older homes often have 60 or 100 amp services, ungrounded two-prong outlets and panels that were never meant for central air, let alone induction cooking, heat pumps and EV charging. The work electricians do most here is capacity work — load calculations, panel upgrades and new dedicated circuits — rather than simple repairs.",
          "California policy pushes in the same direction. State building standards have steadily tightened efficiency requirements and encouraged electric appliances in new construction, and many San Jose homeowners replacing a gas furnace or water heater now ask about heat pumps. That switch moves load from gas to the panel, and in an older home the electrical upgrade can be as much of the project as the equipment itself. Planning the two together avoids installing equipment the service cannot support.",
        ],
      },
      {
        heading: "PG&E service, permits and the C-10 license",
        body: [
          "PG&E provides electric service in San Jose and owns the meter and the service drop or underground lateral; a panel or service upgrade has to be scheduled around PG&E's disconnect and reconnect, which is often the longest lead time in the project. Wildfire-related shutoffs affect parts of the hills more than the valley floor, but whole-home batteries and backup panels have become a common question across the city, and they need proper transfer equipment and permitting like any other service work.",
          "California requires electrical contractors to hold a C-10 license from the Contractors State License Board, and the license number should be on the contract and can be checked online. Permits come from the City of San Jose inside city limits, Santa Clara County in unincorporated areas, and neighboring cities like Santa Clara, Sunnyvale and Campbell run their own building departments. Older homes also deserve a check for the panel brands of their era and for unpermitted additions, both of which surface during sales and insurance reviews.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a panel upgrade to switch my San Jose home to a heat pump?",
        a: "Not always, but often enough that it should be checked before the equipment is chosen. A heat pump with electric backup heat can be the largest load in the house. An electrician's load calculation, using your actual appliances, tells you whether the existing service works, whether load management helps, or whether a service upgrade should come first.",
      },
      {
        q: "How long does a panel upgrade take in San Jose, and who is involved?",
        a: "The physical work is usually a day, but the project also involves a city permit and inspection and PG&E's schedule for disconnecting and reconnecting the meter. That utility coordination is what stretches timelines, so a contractor who books the PG&E appointment early and plans the inspection around it keeps your outage to hours rather than days.",
      },
    ],
  },
  "MO/kansas-city": {
    sections: [
      {
        heading: "Two states, one metro, very different housing ages",
        body: [
          "Kansas City straddles a state line, and its housing reflects a century of growth on both sides. On the Missouri side, neighborhoods like Brookside, Waldo and the Northeast have early-1900s homes where knob-and-tube wiring, fuse boxes and 60 amp services still turn up, sometimes alongside several generations of later work. Across the line in Johnson County and the newer suburbs, the stock is mostly postwar to recent, and the calls are more about capacity: EV chargers, finished basements, hot tubs, workshops and whole-home generators added to panels that were sized for less.",
          "Weather drives the emergency work. Ice storms and severe spring thunderstorms bring down limbs across the metro's mature trees, and pulled weatherheads and damaged meter bases are a recurring call. Kansas City also sits in tornado country, which is why surge protection and properly installed generator connections — an inlet with an interlock, never backfeeding through an outlet — come up in so many conversations after storm season.",
        ],
      },
      {
        heading: "Evergy territory and a patchwork of licensing",
        body: [
          "Evergy is the main electric utility across the metro on both sides of the state line, and it owns the meter and service drop; service upgrades and storm repairs on the house side need coordination with Evergy for disconnects and reconnects. Basements are standard here, and finished-basement projects are where small services get exposed: adding a bathroom, kitchenette, theater and HVAC zone to a 100 amp panel rarely adds up without a load calculation.",
          "Licensing is the part homeowners most often get wrong. Missouri has no statewide electrical contractor license, so requirements are set locally — Kansas City, Missouri and the surrounding cities and counties each have their own rules, and Kansas-side suburbs have theirs. Ask which jurisdiction your address falls in, what license or registration the contractor holds there, and who pulls the permit. A contractor who works both sides of the line should be able to answer for your specific address without hesitation.",
        ],
      },
    ],
    faqs: [
      {
        q: "My Kansas City home still has a fuse box. Is replacing it urgent?",
        a: "A fuse box that is intact and correctly fused is not an emergency, but it usually means a small service, limited circuits and no room for modern loads like central air, EV charging or a finished basement. The real hazard is over-fusing — a larger fuse than the wire can carry. If you are planning any significant addition, a panel and service upgrade is normally the first step.",
      },
      {
        q: "Does the electrician need a license in Kansas City?",
        a: "It depends on which side of the state line and which city or county your home is in, because Missouri does not license electrical contractors statewide and Kansas-side rules are also local. Ask the contractor what license or registration they hold for your jurisdiction and confirm they will pull the permit; a vague answer about being 'licensed and insured' is not the same thing.",
      },
    ],
  },
  "OH/columbus": {
    sections: [
      {
        heading: "Historic neighborhoods, big suburbs and basement living",
        body: [
          "Columbus mixes some of Ohio's oldest urban housing with fast-growing suburbs. German Village, Victorian Village and Italian Village have 19th-century homes where knob-and-tube wiring, small services and decades of layered renovations are common, and where historic-district rules can apply to exterior work. Clintonville, Worthington and Upper Arlington add mid-century stock, while Dublin, Westerville, New Albany and the far suburbs are largely newer construction whose owners now want EV chargers, finished basements, pools and outdoor living spaces their panels were not sized for.",
          "Basements shape much of the work. A finished basement with a bathroom, wet bar, theater and supplemental heat is a major electrical addition, and it is where a 100 amp service runs out of room. Sump pumps are the other basement staple: a pump on a failing circuit or without battery backup is a flood waiting for the next heavy rain, and Ohio thunderstorms deliver those regularly. Dedicated, GFCI-protected circuits and backup power for the pump are cheap insurance compared with a flooded finish.",
        ],
      },
      {
        heading: "AEP Ohio, permits and what licensing means here",
        body: [
          "AEP Ohio serves Columbus and most of the metro, owning the meter and the service drop or underground lateral; panel and service upgrades are scheduled around its disconnect and reconnect. Ice and wind storms periodically damage service masts across the older city, where mature trees overhang drops — the homeowner's side of that repair is the mast, weatherhead and meter base, done by an electrician before AEP reconnects.",
          "Ohio licenses electrical contractors at the state level for commercial work, while residential requirements are set by local jurisdictions, and suburbs each run their own building departments and registration. The practical questions are the same everywhere: who pulls the permit for your address, what license or registration covers the work, and will the work be inspected. For older homes, also ask about the panel itself — some brands of a certain era are flagged by insurers and home inspectors, and replacing one during a planned upgrade is easier than during a sale.",
        ],
      },
    ],
    faqs: [
      {
        q: "We are finishing our Columbus basement. How do we know if the panel can handle it?",
        a: "A load calculation. It adds your existing major loads — HVAC, cooking, water heating, laundry — to the new basement circuits and compares the total with your service size. Many Columbus homes start at 100 amps, and a full basement finish often pushes past that. Finding out during planning is far cheaper than finding out at inspection.",
      },
      {
        q: "Our sump pump lost power during a storm. What should we change?",
        a: "Put the pump on its own dedicated circuit with GFCI protection, and add a battery backup pump or a properly installed generator inlet so an outage does not stop it. An electrician can also check whether the existing circuit is shared with other loads that trip it. In Columbus, the pump matters most exactly when the power is most likely to fail.",
      },
    ],
  },
  "MO/saint-louis": {
    sections: [
      {
        heading: "Brick homes, old wiring and storm season",
        body: [
          "St. Louis has some of the most substantial older housing in the Midwest: brick two- and four-family buildings in neighborhoods like Tower Grove, Shaw and Dutchtown, early-1900s homes in the Central West End and University City, and postwar suburbs spreading into St. Louis County and across the river into Illinois. In the older buildings, knob-and-tube wiring, fuse panels and small services per unit are still common, and upgrading one unit for central air or modern kitchen loads can mean looking at the building's whole service and meter arrangement, with other owners involved.",
          "Severe weather is the recurring emergency. Spring and summer thunderstorms, occasional tornadoes and winter ice bring limbs down on service drops across the metro's tree-lined streets. A mast pulled away from a brick wall or a meter base torn loose needs an electrician even if power still works, and repairs to brick buildings have to be anchored properly rather than screwed into mortar joints. Surge protection is also a standing recommendation here, because storm-related surges damage HVAC boards and electronics across whole neighborhoods at once.",
        ],
      },
      {
        heading: "Ameren Missouri and local licensing rules",
        body: [
          "Ameren Missouri provides electric service in the city and county and owns the meter and service drop; on the Illinois side it is Ameren Illinois, with its own processes. Service upgrades, storm repairs and meter work all coordinate with the utility's disconnect and reconnect schedule, so the utility appointment should be booked as part of the job, not after it.",
          "Missouri has no statewide electrical contractor license, so licensing and permits are local: the City of St. Louis, St. Louis County and each municipality — Clayton, Kirkwood, Webster Groves and dozens more — set their own requirements, and Illinois-side towns have theirs. Ask what license the contractor holds for your jurisdiction and who pulls the permit. In older multi-family buildings, also confirm how the work affects shared services and other units before anyone starts, because a single-unit upgrade that ignores the building service rarely ends well.",
        ],
      },
    ],
    faqs: [
      {
        q: "Our St. Louis two-family has separate small panels for each unit. Can we upgrade just ours?",
        a: "Maybe, but it depends on the building's total service, the meter arrangement and how the units share loads like hallway lighting or laundry. An electrician should look at the whole service first. Sometimes a unit panel upgrade is straightforward; sometimes the building service has to grow first, which means coordinating with the other owner.",
      },
      {
        q: "A storm bent the mast on our brick home but the power still works. Can it wait?",
        a: "No. A bent mast or loosened meter base can leave conductors strained or arcing against the building, and the next wind can finish the job. Ameren owns the drop from the pole; the mast and meter base are yours, repaired by an electrician who then coordinates the reconnect. Treat it as urgent rather than cosmetic.",
      },
    ],
  },
  "FL/jacksonville": {
    sections: [
      {
        heading: "A huge city footprint, from historic homes to new subdivisions",
        body: [
          "Jacksonville is one of the largest cities in the country by area, and its housing covers everything from early-1900s homes in Riverside, Avondale and Springfield to mid-century block homes across the Westside and Arlington to fast-growing subdivisions in the south and in St. Johns and Clay counties. The older neighborhoods bring small services, mixed-era wiring and mature oaks over service drops; the newer ones bring the usual capacity questions — EV chargers, pools, outdoor kitchens, workshops and generator connections.",
          "Coastal weather defines the risk. Hurricanes and nor'easters push wind and water into the river and beach neighborhoods, and even inland areas flood in heavy rain. Electrical equipment that has been under water — panels, outlets, AC disconnects — needs inspection before it is energized again, and saltwater exposure generally means replacement, because corrosion continues inside devices after they dry. Lightning is frequent through the long summer, so whole-home surge protection is standard advice, especially for homes with pool equipment and sensitive electronics.",
        ],
      },
      {
        heading: "JEA service, Florida licensing and generator planning",
        body: [
          "JEA, the city-owned utility, provides electric service across most of Jacksonville and owns the meter and service drop; neighboring counties are served by other utilities and cooperatives with their own scheduling. Service upgrades and post-storm repairs coordinate with the utility's disconnect and reconnect, and after major storms that queue is long, which is another reason to fix a damaged mast or meter base before storm season rather than after.",
          "Florida licenses electrical contractors at the state level, so ask for the state license number and confirm who pulls the permit — the City of Jacksonville inside city limits, or the relevant county or beach community outside it. Generator planning is routine here: a standby unit with a transfer switch or a portable on a proper inlet with an interlock, never backfeeding through an outlet, and portable units always outdoors and away from windows because of carbon monoxide.",
        ],
      },
    ],
    faqs: [
      {
        q: "Floodwater reached outlets in our Jacksonville home. What needs to happen before we use them?",
        a: "Keep those circuits off until an electrician inspects them. Water — especially salt or brackish water — corrodes contacts and splices from the inside, and damage is not visible from the faceplate. Devices and wiring that were submerged often need replacement, and the panel and AC equipment should be checked too if water reached them.",
      },
      {
        q: "Is a standby generator worth it in Jacksonville?",
        a: "It depends on how outages affect your household — medical equipment, well pumps, home offices and how long you can comfortably go without air conditioning in Florida heat. If you install one, the transfer equipment and permitting matter as much as the generator: it must be impossible for generator power to backfeed utility lines. A portable generator on a proper inlet is the lower-cost version of the same idea.",
      },
    ],
  },
  "TN/nashville": {
    sections: [
      {
        heading: "Boomtown growth on top of older neighborhoods",
        body: [
          "Nashville's growth has layered new construction over a much older city. East Nashville, Germantown and 12 South have early-1900s homes where small services, ungrounded outlets and generations of renovation wiring are common, and where a kitchen remodel or a detached studio quickly outgrows the panel. The suburbs — Franklin, Brentwood, Hendersonville, Mt. Juliet and the fast-growing edges of Davidson and surrounding counties — are mostly newer, and there the work is capacity: EV chargers, finished basements and bonus rooms, pools, outdoor living and whole-home generators.",
          "Storms drive the urgent calls. Middle Tennessee sees severe spring thunderstorms, occasional tornadoes — the March 2020 tornado cut through several Nashville neighborhoods — and winter ice that brings limbs down on service drops. Surge protection and properly installed generator connections come up constantly, and a damaged mast or meter base after a storm is urgent work even when the lights still work.",
        ],
      },
      {
        heading: "NES power, Tennessee licensing and permit jurisdictions",
        body: [
          "Nashville Electric Service, which distributes TVA power, serves the city and much of the metro and owns the meter and service drop; surrounding areas are served by other distributors and cooperatives. Panel and service upgrades are scheduled around the utility's disconnect and reconnect, and in fast-growing areas that scheduling is worth booking early. Many Nashville homes heat with electric heat pumps and backup strips, which makes winter load the deciding factor in load calculations — a panel that looks adequate in summer may not be in January.",
          "Tennessee licenses electrical contractors at the state level through its Department of Commerce and Insurance, with classifications that matter for job size, so confirm the license covers your project. Permits in Nashville run through Metro codes, while Franklin, Brentwood and other suburbs run their own departments. In older neighborhoods, also ask about the panel brand and any unpermitted past work, both of which tend to surface at sale or insurance renewal.",
        ],
      },
    ],
    faqs: [
      {
        q: "We want to add a detached studio behind our East Nashville home. What electrical work is involved?",
        a: "Usually a subpanel fed from the main panel, which means checking whether your service has the capacity for the studio's HVAC, kitchenette and lighting on top of the house load. Older homes often need a service upgrade first. The trench or overhead run, grounding at the detached building and Metro permitting all need planning before construction starts.",
      },
      {
        q: "Why did our breakers trip during the coldest week but never in summer?",
        a: "In Nashville, electric heat pump backup strips are often the largest load in the house, and they run hardest in extreme cold. If the panel or a feeder is undersized, or a strip is shorted, winter is when it shows. An electrician can measure the actual draw and check the equipment rather than guessing from the breaker size.",
      },
    ],
  },
  "NC/raleigh": {
    sections: [
      {
        heading: "Research Triangle growth and the capacity question",
        body: [
          "Raleigh and the Triangle have grown steadily for decades, and the housing reflects it: early-1900s homes inside the Beltline in neighborhoods like Boylan Heights and Oakwood, mid-century ranch areas, and large waves of subdivisions through North Raleigh, Cary, Apex, Wake Forest and beyond. The older homes bring small panels and layered renovations; the newer ones bring owners adding EV chargers — common in a tech-heavy metro — finished third floors and basements, pools, screened porches and home offices to panels sized for a smaller life.",
          "Trees are the other constant. Raleigh is famously green, and mature pines and oaks overhang service drops across the city. Ice storms and hurricane remnants regularly bring limbs down, pulling weatherheads and bending masts. That repair is split: the utility owns the drop from the pole, the homeowner owns the mast, weatherhead and meter base, and an electrician repairs the house side before the utility reconnects. A damaged service that still delivers power is still urgent.",
        ],
      },
      {
        heading: "Duke Energy Progress, state licensing and local permits",
        body: [
          "Duke Energy Progress serves Raleigh and much of the Triangle, owning the meter and the service drop or underground lateral; some suburbs and cooperatives have their own utilities and scheduling. Service upgrades coordinate with the utility's disconnect and reconnect, and efficiency or electrification programs from the utility and state change over time, so verify current offerings before counting on one in a contract.",
          "North Carolina licenses electrical contractors through a state board, with license classes that limit job size, so confirm the contractor's license covers your project value. Permits come from the City of Raleigh, Wake County or the relevant suburb — Cary, Apex, Morrisville and others each run their own process. In newer subdivisions, HOA rules may also govern exterior equipment like generators and visible chargers, so check before the equipment is ordered.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can our Raleigh home charge two EVs on a 200 amp service?",
        a: "Often yes, especially with chargers that share or manage load so both cars charge without exceeding the panel's capacity. The deciding factors are your other large loads — electric heat, water heating, cooking, pool equipment. A load calculation with your actual appliances gives a real answer, and load management is usually cheaper than a service upgrade.",
      },
      {
        q: "An ice storm pulled the service mast loose from our house. What do we do first?",
        a: "If wires are down or hanging low, stay clear and call Duke Energy Progress first. If the mast or meter base is damaged but lines are intact, call an electrician to repair the house side; the utility then reconnects. Do not try to straighten or reattach a mast yourself — the conductors are live and under tension.",
      },
    ],
  },
  "KY/louisville": {
    sections: [
      {
        heading: "Shotgun houses, Highlands Victorians and suburban growth",
        body: [
          "Louisville's older housing is distinctive: shotgun houses in Germantown and Butchertown, large Victorians in Old Louisville and the Highlands, and early-1900s neighborhoods like Crescent Hill and St. Matthews. Many of these homes have small services, knob-and-tube or mixed-era wiring, and panels that have been added onto rather than replaced. Renovations here are where electrical surprises live — buried junction boxes, ungrounded circuits extended into new kitchens, and services too small for central air plus modern loads.",
          "The suburbs to the east and south — Middletown, Jeffersontown, Fern Creek and beyond into Oldham and Bullitt counties — are newer stock with the opposite profile: modern panels, but owners adding EV chargers, finished basements, pools and generators. Across the whole metro, basements are standard and sump pumps matter; Ohio River weather brings heavy rain, spring storms and occasional ice, and a sump pump without a dedicated circuit and battery backup is a flood risk exactly when power fails.",
        ],
      },
      {
        heading: "LG&E service, Kentucky licensing and metro permits",
        body: [
          "Louisville Gas and Electric provides electric service across the metro and owns the meter and service drop; service upgrades and storm repairs coordinate with its disconnect and reconnect schedule. Storm-damaged masts and meter bases are the homeowner's side of the repair, and in older brick neighborhoods the anchoring has to be done properly rather than into mortar.",
          "Kentucky licenses electricians and electrical contractors at the state level, so ask for the license and confirm who pulls the permit — Louisville Metro inside the merged government area, or the relevant suburb or county outside it. For older homes, an electrical safety inspection before a major renovation or purchase is money well spent: it maps what eras of wiring you actually have, whether the panel is a brand insurers flag, and what capacity you have to work with.",
        ],
      },
    ],
    faqs: [
      {
        q: "We are buying a Highlands Victorian. What should we ask about the electrical system?",
        a: "Ask the inspector specifically about knob-and-tube wiring, the service size, the panel brand and age, and whether outlets are grounded or merely three-prong replacements on ungrounded circuits. None of these automatically kills a purchase, but they affect insurance, renovation budgets and how soon a service upgrade belongs in the plan.",
      },
      {
        q: "Our Louisville basement sump pump shares a circuit and trips in storms. What is the fix?",
        a: "A dedicated circuit for the pump with GFCI protection, plus a battery backup pump for outages. Sharing a circuit with other loads means something else can trip the breaker and stop the pump during the heaviest rain. An electrician can also check the pump's draw, because a failing pump trips breakers on its own.",
      },
    ],
  },
  "UT/salt-lake-city": {
    sections: [
      {
        heading: "Old avenues, bench homes and a heating-and-cooling climate",
        body: [
          "Salt Lake City's housing runs from early-1900s homes in the Avenues, Capitol Hill and Sugar House to mid-century neighborhoods across the valley floor to newer construction on the benches and in the fast-growing suburbs of Salt Lake and Utah counties. The older homes often have small services and wiring from several eras; the newer ones face capacity questions as owners add EV chargers, hot tubs, finished basements and workshops. Finished basements are nearly universal here and are the single most common reason a panel runs out of room.",
          "The climate loads both seasons. Summer heat in the valley makes air conditioning essential, and winter inversions and cold snaps load heating systems; many homes are moving toward heat pumps, which shift heating load onto the panel. A load calculation that only considers summer, or only winter, will miss the season that actually decides whether the service is adequate.",
        ],
      },
      {
        heading: "Rocky Mountain Power, Utah licensing and seismic awareness",
        body: [
          "Rocky Mountain Power serves Salt Lake City and most of the Wasatch Front, owning the meter and the service drop or underground lateral; some suburbs have municipal utilities with their own processes. Service upgrades coordinate with the utility's disconnect and reconnect. Utah also sits in earthquake country — the 2020 Magna earthquake was a reminder — and properly secured panels, water heaters and equipment, plus knowing how to shut off power safely, are part of sensible home maintenance here.",
          "Utah licenses electricians and electrical contractors through the state Division of Professional Licensing, so confirm the license and who pulls the permit: Salt Lake City inside city limits, the county or the relevant suburb outside it. Dry air and dust also make their mark — panels in garages and utility areas accumulate dust, and outdoor equipment takes strong sun at altitude, so covers, disconnects and conduit exposed to weather deserve periodic inspection.",
        ],
      },
    ],
    faqs: [
      {
        q: "We are finishing our Salt Lake basement. When does that require a panel upgrade?",
        a: "When the load calculation says so. A basement with a bathroom, kitchenette, theater and supplemental heat adds several circuits and real load; homes starting at 100 amps often need more service, while 200 amp homes usually have room. Checking during design is far cheaper than discovering it at inspection with drywall already planned.",
      },
      {
        q: "Does switching to a heat pump work with our existing panel?",
        a: "It depends on the backup heat. A heat pump alone draws moderately, but electric auxiliary strips for the coldest days can be the largest load in the house. An electrician should calculate winter load with your actual appliances before the equipment is chosen, so the panel question is answered before installation day.",
      },
    ],
  },
  "AZ/tucson": {
    sections: [
      {
        heading: "Desert heat, adobe and block homes, monsoon storms",
        body: [
          "Tucson's housing reflects the desert: early adobe and brick homes near downtown and in neighborhoods like Armory Park and Barrio Viejo, mid-century ranch and block homes across the city, and newer subdivisions toward Oro Valley, Marana and Vail. The older homes may have small services, limited outlets and wiring that predates refrigerated air conditioning — many were built for evaporative coolers, and converting to refrigerated AC is an electrical project as much as a mechanical one. Block and adobe walls also make adding circuits slower, because there is no hollow wall cavity to fish wire through.",
          "Heat is the dominant load. Summer temperatures regularly exceed 100 degrees, air conditioning runs hard for months, and AC circuits, disconnects and capacitors live a hard life outdoors under intense sun. Monsoon season adds violent thunderstorms, dust storms and flash flooding; surges from nearby lightning and from restoration after outages damage electronics and AC boards, so whole-home surge protection is a standing recommendation. Equipment that has been through floodwater in a wash-side neighborhood needs inspection before it is energized again.",
        ],
      },
      {
        heading: "TEP service, Arizona licensing and solar questions",
        body: [
          "Tucson Electric Power serves the city and owns the meter and service drop or underground lateral; service upgrades and solar interconnections coordinate with its scheduling and requirements. Rooftop solar is common under the desert sun, and a solar project is also a panel project: the busbar capacity, breaker placement and service size all have to work together, and older panels often need replacement as part of the installation. Batteries and backup panels add transfer equipment that must be permitted and inspected like any service work.",
          "Arizona licenses electrical contractors through the Registrar of Contractors, so confirm the license classification covers residential electrical work and who pulls the permit — the City of Tucson, Pima County or the relevant suburb. In older neighborhoods, also ask about panel brands of a certain era that insurers flag, and about unpermitted additions, both of which surface during sales. Planning electrical work before the summer peak, when every contractor and the utility are busiest, keeps projects on schedule.",
        ],
      },
    ],
    faqs: [
      {
        q: "We are replacing our evaporative cooler with refrigerated AC in Tucson. What electrical work is involved?",
        a: "Usually a new dedicated circuit sized for the AC unit, a proper outdoor disconnect, and a check that your service and panel have capacity for the added load — swamp coolers draw far less than refrigerated air. Older Tucson homes with 100 amp services sometimes need a panel or service upgrade as part of the conversion, so have the electrical side assessed before the equipment is ordered.",
      },
      {
        q: "Does rooftop solar require a panel upgrade in Tucson?",
        a: "Sometimes. The panel's busbar rating and available breaker space determine how much solar can be connected, and older or smaller panels often cannot take it safely. A combined assessment — solar installer and electrician looking at the same panel — avoids discovering the problem after panels are on the roof. TEP's interconnection requirements also apply.",
      },
    ],
  },
  "WA/seattle": {
    sections: [
      {
        heading: "Rain, old craftsman homes and Seattle's electrification push",
        body: [
          "Seattle electrical work is shaped by two forces: a large stock of early-1900s Craftsman and Tudor homes in Ballard, Wallingford, West Seattle and Columbia City — many with knob-and-tube remnants, fuse-era panels or 100-amp services — and a city that actively pushes electrification. Seattle City Light, the municipal utility, runs programs encouraging heat pumps and EV charging, so panel capacity questions arrive with almost every heating or car purchase.",
          "The climate adds its own wear. Months of damp weather corrode outdoor connections, and the region's big windstorms periodically drop limbs across lines in tree-heavy neighborhoods. Homeowners call about adding grounded outlets in old houses, panel upgrades for heat pumps and induction ranges, EV chargers in detached garages, and troubleshooting the dead outlets that come with decades of layered remodels. Accessory dwelling units and basement conversions, common under Seattle's housing rules, add subpanels and load calculations to the list.",
        ],
      },
      {
        heading: "Washington licensing, City Light coordination and preparation",
        body: [
          "Washington licenses electricians through the Department of Labor and Industries, and the City of Seattle requires permits and inspections for panel, service and most circuit work; service changes are coordinated with Seattle City Light. If a heat pump or EV rebate is part of the plan, paperwork sequence matters, and a local electrician should know which forms the utility expects.",
          "Before calling, photograph the panel and note your heating fuel, since switching from gas or oil to a heat pump is the single biggest load change most Seattle homes make. Mention any knob-and-tube you know about and whether an ADU or basement unit shares the panel. If lights flicker during windstorms only, say so — that pattern can point to the service drop rather than house wiring.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does my Seattle home need a panel upgrade for a heat pump and EV charger?",
        a: "It depends on service size and existing loads. Many older Seattle homes have 100-amp services that can handle one big addition but not both comfortably. A load calculation, sometimes with load management, gives an honest answer before you commit to either project.",
      },
      {
        q: "Is knob-and-tube wiring common in Seattle homes?",
        a: "Yes, in homes built before roughly 1940 it is frequently still present in ceilings and walls, sometimes partially replaced. It has no ground and its insulation ages, so electricians usually plan staged replacement, starting where loads and insulation contact are highest.",
      },
    ],
  },
  "CA/san-francisco": {
    sections: [
      {
        heading: "Victorians, flats and tight electrical spaces in San Francisco",
        body: [
          "San Francisco's housing — Victorians and Edwardians in the Mission, Noe Valley and the Richmond, flats over garages, and small condo buildings — makes electrical work a spatial puzzle. Panels hide in closets and garages, service equipment sits in tight side yards, and knob-and-tube or early cloth wiring still turns up behind plaster. Two-prong outlets and shared circuits between flats are everyday findings.",
          "PG&E serves the city, and California's electrification direction shows in the call list: heat pumps replacing gas furnaces, induction cooking, EV charging in garages that were built for a single car, and panel upgrades to support them. Fog and salt air corrode outdoor equipment near the ocean side of the city. Earthquake awareness matters too — properly secured panels and equipment, and knowing how to shut power off after a quake, are part of local electrical conversations in a way they are not elsewhere.",
        ],
      },
      {
        heading: "California licensing, city permits and planning in small spaces",
        body: [
          "California licenses electrical contractors through the Contractors State License Board (C-10), and San Francisco requires permits and inspections for panel, service and most circuit work, with PG&E coordinating service changes. Older buildings can involve additional requirements when work touches multiple units, and a local electrician should flag those before quoting.",
          "Before calling, photograph the panel and the meter area, and note whether other units share either — in flats buildings that detail changes the whole job. List planned additions together (heat pump, induction, EV) so capacity is judged once. If outlets died after a remodel or lights dim when appliances start, pass that along; in old San Francisco wiring those symptoms often trace to specific, findable faults.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can an EV charger fit in a San Francisco garage with an old panel?",
        a: "Often yes, but capacity and the physical run decide it. Many older services are 100 amps or less, so a load calculation comes first; load management sometimes avoids a service upgrade, and PG&E coordination is needed when an upgrade is the answer.",
      },
      {
        q: "What electrical issues do San Francisco Victorians commonly have?",
        a: "Aging panels, knob-and-tube remnants, ungrounded outlets, and circuits shared across rooms or units are the usual findings. An electrician can map what is active, prioritize safety items, and stage modernization around how you use the home.",
      },
    ],
  },
  "PA/philadelphia": {
    sections: [
      {
        heading: "From Fishtown rowhouses to Northeast twins: the local workload",
        body: [
          "Philadelphia's electrical demand follows its housing map. In Fishtown, Kensington and South Philadelphia, narrow brick rowhouses built a century ago still run on small panels — sometimes fuse boxes — with knob-and-tube in ceilings and outlets that predate grounding. Head northeast or to Roxborough and the stock shifts to twins and detached homes with garages, finished basements and room for the EV chargers and workshops that rowhouses struggle to fit.",
          "PECO is the utility, and the seasons split the call list. Humid summers push window air conditioners onto circuits sized for lamps; winter answers with space heaters and heat tape on exposed pipes. In between come the planned projects: central AC conversions, kitchen renovations that need dedicated circuits, lighting in homes that were built dark, and panel replacements insurers ask about at renewal. Homes divided into apartments years ago add a detective element, since circuits do not always respect unit boundaries.",
        ],
      },
      {
        heading: "City licensing, permits and getting the first visit right",
        body: [
          "Philadelphia licenses electrical contractors through the city, and panel or service changes and most new circuits need permits and inspection, with PECO involved when the service itself changes. Multi-unit buildings and historic districts can add steps, and a contractor who works in the city regularly will know which apply to your address before quoting.",
          "A few details make the first visit productive: a photo of the panel, whether the house was ever split into units, and what you hope to add — AC, a charger at rear parking, a renovated kitchen. Mention symptoms precisely, too: flicker on one floor, outlets lost after a remodel, a breaker that trips only in a heat wave. Each pattern points an electrician at a different likely fault, and precise reports save diagnostic time.",
        ],
      },
    ],
    faqs: [
      {
        q: "What does a panel upgrade involve in a Philadelphia rowhouse?",
        a: "Access is the variable: where the panel sits, how the service enters, and whether PECO must coordinate a service change. Finished basements and tight closets add planning, so contractors assess in person rather than quoting sight unseen.",
      },
      {
        q: "Is an electrical inspection worth it before buying in Philadelphia?",
        a: "For century-old rowhouses, generally yes. You learn the service size, panel condition, grounding state and any visible unpermitted work — information that shapes both your safety budget and your offer, beyond what a general inspection covers.",
      },
    ],
  },
  "DC/washington": {
    sections: [
      {
        heading: "Rowhouses, condos and federal-city electrical demand",
        body: [
          "Washington, DC electrical work runs through brick rowhouses in Capitol Hill, Columbia Heights and Petworth, condo conversions in older buildings, and detached homes toward Chevy Chase and Cleveland Park. Century-old wiring, small panels, two-prong outlets and circuits shared between units are standard findings, and renovations frequently uncover unpermitted work from earlier decades.",
          "Pepco serves the District. The city's electrification policies and a dense EV-owning population make panel capacity a recurring question, while summer heat and humidity load AC systems hard. Homeowners call about panel upgrades for heat pumps and EV charging in rear parking pads and alleys, adding grounded outlets and lighting, separating condo or basement-unit circuits, and pre-purchase electrical checks in a market where older homes command premium prices. Accessory units and basement rentals add subpanel and metering questions.",
        ],
      },
      {
        heading: "DC licensing, permits and historic considerations",
        body: [
          "The District licenses electricians through the Department of Licensing and Consumer Protection, and permits and inspections apply to panel, service and most circuit work, coordinated with Pepco for service changes. Historic districts cover much of the city's rowhouse stock, and exterior equipment placement can need review — a DC electrician should raise that early.",
          "Before calling, photograph the panel and meter, and note whether a basement unit or condo shares either. List planned additions together — heat pump, EV, induction range — so capacity is judged once for the whole plan. If lights flicker in one unit only, or problems began after a renovation, mention it; those patterns help an electrician target the first visit.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I add an EV charger at a DC rowhouse with alley parking?",
        a: "Often yes, with the run from panel to parking pad deciding cost and routing. Capacity comes first: many older DC services are 100 amps, so a load calculation determines whether load management or a Pepco-coordinated service upgrade is needed.",
      },
      {
        q: "What do electricians commonly find in older DC rowhouses?",
        a: "Small or aging panels, ungrounded outlets, knob-and-tube remnants, and circuits shared between floors or units are the usual list. An inspection can prioritize safety items and stage updates around your renovation plans.",
      },
    ],
  },
  "MN/minneapolis": {
    sections: [
      {
        heading: "Deep cold, old housing and Minneapolis electrical loads",
        body: [
          "Minneapolis winters are an electrical stress test: furnace blowers running for months, heat cables, space heaters in finished basements, and engine-block heaters in detached garages. The housing stock — early-1900s homes in Powderhorn, Nokomis, Northeast and Uptown — often carries 100-amp or smaller services, some knob-and-tube, and panels that were adequate before central AC, home offices and EVs arrived.",
          "Xcel Energy serves Minneapolis. Summer brings its own pattern of thunderstorms and outage-related surge questions, while the city's electrification interest shows up as heat-pump and EV-charger inquiries that hinge on panel capacity. Homeowners call about panel upgrades, adding grounded outlets and lighting in renovated kitchens, garage circuits, and troubleshooting breakers that trip only during cold snaps — a signature of circuits carrying more winter load than they were built for. Ice dams and roof heat cables are a distinctly northern item on the list.",
        ],
      },
      {
        heading: "Minnesota licensing, permits and winter preparation",
        body: [
          "Minnesota licenses electricians through the Department of Labor and Industry, and Minneapolis requires permits and inspections for panel, service and most circuit work, with Xcel coordinating service changes. Detached garages, common in the city's alley-served blocks, involve their own feeder and grounding considerations.",
          "Before calling, photograph the panel and note your heating system and any heat cables or space heaters in regular use — winter load is the number that matters here. If breakers trip in cold weather, record what was running. Planning a heat pump or EV charger? Mention both together so capacity is judged for the combined plan, including auxiliary heat during extreme cold.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why do breakers trip more during Minneapolis cold snaps?",
        a: "Furnace blowers, heat cables, space heaters and block heaters stack onto circuits that coasted through summer, especially in older homes with shared circuits. An electrician can identify the overloaded runs and separate or dedicate loads where it counts.",
      },
      {
        q: "Is a 100-amp panel enough for a Minneapolis home with a heat pump?",
        a: "Sometimes, but auxiliary heat strips draw heavily in deep cold, so the calculation must include worst-case winter load, not average use. A load calculation with your actual equipment gives a defensible answer.",
      },
    ],
  },
  "OH/cleveland": {
    sections: [
      {
        heading: "Lake-effect winters and Cleveland's older housing",
        body: [
          "Cleveland's housing — century homes in Ohio City, Tremont, Detroit-Shoreway and the east-side neighborhoods, plus postwar suburbs — carries the electrical profile of its age: fuse boxes and small panels still in service, knob-and-tube remnants, two-prong outlets, and wiring updated in pieces over decades. The Illuminating Company (FirstEnergy) serves most of the city.",
          "Lake Erie weather drives demand in both directions: lake-effect snow and ice that bring down limbs and lines, humid summers that load AC, and cold snaps that push furnace and space-heater circuits. Homeowners call about panel upgrades, generator hookups after winter outages, adding grounded outlets and lighting during renovations, and safety inspections on older homes changing hands at prices that make electrical condition worth verifying. Detached garages on alley lots add feeder and lighting work.",
        ],
      },
      {
        heading: "Ohio licensing, local permits and what to prepare",
        body: [
          "Ohio licenses electrical contractors at the state level for commercial work, while residential licensing and permitting run through Cleveland and surrounding municipalities, each with its own requirements for panel, service and circuit work. A local electrician should state which permit covers your address and arrange inspection.",
          "Before calling, photograph the panel and any fuse box still in use, and note whether problems follow storms, cold snaps or neither. List planned additions — AC, EV charger, finished basement, generator — so capacity is judged once. For older homes, asking for a written summary of panel condition and safety priorities is a reasonable request that helps plan work in stages.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should a Cleveland home with a fuse box upgrade its panel?",
        a: "Usually it is worth planning. Fuse boxes limit circuit count and modern protection options, and insurers increasingly ask about them. An electrician can assess service size and grounding and quote a panel upgrade sized for your actual loads and plans.",
      },
      {
        q: "What generator setup suits Cleveland winter outages?",
        a: "Many homeowners use a portable generator with an inlet and interlock to run furnace, refrigerator and lights; standby systems suit those needing AC or medical equipment backed up. Transfer equipment preventing backfeed to utility lines is required either way.",
      },
    ],
  },
  "OH/cincinnati": {
    sections: [
      {
        heading: "Hills, historic homes and Cincinnati electrical work",
        body: [
          "Cincinnati's seven hills hold some of Ohio's oldest housing: Italianate and Queen Anne homes in Over-the-Rhine, Clifton and Northside, brick rowhouses, and postwar suburbs across Hamilton County. Electrical findings match the age — knob-and-tube in walls and ceilings, fuse panels, ungrounded outlets, and decades of partial updates. Duke Energy serves the Cincinnati area.",
          "Ohio River valley weather mixes humid summers, spring storms and winter ice. Homeowners call about panel upgrades for central AC and EV charging, adding grounded outlets and lighting in historic kitchens, separating circuits in homes converted to apartments, and pre-purchase electrical inspections. Hillside lots and detached garages add trenching and feeder considerations, and older neighborhoods' mature trees keep storm-related service damage and surge protection on the agenda.",
        ],
      },
      {
        heading: "Local licensing, permits and historic-home planning",
        body: [
          "In the Cincinnati area, residential licensing and permitting sit with the city and neighboring jurisdictions rather than the state. Panel swaps and service changes get permitted and inspected, Duke Energy handles its side of any service work, and historic-district rules can govern where exterior equipment may go — worth confirming before a date is set.",
          "Useful things to have ready: a clear panel photo, any knowledge that the house once held multiple units, and your full project list — air conditioning, a charger, a kitchen redo — so capacity is assessed for everything at once. Describe symptoms by location and timing; lights that dip on a single floor tell a different story than a whole-house flicker.",
        ],
      },
    ],
    faqs: [
      {
        q: "How common is knob-and-tube wiring in Cincinnati homes?",
        a: "In pre-1940 homes it is frequently still present, sometimes only in ceilings or upper walls. It lacks grounding and its insulation ages, so electricians typically stage replacement starting with high-load and insulation-contact areas.",
      },
      {
        q: "Do I need a permit for a panel upgrade in Cincinnati?",
        a: "Yes. The permit and inspection are part of the job, Duke Energy coordinates the service side, and the contractor — not the homeowner — should be the one pulling it. Skipping that step usually surfaces later, at resale or an insurance review.",
      },
    ],
  },
  "TX/fort-worth": {
    sections: [
      {
        heading: "Storm season, growth and Fort Worth electrical demand",
        body: [
          "Fort Worth pairs historic neighborhoods — Fairmount's Craftsman bungalows, the Near Southside, Ryan Place — with some of the fastest suburban growth in Texas toward Alliance, Keller and the west side. Oncor serves most of the city. North Texas spring storms, hail and lightning make surge protection and generator hookups perennial searches, and long hot summers load AC systems for months at a time.",
          "Older in-town homes often carry original or undersized panels and too few outlets for modern kitchens and home offices; newer subdivisions add pools, outdoor living spaces, workshops and EV chargers to builder panels. Common calls include panel upgrades ahead of a second AC system or pool, dedicated circuits, ceiling fans and lighting, and troubleshooting breakers that trip only on the hottest afternoons. Expansive clay soil movement can stress underground services and grounding connections over time, which electricians here check rather than assume.",
        ],
      },
      {
        heading: "Texas licensing, permits and capacity conversations",
        body: [
          "Texas licenses electricians through TDLR, and Fort Worth requires permits and inspections for panel, service and most circuit work. A licensed electrician should show a TDLR number and pull permits in their own name; be cautious with anyone asking you to pull the permit for them.",
          "Before calling, photograph the panel schedule and list the big loads and plans: AC systems, pool equipment, EV charging, workshop tools. If a breaker trips, note what was running and whether it felt hot. That short inventory lets an electrician distinguish a repair from a dedicated circuit from a genuine service upgrade — three different jobs often confused in a first call.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know if my Fort Worth home needs a panel upgrade?",
        a: "A full panel, breakers tripping under normal summer AC load, an insurer-flagged panel brand, or plans for an EV charger, pool or second AC system are the usual triggers. An electrician confirms with a load calculation rather than the panel's amp rating alone.",
      },
      {
        q: "Is whole-home surge protection worthwhile in Fort Worth?",
        a: "Given spring lightning, storm damage and restoration surges on Oncor lines, many homeowners choose panel-level protection, especially with modern HVAC controls, pool automation and home offices. It reduces indirect-surge risk and layers well with point-of-use protection.",
      },
    ],
  },
  "CO/denver": {
    sections: [
      {
        heading: "Altitude, hail and Denver's mix of old and new housing",
        body: [
          "Denver electrical work spans Victorian and Craftsman homes in Capitol Hill, Washington Park and the Highlands — some with knob-and-tube or early panels still in service — and waves of newer construction toward Green Valley Ranch, Central Park and the southern suburbs. Xcel Energy serves most of the metro, and the Front Range weather pattern shapes demand: summer hail and lightning, dry air that makes static and dust part of life, and winter cold snaps that push furnace and heat-cable loads.",
          "Colorado's push toward electrification shows up in the call list: heat pumps replacing furnaces, induction ranges, EV chargers in garages, and panel upgrades to support them, sometimes with utility rebate paperwork attached. Hot tubs are a Denver staple and need dedicated GFCI-protected circuits. Basement finishes — common in a market where space is valuable — bring lighting, egress and outlet-spacing requirements that an electrician plans around the framing, not after it.",
        ],
      },
      {
        heading: "Colorado licensing, permits and planning electrification",
        body: [
          "Colorado licenses electricians at the state level through the State Electrical Board, and the City and County of Denver requires permits and inspections for panel, service and most circuit work. If Xcel rebates or a service upgrade are part of the plan, sequencing matters: the utility's timeline for meter and service work can be the longest pole in the project.",
          "Before calling, photograph the panel and note your heating type, since gas-versus-electric heat changes the load math more than anything else. List planned additions honestly — EV, heat pump, hot tub, basement finish — so capacity is judged once, for the whole plan. If breakers trip during cold snaps, note what was running; space heaters on shared circuits are a frequent and fixable culprit in older Denver homes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a panel upgrade for a heat pump in Denver?",
        a: "Not always. It depends on your service size, existing loads and whether auxiliary heat strips are part of the system, which draw heavily during cold snaps. A load calculation tells you whether the current panel works, whether load management helps, or whether an upgrade is genuinely needed.",
      },
      {
        q: "Why do breakers trip more in winter in my Denver home?",
        a: "Winter adds furnace blowers, heat cables, space heaters and holiday loads to circuits that coasted through summer. In older homes, shared circuits serving several rooms are often the issue. An electrician can identify the overloaded circuit and separate or dedicate loads where it matters.",
      },
    ],
  },
  "TX/austin": {
    sections: [
      {
        heading: "Tech households, extreme heat and Austin's grid awareness",
        body: [
          "Austin homeowners think about electricity more than most. After Winter Storm Uri in 2021, generator hookups, transfer switches and backup power became standard searches across the metro, and Austin Energy's municipal grid is part of local conversation in a way utilities rarely are elsewhere. Summer heat that regularly tops 100 degrees loads AC systems for months, and the tech workforce means home offices, EV chargers and rooftop solar with battery storage are common electrical projects.",
          "Housing ranges from 1940s–60s homes in Hyde Park, Travis Heights and East Austin — where panels and wiring may be original — to fast-growing suburbs in Round Rock, Cedar Park and Pflugerville. Common calls include panel upgrades ahead of solar or EV work, dedicated office circuits, ceiling fans and lighting, and troubleshooting heat-stressed breakers. Solar and battery systems add a wrinkle: the main panel's busbar rating and backfeed rules decide what can be added, which is why electricians ask about existing solar before quoting.",
        ],
      },
      {
        heading: "Texas licensing, Austin Energy coordination and permits",
        body: [
          "Texas electricians are licensed through TDLR, and the City of Austin requires permits and inspections for panel, service and most circuit work; Austin Energy coordinates service changes and solar interconnection. Work in surrounding suburbs falls under those cities' permitting, which a local electrician should navigate without the homeowner chasing paperwork.",
          "Before calling, photograph the panel and any solar or battery equipment labels, and be ready to describe your backup-power goals plainly — keeping AC running is a very different project from keeping a refrigerator and lights on. If breakers trip on hot afternoons, note the time and what was running. For EV charging, knowing where the car parks relative to the panel helps an electrician judge the run honestly.",
        ],
      },
    ],
    faqs: [
      {
        q: "What backup power options do Austin homeowners usually choose?",
        a: "The range runs from a generator inlet with an interlock for a portable generator, to whole-home standby generators, to battery systems paired with solar. The right choice depends on whether air conditioning must run, how long outages you plan for, and gas availability — an on-site load discussion settles it.",
      },
      {
        q: "Can I add an EV charger if I already have solar in Austin?",
        a: "Usually, but the panel's busbar and backfeed calculations have to include both the solar breaker and the new charger load. An electrician checks those limits and Austin Energy requirements first; sometimes a panel upgrade or load management is the clean path.",
      },
    ],
  },
  "MD/baltimore": {
    sections: [
      {
        heading: "Rowhouses, harbor humidity and Baltimore's older wiring",
        body: [
          "Baltimore's signature housing — brick rowhouses in Federal Hill, Canton, Fells Point and Hampden — comes with electrical realities of its own: narrow walls, finished and unfinished basements, panels sometimes tucked in closets or under stairs, and wiring updated in layers over a century. Two-prong outlets, shared circuits and undersized services are common, and renovations that open walls often reveal work that was never permitted.",
          "BGE serves Baltimore, and the city's weather mixes humid summers, coastal storms and occasional ice. Homeowners call about panel upgrades for central AC and EV charging in rear parking pads, adding grounded outlets and lighting in rowhouse kitchens, separating circuits in homes converted to apartments, and safety checks before buying in neighborhoods where housing stock is old and disclosures vary. In the suburbs of Baltimore County and Howard County, the work shifts toward newer panels, generators and additions.",
        ],
      },
      {
        heading: "Maryland licensing and rowhouse-specific planning",
        body: [
          "Maryland licenses electricians at the state level, with local jurisdictions including Baltimore City issuing permits and inspections for panel, service and most circuit work. Rowhouse projects can involve party-wall considerations and limited access for service equipment, and historic districts may review exterior changes — a Baltimore electrician should raise those constraints before quoting, not after.",
          "Before calling, photograph the panel wherever it lives and note whether the home has ever been split into units, since shared or crossed circuits are a classic rowhouse finding. If you plan AC, an EV charger or a kitchen renovation, mention all of it at once so capacity is judged for the whole plan. Flickering confined to one floor, or outlets that died after a renovation, are details worth passing along.",
        ],
      },
    ],
    faqs: [
      {
        q: "How hard is it to upgrade a panel in a Baltimore rowhouse?",
        a: "It is routine work for a local electrician, but access decides the details: panel location, service entry route, and whether BGE needs to coordinate a service change. Narrow basements and finished walls can add planning, which is why an in-person look beats a phone quote.",
      },
      {
        q: "Should I get an electrical inspection before buying a Baltimore rowhouse?",
        a: "For older rowhouses, often yes. An electrician can report service size, panel condition, grounding, and visible unpermitted work, which informs both safety planning and negotiation. It complements rather than replaces a general home inspection.",
      },
    ],
  },
  "IN/indianapolis": {
    sections: [
      {
        heading: "Bungalows, suburbs and Indianapolis electrical work",
        body: [
          "Indianapolis housing gives electricians two distinct worlds. Inside the old city — Irvington, Broad Ripple, Fountain Square, Meridian-Kessler — early-1900s bungalows and American Foursquares carry aging panels, some knob-and-tube, and outlets too few for modern life. In Carmel, Fishers, Greenwood and the township suburbs, newer homes add EV chargers, pools, finished basements and outdoor living spaces to builder panels.",
          "AES Indiana serves most of the city, with Duke Energy and co-ops in parts of the metro. Indiana weather — summer thunderstorms and tornado season, winter ice and cold — keeps surge protection and generator hookups on the search list, while day-to-day calls center on panel upgrades, dedicated circuits, lighting and ceiling fans, and troubleshooting dead outlets and tripping breakers. The city's large stock of rental and flipped homes also drives safety-inspection requests from buyers who want an electrician's eyes, not just a general inspection.",
        ],
      },
      {
        heading: "Local licensing, permits and planning ahead",
        body: [
          "Indiana does not license electricians at the state level for most residential work; Indianapolis and surrounding counties license and permit locally, so requirements differ between Marion County and the suburban counties. A local electrician should state clearly which license and permit cover your address and arrange the inspection for panel and service work.",
          "Before calling, photograph the panel and note the home's heating type and any planned additions — EV, hot tub, basement finish — so capacity is judged for the whole plan at once. If breakers trip, record what was running and whether it happens in storms, cold snaps or neither. For flipped or older homes, asking for a written summary of panel condition and safety items is a reasonable, common request.",
        ],
      },
    ],
    faqs: [
      {
        q: "How can I tell if an Indianapolis home's wiring is outdated?",
        a: "Signs include a fuse box or small panel, two-prong outlets throughout, cloth-insulated or knob-and-tube wiring visible in the attic or basement, and breakers that trip under ordinary loads. An electrician can confirm what is active and prioritize updates by safety and load.",
      },
      {
        q: "Do I need a permit to upgrade my panel in Indianapolis?",
        a: "Panel and service changes require permits and inspection in Indianapolis and most surrounding counties, coordinated with AES Indiana for the service side. Your electrician should pull the permit and schedule inspection; unpermitted panel work tends to surface at resale.",
      },
    ],
  },
  "WI/milwaukee": {
    sections: [
      {
        heading: "Lake Michigan cold, duplexes and Milwaukee's older wiring",
        body: [
          "Milwaukee electrical work is shaped by cold winters off Lake Michigan and a housing stock full of early-1900s duplexes, bungalows and Cream City brick homes in Bay View, Riverwest, Washington Heights and on the south side. Many of those buildings still run on 100-amp or smaller services, with fuse-era panels, knob-and-tube remnants in ceilings, and two-prong outlets that were never meant for a modern kitchen or a home office.",
          "We Energies serves the city. Winter loads tell the story: furnace blowers running for months, space heaters in finished basements and upper duplex units, heat tape on exposed pipes and engine-block heaters in detached garages. Summer flips the pattern to window air conditioners straining old circuits, plus thunderstorm surge questions. Homeowners call about panel upgrades for central AC or a heat pump, separating circuits between duplex units, adding grounded outlets, garage circuits, and breakers that trip only during a cold snap.",
        ],
      },
      {
        heading: "Wisconsin licensing, city permits and preparing for the visit",
        body: [
          "Wisconsin credentials electrical contractors through the Department of Safety and Professional Services, and Milwaukee requires permits and inspections for panel, service and most circuit work, coordinated with We Energies when the service itself changes. In a duplex, who owns which panel and which circuits cross between units matters before any quote is meaningful.",
          "Before calling, photograph the panel and meter area and note whether the building is a single home or a duplex with shared equipment. List what you want to add together — central AC, an EV charger in a rear garage, a finished basement — so capacity is judged once. If a breaker trips in cold weather, write down what was running; that winter-load pattern is exactly what an electrician needs to size the fix.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does my Milwaukee duplex need separate panels for each unit?",
        a: "Not always, but each unit's loads should be clearly separated and safely supplied. Older Milwaukee duplexes often share circuits in ways that no longer make sense. An electrician can map the panels, check service size, and explain whether separation or a service upgrade is the right step.",
      },
      {
        q: "Why do breakers trip more during a Milwaukee cold snap?",
        a: "Because winter adds loads the wiring was not built for: space heaters, heat tape, furnace blowers and block heaters running at once. If trips cluster in cold weather, tell the electrician what was running — it usually points to overloaded circuits rather than a faulty breaker.",
      },
    ],
  },
  "OK/oklahoma-city": {
    sections: [
      {
        heading: "Storms, summer heat and generator questions in Oklahoma City",
        body: [
          "Oklahoma City sits where severe weather is a planning fact, not a surprise: spring tornado season, hail, ice storms that load lines and trees, and long hot summers that keep air conditioning running hard. The housing ranges from historic homes in Mesta Park and Heritage Hills to ranch houses and newer suburbs spreading toward Edmond, Moore and Yukon, and the electrical calls follow that spread — aging panels in older neighborhoods, capacity questions in homes adding pools, workshops and EV chargers.",
          "OG&E is the electric utility. After every major storm the same questions surge: whole-home generators and transfer switches, surge protection for electronics and HVAC equipment, and safe power for storm shelters and safe rooms. Homeowners also call about panel upgrades for larger AC systems, dedicated circuits for home offices, lighting, and troubleshooting flicker that can come from storm-damaged service equipment as easily as from house wiring.",
        ],
      },
      {
        heading: "Oklahoma licensing, permits and storm-season preparation",
        body: [
          "Oklahoma licenses electrical contractors through the Construction Industries Board, and Oklahoma City requires permits and inspections for panel, service and most circuit work, with OG&E coordinating service changes. Generator work needs a proper transfer arrangement so power cannot backfeed utility lines — that is both a safety and a code issue, and it is where cheap shortcuts become dangerous.",
          "Before calling, photograph the panel and note your heating and cooling type, whether you have a storm shelter, and what you would actually need powered during an outage — refrigeration, medical equipment, a well or sump pump, heating. That list decides generator sizing far better than square footage alone. If lights flicker after storms, say when it started; a damaged service drop is a utility-side repair an electrician can identify.",
        ],
      },
    ],
    faqs: [
      {
        q: "What size generator does an Oklahoma City home need?",
        a: "It depends on the loads you choose to back up, not just the size of the house. Air conditioning, electric heat and well pumps change the answer quickly. An electrician can do a load calculation and explain whole-home versus essential-circuit setups before you buy equipment.",
      },
      {
        q: "Is surge protection worth it in Oklahoma City?",
        a: "Given the storm exposure, many homeowners consider it. A panel-mounted surge protector guards against surges arriving on the service, and point-of-use protection adds a layer for sensitive electronics. An electrician can check panel space and grounding, which decide how well any device performs.",
      },
    ],
  },
  "VA/richmond": {
    sections: [
      {
        heading: "Rowhouses, humidity and heat pumps in Richmond",
        body: [
          "Richmond's electrical demand runs through brick rowhouses in the Fan and Museum District, historic homes on Church Hill and in Jackson Ward, and detached houses and suburbs across the James River. Century-old wiring, small panels, ungrounded outlets and circuits shared between floors or converted units are routine findings in the older stock, while newer areas ask about EV charging, home offices and outdoor living circuits.",
          "Dominion Energy serves the city. Hot, humid summers load air conditioning and heat pumps hard, and the remains of coastal storms periodically bring flooding rain and outages, especially near the river and in low-lying basements. Homeowners call about panel upgrades for heat-pump conversions, adding grounded outlets and lighting in dark rowhouse interiors, basement moisture damage to equipment, generator connections, and pre-purchase electrical checks in neighborhoods where old houses sell fast.",
        ],
      },
      {
        heading: "Virginia licensing, city permits and historic districts",
        body: [
          "Virginia licenses electrical contractors through the Department of Professional and Occupational Regulation, and Richmond requires permits and inspections for panel, service and most circuit work, coordinated with Dominion Energy for service changes. Historic and conservation districts cover much of the older housing, so exterior equipment placement can need extra review — a local electrician should flag that before quoting.",
          "Before calling, photograph the panel and meter and note whether the house was ever split into units or has a basement apartment. If water has reached electrical equipment, say so plainly and do not use affected circuits until they are checked. Planning a heat pump, EV charger or induction range? List them together so panel capacity is judged for the whole plan at once.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can an older Richmond rowhouse support a heat pump and EV charger?",
        a: "Often, but capacity decides. Many older services are 100 amps or less, so a load calculation comes first; load management sometimes avoids a service upgrade, and Dominion Energy coordination is needed when an upgrade is the answer.",
      },
      {
        q: "What should I do if basement water reached my Richmond panel or outlets?",
        a: "Stay clear of wet electrical equipment and do not reset breakers standing in water. Once the area is dry and safe, have an electrician inspect affected devices and wiring — floodwater leaves corrosion and contamination that can cause failures later even if things appear to work.",
      },
    ],
  },
  "AL/birmingham": {
    sections: [
      {
        heading: "Hills, humidity and storm season in Birmingham",
        body: [
          "Birmingham is built over ridges and valleys, and its housing reflects a century of growth: historic homes in Highland Park and Forest Park, bungalows in Avondale and Crestwood, and suburbs climbing the hills toward Homewood and Mountain Brook. Older homes frequently carry small panels, cloth-insulated or knob-and-tube remnants, ungrounded outlets and crawlspace wiring that years of humidity have not been kind to.",
          "Alabama Power serves the city. Long, humid summers keep air conditioning and heat pumps working hard, and thunderstorm and tornado seasons bring outage and surge questions with them. Homeowners call about panel upgrades for modern HVAC, adding grounded outlets and dedicated kitchen circuits, lighting, generator connections, moisture-damaged equipment in crawlspaces and basements, and troubleshooting the dead outlets that layered remodels leave behind.",
        ],
      },
      {
        heading: "Alabama licensing, permits and getting the first visit right",
        body: [
          "Alabama licenses electrical contractors through the Electrical Contractors Board, and Birmingham requires permits and inspections for panel, service and most circuit work, coordinated with Alabama Power when the service changes. Hillside lots can complicate service routing and equipment placement, so an in-person look beats a phone quote for larger jobs.",
          "Before calling, photograph the panel and note your heating type — heat pump auxiliary heat is one of the biggest winter loads a panel carries. Mention any crawlspace or basement moisture, and whether problems began after a storm. If you are planning a generator, list what truly needs backup power; that decides sizing and whether an essential-circuits panel makes more sense than whole-home coverage.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why does my Birmingham heat pump trip breakers in cold weather?",
        a: "When auxiliary electric heat kicks in during cold snaps, current draw jumps sharply. If the circuit, breaker or panel capacity is marginal, trips follow. An electrician can check the circuit sizing and panel load rather than simply installing a larger breaker, which would be unsafe.",
      },
      {
        q: "Is a generator connection worth it for Birmingham storms?",
        a: "Many homeowners decide yes after a long outage. The key decisions are which loads to back up and installing a proper transfer switch or interlock so power cannot backfeed utility lines. An electrician can size the setup to your panel and priorities.",
      },
    ],
  },
  "CA/fresno": {
    sections: [
      {
        heading: "Extreme heat, tule fog and AC loads in Fresno",
        body: [
          "Fresno summers are among the hottest in California, and air conditioning is not a luxury load — it is the load that decides whether a panel is adequate. The housing stock runs from older homes in the Tower District and Fresno High area, many with small panels and ungrounded outlets, to ranch houses and newer subdivisions toward Clovis and the northeast, where pool pumps, EV chargers and home offices stack onto the same service.",
          "PG&E serves the city. Winter brings tule fog and cold snaps that push space heaters and heat-pump auxiliary heat, while summer heat waves expose every weak connection and undersized circuit. Homeowners call about panel upgrades for larger AC or heat-pump conversions, dedicated circuits, solar and battery connections, EV charging, and breakers that trip only on the hottest afternoons — a classic sign of a circuit or panel running at its limit.",
        ],
      },
      {
        heading: "California licensing, permits and planning around heat",
        body: [
          "California licenses electrical contractors through the Contractors State License Board (C-10), and Fresno requires permits and inspections for panel, service and most circuit work, with PG&E coordinating service changes. If solar, a battery or an EV charger is part of the plan, the sequence of utility approvals matters, and a local electrician should lay it out before equipment is ordered.",
          "Before calling, photograph the panel and note your AC or heat-pump size and age, plus anything you plan to add. If breakers trip in heat waves, record what was running — pool pump, oven, dryer — because that combination is the real load picture. Mention any two-prong outlets or known aluminum branch wiring in older homes so the electrician can plan the visit properly.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why do breakers trip during Fresno heat waves?",
        a: "Heat raises the load and lowers the margin: AC runs continuously while other appliances cycle on, and hot panels trip breakers sooner. Repeated trips mean a circuit or the panel is at its limit. An electrician can measure loads and check connections instead of guessing.",
      },
      {
        q: "Does my Fresno home need a panel upgrade for solar and an EV charger?",
        a: "It depends on service size, panel bus rating and existing loads. Many older Fresno services are 100 amps, which can constrain solar backfeed and charging. A load calculation gives a clear answer, and load management sometimes avoids a full service upgrade.",
      },
    ],
  },
  "NE/omaha": {
    sections: [
      {
        heading: "Ice, thunderstorms and public power in Omaha",
        body: [
          "Omaha winters bring ice and deep cold; summers bring thunderstorms, hail and humid heat. The housing matches that range: older homes in Dundee, Benson and Midtown with small panels and aging wiring, ranch houses across the middle suburbs, and newer construction out west where EV chargers, finished basements and workshops are standard requests. Detached garages and alley access in older neighborhoods add feeder and grounding questions of their own.",
          "The Omaha Public Power District serves the city. Cold snaps load furnace blowers, heat-pump auxiliary heat, space heaters and heat tape at once, while storm season brings outage, generator and surge questions. Homeowners call about panel upgrades, adding grounded outlets and lighting, sump-pump circuits with backup power, garage circuits, and troubleshooting breakers that trip only when the temperature drops — a signature of winter load exceeding what old circuits were built for.",
        ],
      },
      {
        heading: "Nebraska licensing, permits and winter preparation",
        body: [
          "Nebraska licenses electricians through the State Electrical Division, and Omaha requires permits and inspections for panel, service and most circuit work, coordinated with OPPD when the service itself changes. Generator connections need a proper transfer arrangement so power cannot backfeed utility lines during storm restoration.",
          "Before calling, photograph the panel and note your heating system and any heat tape, space heaters or sump pump in regular use. If you are planning a heat pump or EV charger, mention both together so capacity is judged for the combined load, including auxiliary heat on the coldest nights. After ice storms, flickering lights can mean a damaged service drop — tell the electrician when the pattern started.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can my Omaha home handle a heat pump with auxiliary heat?",
        a: "Often yes, but auxiliary heat is a large load and older 100-amp services can be tight. A load calculation that includes the coldest-night auxiliary demand gives an honest answer before you commit to equipment.",
      },
      {
        q: "How do I keep my sump pump running during an Omaha outage?",
        a: "Options range from a battery backup pump to a generator connection with a transfer switch. The right choice depends on how fast water rises in your pit and how long outages last. An electrician can set up a dedicated, protected circuit and explain the trade-offs.",
      },
    ],
  },
  "NM/albuquerque": {
    sections: [
      {
        heading: "High desert, adobe walls and cooling conversions in Albuquerque",
        body: [
          "Albuquerque electrical work has a desert accent: flat-roofed adobe and stucco homes, older houses in Nob Hill and the North Valley, and suburbs spreading toward Rio Rancho and the Westside. Many older homes still cool with evaporative (swamp) coolers, and the conversion to refrigerated air or a heat pump is one of the most common reasons a panel suddenly looks too small. Adobe and masonry walls also make adding outlets and circuits a different job than in framed construction.",
          "PNM serves the city. Hot, dry summers load cooling hard, monsoon storms bring lightning and surge questions, and cold high-desert nights push space heaters and auxiliary heat. Homeowners call about panel upgrades for cooling conversions, solar and battery connections under strong sun, EV charging, adding grounded outlets in older homes, and troubleshooting equipment that dust and temperature swings have worn down.",
        ],
      },
      {
        heading: "New Mexico licensing, permits and planning a conversion",
        body: [
          "New Mexico licenses electrical contractors through the Construction Industries Division, and Albuquerque requires permits and inspections for panel, service and most circuit work, coordinated with PNM for service changes. Solar and battery projects involve utility interconnection steps, so the order of approvals should be clear before panels go on the roof.",
          "Before calling, photograph the panel and note how you cool the home now — swamp cooler, refrigerated AC or heat pump — and what you plan to change. Mention wall construction if you want new outlets, since adobe changes routing and labor. Planning solar, a battery or an EV charger? List them together so service capacity is judged once for the whole plan.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will converting from a swamp cooler to refrigerated AC need a panel upgrade?",
        a: "Frequently, yes. Refrigerated air and heat pumps draw far more current than an evaporative cooler, and older Albuquerque services are often 100 amps or less. A load calculation tells you whether the panel can carry the new system before you buy it.",
      },
      {
        q: "Is surge protection important in Albuquerque monsoon season?",
        a: "Lightning-prone monsoon storms make it a reasonable consideration, especially with modern HVAC controls and electronics. A panel-mounted device plus proper grounding is the usual setup; an electrician can check panel space and grounding quality first.",
      },
    ],
  },
  "CA/bakersfield": {
    sections: [
      {
        heading: "Oil-country summers, valley fog and Kern County homes",
        body: [
          "At the southern end of the San Joaquin Valley, Bakersfield homes are built around one fact: summer afternoons routinely push air conditioners to run for hours without cycling off. East Bakersfield and Oleander still have plenty of modest postwar houses whose original panels were never sized for central cooling plus a pool pump, while the southwest and northwest subdivisions layer EV charging, backyard workshops and home offices onto services that already work hard in July.",
          "PG&E supplies power here. When a heat wave settles over Kern County, weak breaker connections and overloaded circuits announce themselves as afternoon trips, and the fine valley dust that coats outdoor disconnects does connections no favors. Winter flips the problem: tule fog and cold nights send owners of older homes reaching for space heaters on circuits meant for lamps. Calls cluster around service upgrades ahead of a bigger AC system, solar tie-ins, grounded receptacles in older rooms, and figuring out why one breaker gives up only when everything runs at once.",
        ],
      },
      {
        heading: "Permits, the C-10 license and sequencing valley projects",
        body: [
          "Electrical contractors in California hold a C-10 license from the Contractors State License Board. Panel swaps, service changes and most new circuits in Bakersfield go through city permit and inspection, and anything touching the meter or service drop is coordinated with PG&E. Rooftop solar, batteries and car chargers each carry their own utility paperwork, so bundling them with panel work in one sequence avoids paying for the same opening twice.",
          "A photo of the panel label and breaker directory, the age and tonnage of the cooling system, and a note about pool equipment give an electrician a real starting point. So does honesty about symptoms: which breaker trips, at what time of day, and what else was running. If the garage stands apart from the house, mention it — trenching or overhead routing for a charger circuit changes both cost and scheduling.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why does my AC breaker trip on the hottest Bakersfield days?",
        a: "Hours of continuous running heat up marginal connections, tired breakers and circuits that were borderline to begin with. A breaker that trips repeatedly in extreme heat is reporting a real limit or a developing fault, so have load and connections checked instead of resetting it all afternoon.",
      },
      {
        q: "Can a 100-amp panel in Bakersfield support a pool, AC and EV charger?",
        a: "It is a tight combination in valley summer. Pool pump and cooling already claim much of a 100-amp service, so charging may need load management, slower charging, or a service upgrade. A load calculation with your actual equipment gives the honest answer.",
      },
    ],
  },
  "KS/wichita": {
    sections: [
      {
        heading: "Tornado season, ice and Wichita's housing stock",
        body: [
          "Wichita sits in Kansas storm country: spring tornadoes and hail, summer thunderstorms, winter ice that loads lines and trees. The housing runs from historic homes in Riverside and College Hill — many with small panels, knob-and-tube remnants and ungrounded outlets — to ranch houses and newer suburbs toward Derby, Maize and Andover, where finished basements, workshops and EV chargers drive capacity questions.",
          "Evergy serves the city. When spring storms knock power out, the phone fills with questions about backup generators and protecting electronics from surges; July instead stresses cooling circuits, and January adds furnace blowers and pipe heat tape. Homeowners call about panel upgrades, adding grounded outlets and dedicated circuits, basement and storm-shelter power, lighting, and troubleshooting flicker after storms, which can trace to a damaged service drop as readily as to house wiring.",
        ],
      },
      {
        heading: "Permits, inspections and storm-season preparation",
        body: [
          "Wichita requires permits and inspections for panel, service and most circuit work, coordinated with Evergy when the service itself changes, and electrical work should be done by a properly licensed contractor. Any generator hookup must physically prevent electricity flowing back onto Evergy lines while line crews work — a transfer switch or breaker interlock is how that isolation is achieved.",
          "Before calling, photograph the panel and note your heating type and what you would need powered in an outage: refrigeration, medical equipment, a sump pump, heating, a storm shelter. That priority list, not house size, determines generator capacity. Flicker that began with a storm, especially if neighbors report it too, often traces to the service drop rather than interior wiring.",
        ],
      },
    ],
    faqs: [
      {
        q: "What size generator does a Wichita home need for storm outages?",
        a: "Cooling and electric heating dominate the math, so two similar houses can need very different machines. Comparing a whole-home unit against backing up only essential circuits usually shows where the money actually buys comfort.",
      },
      {
        q: "Is surge protection worth it in Wichita?",
        a: "Kansas thunderstorms make it a sensible layer of protection, particularly for furnace and AC control boards. Effectiveness depends on a short, solid ground path, so panel space and grounding get checked before a device is chosen.",
      },
    ],
  },
  "MN/saint-paul": {
    sections: [
      {
        heading: "Deep cold, old duplexes and Saint Paul's alley garages",
        body: [
          "Saint Paul winters are a genuine electrical stress test: furnace blowers running for months, roof heat cables against ice dams, space heaters in finished basements and engine-block heaters in detached alley garages. The housing — grand old homes on Summit Avenue, duplexes and early-1900s houses in Macalester-Groveland, Payne-Phalen and the West Side — often carries 100-amp or smaller services, some knob-and-tube, and panels sized for a time before central AC, home offices and EVs.",
          "Xcel Energy serves Saint Paul. Summer thunderstorms bring surge and outage questions, while interest in heat pumps and EV charging keeps panel capacity at the center of the conversation. Homeowners call about panel upgrades, separating duplex circuits, garage feeders, adding grounded outlets and lighting, heat-cable circuits, and breakers that trip only during cold snaps — the signature of winter loads outgrowing old wiring.",
        ],
      },
      {
        heading: "Minnesota licensing, permits and winter preparation",
        body: [
          "Minnesota licenses electricians through the Department of Labor and Industry, and Saint Paul requires permits and inspections for panel, service and most circuit work, with Xcel coordinating service changes. Detached garages on alley lots involve their own feeder, grounding and disconnect considerations, and historic districts can affect exterior equipment placement.",
          "Before calling, photograph the panel and note your heating system, heat cables and any space heaters in regular use — winter load is the number that matters. Planning a heat pump or EV charger? Mention both together so capacity includes auxiliary heat on the coldest nights. If a breaker trips in cold weather, record what was running; that detail speeds diagnosis considerably.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a Saint Paul home with a 100-amp panel add a heat pump and EV charger?",
        a: "Sometimes, with load management, but auxiliary heat during extreme cold makes the calculation stricter than in milder climates. A load calculation using real winter demand gives an honest answer before you commit to either project.",
      },
      {
        q: "Are roof heat cables safe on older Saint Paul wiring?",
        a: "They can be, when installed on a properly sized, protected circuit. Problems arise when cables are plugged into overloaded or ungrounded circuits. An electrician can add a dedicated circuit and check that the installation matches the roof and gutter layout.",
      },
    ],
  },
  "CA/oakland": {
    sections: [
      {
        heading: "Hills, flatlands and Oakland's varied housing",
        body: [
          "Oakland electrical work spans two cities in one: hills neighborhoods — Montclair, Rockridge, the Oakland Hills — where fire risk, tree cover and outage planning shape decisions, and flatland neighborhoods of Victorians, bungalows and small apartment buildings in West and East Oakland, where century-old wiring, small panels and shared circuits are everyday findings. Accessory dwelling units and garage conversions add subpanel and capacity questions across both.",
          "PG&E serves Oakland. Homeowners call about panel upgrades for heat pumps and EV charging, adding grounded outlets, separating circuits in converted units, battery backup for outages, and troubleshooting layered remodel wiring. Damp bay air corrodes outdoor equipment, and earthquake awareness matters: secured panels and equipment, and knowing how to shut power off after a quake, are part of local electrical conversations.",
        ],
      },
      {
        heading: "California licensing, permits and outage planning",
        body: [
          "California licenses electrical contractors through the Contractors State License Board (C-10), and Oakland requires permits and inspections for panel, service and most circuit work, with PG&E coordinating service changes. Multi-unit buildings and ADU projects can involve additional requirements, and a local electrician should flag those before quoting.",
          "Before calling, photograph the panel and meter area and note whether other units share either. If outage backup is the goal, list what truly needs power — refrigeration, medical devices, heating, internet — because that decides battery or generator sizing. Planning a heat pump, induction range or EV charger? Name them together so panel capacity is judged once for the whole plan.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is battery backup worth it for Oakland outages?",
        a: "It depends on outage frequency at your address and what you need to keep running. Hills areas with higher fire-risk shutoff exposure often weigh it differently from the flatlands. An electrician can size a system to essential loads and explain what it will and will not carry.",
      },
      {
        q: "What electrical issues do older Oakland homes commonly have?",
        a: "Small or aging panels, knob-and-tube remnants, ungrounded outlets and circuits shared across rooms or units are the usual findings. An inspection can map what is active, prioritize safety items and stage modernization around your plans.",
      },
    ],
  },
  "NJ/newark": {
    sections: [
      {
        heading: "Dense multifamily housing and older wiring in Newark",
        body: [
          "Newark is one of the densest housing markets in the country: brick multifamily buildings, rowhouses and two- and three-family homes in the Ironbound, North Ward and Forest Hill, alongside newer development downtown. Older buildings frequently carry small panels, fuse-era equipment, ungrounded outlets and circuits that cross unit boundaries after decades of conversions and informal renovations — untangling who is powered by what is half the job.",
          "PSE&G serves the city. Humid summers load window and central air conditioning onto old circuits; nor'easters and coastal storms bring outage and flooding concerns near the Passaic River. Homeowners and landlords call about panel upgrades, separating unit circuits and metering, adding grounded outlets and lighting, EV charging where parking allows, and pre-purchase or pre-renovation electrical checks in buildings where the wiring history is anyone's guess.",
        ],
      },
      {
        heading: "New Jersey licensing, permits and multi-unit realities",
        body: [
          "New Jersey licenses electrical contractors through the Board of Examiners of Electrical Contractors, and Newark requires permits and inspections for panel, service and most circuit work, coordinated with PSE&G for service changes. Multi-unit buildings add requirements around metering, disconnects and common-area circuits that a local contractor should spell out before work begins.",
          "Before calling, photograph the panel and meter bank and note how many units the building holds and whether circuits are shared. If water has reached basement equipment, say so and keep clear until it is inspected. Planning EV charging or a heat-pump conversion? Mention the parking arrangement and heating type, since both decide what is practical in a dense Newark building.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can circuits be separated between units in a Newark multifamily home?",
        a: "Usually yes, and it is often the right move for safety, metering and tenant fairness. The work starts with mapping existing circuits, then planning panels and runs. An electrician can explain what the city and PSE&G require for your building type.",
      },
      {
        q: "What should landlords check electrically in older Newark buildings?",
        a: "Panel condition and capacity, grounding, shared or mislabeled circuits, and any visible unpermitted work are the starting list. A documented inspection helps prioritize safety repairs and plan upgrades between tenancies rather than during emergencies.",
      },
    ],
  },
  "VA/virginia-beach": {
    sections: [
      {
        heading: "Coastal storms, salt air and heat pumps in Virginia Beach",
        body: [
          "Virginia Beach is a spread-out coastal city where the electrical picture changes by neighborhood: older beach cottages and condos near the Oceanfront and Chic's Beach, brick ranches in Kempsville and Princess Anne, and newer subdivisions pushing toward the North Carolina line. Salt air works on exterior panels, meter bases and outdoor disconnects year-round, and many older homes still carry 100-amp services that were sized before heat pumps, hot tubs and EV chargers entered the conversation.",
          "Dominion Energy Virginia is the utility. Summer humidity keeps heat pumps and air conditioning under long load, while nor'easters and the tail of tropical systems bring outage, flooding and surge questions, especially in low-lying areas near Lynnhaven and the inlets. Homeowners call about corroded service equipment, panel upgrades for heat-pump replacements, generator connections, pool and dock circuits, and outlets or equipment that stopped working after water got in.",
        ],
      },
      {
        heading: "Virginia licensing, permits and coastal preparation",
        body: [
          "Virginia licenses electrical contractors through the Department of Professional and Occupational Regulation, and Virginia Beach requires permits and inspections for panel, service and most circuit work, with Dominion Energy coordinating any service change. Flood-zone and wind requirements can affect where equipment may sit, so placement is worth settling before a quote is treated as final.",
          "Before calling, photograph the panel, meter and any rusted exterior equipment, and note whether water has ever reached outlets or the panel itself. Say what heating you have, whether a pool, hot tub or boat lift is involved, and what you would want running during an outage. If equipment has been wet, leave affected circuits off until they are inspected — saltwater corrosion keeps damaging connections long after things dry out.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why is my Virginia Beach outdoor panel or meter base rusting?",
        a: "Coastal salt air corrodes exterior electrical equipment faster than inland air does. Surface rust on an enclosure can be cosmetic, but corrosion at lugs, breakers or the meter base is a safety and reliability problem. An electrician can open and inspect the equipment and tell you whether repair or replacement is the right call.",
      },
      {
        q: "Can a Virginia Beach home run a heat pump, pool pump and EV charger together?",
        a: "Often yes, but the service size decides. Many older 100-amp services need a load calculation first, and load management sometimes avoids a full upgrade. List everything you plan to add so capacity is judged once, for the whole plan.",
      },
    ],
  },
  "NJ/jersey-city": {
    sections: [
      {
        heading: "Brownstones, high-rises and shared wiring in Jersey City",
        body: [
          "Jersey City packs several housing eras into a small footprint: brownstones and row houses in Downtown, Paulus Hook and Hamilton Park, two- and three-family homes in the Heights and Journal Square, converted industrial buildings, and waterfront high-rises along the Hudson. The older stock frequently has small panels, ungrounded outlets, circuits shared between floors or units, and layers of renovation wiring that nobody documented.",
          "PSE&G provides electric service. Dense living shapes the calls: separating circuits between rental units, adding grounded outlets and lighting in dark interiors, kitchen and laundry circuits, panel capacity for mini-split heat pumps, and troubleshooting that traces back to shared or mislabeled circuits. Flooding from heavy rain and coastal storms also reaches basements and ground-floor equipment in lower-lying parts of the city, which turns a routine visit into a water-damage inspection.",
        ],
      },
      {
        heading: "New Jersey licensing, permits and multi-unit realities",
        body: [
          "New Jersey licenses electrical contractors through the Board of Examiners of Electrical Contractors, and Jersey City requires permits and inspections for panel, service and most circuit work, coordinated with PSE&G when the service changes. In multi-family buildings, meter and panel ownership, common-area circuits and landlord-tenant responsibilities should be clear before work is scoped.",
          "Before calling, photograph every panel and meter you can access and note how many units the building holds and whether circuits cross between them. Mention any basement water history and what you want to add — mini-splits, in-unit laundry, a finished basement. In a condo or co-op, check building rules on work hours and approvals early so the electrician's visit is not wasted.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why do outlets in one Jersey City unit lose power when a breaker trips in another?",
        a: "Older multi-family buildings often have circuits that cross unit boundaries from decades of undocumented changes. An electrician can map the panels circuit by circuit and separate the wiring so each unit is supplied and controlled independently, which is safer and fairer for metering.",
      },
      {
        q: "Can a Jersey City brownstone support mini-split heat pumps?",
        a: "Usually, but capacity comes first. Brownstone services are often 100 amps or less, so a load calculation decides whether load management or a service upgrade is needed, and PSE&G coordination applies when the service itself changes.",
      },
    ],
  },
  "LA/baton-rouge": {
    sections: [
      {
        heading: "Heat, humidity, flooding and generator demand in Baton Rouge",
        body: [
          "Baton Rouge electrical work is dominated by Gulf Coast conditions: long hot humid summers, intense rain that floods streets and yards, and hurricane-season outages that can last days. Housing runs from historic homes in Spanish Town and Beauregard Town to ranch houses in Broadmoor and Sherwood Forest and newer subdivisions toward Prairieville and Central. Older homes often have small panels, ungrounded outlets and equipment that has survived more moisture than it should have.",
          "Entergy Louisiana serves the city. Air conditioning is the defining load, and after every major storm the same questions return: whole-home generators and transfer switches, surge protection, and whether flood-touched panels, outlets or AC disconnects are safe to keep using. Homeowners also call about panel upgrades for larger HVAC systems, pool equipment circuits, lighting, and troubleshooting in homes where humidity and corrosion have worked on connections for years.",
        ],
      },
      {
        heading: "Louisiana licensing, permits and storm-season decisions",
        body: [
          "Louisiana contractor licensing runs through the State Licensing Board for Contractors, and Baton Rouge permits and inspections apply to panel, service and most circuit work, with Entergy coordinating service changes. Generator installations need a proper transfer arrangement so power cannot backfeed utility lines — after a hurricane, that backfeed risk is exactly what endangers line crews restoring service.",
          "Before calling, photograph the panel and note your heating type, whether floodwater has ever entered the house or reached equipment, and what must stay powered in an outage — refrigeration, medical equipment, a sump pump, cooling for someone heat-sensitive. That priority list sizes a generator far better than square footage. If equipment got wet, say so and leave affected circuits off until inspected.",
        ],
      },
    ],
    faqs: [
      {
        q: "What size generator does a Baton Rouge home need for hurricane outages?",
        a: "It depends on the loads you choose to back up. Central air conditioning changes the answer more than anything else, so decide whether cooling is essential or whether refrigeration, lights and fans are enough. An electrician can run a load calculation and compare whole-home versus essential-circuit setups.",
      },
      {
        q: "Is my Baton Rouge panel safe after floodwater reached it?",
        a: "Do not assume so, even if it works. Floodwater leaves corrosion and contamination inside breakers and connections that can fail later. Keep affected circuits off, stay clear of wet equipment, and have an electrician inspect before relying on it again.",
      },
    ],
  },
  "WA/spokane": {
    sections: [
      {
        heading: "Cold winters, older neighborhoods and electric heat in Spokane",
        body: [
          "Spokane's housing tells its history: Craftsman and Victorian homes in Browne's Addition and the South Hill, mid-century ranches across the North Side and Spokane Valley, and newer subdivisions at the edges. Older homes frequently carry 100-amp or smaller services, knob-and-tube or cloth-insulated wiring remnants, and ungrounded outlets, while plenty of homes rely on electric furnaces, baseboard heat or heat pumps with auxiliary heat for Inland Northwest winters.",
          "Avista Utilities provides electric service. Winter is the stress test — heating loads running for months, space heaters in basements and additions, heat tape, and ice storms that bring down limbs and lines. Homeowners call about panel upgrades for heat-pump conversions, adding grounded outlets, garage and shop circuits, generator connections after ice-storm outages, and breakers that trip only on the coldest nights.",
        ],
      },
      {
        heading: "Washington licensing, permits and winter-load planning",
        body: [
          "Washington licenses electrical contractors through the Department of Labor and Industries, and Spokane requires permits and inspections for panel, service and most circuit work, coordinated with Avista when the service changes. If your home still has knob-and-tube wiring, say so early — insurers and electricians both treat it as a planning item, not a surprise to find mid-project.",
          "Before calling, photograph the panel and note your heating type and whether auxiliary heat or baseboards are involved. If breakers trip in cold snaps, write down what was running at the time; that pattern tells the electrician whether the issue is circuit overload, panel capacity or a failing breaker. Planning a heat pump, hot tub or EV charger? List them together so the service is judged once.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why do breakers trip during Spokane cold snaps?",
        a: "Cold weather stacks loads: furnace or auxiliary heat, space heaters, heat tape and block heaters running together on circuits sized for milder use. If trips cluster on the coldest nights, tell the electrician what was running — it usually points to overload rather than a bad breaker.",
      },
      {
        q: "Should knob-and-tube wiring in a Spokane home be replaced?",
        a: "It depends on its condition, whether it has been disturbed or covered with insulation, and what your insurer requires. An electrician can inspect accessible runs and explain phased replacement options, starting with the circuits that carry the heaviest loads.",
      },
    ],
  },
  "WA/tacoma": {
    sections: [
      {
        heading: "Historic homes, damp winters and Tacoma Power",
        body: [
          "Tacoma's older neighborhoods — Stadium District, North Slope, Old Town and the Hilltop — are full of early-1900s homes with small panels, knob-and-tube remnants and ungrounded outlets, while South Tacoma and the suburbs toward Puyallup hold ranch houses and newer subdivisions asking about EV charging and home offices. The damp Puget Sound climate works quietly on exterior equipment, crawlspace wiring and connections that were never sealed against moisture.",
          "Tacoma Power, part of Tacoma Public Utilities, is the city-owned electric utility. Winters are wet rather than bitter, so the recurring themes are moisture-damaged equipment, sump and drainage pumps, heat-pump conversions as homes move away from oil or baseboard heat, and storm outages when wind brings down trees. Homeowners call about panel upgrades, grounded outlets in older homes, lighting, garage circuits, and troubleshooting that often ends at a corroded connection.",
        ],
      },
      {
        heading: "Washington licensing, city permits and utility coordination",
        body: [
          "Washington licenses electrical contractors through the Department of Labor and Industries, and Tacoma requires permits and inspections for panel, service and most circuit work, with Tacoma Power coordinating service changes. Because the utility is city-owned, service work follows its own scheduling, which a local electrician should factor into any timeline they quote you.",
          "Before calling, photograph the panel and meter and note any crawlspace or basement moisture, known knob-and-tube wiring, and your heating type. Mention what you plan to add — a heat pump, EV charger, finished basement — in one list. If a pump or circuit fails when it rains, say exactly that; weather-linked failures point an electrician toward moisture entry rather than the device itself.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why do electrical problems in my Tacoma home show up when it rains?",
        a: "Moisture reaching exterior equipment, junction boxes or crawlspace wiring can cause trips, flicker or dead circuits that vanish in dry weather. Tell the electrician the pattern — which circuit, what weather — because it narrows the search considerably.",
      },
      {
        q: "Can an older Tacoma home support a heat pump and EV charger?",
        a: "Often, but service size decides. Many older services are 100 amps or less, so a load calculation comes first; load management sometimes avoids an upgrade, and Tacoma Power coordination is needed when an upgrade is the answer.",
      },
    ],
  },
  "IA/des-moines": {
    sections: [
      {
        heading: "Iowa winters, Sherman Hill Victorians and storm season in Des Moines",
        body: [
          "Des Moines housing ranges from Victorian and Craftsman homes in Sherman Hill and the Drake neighborhood to postwar ranches in Beaverdale and newer subdivisions toward Ankeny and Waukee. Older homes commonly have 100-amp services, fuse-era remnants, ungrounded outlets and circuits added piecemeal over decades, while newer areas ask about EV charging, finished basements and outdoor living circuits.",
          "MidAmerican Energy provides electric service. Iowa weather drives the workload in both directions: bitter winter cold loading furnaces, space heaters and heat tape, and spring and summer thunderstorms and tornadoes bringing outages, surge questions and generator interest. Basement moisture and sump pumps matter here too. Homeowners call about panel upgrades, separating circuits in converted homes, sump-pump backup power, lighting, and breakers that trip during cold snaps or storms.",
        ],
      },
      {
        heading: "Iowa licensing, permits and planning for both seasons",
        body: [
          "Iowa licenses electricians and electrical contractors through the Electrical Examining Board, and Des Moines requires permits and inspections for panel, service and most circuit work, coordinated with MidAmerican Energy for service changes. If a home was converted to multiple units, circuit ownership between units should be mapped before any larger work is quoted.",
          "Before calling, photograph the panel and note your heating type, whether a sump pump protects the basement, and what you would need powered during an outage. If trips happen in extreme cold, record what was running. Planning a generator, EV charger or basement finish? Bring the whole list to one conversation so panel capacity is judged for the full plan rather than project by project.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I keep my Des Moines sump pump running during an outage?",
        a: "Options range from a battery backup pump to a generator connection sized for the pump and other essentials. The right choice depends on how fast water rises in your pit and how long outages last. An electrician can assess the circuit and explain both routes.",
      },
      {
        q: "Why do breakers trip more during Des Moines cold snaps?",
        a: "Winter stacks furnace blowers, space heaters, heat tape and block heaters onto circuits that coast the rest of the year. Trips that cluster in extreme cold usually signal overload, and noting what was running helps the electrician size the fix.",
      },
    ],
  },
  "NC/greensboro": {
    sections: [
      {
        heading: "Heat pumps, ice storms and older neighborhoods in Greensboro",
        body: [
          "Greensboro's housing runs from historic homes in Fisher Park and College Hill to brick ranches in Irving Park and newer subdivisions toward Summerfield and High Point. Older homes often carry small panels, ungrounded outlets and wiring layered through decades of remodels, and heat pumps are the dominant heating choice across the city, which makes auxiliary heat a central electrical load every winter.",
          "Duke Energy serves the city. Piedmont weather brings humid summers that load air conditioning, winter ice storms that snap limbs and lines, and thunderstorm season surge questions. Homeowners call about panel upgrades for heat-pump replacements, generator connections after ice-storm outages, adding grounded outlets and kitchen circuits, lighting, and troubleshooting in homes where additions were wired onto already-full panels.",
        ],
      },
      {
        heading: "North Carolina licensing, permits and auxiliary-heat reality",
        body: [
          "North Carolina licenses electrical contractors through the State Board of Examiners of Electrical Contractors, and Greensboro requires permits and inspections for panel, service and most circuit work, with Duke Energy coordinating service changes. When a heat pump is replaced, the auxiliary heat size can change the electrical requirement, so HVAC and electrical planning should happen together, not sequentially.",
          "Before calling, photograph the panel and note your heating type and the age of the heat pump, plus anything you plan to add. If breakers trip on cold mornings, say so — auxiliary heat engaging is the usual suspect and it changes what the electrician checks first. For generator planning, list what truly needs backup; heat-pump heating is a large load that reshapes sizing.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why does my Greensboro heat pump trip breakers on cold mornings?",
        a: "When auxiliary electric heat engages in cold weather, current draw jumps sharply. If the circuit or panel capacity is marginal, trips follow. An electrician can check circuit sizing and panel load rather than simply fitting a larger breaker, which would be unsafe.",
      },
      {
        q: "Is a generator worth it for Greensboro ice storms?",
        a: "Many homeowners decide yes after a multi-day outage. The key decisions are which loads to back up — heat-pump heating is expensive to run on a generator — and installing a proper transfer switch or interlock so power cannot backfeed utility lines.",
      },
    ],
  },
  "VA/norfolk": {
    sections: [
      {
        heading: "Tidal flooding, historic districts and naval-city housing in Norfolk",
        body: [
          "Norfolk is a low-lying port city where water is part of the electrical conversation: tidal flooding in Larchmont, Colonial Place and Ocean View, historic homes in Ghent with century-old wiring, and a large rental and military-connected housing stock that turns over often. Older homes frequently have small panels, ungrounded outlets and exterior equipment that salt air and repeated wetting have corroded.",
          "Dominion Energy Virginia is the utility. Hot humid summers load heat pumps and air conditioning, while coastal storms and even routine high tides can put water into streets, yards and ground-floor spaces. Homeowners and landlords call about flood-touched equipment, panel upgrades, separating circuits in converted homes, generator connections, and pre-purchase or pre-rental electrical checks where old wiring and water history both need honest answers.",
        ],
      },
      {
        heading: "Virginia licensing, permits and water-history honesty",
        body: [
          "Virginia licenses electrical contractors through the Department of Professional and Occupational Regulation, and Norfolk requires permits and inspections for panel, service and most circuit work, coordinated with Dominion Energy for service changes. Floodplain rules can govern equipment elevation and placement, which matters when a panel or meter base is being replaced in a flood-prone neighborhood.",
          "Before calling, photograph the panel, meter and any corroded exterior equipment, and be specific about water: how high it has reached, how often, and whether it touched outlets or equipment. Note whether the home is rented or split into units. If equipment has been wet, leave affected circuits off until inspected — in Norfolk's salt air, corrosion after wetting progresses faster than homeowners expect.",
        ],
      },
    ],
    faqs: [
      {
        q: "My Norfolk street floods at high tide — is my electrical equipment at risk?",
        a: "If water reaches outlets, junction boxes, the panel or exterior equipment, yes. Even repeated shallow wetting corrodes connections. An electrician can assess equipment height and condition and explain options, which may include raising or relocating equipment under permit.",
      },
      {
        q: "What should landlords check electrically in an older Norfolk rental?",
        a: "Panel condition and capacity, grounded outlets, GFCI protection in wet areas, working smoke and carbon-monoxide alarms, and any sign of water damage to equipment. A documented inspection protects tenants and gives you a prioritized repair list instead of surprises between tenancies.",
      },
    ],
  },
  "FL/saint-petersburg": {
    sections: [
      {
        heading: "Hurricane season, older bungalows and surge questions in Saint Petersburg",
        body: [
          "Saint Petersburg mixes historic bungalows in Kenwood and Old Northeast, mid-century ranch houses across the peninsula, and waterfront homes and condos along Tampa Bay and the Gulf beaches. Older homes often have small panels, ungrounded outlets and exterior equipment weathered by salt air, while storm surge and flooding threaten ground-floor equipment in the lowest neighborhoods.",
          "Duke Energy Florida provides electric service. The defining loads are air conditioning through a long hot season and everything hurricane season raises: whole-home generators, transfer switches, surge protection, and whether equipment that took on water is safe to reuse. Homeowners also call about panel upgrades for larger AC systems and pool equipment, EV charging, lighting, and troubleshooting in homes where corrosion has quietly worked on connections for years.",
        ],
      },
      {
        heading: "Florida licensing, permits and storm preparation",
        body: [
          "Florida licenses electrical contractors through the Electrical Contractors Licensing Board under the Department of Business and Professional Regulation, and Saint Petersburg requires permits and inspections for panel, service and most circuit work, coordinated with Duke Energy Florida for service changes. Flood-zone and wind requirements can affect equipment placement and anchoring, especially for generators and exterior panels.",
          "Before calling, photograph the panel and exterior equipment and note any water intrusion history, pool equipment, and what must stay powered in an outage — cooling for someone heat-sensitive changes generator sizing more than any other single load. If storm water reached equipment, leave affected circuits off until inspected, however well things seem to work afterward.",
        ],
      },
    ],
    faqs: [
      {
        q: "What size generator does a Saint Petersburg home need?",
        a: "It depends on whether central air conditioning is on the backup list, because cooling is the largest load in most Florida homes. An electrician can run a load calculation and compare whole-home coverage with an essential-circuits setup before you buy equipment.",
      },
      {
        q: "Is surge protection worth it in Saint Petersburg?",
        a: "Given lightning and storm exposure, many homeowners consider it. A panel-mounted device guards against surges arriving on the service, and point-of-use protection adds a layer for sensitive electronics. Grounding and panel space decide how well any device performs.",
      },
    ],
  },
  "NV/reno": {
    sections: [
      {
        heading: "High-desert cold, older homes and growth in Reno",
        body: [
          "Reno sits in a high-desert valley where winter nights drop well below freezing and summer afternoons run hot and dry, so heating and cooling both matter. Housing runs from historic homes near downtown and the Old Southwest to ranch houses in Sparks-adjacent neighborhoods and fast-growing subdivisions in the south and Spanish Springs. Older homes often have small panels and ungrounded outlets, while newer areas stack EV chargers, hot tubs and home offices onto their services.",
          "NV Energy provides electric service. Winter loads include furnace blowers, heat-pump auxiliary heat and space heaters in additions, and wind events periodically bring outages that renew generator interest. Homeowners call about panel upgrades for heat-pump conversions and EV charging, adding grounded outlets, garage and workshop circuits, lighting, and troubleshooting in homes where additions were wired onto panels that were already full.",
        ],
      },
      {
        heading: "Nevada licensing, permits and planning around growth",
        body: [
          "Nevada licenses electrical contractors through the State Contractors Board, and Reno requires permits and inspections for panel, service and most circuit work, coordinated with NV Energy when the service changes. If you are adding a casita, ADU or large workshop, service capacity and metering questions should be settled before design goes far, because they shape cost more than fixtures do.",
          "Before calling, photograph the panel and note your heating type, any planned EV charger, hot tub or addition, and whether breakers trip in winter cold. Bring the full list of planned loads to one conversation. In a fast-growing area, scheduling matters too — asking early about permit and utility timelines keeps a project from stalling after equipment is bought.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can my Reno home support an EV charger and a hot tub?",
        a: "Often, but the service size and existing loads decide. A load calculation comes first; load management sometimes avoids a service upgrade, and NV Energy coordination applies when an upgrade is needed.",
      },
      {
        q: "Why do breakers trip during Reno cold snaps?",
        a: "Cold nights stack furnace or auxiliary heat, space heaters and heat tape onto circuits that coast in mild weather. Note what was running when trips happen — that pattern helps an electrician distinguish overload from a failing breaker.",
      },
    ],
  },
  "WI/madison": {
    sections: [
      {
        heading: "Isthmus housing, lake-effect winters and Madison Gas and Electric",
        body: [
          "Madison's housing reflects a university and state-capital city: historic homes on the isthmus and in Tenney-Lapham and Marquette, postwar ranches on the west and east sides, and newer subdivisions toward Verona and Sun Prairie. Older homes frequently have small panels, knob-and-tube remnants, ungrounded outlets and circuits shared in homes converted to student or multi-unit rentals.",
          "Madison Gas and Electric serves the city itself. Winters are long and cold, loading furnace blowers, space heaters in finished basements and rental units, heat tape and block heaters, while summer thunderstorms bring surge and outage questions. Homeowners and landlords call about panel upgrades, separating circuits between units, adding grounded outlets, garage circuits for EV charging, and breakers that trip only during deep cold.",
        ],
      },
      {
        heading: "Wisconsin licensing, city permits and rental realities",
        body: [
          "Wisconsin credentials electrical contractors through the Department of Safety and Professional Services, and Madison requires permits and inspections for panel, service and most circuit work, coordinated with Madison Gas and Electric for service changes. In converted or rental homes, who owns which panel and which circuits cross between units should be mapped before larger work is quoted.",
          "Before calling, photograph the panel and meter area and note whether the building is a single home or split into units. List planned additions together — EV charging in a detached garage, a finished basement, central AC — so capacity is judged once. If trips cluster in cold weather, record what was running; winter-load patterns are exactly what an electrician needs to size the fix.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does my Madison rental conversion need separate panels per unit?",
        a: "Not always, but each unit's loads should be clearly separated and safely supplied. Converted homes often share circuits in ways that no longer make sense. An electrician can map the panels and explain whether separation or a service upgrade is the right step.",
      },
      {
        q: "Can an older Madison home support EV charging in a detached garage?",
        a: "Usually, but service size and the run to the garage decide cost. Many older services are 100 amps or less, so a load calculation comes first, and trenching or overhead routing to a detached garage is part of the plan.",
      },
    ],
  },
  "TN/chattanooga": {
    sections: [
      {
        heading: "River, ridges and EPB's fiber city",
        body: [
          "Chattanooga's neighborhoods climb from the Tennessee River up Missionary Ridge and Signal Mountain, and the housing follows the terrain: Victorian streets in St. Elmo below Lookout Mountain, early suburbs in Highland Park and Brainerd, and newer subdivisions spreading toward Ooltewah, Hixson and Apison. In the older districts, small service panels, two-prong outlets and wiring added room by room over decades are common findings.",
          "Electric service comes from EPB, the municipally owned utility whose fiber network also made Chattanooga a work-from-home city. That combination shapes demand: dedicated circuits and surge protection for home offices, panel capacity for heat pumps and EV chargers, and backup-power questions when summer thunderstorms roll down the valley. Humid air and crawlspace moisture add their own slow damage to connections and equipment.",
        ],
      },
      {
        heading: "Permits, Tennessee licensing and ridge-lot practicalities",
        body: [
          "Electrical licensing in Tennessee is handled through the Department of Commerce and Insurance, while Chattanooga issues permits and inspections for service, panel and most circuit work; EPB coordinates anything touching the service itself. Steep ridge lots can complicate where a generator, meter base or new service line can physically go, so placement deserves a site look before numbers are promised.",
          "When you call, have a photo of the panel ready and mention crawlspace dampness, any home-office equipment that cannot lose power, and planned additions such as a workshop or finished basement. If lights dim when the heat pump starts, note the time of day and what else was running — voltage sag under load points to a different fix than a tripping breaker does.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why do my Chattanooga lights dim when the heat pump starts?",
        a: "A brief dip can be normal motor inrush, but noticeable or worsening dimming suggests voltage drop from a loose connection, an undersized service or a failing component. An electrician can measure voltage under load and find whether the cause sits in the panel, the service or the equipment itself.",
      },
      {
        q: "What backup power makes sense for a Chattanooga home office?",
        a: "For short outages a quality UPS keeps a computer and EPB fiber equipment alive; for storm-length outages a generator with a transfer switch covers refrigeration and heating or cooling essentials too. Decide what truly must stay on, then size the setup to that list.",
      },
    ],
  },
};
