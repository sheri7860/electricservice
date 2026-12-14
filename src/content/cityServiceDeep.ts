import type { Faq } from "./types";

/**
 * Deep local content for indexable city x service money pages (batch 3, 2026-12-14).
 * Keyed "ST/city/service-slug". Rendered by CityServiceView when present: extra
 * sections after "What's different", plus FAQs appended to the page FAQ list.
 * Real local material only — housing era, utility, permit jurisdiction and the
 * questions homeowners actually search. Never swap city names between entries.
 */
export type CityServiceDeep = {
  sections: { heading: string; body: string[] }[];
  faqs: Faq[];
};

export const cityServiceDeep: Record<string, CityServiceDeep> = {
  "NY/new-york/panel-upgrade": {
    sections: [
      {
        heading: "100 to 200 amps in a New York apartment is rarely just your panel",
        body: [
          "Homeowners searching for a 100-to-200-amp upgrade in New York usually discover the apartment is only half the question. In a prewar co-op or walk-up, your panel is fed by a building riser shared with neighbours, so adding an induction range, a mini-split heat pump or in-unit laundry depends on whether that riser and the building service have capacity to spare. A licensed master electrician will want to see the existing feeder size and panel label first, and in many buildings the managing agent or building engineer has to approve any added load before work is even priced.",
          "Brownstone and townhouse owners in Brooklyn, Harlem or Astoria face a different version of the same job. With your own service entrance, the limit is more often an old fuse panel, a small breaker box with no spare spaces, or cloth-insulated and BX wiring from earlier renovations. There, a straightforward panel replacement may be possible without touching the building systems that make apartment work slow. Either way, ask which situation you are in before comparing quotes, because the two jobs have almost nothing in common.",
        ],
      },
      {
        heading: "Permits, boards and Con Edison: what moves the price here",
        body: [
          "Electrical work in the five boroughs is filed with the Department of Buildings by a licensed master electrician, and co-op and condo boards commonly add an alteration agreement, certificates of insurance and approved plans on top of the city filing. Those steps, plus restricted work hours and freight-elevator bookings, are a large part of why a New York panel job costs more than the same hardware swap in a suburb. If the service itself changes, Con Edison coordinates the utility side, and that scheduling can set the timeline more than the electrician does.",
          "Before you call, photograph the panel with the door open, note the main breaker or fuse rating, and list what you want to add: window or through-wall air conditioners are the classic summer overload in older apartments, where a handful of 15-amp circuits were never meant for three cooling units at once. That list lets the electrician run a load calculation instead of guessing, and tells you early whether you need a bigger panel, a feeder upgrade, or simply dedicated circuits for the largest loads.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I upgrade my co-op apartment panel to 200 amps on my own?",
        a: "Usually not on your own. The board and managing agent normally have to approve added load, the building riser may limit what your unit can draw, and the work must be filed with the Department of Buildings by a licensed master electrician. Start by asking management what capacity your line has and what their alteration process requires.",
      },
      {
        q: "My New York panel still has fuses. Does it have to be replaced?",
        a: "Fuses themselves are not automatically dangerous if they are the correct size, but a fuse panel usually means very few circuits, no room for modern loads and a history of over-fusing by past occupants. Insurers and buyers also flag them. An electrician can tell you whether a panel replacement alone solves it or whether the feeder needs work too.",
      },
    ],
  },
  "TX/dallas/panel-upgrade": {
    sections: [
      {
        heading: "Why Dallas ranch homes run out of panel",
        body: [
          "A large share of panel calls in Dallas come from 1950s and 1960s ranch homes in areas such as Lake Highlands, Oak Cliff and Casa View, built with 100-amp services and panels that are now completely full. The trigger is rarely the panel itself: it is a bigger air-conditioning system, a pool pump and heater, a workshop, or an EV charger arriving on top of a house that already runs hard through a North Texas summer. When every breaker space is taken and tandem breakers have been squeezed in, there is nowhere safe left to add a circuit.",
          "Age brings a second issue. Some Dallas homes of that era still have Federal Pacific equipment, and homes built in the late 1960s and early 1970s may have aluminum branch wiring, which needs approved connections at outlets and switches. Neither automatically means a full rewire, but both change what a responsible panel quote includes. If a home inspector or insurer has already flagged the panel brand, mention it when you call so the electrician arrives expecting replacement rather than a repair.",
        ],
      },
      {
        heading: "Oncor, permits and the parts of the quote to compare",
        body: [
          "Inside city limits the permit comes from the City of Dallas Development Services department; in suburbs such as Richardson, Garland or Plano, that city's building department issues it, and Texas electricians are licensed through TDLR. Oncor owns the meter and service drop for most of the area, so a true service upgrade includes a disconnect and reconnect scheduled around the utility, plus a meter base and mast that meet current requirements. Storm damage to a mast or weatherhead, common after spring hail and wind, is usually the homeowner's side to repair before Oncor reconnects.",
          "Quotes differ mainly on scope, so compare line by line: panel size and number of spaces, whether the meter base and service conductors are replaced, grounding and bonding brought up to current code, arc-fault and ground-fault breakers where required, and who pulls the permit and meets the inspector. A load calculation should justify the new size. Going from 100 to 200 amps suits many Dallas homes adding cooling, pool equipment and charging, but the calculation, not the sales pitch, should make that call.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long will my Dallas home be without power during a panel upgrade?",
        a: "For a typical overhead service, plan on most of one working day: Oncor disconnects, the electrician replaces the panel and service equipment, the city inspects, and the utility reconnects. Underground services, meter relocations or failed inspections can stretch that, so ask how the schedule is sequenced before you commit.",
      },
      {
        q: "Do I need 200 amps, or can my 100-amp Dallas panel stay?",
        a: "It depends on the load calculation. A gas-heated home with modest air conditioning may be fine at 100 amps with a modern panel, while electric heat, a pool and an EV charger usually push past it. Ask to see the calculation rather than accepting a size on faith.",
      },
    ],
  },
  "MA/boston/panel-upgrade": {
    sections: [
      {
        heading: "Triple-deckers make Boston panel work a building decision",
        body: [
          "In Dorchester, Jamaica Plain and Roslindale, the classic Boston panel job sits in a triple-decker basement: three small panels, a shared meter bank and one service drop for the whole building. Upgrading your unit for a heat pump or induction range therefore starts with the building's total capacity, not just your breaker box. Condo associations may need to approve work in common areas, and coordinating access to the basement and meter bank with other owners is part of the job, not an afterthought.",
          "Older single-family homes in West Roxbury or Charlestown bring a different constraint: knob-and-tube wiring with no ground conductor, sometimes buried under attic insulation. A new panel does not fix that wiring, and insulation work often has to wait until active knob-and-tube is assessed. If you are buying, ask the inspector specifically where knob-and-tube remains, because insurers may ask the same question and price the answer into your policy.",
        ],
      },
      {
        heading: "Heat pumps, Mass Save and Eversource coordination",
        body: [
          "Massachusetts has pushed heat pumps hard, and Boston homeowners feel that as an electrical question first. A cold-climate heat pump with electric backup heat can draw heavily on the coldest nights, exactly when the rest of the house is also working, so an older 60- or 100-amp service frequently cannot spare the capacity. Many projects therefore begin with a service upgrade and new panel, scheduled around Eversource, which owns the meter and service drop and must disconnect and reconnect for the changeover.",
          "Mass Save has offered heat-pump incentives, but amounts and eligibility change, and the electrical work may or may not qualify alongside the heating equipment. Check the current offering before signing, and get the electrician to separate panel, permit and utility-coordination costs in the quote. Permits inside the city come from Boston Inspectional Services, the work requires a Massachusetts-licensed electrician, and condo buildings often add rules on work hours and insurance certificates.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can one unit in a Boston triple-decker upgrade its panel alone?",
        a: "Sometimes, but only if the building service and meter bank can carry the added load and the condo association agrees. An electrician should inspect the basement service equipment and run a load calculation for your unit before promising. In many older buildings the honest answer is a shared service upgrade first.",
      },
      {
        q: "Will a new panel let me add a heat pump and an EV charger in Boston?",
        a: "Often yes, if the service is sized for both together rather than one at a time. Backup electric heat is the load people underestimate. Ask for a calculation that includes the heat pump at full output, the charger as a continuous load, and your existing range, dryer and air conditioning.",
      },
    ],
  },
  "WA/seattle/panel-upgrade": {
    sections: [
      {
        heading: "Craftsman wiring meets electrification in Seattle",
        body: [
          "Panel upgrades in Seattle are usually electrification projects in disguise. A Ballard or Wallingford craftsman switching from an oil or gas furnace to a heat pump, adding an induction range and plugging in an EV quickly asks more of a 100-amp service than it was built to give. At the same time, many of these homes still have knob-and-tube wiring in walls and attics, which was designed to shed heat into open air and should be assessed before insulation is packed around it. The panel, the wiring and the insulation plan belong in one conversation.",
          "That combination is why a load calculation matters more here than a rule of thumb. Some homes genuinely need a 200-amp service; others can keep their service with a modern panel, a smaller charger setting or load management that pauses charging when the heat pump and range run together. An electrician who offers only the biggest option without showing the numbers has not finished the assessment.",
        ],
      },
      {
        heading: "SDCI permits, Seattle City Light and what to ask",
        body: [
          "Inside the city, permits come from the Seattle Department of Construction and Inspections, and Seattle City Light handles the meter and service side, so the disconnect and reconnect are scheduled with the utility. Outside city limits, most of Washington is permitted through the state Department of Labor and Industries, and the serving utility changes with the address. Incentive programs for heat pumps and electrical upgrades change over time, so check what Seattle City Light and state programs currently offer before you sign, including whether panel work itself qualifies.",
          "When comparing quotes, ask whether the meter base and service conductors are included, how grounding will be brought up to current code, whether arc-fault protection is included for existing circuits, and who coordinates the utility appointment and inspection. Photograph your panel label and main breaker before calling, and list the loads you plan to add over the next few years, not just this winter. Sizing once for the heat pump, charger and range you actually intend to own is cheaper than opening the panel twice.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a 200-amp panel for a heat pump in Seattle?",
        a: "Not always. It depends on the heat pump size, whether it has electric backup heat, and what else runs on electricity. A load calculation using your actual appliances, or a year of meter data, shows whether 100 amps can work with load management or whether a service upgrade is the safer path.",
      },
      {
        q: "Should knob-and-tube wiring be replaced at the same time as the panel?",
        a: "Active knob-and-tube should at least be assessed, especially before attic or wall insulation is added, and some insurers ask about it directly. Replacing it can be phased room by room, but doing the worst runs while the panel is open usually saves repeat visits and wall openings.",
      },
    ],
  },
  "CA/san-jose/panel-upgrade": {
    sections: [
      {
        heading: "Eichlers, ranch homes and panels from another era",
        body: [
          "San Jose panel work often starts in a 1950s or 1960s ranch home in Willow Glen, Cambrian or Almaden, or in an Eichler whose original service was sized for a much smaller electrical life. Add a heat pump replacing a gas furnace, an induction range, a home office and an EV in the garage, and a 100-amp panel with no spare spaces becomes the bottleneck for the whole house. Some homes of that vintage still have Zinsco or Federal Pacific equipment, brands electricians commonly recommend replacing because of their failure history and because insurers and buyers flag them.",
          "Solar changes the calculation too. Rooftop panels connect through the main panel, and its bus rating limits how much solar and battery storage can be added without a panel change or a main-breaker adjustment. If you are planning solar, storage or an accessory dwelling unit in the backyard, say so before the panel is sized. A panel chosen only for today's loads can become the reason the next project needs another upgrade.",
        ],
      },
      {
        heading: "PG&E, city permits and California licensing",
        body: [
          "PG&E owns the meter and service drop, so a service upgrade includes utility coordination for the disconnect and reconnect, and the timeline often depends on that appointment. Permits inside San Jose come from the city's building division; nearby cities such as Santa Clara, Campbell and Milpitas run their own departments, so the exact address decides where the permit is pulled. California electrical contractors hold a C-10 license, and asking for that license number is a basic check before any panel work begins.",
          "Compare quotes on scope rather than headline price: panel size and spaces, meter base and service conductors, grounding and bonding, required arc-fault and ground-fault breakers, permit and inspection handling, and whether load management was considered as an alternative to a full service change. A load calculation should show why the proposed size fits your heat pump, charger and future plans. Photograph the panel label and main breaker before calling; that one photo answers half the first questions.",
        ],
      },
    ],
    faqs: [
      {
        q: "My San Jose panel is a Zinsco. Can I just replace a few breakers?",
        a: "Electricians generally recommend replacing the whole panel rather than fitting new breakers into Zinsco or Federal Pacific equipment, because the concern is the design's history of failing to trip and overheating at connections. Insurers and home buyers also treat these panels as a flag, so replacement usually settles the question for good.",
      },
      {
        q: "Can load management help me avoid a service upgrade in San Jose?",
        a: "Sometimes. A listed load-management device can pause or reduce EV charging when the heat pump and other large loads run, which may let a 100-amp service pass the load calculation. It is not right for every home, and the permit still has to reflect it, so ask the electrician to price both paths.",
      },
    ],
  },
  "NC/charlotte/panel-upgrade": {
    sections: [
      {
        heading: "Mid-century Charlotte homes and the Federal Pacific question",
        body: [
          "In Plaza Midwood, Myers Park and other mid-century Charlotte neighbourhoods, ranch homes commonly run on 100- or 150-amp panels that were adequate before heat pumps, EV chargers and finished bonus rooms arrived. A recurring discovery is Federal Pacific equipment with Stab-Lok breakers, which home inspectors flag and many insurers ask about directly. If your panel carries that name, mention it when you call: the conversation becomes replacement planning rather than repair, and the quote should reflect a full panel change with modern breakers.",
          "Newer subdivisions around Ballantyne and the county's edges present the opposite problem: a 200-amp service with a panel that is simply full, every space taken by the builder's circuits plus a pool, workshop or generator inlet added later. There the answer may be a larger panel or a subpanel rather than a service upgrade. Counting empty spaces is not the same as having capacity, though; only a load calculation shows whether the service itself can carry another large load.",
        ],
      },
      {
        heading: "Duke Energy, county permits and winter heat-pump load",
        body: [
          "Duke Energy handles the meter and service side, so a service change is scheduled around its disconnect and reconnect. Permits for Charlotte and the rest of Mecklenburg County are issued by Mecklenburg County Code Enforcement, which also handles inspections; addresses just across the county line in Cabarrus, Union or Gaston follow those counties instead. North Carolina licenses electrical contractors at the state level, so ask for the license and confirm who pulls the permit before work starts.",
          "Charlotte's electrical peak is easy to underestimate. A heat pump's auxiliary heat strips switch on during the coldest nights, at the same time water heating, cooking and EV charging may be running, so a panel sized on a mild-weather guess can trip breakers in January. Ask for the calculation to include auxiliary heat at full draw. Then compare quotes on panel spaces, meter base, grounding, required protective breakers, permit handling and utility coordination, not just the bottom line.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know if my Charlotte panel is Federal Pacific?",
        a: "Open the panel door and read the label; Federal Pacific panels are usually marked with the brand and Stab-Lok on the breakers. Do not remove the inner cover yourself. Photograph the label and breaker faces and send that to the electrician, who can confirm what you have.",
      },
      {
        q: "Will upgrading to 200 amps stop my breakers tripping in winter?",
        a: "Only if the tripping is caused by an overloaded service or panel. A single circuit tripping points to that circuit's load or a fault, which a bigger panel will not cure. An electrician should identify which breakers trip and why before recommending a size.",
      },
    ],
  },
  "IL/chicago/ev-charger-installation": {
    sections: [
      {
        heading: "Detached garages, alleys and Chicago's conduit code",
        body: [
          "Chicago EV charging rarely starts next to the panel. In bungalow and two-flat neighbourhoods from Beverly to Rogers Park, the garage usually sits at the back of the lot on the alley, while the panel is in the basement at the front. That means a long circuit run through the basement, across the yard or both, and Chicago's own electrical code requires most new wiring to run in metal conduit rather than the plastic-sheathed cable common in the suburbs. The route the electrician proposes, and how much trenching or conduit it involves, explains most of the difference between quotes.",
          "Two-flat owners face an ownership question as well: which unit's service feeds the charger, how the electricity is metered, and whether a separate meter or a house panel makes sense. Basement panels in flood-prone areas add one more consideration, since equipment mounted low can be reached by water. Sorting these questions before buying a charger avoids the common outcome of a unit that cannot be installed where the car actually parks.",
        ],
      },
      {
        heading: "Load calculations, ComEd and winter charging",
        body: [
          "A Level 2 charger is a continuous load, so its circuit is sized above the charger's draw: a 32-amp charger normally sits on a 40-amp breaker, a 40-amp charger on a 50-amp breaker. Whether an older 60- or 100-amp basement service can carry that alongside central air, laundry and a second unit is a load-calculation question, not a guess from counting empty slots. If capacity is short, the options are a smaller charger setting, load management, or a service upgrade, in roughly that order of cost.",
          "Permits inside the city come from the Chicago Department of Buildings, the work must meet the Chicago Electrical Code, and ComEd handles the meter and service drop if the service changes. Suburban addresses follow their own adopted codes and permit offices. Cold winters also reduce EV range, so many Chicago drivers charge more often in January than in July; sizing the charger for your real weekly miles, with winter in mind, beats buying the fastest unit the panel cannot support.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I install an EV charger in a detached Chicago garage?",
        a: "Yes, and it is one of the most common installs in the city, but expect conduit work and possibly trenching between the house and garage. The electrician should walk the route with you, confirm the garage structure can support the equipment, and include the full run in the quote rather than pricing only the charger connection.",
      },
      {
        q: "My Chicago two-flat has two small services. Which one feeds the charger?",
        a: "Whichever unit's service has capacity after a load calculation, or a separate house meter if neither does. Decide metering and cost-sharing with the other owner before installation, especially in a condo, and make sure the permit reflects the arrangement.",
      },
    ],
  },
  "GA/atlanta/ev-charger-installation": {
    sections: [
      {
        heading: "Ranch homes, carports and where the car actually parks",
        body: [
          "Atlanta EV installs often involve a mid-century ranch in East Atlanta, West End or Decatur whose 100- or 150-amp panel was sized before central air was universal, let alone overnight charging. The car may park in a carport, a detached garage or a driveway well away from the panel, so the circuit route through attic, basement or underground decides much of the cost. Finished basements and garage or ADU conversions compete for the same capacity, which is why the charger question and the renovation question should be answered together.",
          "Summer sets the load test. Air conditioning running through a humid Atlanta evening, plus cooking, laundry and a charger drawing for hours, is the combination a load calculation has to survive. A panel that looks fine in spring can be short in August. If capacity is tight, a charger set to a lower current, or load management that eases charging while the AC runs, often covers daily driving without a service upgrade.",
        ],
      },
      {
        heading: "Georgia Power, EMCs and picking the right permit office",
        body: [
          "Most of the metro is served by Georgia Power, but some neighbourhoods belong to an electric membership corporation with its own rates, scheduling and any EV programs, so check the name on your bill before assuming which utility rules apply. Rate plans and rebates for home charging change over time; look at the current offering, including any off-peak charging rates, before buying equipment, since some programs require specific charger models or enrolment before installation.",
          "Permit jurisdiction follows the exact address: the City of Atlanta inside city limits, but Decatur, Brookhaven, Sandy Springs, East Point or unincorporated Fulton and DeKalb County each run their own building departments. Georgia licenses electrical contractors at the state level. Before calling, photograph the panel label and main breaker, measure roughly how far the parking spot is from the panel, and note whether the route crosses finished rooms. Those three details make the first quote far more accurate.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will a 100-amp panel run a Level 2 charger in Atlanta?",
        a: "Sometimes, with a smaller charger setting or load management, and sometimes not once summer air conditioning is counted honestly. A load calculation decides. Many Atlanta drivers find overnight charging at a modest rate covers daily miles, so the fastest charger is not always the right target.",
      },
      {
        q: "Do I need a permit for a home EV charger in the Atlanta area?",
        a: "In most jurisdictions, yes: a new 240-volt circuit requires an electrical permit and inspection, issued by whichever city or county your address sits in. The electrician normally pulls it. Skipping the permit can complicate insurance, rebates and a future home sale.",
      },
    ],
  },
  "CA/san-diego/ev-charger-installation": {
    sections: [
      {
        heading: "Solar on the roof, charger in the garage",
        body: [
          "San Diego homeowners often add EV charging to a house that already has rooftop solar, and the panel has to accommodate both. Solar connects through the main panel, whose bus rating limits total backfeed, so an older 100-amp panel in Clairemont, North Park or Allied Gardens may need a panel change, a main-breaker adjustment or load management before a 40- or 50-amp charger circuit fits. Looking at the whole system at once, rather than bolting the charger onto whatever space remains, avoids paying twice.",
          "Climate splits the county's charging patterns. Coastal homes run modest air conditioning, while inland areas such as Mira Mesa, Rancho Penasquitos and East County lean on AC through hot afternoons and evenings. That evening overlap, cooling plus cooking plus charging, is what the load calculation must handle. Scheduling charging later at night, when cooling demand falls, can also matter for both capacity and the time-of-use rates SDG&E customers are billed on.",
        ],
      },
      {
        heading: "SDG&E rates, permits and charger placement",
        body: [
          "SDG&E serves most of the county and its time-of-use pricing makes when you charge nearly as important as how fast. EV rate plans and any charger rebates change over time and may require approved equipment or enrolment, so check the current terms before buying a charger. A networked charger that can schedule off-peak charging is often worth more here than a slightly faster unit that charges at peak prices.",
          "Permits inside the city come from San Diego's Development Services Department; other county cities and unincorporated areas issue their own, and California electrical contractors hold a C-10 license. Panels are frequently mounted outdoors on stucco walls, so the circuit route may run along exterior walls in conduit rather than through the attic. Photograph the panel label, note where the car parks relative to it, and tell the electrician about existing solar or battery storage so the design accounts for all of it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I add an EV charger if I already have solar in San Diego?",
        a: "Usually yes, but the panel's bus rating and total backfeed from solar limit what can be added, so the electrician has to calculate both together. Options include a panel upgrade, a main-breaker change or load management. Bring your solar system's size and inverter details to the assessment.",
      },
      {
        q: "What size charger do I actually need for San Diego driving?",
        a: "For most daily commutes, a 32-amp Level 2 charger refills overnight with hours to spare, and it is easier on an older panel than a 48-amp unit. Size from your weekly miles and how long the car sits at home, not from the fastest number on the box.",
      },
    ],
  },
  "NV/las-vegas/ev-charger-installation": {
    sections: [
      {
        heading: "Charging in a Las Vegas garage means designing for heat",
        body: [
          "A Las Vegas garage in summer is a harsh place for electronics. Equipment ratings, wire sizing and ventilation matter because some chargers reduce output when they get hot, and a unit mounted on a sun-baked wall works harder than one on a shaded interior wall. Placement inside the garage, away from direct afternoon sun through the door, is a practical decision your electrician should discuss rather than defaulting to the shortest cable run.",
          "The house load peaks at the same time. Air conditioning, pool pumps and garage refrigerators draw heavily through summer afternoons, and many tract homes in Summerlin, Spring Valley and the southwest valley were built with builder-grade panels that have limited spare capacity. Rooftop solar is common too, which adds a backfeed limit to the same panel. A load calculation that includes cooling, pool equipment and solar is the only reliable way to know whether a 40- or 50-amp charger circuit fits.",
        ],
      },
      {
        heading: "NV Energy, permits across the valley and overnight charging",
        body: [
          "NV Energy handles the meter and interconnection, and its EV rate plans and any incentives change over time, so check the current offering before choosing equipment; some programs favour chargers that can schedule charging into off-peak hours. Overnight charging also suits the valley's load pattern, moving the draw away from the afternoon air-conditioning peak and into cooler hours when both the house and the charger work less hard.",
          "Permit jurisdiction depends on the address: the City of Las Vegas, Clark County for much of the unincorporated valley, and Henderson or North Las Vegas each issue their own permits. Nevada licenses electrical contractors through the state contractors board. Before calling, photograph the panel label and main breaker, note whether you have solar or a pool, and decide where in the garage the car will park. Those details determine whether the job is a simple circuit or a panel project.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will extreme heat damage a home EV charger in Las Vegas?",
        a: "Quality chargers are rated for hot environments, but sustained garage heat can cause some units to slow charging to protect themselves. Mounting on a shaded wall, keeping airflow around the unit and charging overnight all help. Ask the electrician to confirm the equipment's temperature rating for your garage.",
      },
      {
        q: "Can my tract-home panel handle a charger plus a pool and solar?",
        a: "Maybe, but it has to be calculated rather than assumed. Builder-grade panels often have little spare capacity, and solar backfeed counts against the same bus. Load management or a panel upgrade are the usual answers when the numbers do not fit.",
      },
    ],
  },
  "NC/charlotte/ev-charger-installation": {
    sections: [
      {
        heading: "New subdivisions and older ranches charge differently",
        body: [
          "Charlotte's newer subdivisions, from Ballantyne to the fast-growing edges of Mecklenburg County, usually have attached garages that suit a Level 2 charger, but builder panels are often completely full even on a 200-amp service. Adding a charger there may mean rearranging breakers, fitting a subpanel or using load management rather than upgrading the service. In older in-town neighbourhoods such as Plaza Midwood or NoDa, the constraint is more basic: a 100-amp panel, sometimes Federal Pacific equipment, and a garage or driveway far from where the panel sits.",
          "Distance drives cost in both cases. A garage on the opposite side of the house from the panel means a long circuit run through attic, basement or exterior conduit, and that run, not the charger itself, is what separates quotes. Walking the route with the electrician and agreeing where conduit will be visible prevents surprises after the permit is pulled.",
        ],
      },
      {
        heading: "Duke Energy, county permits and heat-pump winters",
        body: [
          "Duke Energy serves the area and has offered EV-related rate plans and programs that change over time, so check current terms, including whether a specific charger model or off-peak schedule is required, before buying equipment. Permits for Charlotte and the rest of Mecklenburg County come from Mecklenburg County Code Enforcement; homes in neighbouring counties follow their own departments, and homeowners associations in newer subdivisions may have rules about exterior equipment placement worth checking first.",
          "Winter is Charlotte's load test. Heat-pump auxiliary heat strips draw heavily on cold nights, exactly when an EV plugged in after the evening commute starts charging. A load calculation should include auxiliary heat at full draw alongside the charger as a continuous load. If capacity falls short, a lower charger setting or load management often covers daily miles without a service upgrade, since most cars sit parked far longer than they need to charge.",
        ],
      },
    ],
    faqs: [
      {
        q: "My Charlotte panel is full but the service is 200 amps. Can I still add a charger?",
        a: "Often yes. Full breaker spaces and insufficient capacity are different problems. An electrician may consolidate circuits, add a subpanel or install load management, after a load calculation confirms the service itself has room for the charger.",
      },
      {
        q: "Do I need HOA approval for a charger in a Charlotte subdivision?",
        a: "Inside your own garage, usually not, but exterior-mounted equipment, visible conduit or driveway charging can fall under association rules. Check the covenants before installation so the placement does not have to move later.",
      },
    ],
  },
  "CO/denver/ev-charger-installation": {
    sections: [
      {
        heading: "Alley garages and bungalow panels in Denver",
        body: [
          "Denver EV installs frequently pair an older bungalow in Washington Park, Berkeley or Park Hill with a detached garage on the alley. The panel may be a 100-amp box in the basement, sometimes older equipment with few spare spaces, while the car parks fifty feet away across the yard. That layout means a feeder or circuit run to the garage, often trenched or run overhead to code, and the garage itself may need its own subpanel if lights, outlets and a charger are all wanted out there.",
          "Newer homes in Stapleton's Central Park, Lowry and the city's edges have attached garages and bigger panels, but they also run heat pumps, electric ranges and home offices that compete for capacity. Either way, the first question is not which charger to buy; it is what the service can carry and how the circuit reaches the car. Answering those two things first prevents buying equipment that cannot be installed as planned.",
        ],
      },
      {
        heading: "Xcel Energy, city permits and cold-weather range",
        body: [
          "Xcel Energy serves Denver and its EV programs, rate options and any charger incentives change over time, so check the current terms before purchasing, including whether enrolment or a specific charger is required. Permits inside the city come from Denver's Community Planning and Development department; surrounding suburbs such as Aurora, Lakewood and Arvada issue their own. Colorado licenses electricians through the state electrical board, and the permit should be pulled before work begins.",
          "Cold weather shapes sizing here. EV range drops in a Denver winter, cabin heating draws from the battery, and a car that easily covers a commute in September may need a fuller overnight charge in January. That argues for reliable Level 2 charging sized to your weekly miles rather than the smallest circuit that works in summer. A load calculation that includes electric heat or a heat pump's backup, plus the charger as a continuous load, shows whether your panel can deliver it or whether load management or an upgrade comes first.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I run a charger to a detached Denver garage?",
        a: "Yes, it is a common install, but expect a trenched or overhead feeder run and possibly a garage subpanel. The electrician should inspect the garage structure, agree the route across the yard, and include trenching and restoration in the quote so there are no surprises.",
      },
      {
        q: "Is Level 1 charging enough through a Denver winter?",
        a: "For short commutes it can be, but cold reduces range and slows charging, and a standard outlet adds only a few miles per hour. Most drivers who rely on the car daily find Level 2 far less stressful in winter. Your weekly miles and parking hours decide.",
      },
    ],
  },
};
