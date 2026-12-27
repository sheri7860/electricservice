import type { Faq } from "./types";

/**
 * Deep local content for indexable city x service money pages (batches 3-11, 2026-12-14 to 2026-12-27).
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
  "TX/austin/panel-upgrade": {
    sections: [
      {
        heading: "Older Austin homes, new loads, and a panel with nowhere to land them",
        body: [
          "Panel searches in Austin often start in a 1950s or 1960s ranch in Allandale, Crestview or South Lamar that was wired for a window air conditioner and a gas range. Add central cooling that runs most of the year, a pool pump, a home office, an induction cooktop and a car charging in the driveway, and a 100-amp panel with every space filled becomes the limit on the whole house. Tandem breakers squeezed into spaces that were never listed for them are a sign the panel has already been stretched past its design.",
          "Homes of that era can also hide a second problem behind the deadfront. Some still carry Federal Pacific or Zinsco equipment, brands electricians commonly recommend replacing because of their failure history and because insurers and buyers flag them during a sale. Others have aluminum branch wiring from the late 1960s and early 1970s, which needs approved connections where it meets outlets and switches. Neither finding automatically means a rewire, but both belong in an honest panel quote rather than surfacing halfway through the job.",
        ],
      },
      {
        heading: "Austin Energy and city permits shape the schedule",
        body: [
          "Austin is unusual in Texas because the utility is city-owned. Austin Energy handles the meter and service connection, and the city issues the electrical permit and inspection, so a service upgrade is scheduled around both. If the meter base, mast or service conductors have to move or be replaced, that utility appointment often sets the date more than the electrician's diary does. Texas electricians are licensed through TDLR, and asking for that licence is a basic first check.",
          "Before calling, photograph the panel label and main breaker, and list what you plan to add over the next few years, not just this month: a backyard accessory dwelling unit, solar and battery storage, or a second EV all change the right panel size. A load calculation should justify 200 amps or show that a modern 100-amp panel with load management is enough. Compare quotes on scope: meter equipment, grounding and bonding, required arc-fault and ground-fault breakers, and who pulls the permit and meets the inspector.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is the power off during an Austin panel upgrade?",
        a: "For a straightforward overhead service, plan on most of one working day: Austin Energy disconnects, the electrician replaces the panel and service equipment, the city inspects, and the utility reconnects. Underground services, a meter relocation or a failed inspection can stretch that, so ask how the sequence is booked before you commit.",
      },
      {
        q: "Can I keep 100 amps and still add an EV charger in Austin?",
        a: "Sometimes. A listed load-management device can reduce or pause charging when the air conditioning and other large loads run, which may let the load calculation pass without a service change. It depends on your actual loads, so ask the electrician to price both paths rather than assuming either answer.",
      },
    ],
  },
  "CO/denver/panel-upgrade": {
    sections: [
      {
        heading: "Bungalows, heat pumps and backup heat on a cold night",
        body: [
          "Denver panel work is often electrification work in disguise. A brick bungalow in Washington Park, Park Hill or Sunnyside that heated with gas for decades switches to a cold-climate heat pump, adds an induction range and plugs in an EV, and a 100-amp service that coped for years suddenly has nothing to spare. The load people underestimate is electric backup heat: on the coldest nights it can run at full output at the same moment as the range, dryer and charger.",
          "Older Denver homes add wiring questions of their own. Knob-and-tube in attics and walls was designed to shed heat into open air and should be assessed before insulation is packed around it, and some mid-century panels are brands electricians now recommend replacing outright. A new panel does not fix old branch wiring, so ask what the quote does and does not cover. If insulation work is planned, sequencing it after the electrical assessment avoids burying a problem.",
        ],
      },
      {
        heading: "Xcel Energy, Denver permits and sizing once",
        body: [
          "Xcel Energy owns the meter and service drop for most of Denver, so a true service upgrade includes a utility disconnect and reconnect, plus a meter base and mast that meet current requirements. Permits inside the city come from Denver's building department; Aurora, Lakewood and other suburbs run their own, so the exact address decides where the permit is pulled. Colorado electricians are licensed by the state, and that licence number is worth asking for.",
          "The cheapest panel job is the one done once. Tell the electrician about the heat pump, charger, hot tub or accessory dwelling unit you are considering over the next few years, and ask for a load calculation that includes backup heat at full output. Compare quotes line by line: panel size and spaces, meter equipment, grounding, required arc-fault protection, and who coordinates Xcel and the inspection. Incentive programs for heat pumps and electrical work change often, so check current offerings before signing rather than relying on a number in an advert.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need 200 amps for a heat pump in Denver?",
        a: "Not always, but backup electric heat makes Denver calculations tighter than milder climates. A load calculation using your actual appliances, including backup heat at full output and EV charging as a continuous load, shows whether 100 amps can work with load management or whether a service upgrade is the safer path.",
      },
      {
        q: "Should knob-and-tube wiring be dealt with during a panel upgrade?",
        a: "Active knob-and-tube should at least be assessed, especially before attic or wall insulation is added, and some insurers ask about it directly. Replacing it can be phased, but tackling the worst runs while the panel is open usually saves repeat visits and extra wall openings.",
      },
    ],
  },
  "NV/las-vegas/panel-upgrade": {
    sections: [
      {
        heading: "Desert heat is the load that fills Las Vegas panels",
        body: [
          "In Las Vegas the panel question is usually a cooling question. A 1970s or 1980s home in the east valley or around Paradise was built for one air-conditioning system and a gas water heater; add a larger AC, a pool pump and heater, a casita, a workshop and an EV, and the original 100- or 125-amp panel runs out of both capacity and breaker spaces. Summer is when the weakness shows, with breakers tripping on the hottest afternoons exactly when losing cooling matters most.",
          "Heat also ages equipment. Panels in sun-baked garage walls or outdoor enclosures live a harder life than the same hardware in a cool basement, and corroded or heat-damaged connections are a common finding when the cover comes off. Some older valley homes still have panel brands electricians recommend replacing on sight because of their failure history. If an inspector or insurer has flagged your panel, say so when you call so the visit is planned as a replacement, not a repair.",
        ],
      },
      {
        heading: "NV Energy, Clark County permits and solar-ready sizing",
        body: [
          "NV Energy owns the meter and service connection, so a service upgrade is sequenced around its disconnect and reconnect, and the meter base and service conductors must meet current requirements. Permits come from the City of Las Vegas or Clark County depending on whether the address is inside city limits, which surprises many homeowners in neighbourhoods that use a Las Vegas mailing address but sit in the county. Nevada electrical contractors hold a C-2 licence; asking for it is a basic check.",
          "If rooftop solar or a battery is in your plans, say so before the panel is sized. Solar connects through the main panel, and its bus rating limits how much can be added without a panel change or a main-breaker adjustment. Ask for a load calculation that covers cooling at full summer output, pool equipment and charging together, and compare quotes on scope: meter equipment, grounding, required protection breakers, and who handles the permit, inspection and NV Energy appointment.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why do my breakers trip only on hot Las Vegas afternoons?",
        a: "Because that is when the air conditioning, pool equipment and everything else run together at full load. It can mean a genuinely overloaded circuit, a failing breaker, or a panel at the end of its life. An electrician should measure the actual load rather than simply fitting a larger breaker, which can make wiring less safe.",
      },
      {
        q: "Will a bigger panel let me add solar and an EV charger?",
        a: "Often yes, if it is sized for both together. The panel bus rating and the load calculation decide how much solar, storage and charging the service can carry. Tell the electrician about all three before the panel is chosen, so you do not pay to open it twice.",
      },
    ],
  },
  "PA/philadelphia/panel-upgrade": {
    sections: [
      {
        heading: "Rowhouses were not wired for the loads Philadelphians now add",
        body: [
          "A Philadelphia rowhouse in Fishtown, South Philly or West Philadelphia often starts with a 60- or 100-amp panel in the basement, a handful of circuits for the whole house, and wiring from several eras of renovation layered on top of each other. Add a mini-split heat pump, a renovated kitchen with an induction range, a washer and dryer where none were planned, and the panel is full long before the wish list is. Shared party walls also mean the service route and meter position may not be yours alone to change.",
          "Age brings its own findings. Knob-and-tube wiring still survives in many older homes, sometimes buried under attic insulation it was never meant to touch, and some mid-century panels are brands electricians recommend replacing because of their failure history. A panel upgrade does not rewire the house, so ask plainly what old wiring remains, where it is, and whether insurers are likely to ask about it. That answer matters as much as the new breaker box.",
        ],
      },
      {
        heading: "PECO, L&I permits and what a fair quote includes",
        body: [
          "PECO owns the meter and service connection, so a service upgrade includes utility coordination for the disconnect and reconnect, and the timeline often hangs on that appointment. Permits inside the city come from the Department of Licenses and Inspections, and Philadelphia requires electrical work to be done by a licensed electrician. In the suburbs the township or borough issues the permit instead, so the exact address decides the process.",
          "Compare quotes on scope, not headline price: panel size and number of spaces, meter base and service conductors, grounding and bonding brought to current code, arc-fault and ground-fault protection where required, and who pulls the permit and meets the inspector. A load calculation should show why the proposed size fits your heat pump, kitchen and future plans. Photograph the panel and main breaker before calling, and mention any plan for a finished basement or a rear addition, because sizing once is cheaper than opening the panel twice.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a Philadelphia rowhouse go from 60 to 200 amps?",
        a: "Often yes, but it depends on the service route, meter position and what PECO will allow at that address, and party-wall homes sometimes need coordination with neighbours. An electrician should inspect the service equipment and run a load calculation before promising a size.",
      },
      {
        q: "Does a new panel fix knob-and-tube wiring?",
        a: "No. The panel is only the distribution point; knob-and-tube in walls and attics remains until it is replaced. It should be assessed, especially before insulation is added, and replacement can be phased room by room while the panel work is done.",
      },
    ],
  },
  "OR/portland/panel-upgrade": {
    sections: [
      {
        heading: "Craftsman houses, heat pumps and panels at capacity",
        body: [
          "Portland panel upgrades frequently begin in a craftsman or bungalow in Alberta Arts, Sellwood or St. Johns that is leaving oil or gas heat behind. A heat pump with electric backup, an induction range and an EV charger ask far more of a 100-amp service than the house was built to give, and the original panel often has no spare spaces anyway. The honest question is not whether the panel is old, but whether the service can carry the house you are turning it into.",
          "Knob-and-tube circuits also linger in many of these houses, and burying them under new attic insulation without an assessment is a mistake. A few mid-century panel brands raise the same replace-rather-than-repair question. A load calculation, sometimes using a year of meter data, separates homes that truly need a service upgrade from those that can keep their service with a modern panel, a smaller charger setting or load management that pauses charging when the heat pump runs hard.",
        ],
      },
      {
        heading: "City permits, two utilities and Oregon licensing",
        body: [
          "Portland addresses are split between Portland General Electric and Pacific Power, so the serving utility depends on the exact house, and that utility handles the meter and service side of any upgrade. Permits inside the city come from Portland's permitting office, while nearby cities run their own departments. Oregon electricians are licensed through the state Building Codes Division, and asking for that licence is a reasonable first check.",
          "Incentive programs for heat pumps and electrical upgrades change over time, so check what the utility and state currently offer, including whether panel work itself qualifies, before you sign anything. Compare quotes on scope: meter base and service conductors, grounding, required arc-fault protection, and who coordinates the utility appointment and inspection. List the loads you plan over the next few years, not just this winter, because a panel sized only for today is the one that gets reopened when the charger or accessory dwelling unit arrives.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a 200-amp panel for a heat pump in Portland?",
        a: "Not always. It depends on the heat pump size, whether it has electric backup heat, and what else runs on electricity. A load calculation with your actual appliances shows whether 100 amps can work with load management or whether a service upgrade is the safer path.",
      },
      {
        q: "Which utility handles my panel upgrade in Portland?",
        a: "It depends on the address: Portland is split between Portland General Electric and Pacific Power. Your electric bill names the provider, and that utility coordinates the meter disconnect and reconnect while the city permits and inspects the work.",
      },
    ],
  },
  "NC/raleigh/panel-upgrade": {
    sections: [
      {
        heading: "Newer Raleigh subdivisions still run out of panel",
        body: [
          "Raleigh homeowners are often surprised to need panel work in a house that is not old. A 1990s or 2000s home in North Raleigh, Cary or Apex may have a 200-amp service but a panel with every space taken by the original builder, leaving nowhere to land a hot tub, a finished bonus room, a workshop or an EV charger. In other homes the service itself is the limit once a heat pump's auxiliary heat strips, an electric range and a dryer all run on a cold January morning.",
          "Older homes inside the Beltline bring the opposite problem: smaller services, panels from brands electricians now recommend replacing, and wiring from several renovation eras. Either way, the first step is the same. Photograph the panel label and main breaker, note whether there are spare spaces, and list what you want to add. That tells an electrician whether you need more spaces, more capacity, or simply a modern panel in place of a tired one.",
        ],
      },
      {
        heading: "Duke Energy, Wake County permits and auxiliary heat",
        body: [
          "Most of the Raleigh area is served by Duke Energy, which owns the meter and service connection and must disconnect and reconnect for a service change. Permits come from the City of Raleigh or the relevant town or county department, so an address in Cary, Apex or unincorporated Wake County follows a different counter than one inside the city. North Carolina electrical contractors are licensed by the state board; asking for that licence is a basic check.",
          "Auxiliary heat is the load to respect in this climate. A heat pump that sips power in October can draw heavily when the strips kick in during a cold snap, at the same moment the charger and range are running. Ask for a load calculation that includes auxiliary heat at full output, and compare quotes on scope: panel spaces, meter equipment, grounding, required protection breakers, and who handles the permit and Duke Energy appointment. Sizing for the charger and bonus room now is cheaper than reopening the panel later.",
        ],
      },
    ],
    faqs: [
      {
        q: "My Raleigh home already has 200 amps. Why would the panel need replacing?",
        a: "Capacity and spaces are different problems. Many builder panels are completely full, so a new circuit has nowhere to land, and some older panels are brands electricians recommend replacing for safety. A larger panel with more spaces, or a subpanel, can solve the space problem without changing the service.",
      },
      {
        q: "Can load management avoid a service upgrade in Raleigh?",
        a: "Sometimes. A listed device can pause or reduce EV charging when auxiliary heat and other large loads run, which may let the calculation pass. It is not right for every home, so ask the electrician to price both the load-management path and the full upgrade.",
      },
    ],
  },
  "CA/sacramento/panel-upgrade": {
    sections: [
      {
        heading: "Ranch homes, valley heat and panels from another era",
        body: [
          "Sacramento panel work often starts in a 1950s or 1960s ranch in Land Park, Tahoe Park or Carmichael, built when a swamp cooler and a gas furnace were the whole mechanical plan. Central air conditioning that runs through long valley summers, a pool, an induction range and an EV in the garage ask much more of a 100-amp panel, and many of these homes have no spare breaker spaces left. Some still carry Zinsco or Federal Pacific equipment, brands electricians commonly recommend replacing because of their failure history and because insurers and buyers flag them.",
          "Solar changes the arithmetic as well. Rooftop panels connect through the main panel, and its bus rating limits how much solar and battery storage can be added without a panel change or a main-breaker adjustment. If solar, storage or a backyard accessory dwelling unit is in your plans, say so before the panel is sized. A panel chosen only for today's loads can become the reason the next project needs another upgrade, which is the most expensive way to buy the same work twice.",
        ],
      },
      {
        heading: "SMUD, city permits and California licensing",
        body: [
          "Sacramento is served by SMUD, a community-owned utility, which handles the meter and service connection and must coordinate the disconnect and reconnect for a service upgrade. Permits come from the City of Sacramento or Sacramento County depending on the address, and nearby cities such as Elk Grove and Rancho Cordova run their own departments. California electrical contractors hold a C-10 licence, and asking for that number is a basic check before panel work begins.",
          "Compare quotes on scope rather than headline price: panel size and spaces, meter base and service conductors, grounding and bonding, required arc-fault and ground-fault breakers, permit and inspection handling, and whether load management was considered as an alternative to a full service change. A load calculation should show why the proposed size fits your cooling, charger and future plans. Photograph the panel label and main breaker before calling; that one photo answers half the first questions and helps the electrician arrive with the right equipment.",
        ],
      },
    ],
    faqs: [
      {
        q: "My Sacramento panel is a Zinsco. Can I just replace a few breakers?",
        a: "Electricians generally recommend replacing the whole panel rather than fitting new breakers into Zinsco or Federal Pacific equipment, because the concern is the design's history of failing to trip and overheating at connections. Insurers and buyers also treat these panels as a flag, so replacement usually settles the question.",
      },
      {
        q: "Does SMUD have to be involved in my panel upgrade?",
        a: "Yes, if the service itself changes. SMUD owns the meter and service connection, so the disconnect and reconnect are scheduled with the utility, and the meter base must meet current requirements. Your electrician should coordinate that appointment as part of the job.",
      },
    ],
  },
  "MO/saint-louis/panel-upgrade": {
    sections: [
      {
        heading: "What a century of renovations leaves in the basement",
        body: [
          "Open the panel in a South City or Tower Grove brick home and you often read the house's history: a small main box, circuits added for a kitchen remodel in one decade and a finished basement in another, labels that no longer match the rooms they feed. That layered wiring is why St. Louis homeowners searching for panel help should expect questions beyond the box itself. A heat pump, a hot tub or a charger in the garage may be the trigger, but the condition of the service entrance and the oldest branch circuits decides how much work is really involved.",
          "Two local hazards deserve a direct answer in any quote. The first is storm damage: wind and fallen limbs regularly bend masts and tear weatherheads, and that homeowner-side hardware usually has to be repaired before Ameren will reconnect a service. The second is obsolete panel brands from the mid-century building boom, which many electricians replace rather than repair because breakers may not trip as designed. If either applies to your house, a like-for-like panel swap is not the whole job.",
        ],
      },
      {
        heading: "Ameren Missouri and the city-county permit split",
        body: [
          "Ameren Missouri controls the meter and the drop from the pole, so changing the service means booking its crew to disconnect and later reconnect, with the new meter base and mast ready to current standards in between. Paperwork, meanwhile, depends entirely on which side of the city line the house sits. The City of St. Louis inspects through its own building division; St. Louis County and its municipalities each run separate permitting, which is why neighbours a mile apart describe different processes for identical work.",
          "Sizing should come from arithmetic, not habit. Add up the heat pump or electric furnace, range, dryer, water heater, hot tub and any vehicle charging, then see whether a modern 100-amp panel, load management for the charger, or a 200-amp service is the honest answer. When quotes arrive, check that each one covers the same ground: service hardware, grounding, modern arc-fault protection where the code requires it, permit fees and the inspection visit. A low number that omits the mast or the meter base is not actually low.",
        ],
      },
    ],
    faqs: [
      {
        q: "My mast was bent in a storm. Who fixes it in St. Louis?",
        a: "Usually the homeowner, through an electrician. Ameren owns the meter and the line to the house, but the mast, weatherhead and service conductors on the building are typically yours to repair before the utility reconnects. Photograph the damage and ask whether the panel work should be combined with the repair.",
      },
      {
        q: "Is 200 amps always the right upgrade size here?",
        a: "No. A gas-heated home with modest cooling may do well with a modern 100-amp panel, while electric heat, a hot tub and EV charging together usually justify 200. Ask to see the load calculation behind whichever size is proposed.",
      },
    ],
  },
  "TX/san-antonio/panel-upgrade": {
    sections: [
      {
        heading: "Summer afternoons expose a panel that is out of headroom",
        body: [
          "The classic San Antonio panel complaint arrives in August: the air conditioning is running flat out, the pool pump kicks on, someone starts the dryer, and a breaker lets go. In 1960s and 1970s ranches around Leon Valley, Alamo Heights and the near Northwest Side, that pattern often traces back to a 100-amp service and a panel whose spaces were filled years ago. The house has not misbehaved; it has simply acquired loads its original wiring plan never imagined, from bigger cooling systems to outdoor kitchens and a car charging overnight.",
          "What an electrician finds behind the cover matters as much as the tripping. Equipment from Federal Pacific or Zinsco, still present in some homes of that vintage, is widely treated as replace-on-sight because its breakers have a record of failing to trip. Aluminum branch circuits from the same era need listed connectors where they join copper devices. Sorting those issues during a panel change is far cheaper than reopening walls later, and it is also what insurers and buyers tend to ask about first.",
        ],
      },
      {
        heading: "CPS Energy runs the meter; the city inspects the work",
        body: [
          "Because CPS Energy is municipally owned, the utility side of a service change and the city's permit counter are both local, but they are still separate appointments. CPS Energy disconnects and reconnects the meter; the city reviews the permit and inspects the finished installation. A realistic schedule accounts for both, plus the possibility that the meter base or service conductors must be brought up to current standards before reconnection. Any Texas electrician doing the work should hold a TDLR licence you can verify.",
          "Think ahead before choosing the new panel's size. A casita for family, rooftop solar with a battery, or a second electric vehicle each changes the arithmetic, and a load calculation that includes those plans prevents a second upgrade a few years later. When comparing bids, line them up item by item: service hardware, grounding and bonding, modern protective breakers, permit and inspection handling, and the CPS Energy coordination. The bid that looks cheapest often achieves it by leaving one of those lines for you to discover later.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why does my breaker trip only when everything runs at once?",
        a: "That pattern points to a circuit or service carrying more than it should when cooling, pool equipment and appliances coincide. It can also mean a tired breaker or a loose, overheating connection. An electrician should measure the load and inspect connections rather than fitting a larger breaker, which can leave wiring unprotected.",
      },
      {
        q: "Should I size the new panel for solar I might add later?",
        a: "Yes, mention it now. Solar connects through the main panel, and its bus rating limits how much generation and storage can be added later. Choosing a panel with that future in mind is much cheaper than replacing it again when the solar project arrives.",
      },
    ],
  },
  "TX/austin/ev-charger-installation": {
    sections: [
      {
        heading: "Charging at home in a city of long, hot commutes",
        body: [
          "Austin EV owners usually search for a Level 2 charger because a standard outlet cannot refill a day of driving across a sprawling metro, especially with air conditioning running hard for much of the year. The installation itself is a dedicated circuit from the panel to where the car actually parks, and the details that decide the price are mundane: how far the panel is from the garage or driveway, whether the run crosses finished walls or a slab, and whether the panel has both the capacity and a spare two-pole space.",
          "That last point is where older Austin homes stumble. A full 100-amp panel in a 1960s ranch may need a panel upgrade, a subpanel, or load management that reduces charging when the air conditioning and range run together. None of those is a reason to abandon home charging, but each changes the quote. A load calculation, treating the charger as the continuous load it is, should come before any promise about charging speed.",
        ],
      },
      {
        heading: "Austin Energy, permits and garage heat",
        body: [
          "Austin Energy is the city-owned utility, and the city permits and inspects the work, so a permitted installation with an inspection is the normal path rather than an optional extra. Utility and city programs for chargers and off-peak charging have changed over time, so check what Austin Energy currently offers, including any time-of-use rate that rewards overnight charging, before choosing equipment. Texas electricians are licensed through TDLR.",
          "Garage heat is a local detail worth planning around. A charger and its connections in a garage that bakes all summer should be installed with proper clearances, correctly torqued terminations and a circuit sized for continuous use, not the minimum that fits the nameplate. Ask whether the quote includes the permit, the breaker type required for the location, and a load calculation, and whether a plug-in or hardwired unit suits your parking spot better. Photograph your panel label before calling; it answers the first questions immediately.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a permit for an EV charger in Austin?",
        a: "Yes, a new dedicated circuit for a charger is permitted electrical work, and the inspection is what proves it was done to code. A licensed electrician should pull the permit as part of the job rather than leaving it to you.",
      },
      {
        q: "Will a Level 2 charger overload my older Austin panel?",
        a: "It depends on the load calculation. A full 100-amp panel may need load management, a subpanel or a panel upgrade first. The electrician should measure your existing loads and show the numbers before recommending a charger size.",
      },
    ],
  },
  "TX/fort-worth/ev-charger-installation": {
    sections: [
      {
        heading: "Sprawl, garages and the distance from panel to car",
        body: [
          "Fort Worth driving distances make home charging close to essential for EV owners: a commute from Keller, Alliance or far west Fort Worth can use a large share of a battery before the day is done, and summer air conditioning takes its cut as well. A Level 2 charger on a dedicated circuit refills that overnight, but the installation price is set by practical details: where the panel sits relative to the garage, whether the cable run crosses finished space or a driveway, and whether the panel has capacity and a spare two-pole space.",
          "Newer subdivisions often have the panel in the garage, which keeps the run short. Older homes in Ryan Place, Arlington Heights or the near Southside may have a full panel, a detached garage, or both, which can mean a subpanel, trenching, or load management that slows charging when the air conditioning and other large loads run. A load calculation treating the charger as a continuous load should decide the charger size, not the biggest number on the box.",
        ],
      },
      {
        heading: "Oncor, city permits and what the quote should include",
        body: [
          "Oncor owns the meter and service drop for most of the Fort Worth area, though the charger circuit itself is on your side of the meter. Permits come from the City of Fort Worth or the relevant suburb, and Texas electricians are licensed through TDLR, so asking for that licence is a basic check. If the panel also needs upgrading, that larger job does involve Oncor scheduling for the disconnect and reconnect.",
          "Compare quotes on what is actually included: the dedicated circuit and breaker type required for the location, permit and inspection, load calculation, and whether the unit is hardwired or plug-in. In a garage that bakes through a Texas summer, correctly torqued connections and a circuit sized for continuous charging matter more than headline charging speed. Photograph your panel label and the parking spot before calling, and mention any second EV or workshop loads you are planning, because sizing the run once is cheaper than redoing it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a charger go in a detached Fort Worth garage?",
        a: "Usually yes, but it may need a subpanel and a buried or overhead feed from the house, which changes the scope and the permit. An electrician should look at the distance, the existing garage wiring and the load calculation before quoting.",
      },
      {
        q: "Do I need a panel upgrade before installing a charger?",
        a: "Not always. If the load calculation passes, or load management limits charging when other large loads run, the existing panel may be enough. A full panel with no spare spaces is the common exception, and the calculation should show which case you are in.",
      },
    ],
  },
  "NC/raleigh/ev-charger-installation": {
    sections: [
      {
        heading: "Garage panels, bonus rooms and auxiliary heat",
        body: [
          "Raleigh EV charger installations often look easy at first: a newer home in Cary, Apex or North Raleigh with the panel already in the garage and a short run to the parking spot. The catch is capacity, not distance. A heat pump's auxiliary heat strips on a cold morning, an electric range, a dryer and a charger running together can exceed what the service should carry, even in a house that feels modern. The charger is a continuous load, and the load calculation has to treat it that way.",
          "Older homes inside the Beltline present the opposite pattern: smaller panels, no spare spaces, and longer runs from a basement or utility closet to the driveway. There, the honest options are a subpanel, load management that pauses charging when the house is working hardest, or a panel upgrade sized for the charger and whatever comes next. An electrician who quotes without opening the panel and doing the calculation is guessing at your expense.",
        ],
      },
      {
        heading: "Duke Energy, permits and overnight charging",
        body: [
          "Most of the Raleigh area is served by Duke Energy, and charger programs, rebates and time-of-use rates have changed over time, so check what is currently offered before choosing equipment or a charging schedule. Overnight charging usually suits both the grid and the household, since the heat pump and range are quiet then. Permits come from the City of Raleigh or the relevant town or county, and North Carolina electrical contractors are licensed by the state board.",
          "Ask what the quote includes: the dedicated circuit, the breaker type required for a garage location, permit and inspection, and the load calculation itself. Hardwired versus plug-in is worth discussing for your parking setup, as is whether a second EV is likely, because a run sized for two cars now is cheaper than a second project later. Photograph the panel label and the parking spot before calling; those two photos answer most first questions and make the quote more accurate.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will an EV charger overload my Raleigh home's panel?",
        a: "It depends on the load calculation, especially auxiliary heat on cold mornings. Many newer homes can add a charger directly, some need load management, and older full panels may need an upgrade first. The calculation, not the home's age, decides.",
      },
      {
        q: "Is overnight charging better in the Raleigh area?",
        a: "Usually. Overnight the heat pump, range and dryer are mostly idle, so more capacity is free for the car, and time-of-use rates may reward off-peak charging. Check Duke Energy's current rate options before setting your charging schedule.",
      },
    ],
  },
  "TX/fort-worth/panel-upgrade": {
    sections: [
      {
        heading: "Why Fort Worth panels run out of room in summer first",
        body: [
          "Fort Worth's electrical strain shows up on the hottest afternoons, not the coldest mornings. In older neighborhoods like Fairmount, Ryan Place and the near Southside, many bungalows and foursquares from the 1920s through the 1940s still run on 100-amp services that were sized before central air conditioning existed. Add a 3- or 4-ton condenser, a pool pump, a tankless water heater and a garage freezer, and the main breaker starts tripping exactly when the house needs cooling most. Newer subdivisions on the west and far north sides usually start at 200 amps, so their upgrade conversation is more often about adding a second panel or freeing breaker spaces than about the service size itself.",
          "Because Fort Worth sits in ERCOT territory with Oncor as the delivery utility, a panel upgrade here is coordinated in two parts: the electrician's work inside the house, and Oncor's disconnect and reconnect at the meter. If the meter base or service mast is corroded, undersized or damaged by storm debris, that hardware has to be replaced at the same time, which is one of the main reasons two quotes for the 'same' 200-amp upgrade can differ so much.",
        ],
      },
      {
        heading: "What a load calculation actually decides in a Texas house",
        body: [
          "Sizing is not guesswork. A proper load calculation adds up the home's square footage, kitchen and laundry circuits, heating and cooling equipment, and any large fixed loads like a hot tub, workshop tools or an EV charger, then applies the demand factors in the electrical code. In Fort Worth the cooling load dominates that math, and electric heat strips in a heat pump or air handler can be the single largest line item on the rare freezing nights. The result tells you whether 200 amps is genuinely needed, or whether a 150-amp service or a smart load-management device would pass inspection at lower cost.",
          "Expect a City of Fort Worth permit and inspection for a service change, and plan for the power to be off for a good part of the day while the old panel is swapped. The practical questions to ask before signing are whether the quote includes the meter base and mast, who schedules the Oncor disconnect, how long the house will be without power, and whether surge protection is included, since North Texas storms make whole-home surge protection a sensible add-on while the panel is open.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long will my power be off during a panel upgrade in Fort Worth?",
        a: "For a straightforward like-for-like swap, most homes are without power for roughly four to eight hours on the day of the work. The timing depends on coordinating the Oncor disconnect and reconnect with the city inspection, so ask the electrician who books each step and what happens if the inspection runs late in the day. Fridge and freezer contents usually survive a planned outage of that length if the doors stay closed.",
      },
      {
        q: "Do I need 200 amps to add an EV charger and a pool pump?",
        a: "Not automatically, but in Fort Worth the combination is exactly what pushes many 100-amp homes over the limit, because the air conditioner, pool equipment and a Level 2 charger can all run on the same summer evening. A load calculation settles it with numbers instead of opinions, and load-management equipment that pauses charging when the house peaks is sometimes a cheaper code-compliant alternative to a full service upgrade.",
      },
    ],
  },
  "DC/washington/panel-upgrade": {
    sections: [
      {
        heading: "Rowhouse panels: the service is often the real limit",
        body: [
          "Washington's classic housing stock, the brick rowhouses of Capitol Hill, Petworth, Columbia Heights and Bloomingdale, was wired for lights, a refrigerator and little else. Many still have 100-amp services, and some older ones are smaller, with the panel tucked in a basement corner and the service cable coming underground from the alley. When a homeowner adds central air, an induction range, a heat pump or a basement apartment, the panel fills up fast, but the harder constraint is often the underground service lateral itself, which Pepco owns and which may not support 200 amps without replacement work in the alley or street.",
          "That is why a DC panel quote should always state what is assumed about the existing service. If the lateral has to be upsized, timelines stretch because utility scheduling and District permits enter the picture, and historic-district rules can govern where new meter equipment may be placed on the building. Getting that answer before work begins prevents the common surprise of a new 200-amp panel still fed by a 100-amp service.",
        ],
      },
      {
        heading: "Knob-and-tube, permits and condo boards",
        body: [
          "Pre-1940 DC homes frequently still have some knob-and-tube wiring in walls and ceilings. It is not automatically dangerous, but it has no ground wire, its insulation is now very old, and many insurers ask about it directly. A panel upgrade is the natural moment to at least identify which circuits are still knob-and-tube and price replacing the worst of them, because new breakers on deteriorated conductors solve only half the problem. The District's Department of Buildings requires a permit and inspection for panel work, and the work must be done by a licensed electrician.",
          "Condo and co-op owners face an extra layer: the unit panel may be theirs, but the building's main service, risers and metering are shared, so board or management approval and a building electrician's review usually come first. In those buildings the realistic upgrade is often a larger unit panel with load management rather than a bigger service. Either way, ask for the load calculation in writing and for a clear statement of what the building, Pepco and the District each need to approve.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I upgrade to 200 amps in a DC rowhouse?",
        a: "Often yes, but it depends on the underground service lateral Pepco has in your alley and whether it can carry 200 amps. Some blocks can, others need utility work that adds cost and weeks to the schedule. A licensed electrician can check the existing service size and coordinate with Pepco before quoting, so insist on that check rather than a price based only on the indoor panel.",
      },
      {
        q: "Will a new panel fix my knob-and-tube wiring?",
        a: "No. A new panel gives you modern breakers and room for new circuits, but the old ungrounded conductors in the walls remain until they are replaced. The sensible approach is to map which circuits are knob-and-tube during the panel job, replace the ones serving kitchens, bathrooms and heavy loads first, and keep documentation for your insurer showing what was done and when.",
      },
    ],
  },
  "IN/indianapolis/panel-upgrade": {
    sections: [
      {
        heading: "Postwar ranches and the panels that came with them",
        body: [
          "Much of Indianapolis grew in the postwar decades, and the ranch and split-level homes across the east, south and west sides reflect it: 100-amp panels, sometimes Federal Pacific or Zinsco brands from that era, serving houses that have since gained central air, finished basements, sump pumps and bigger kitchens. Those two panel brands are the ones electricians and home inspectors flag most often, because their breakers have a documented history of failing to trip when they should. Even if everything seems to work, a flagged panel tends to surface at insurance renewal or home sale, which makes replacement a planning decision rather than an emergency one.",
          "AES Indiana is the delivery utility for most of the city, and service changes are permitted and inspected through the city-county system. If the meter socket and service cable are original to a 1960s house, expect the quote to include replacing them along with the panel; leaving 60-year-old service hardware feeding a new panel is false economy and often will not pass inspection.",
        ],
      },
      {
        heading: "All-electric homes, heat pumps and winter load",
        body: [
          "Indianapolis winters make heating the load that matters. Homes with electric furnaces or heat pumps with auxiliary heat strips can draw very large currents on the coldest nights, precisely when a tripped main breaker is most miserable. A load calculation for an Indianapolis home has to count that auxiliary heat honestly, along with the water heater, range and dryer that often share an all-electric house. That math is what separates a home that truly needs 200 amps from one where a panel replacement at the same size, with more breaker spaces, is enough.",
          "Two practical details are worth raising before work starts. First, sump pumps and basement freezers argue for scheduling the outage on a dry day and knowing how long power will be off. Second, if a generator inlet or EV charger is even a future possibility, adding the breaker space and conduit path while the panel is open costs far less than reopening finished walls later. Ask for both in the quote as line items so you can decide with real numbers.",
        ],
      },
    ],
    faqs: [
      {
        q: "My inspector flagged a Federal Pacific panel. How urgent is replacement?",
        a: "It is rarely a same-day emergency if there are no signs of overheating, but it should not be ignored either. Those breakers may not trip during a fault, which is the panel's whole job, and many insurers now require replacement or charge more until it is done. Get two quotes, confirm whether the meter base and service cable are included, and keep the permit and inspection records for your insurer and any future buyer.",
      },
      {
        q: "Do I need a permit for a panel replacement in Indianapolis?",
        a: "Yes. A panel or service change requires a permit and inspection, and AES Indiana coordinates the disconnect and reconnect at the meter. The permit is also your paper trail: it proves the work was inspected, which matters for insurance and resale. Be cautious with any quote that treats skipping the permit as a savings, because unpermitted service work usually has to be redone or disclosed later.",
      },
    ],
  },
  "LA/new-orleans/panel-upgrade": {
    sections: [
      {
        heading: "Humidity, corrosion and raised houses",
        body: [
          "New Orleans electrical systems age in a hard environment. Shotgun and camelback houses, many of them raised on piers, combine old wiring with Gulf humidity, salt air and the occasional flood. Panels in damp utility rooms or under raised floors corrode at the bus bars and breaker connections, and corroded connections heat up under load. If breakers feel gritty, show rust, or trip on humid summer afternoons when the air conditioner runs constantly, the panel itself may be the problem rather than any single circuit. A replacement in this climate should be sited and sealed with moisture in mind, not simply swapped in the same damp spot.",
          "Entergy New Orleans provides service in the city, and panel work needs a city permit and inspection. Where a home has been elevated for flood protection, the service equipment and meter location have to meet current elevation and clearance rules, which can mean relocating equipment rather than replacing it in place. That determination is worth making during the estimate, not on installation day.",
        ],
      },
      {
        heading: "Generators, storms and planning the upgrade once",
        body: [
          "After every major storm season, generator readiness moves up the list for New Orleans homeowners. A panel upgrade is the cheapest moment to add a proper generator interlock or transfer switch and an inlet box, so a portable generator can safely power the refrigerator, lights and a window unit without backfeeding the grid, which is dangerous for line crews and illegal. Whole-home standby generators need their own load calculation and gas supply, but even homeowners who never buy one benefit from a panel with spare capacity and spaces.",
          "The load calculation here is dominated by cooling: long, humid summers mean the air conditioner is the largest continuous load, joined by dehumidifiers, pool equipment and, in many homes, electric water heating. Ask the electrician to show the calculation, state whether the service and meter base are being replaced or reused, and confirm how the work is coordinated with Entergy so the house is not left without power overnight. In a city where a hot, dark house becomes unlivable quickly, the outage plan matters as much as the hardware.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I add a generator connection during a panel upgrade?",
        a: "Yes, and it is usually the most economical time to do it. An interlock kit or transfer switch with a generator inlet lets a portable generator run selected circuits safely and legally. Tell the electrician which loads matter most during an outage, typically refrigeration, lighting, fans and one cooling option, so the circuits can be arranged while the panel is open.",
      },
      {
        q: "My panel has rust on it. Does that mean it must be replaced?",
        a: "Surface rust on the enclosure is a warning sign; corrosion on bus bars, breaker jaws or conductor ends is a genuine hazard because it creates resistance and heat. Only opening the panel and inspecting the interior settles which you have. In New Orleans' humidity, electricians often recommend replacement when internal corrosion is visible, along with relocating or sealing the new panel to slow the same problem from returning.",
      },
    ],
  },
  "CA/oakland/panel-upgrade": {
    sections: [
      {
        heading: "Craftsman bungalows, hills homes and old wiring",
        body: [
          "Oakland's housing runs from flatland Craftsman bungalows and Victorians to mid-century homes in the hills, and a large share of it was wired when 60 or 100 amps was generous. Knob-and-tube circuits, fuse boxes converted piecemeal, and Federal Pacific panels all still turn up in home inspections here. The modern pressure is different from the past: heat pumps replacing gas furnaces, induction cooking, EV charging, and accessory dwelling units all want capacity the original service never contemplated. A panel upgrade in Oakland is therefore usually part of a bigger electrification plan, and it pays to size it for the plan rather than for this year's single project.",
          "PG&E is the utility, and service upgrades can involve its schedule as well as the city's permit and inspection process. In neighborhoods where PG&E is undergrounding lines, or where the service drop crosses a steep hillside lot, the utility portion can govern the timeline. Ask early whether the existing service drop and meter location can stay, because moving a meter in Oakland can trigger clearance and accessibility requirements that reshape the job.",
        ],
      },
      {
        heading: "Solar, batteries and busbar limits",
        body: [
          "Oakland has plenty of rooftop solar, and solar changes panel math. The panel's busbar rating limits how much solar backfeed it can accept alongside the main breaker, which is why some homeowners are told their existing panel cannot take a larger solar system or a battery without modification. A panel upgrade with a higher busbar rating, or a main-breaker derate where the load calculation allows it, is the standard fix. If a battery for outage backup is in your future, say so before the panel is chosen, because backup panels and critical-load subpanels are far easier to plan than to retrofit.",
          "Seismic safety is the other local factor. Water heaters get strapped in California for a reason, and electrical equipment should be properly anchored too, with flexible connections where required. When comparing quotes, look for the load calculation, the busbar rating of the proposed panel, whether PG&E coordination and permit fees are included, and how knob-and-tube circuits, if any, are being handled rather than simply reconnected.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why did my solar installer say I need a panel upgrade first?",
        a: "Usually because of the busbar rule: the panel can only accept a limited amount of combined current from the utility main breaker and the solar backfeed breaker. An older 100-amp panel often leaves no room for a useful solar system. Upgrading the panel, sometimes with a higher-rated busbar, removes that ceiling and leaves space for a battery or EV charger later.",
      },
      {
        q: "Does Oakland require a permit for a panel upgrade?",
        a: "Yes, panel and service work requires a city permit and inspection, and PG&E must coordinate the service disconnect and reconnect. The inspection record also matters when you sell, because buyers and insurers ask about panel brand, service size and remaining knob-and-tube wiring. Keep the finaled permit with your home documents.",
      },
    ],
  },
  "WI/milwaukee/panel-upgrade": {
    sections: [
      {
        heading: "Duplexes, bungalows and split services",
        body: [
          "Milwaukee's signature housing includes the duplex, upper and lower flats each with their own meter and panel, alongside blocks of early-1900s bungalows and two-stories. In duplexes the electrical question is doubled: each unit may have only 60 or 100 amps, tenants expect modern loads, and shared loads like laundry, exterior lighting and a furnace need a house panel or a clearly assigned unit. Upgrading one side without looking at the whole service arrangement can leave the building with mismatched equipment and arguments about whose breaker tripped. A good estimate treats the building as one system even if the work is phased.",
          "We Energies provides electric service, and the City of Milwaukee permits and inspects panel work. Older services here often arrive overhead to a mast on the house, with detached garages fed from alley-side poles. If the mast, meter socket or garage feed is deteriorated, replacing it during the panel job avoids a second outage and a second round of utility scheduling later.",
        ],
      },
      {
        heading: "Winter loads and honest sizing",
        body: [
          "Milwaukee sizing has to respect winter. Electric heat is less common than gas furnaces, but space heaters on old circuits, engine-block heaters, garage workshops and holiday loads all show up in January. The chronic problem in older homes is less the service size than too few circuits: one 15-amp circuit serving bedrooms, lights and a space heater will trip no matter how new the panel is. A panel replacement with more spaces lets those loads be split properly, which is often the improvement homeowners actually feel.",
          "Knob-and-tube wiring remains in many pre-1940 Milwaukee homes, sometimes buried under attic insulation added decades later, which traps heat around conductors never meant to be covered. If your home fits that description, ask the electrician to identify active knob-and-tube during the estimate and discuss priorities. Documentation matters here too: insurers increasingly ask about panel brand, service size and wiring type, and a permitted, inspected upgrade with paperwork is the cleanest answer.",
        ],
      },
    ],
    faqs: [
      {
        q: "I own a Milwaukee duplex. Should both panels be upgraded at once?",
        a: "Not necessarily, but they should be evaluated together. If one unit's panel is a flagged brand or undersized while the other is modern, phasing is reasonable. What you want to avoid is a new service arrangement that makes the second unit harder or more expensive to fix later, or shared loads left on a tenant's panel. Ask for a whole-building assessment with phased pricing.",
      },
      {
        q: "Will a bigger panel stop my breakers from tripping in winter?",
        a: "Only if the service itself was the bottleneck. More often in older Milwaukee homes, tripping comes from too many loads on one circuit, especially space heaters. A new panel with more breaker spaces allows circuits to be split so bedrooms, bathrooms and kitchen loads are separated. Ask the electrician to identify which circuits trip and why before assuming a larger service is the cure.",
      },
    ],
  },
  "DC/washington/ev-charger-installation": {
    sections: [
      {
        heading: "Charging a car where the house has no garage",
        body: [
          "Washington's rowhouses were built before cars, so home charging here is a logistics problem before it is an electrical one. Homes with a rear parking pad off the alley are the lucky ones: a Level 2 charger can mount on the back wall with a short conduit run from the basement panel. Where parking is on the street, a home charger usually is not practical or permitted to cross the sidewalk, and owners rely on workplace or public charging instead. Condo owners need building approval, a metered or assigned space, and often a shared load-management system so several cars can charge without overwhelming the building service.",
          "Pepco is the utility, and the District requires a permit and inspection for charger circuits. Because many DC homes have 100-amp services, the load calculation decides whether a full-speed 40- or 48-amp charger fits, or whether a smaller circuit or a load-management device that pauses charging when the house peaks is the right answer. Overnight, even a modest circuit replaces far more range than most DC commutes use.",
        ],
      },
      {
        heading: "Alleys, historic districts and cable runs",
        body: [
          "The physical route matters. Conduit along a brick rear wall, through a basement, or under a parking pad each carry different costs, and in historic districts the visibility of equipment on the front of the house is restricted, another reason rear installations dominate. Weatherproofing is not optional for alley-facing equipment, and the charger should be mounted where car doors and trash bins will not batter it. If trenching under a pad or yard is needed, that excavation, not the charger itself, is often the largest line item.",
          "Before buying hardware, confirm three things: your panel's spare capacity from an actual load calculation, the exact mounting location and conduit path, and whether any board, landlord or historic review applies. Ask whether Pepco or District incentives currently apply to residential chargers, since programs change, and get the permit included in the quote. A charger installed without inspection can become a problem at resale, when buyers ask for the paperwork.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I install a home EV charger with a 100-amp panel in DC?",
        a: "Often yes. A load calculation may show room for a 24- or 32-amp circuit, which still adds roughly 20 or more miles of range per hour, or a load-management device can allow a larger charger that slows down when the house is busy. What matters is the calculated load of your actual home, not the panel size alone, so have an electrician run the numbers before assuming a service upgrade is required.",
      },
      {
        q: "I park on the street. Can I still charge at home?",
        a: "Generally not with a private charger, because running a cable across a public sidewalk is not permitted and creates a trip hazard. Rowhouse owners without rear parking typically use public or workplace charging. If you have even a small rear pad off an alley, a wall-mounted charger is usually feasible, subject to permit and your panel's capacity.",
      },
    ],
  },
  "ID/boise/ev-charger-installation": {
    sections: [
      {
        heading: "New subdivisions make Boise charging straightforward",
        body: [
          "Boise's growth means a large share of its homes are relatively new, with 200-amp services and attached garages in subdivisions across the west and south sides and into Meridian and Eagle. In those homes a Level 2 charger is usually a short conduit run from a panel that already has capacity, and the main decisions are charger placement, circuit size and whether a second EV is coming. Older neighborhoods like the North End and the Bench are the opposite case: smaller panels, detached garages and longer runs, where the load calculation and trenching, if the garage is separate, drive the price.",
          "Idaho Power serves Boise, and its residential rates and any EV-specific programs are worth checking before choosing charging hours, because overnight charging is both cheaper on time-varying rates and gentler on the grid. The City of Boise or Ada County, depending on location, permits and inspects the circuit. Even in a new home, that permit record is worth having when the house is sold.",
        ],
      },
      {
        heading: "Cold winters, range and circuit size",
        body: [
          "Treasure Valley winters are cold enough to cut EV range noticeably, and preconditioning the car while it is still plugged in is one of the real comforts of home charging. That argues for a circuit that can both warm the cabin and top up the battery before a morning drive toward the foothills or the airport. A 40-amp charger on a 50-amp circuit covers most households comfortably; 48-amp charging is nice for high-mileage drivers or two EVs sharing one plug, but only if the load calculation supports it without a service upgrade.",
          "Garage layout deserves a minute of thought: mount the charger where the cable reaches the charge port without crossing the walkway to the house door, and consider a second outlet or conduit path if a second EV is likely within a few years. Ask the electrician to confirm panel capacity in writing, include the permit, and explain the charging schedule setup so the car charges in the cheapest hours automatically.",
        ],
      },
    ],
    faqs: [
      {
        q: "How fast will a Level 2 charger charge my car in Boise?",
        a: "A typical 40-amp Level 2 charger adds roughly 25 to 35 miles of range per hour depending on the vehicle, so an overnight session easily covers a full battery for most drivers. In winter, some of that energy goes to warming the battery and cabin, which is another reason to precondition while plugged in rather than spending range on heat after you leave.",
      },
      {
        q: "Do I need a permit for a garage EV charger in Boise?",
        a: "Yes, a new 240-volt circuit for EV charging requires a permit and inspection through the city or county. It is a routine permit, and the inspection confirms wire size, breaker and disconnect requirements are correct. Keep the paperwork; buyers increasingly ask whether home charging was installed properly.",
      },
    ],
  },
  "CO/colorado-springs/ev-charger-installation": {
    sections: [
      {
        heading: "A municipal utility and a spread-out city",
        body: [
          "Colorado Springs is served by Colorado Springs Utilities, a city-owned provider, which shapes everything from rate options to rebate programs for home charging. It is worth checking the utility's current offerings before installation, since municipal programs change on their own schedule. The housing stock ranges from older homes west of downtown and around Old Colorado City, where panels may be 100 amps and garages detached, to large newer subdivisions on the north and east sides with 200-amp services and three-car garages where charging is a simple add.",
          "Permitting runs through the Pikes Peak Regional Building Department, and a charger circuit needs its inspection like any other new 240-volt work. In older homes the load calculation is the deciding document: air conditioning is less dominant at this altitude than in hotter cities, but electric heat, hot tubs and workshops are common loads that compete with a charger for capacity.",
        ],
      },
      {
        heading: "Altitude, cold snaps and practical sizing",
        body: [
          "At over 6,000 feet, winter mornings are cold and EV range drops, while summer afternoons can still be hot enough for air conditioning. Home charging earns its keep here through preconditioning: warming the battery and cabin from wall power before heading out preserves range for the drive, whether that is across town or up Ute Pass. A 40-amp charger suits most single-EV households; drivers with long commutes toward Denver or two EVs may justify 48 amps if the panel allows it.",
          "Hail is a Colorado Springs fact of life, and while the charger itself lives in the garage, any exterior conduit or a charger mounted outside should be rated and placed with weather in mind. Ask the electrician to confirm capacity with a load calculation, include the permit, and set up scheduled charging for off-peak hours if your rate plan rewards it. If a panel upgrade is proposed, ask to see the calculation that requires it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Colorado Springs Utilities offer anything for home EV charging?",
        a: "Programs and rate options change over time, so check the utility's current residential EV offerings before you install; there may be off-peak rates or charger incentives that affect which equipment you choose. An electrician who works locally should know the current requirements, but verifying on the utility's site takes a few minutes and can save real money.",
      },
      {
        q: "My panel is 100 amps. Can I still charge at home?",
        a: "Very possibly. Many 100-amp homes can support a 24- or 32-amp charging circuit, which still delivers a full overnight charge for typical driving, and load-management devices can safely allow more. The load calculation, counting your heating, cooling and other large loads, is what decides. Do not accept a panel upgrade quote without seeing that calculation.",
      },
    ],
  },
  "TX/plano/ev-charger-installation": {
    sections: [
      {
        heading: "1980s and 90s suburbs, built for two cars",
        body: [
          "Plano's neighborhoods were largely built in the 1980s and 1990s, which makes home charging comparatively easy: attached two-car garages, 200-amp services in most homes, and panels often located in or near the garage. The typical installation is a short conduit run and a 50-amp circuit. The exceptions are older homes near downtown Plano and houses where the panel is already crowded with pool equipment, a second air conditioner and workshop circuits. In those cases the load calculation, not the garage, decides the charger size.",
          "Oncor delivers power in Plano's ERCOT territory, and the City of Plano permits and inspects charger circuits. Because summer air conditioning is the dominant load, the calculation has to assume the charger and both AC systems could run on the same August evening, even if you plan to charge overnight. Scheduling charging for the small hours is still smart: it avoids peak demand periods and, on many retail electric plans, costs less.",
        ],
      },
      {
        heading: "Heat, two EVs and future-proofing",
        body: [
          "Garage heat is a real Plano consideration. Chargers and cars both slow charging when hot, and a west-facing garage in August is a harsh environment for electronics. Mounting the charger on an interior wall away from direct sun through the door windows, and charging overnight when the garage has cooled, keeps speeds up and equipment happier. If a second EV is likely, running conduit sized for a second circuit, or choosing a charger pair that shares one circuit intelligently, is far cheaper during the first installation than as a return visit.",
          "Before signing, confirm the load calculation, whether the quote includes the permit and inspection, and how the charger will be scheduled. Ask about whole-home surge protection while the panel is open, since North Texas storms are hard on electronics, and make sure the installation leaves labeled breaker space for future needs rather than filling the panel to the last slot.",
        ],
      },
    ],
    faqs: [
      {
        q: "What size charger do most Plano homes need?",
        a: "A 40-amp Level 2 charger on a 50-amp circuit is the common sweet spot, adding roughly 25 to 35 miles of range per hour. Most Plano homes with 200-amp service can support it after a load calculation, even with pool equipment. Higher-mileage drivers or two-EV households may prefer 48-amp charging or a shared-circuit pair, provided the calculation allows it.",
      },
      {
        q: "Is it cheaper to charge overnight in Plano?",
        a: "Usually, depending on your retail electric plan. Many Texas plans price overnight hours lower, and charging while air conditioning demand falls is easier on your panel and the grid. Check your plan's terms, then set the car's or charger's schedule once so the savings happen automatically.",
      },
    ],
  },
  "NV/reno/ev-charger-installation": {
    sections: [
      {
        heading: "High-desert homes, from Midtown to the new subdivisions",
        body: [
          "Reno's housing splits into older neighborhoods near Midtown and the university, where 100-amp panels and detached garages are common, and large newer subdivisions in the south and Spanish Springs with 200-amp services and attached garages. The installation conversation follows that split: newer homes usually need only a circuit and a permit, while older homes need a load calculation first and sometimes a decision about trenching power to a detached garage. That trench, if required, is often the biggest cost in the project.",
          "NV Energy serves Reno, and its time-of-use rate options make overnight charging financially attractive for many households; check the current EV rate offerings before setting your schedule. The City of Reno or Washoe County, depending on the property, permits and inspects the work. A permitted installation with paperwork is also what a future buyer will ask about.",
        ],
      },
      {
        heading: "Cold nights, range and sensible circuit size",
        body: [
          "Reno sits at about 4,500 feet with cold winter nights, and EV range shrinks in the cold just as it does everywhere. Preconditioning from wall power on a January morning, before a drive over the hill or across town, is where home charging pays for itself in comfort. A 40-amp charger covers most households; 48-amp charging helps high-mileage drivers and two-EV homes if the panel supports it. In older homes, a 24- or 32-amp circuit with overnight charging still replaces far more range than a typical Reno commute uses.",
          "Wind and dust argue for keeping exterior equipment minimal and properly rated if the charger must live outside a garage. Ask the electrician for the load calculation in writing, confirmation of permit inclusion, and help setting the charging schedule to the cheapest hours on your rate plan. If a panel upgrade is recommended, the calculation should show exactly which loads force it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does NV Energy have a cheaper rate for charging at night?",
        a: "NV Energy has offered time-of-use options where overnight electricity costs less, which suits EV charging well. Rates and program details change, so confirm the current residential EV or time-of-use offering before choosing your charging schedule. The savings only materialize if the car is actually set to charge in those hours.",
      },
      {
        q: "Can an older Reno home with 100 amps support a charger?",
        a: "Often yes, with a right-sized circuit. A load calculation may allow 24 or 32 amps of charging, which overnight adds well over 150 miles of range for most cars, or a load-management device can permit a larger charger that backs off when the house is busy. A panel upgrade is only necessary when the calculation says so.",
      },
    ],
  },
  "CA/fresno/ev-charger-installation": {
    sections: [
      {
        heading: "Extreme heat shapes every Fresno installation",
        body: [
          "Fresno summers regularly push past 100 degrees, and that heat drives the electrical math. Air conditioning is the dominant load in nearly every home, so a load calculation for an EV charger has to assume the AC is running hard on a July evening. Newer subdivisions in the north and southeast usually have 200-amp services with room to spare. Older homes around the Tower District, downtown and the west side often have 100-amp panels, sometimes with solar already backfeeding into them, and there the calculation may point to a smaller charging circuit, load management, or a panel upgrade.",
          "PG&E serves Fresno, and its time-of-use rates make overnight charging the economical choice for most households, quite apart from the heat. The City of Fresno permits and inspects charger circuits. If rooftop solar is part of the picture, mention it during the estimate, because panel busbar limits affect how solar, battery and charger capacity fit together.",
        ],
      },
      {
        heading: "Garage heat, charging speed and equipment placement",
        body: [
          "A Fresno garage in August can be far hotter than the air outside, and both chargers and vehicle batteries reduce charging speed to protect themselves in extreme heat. Charging overnight, when the garage has cooled and rates are lower, solves most of this. Mount the charger on a shaded interior wall away from the sun-baked garage door, keep ventilation around it, and choose equipment rated for high ambient temperatures. These small placement decisions matter more in the Central Valley than almost anywhere else in California.",
          "For most households a 40-amp charger is plenty, delivering a full overnight charge; high-mileage drivers commuting to Clovis, Visalia or the Bay Area may justify 48 amps if the panel allows. Ask for the load calculation in writing, the permit included in the quote, and the charging schedule set up before the electrician leaves. If a panel upgrade is proposed, the calculation should show whether air conditioning, solar backfeed or the charger itself is the binding constraint.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will Fresno heat slow down my home charging?",
        a: "It can. Chargers and batteries protect themselves by reducing speed in extreme heat, and a closed garage on a 105-degree day is a tough environment. Charging overnight avoids the worst heat, costs less on time-of-use rates, and still leaves the car full by morning for nearly every driving pattern.",
      },
      {
        q: "I have solar and a 100-amp panel. Can I add a charger?",
        a: "Possibly, but the panel's busbar limit and the load calculation both have to work. Solar backfeed already uses part of the panel's capacity, and summer air conditioning uses much of the rest. Options include a smaller charging circuit, load management, or a panel upgrade with a higher busbar rating. An electrician should show you the numbers for each path rather than quoting only the most expensive one.",
      },
    ],
  },
  "NM/albuquerque/panel-upgrade": {
    sections: [
      {
        heading: "The swamp-cooler-to-AC conversion is Albuquerque's panel trigger",
        body: [
          "A large share of Albuquerque panel upgrades start with one decision: replacing an evaporative cooler with refrigerated air conditioning or a heat pump. A swamp cooler draws relatively little power, so homes in Nob Hill, the Northeast Heights and older Westside subdivisions were often built around 100-amp services that coped fine for decades. A central AC condenser and air handler are a different load entirely, and once that equipment is added alongside a kitchen remodel, a hot tub or an EV charger, the old panel runs out of both capacity and breaker spaces at the same time.",
          "Housing style matters here. Adobe and Territorial-style homes with flat roofs and thick walls can make running new circuits slower than in a framed house, because there is often no attic to fish wire through and the panel may sit on an exterior wall far from where new loads are wanted. An electrician who has worked on these houses will plan conduit routes and panel placement with that in mind, rather than discovering it after the quote is signed.",
        ],
      },
      {
        heading: "PNM coordination, solar and what to ask before you sign",
        body: [
          "PNM is the electric utility for Albuquerque, so a service change is coordinated around its disconnect and reconnect at the meter, with a city permit and inspection in between. If the meter base is rusted, the mast is bent, or the service conductors are undersized for the new panel, that hardware is replaced as part of the job, which is one reason quotes for a nominal 200-amp upgrade vary. Ask whether the price includes the meter base, the permit, and scheduling the utility outage, and how long the house will be without power.",
          "Rooftop solar changes the math in a way that surprises people. The panel busbar has a limit on how much solar backfeed it can accept, so a homeowner adding panels, a battery or a charger to a 100-amp service may be told the panel itself is the bottleneck even when the house load is modest. A load calculation, done in writing, separates those questions: what the house draws, what the solar feeds back, and whether 200 amps, a higher-rated busbar or load management is the honest answer.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a panel upgrade to replace my swamp cooler with AC?",
        a: "Often, but not always. A swamp cooler uses far less electricity than refrigerated air, so the new condenser and air handler can push a 100-amp service past its calculated limit, especially with other large loads running. A load calculation before the HVAC equipment is ordered tells you whether the panel work belongs in the budget.",
      },
      {
        q: "Can I add solar and an EV charger to a 100-amp panel in Albuquerque?",
        a: "Sometimes, with load management or a smaller charging circuit, but the panel busbar limit for solar backfeed is frequently the binding constraint. Ask the electrician to show the load calculation and the busbar calculation separately, so you can see which limit you are actually hitting before paying for a full service upgrade.",
      },
    ],
  },
  "KY/louisville/panel-upgrade": {
    sections: [
      {
        heading: "Shotgun houses, Victorians and panels that were never sized for AC",
        body: [
          "Louisville's oldest housing, the shotgun and camelback houses of Germantown, Schnitzelburg and Portland, and the big Victorians of Old Louisville and the Highlands, was wired long before central air conditioning, electric ranges and home offices existed. Many of these homes still run on 100-amp services, and some panels sit in damp basements where decades of Ohio River humidity have corroded breaker connections. Summer is when it shows: the air conditioner, a dehumidifier and a kitchen full of appliances trip the main breaker on the hottest afternoons.",
          "Newer subdivisions in the East End and toward Oldham County usually start at 200 amps, so their upgrade conversation is different, more about adding a generator interlock, a workshop subpanel or an EV charger than about the service size. Knowing which situation you are in, an undersized historic service or a modern panel that is simply full, is the first thing a good estimate establishes.",
        ],
      },
      {
        heading: "LG&E, permits and the basement-panel problem",
        body: [
          "LG&E provides electric service in Louisville, and a panel or service change is coordinated with its disconnect and reconnect, alongside a local permit and inspection. If the panel is in a basement that takes on water during heavy rain, relocating it higher or to a drier wall during the upgrade is worth discussing, because a new panel in a wet location will corrode the same way the old one did. The same goes for a meter base with rust streaks or a service mast pulled loose by storm debris, both common after Louisville's spring and summer storms.",
          "Before calling, photograph the panel with the door open, note the main breaker rating and any brand name on the label, and list what you want to add. Older panels from certain brands have a documented history of breakers failing to trip, and insurers increasingly ask about them during home sales. That photograph lets an electrician tell you quickly whether you need a like-for-like panel replacement, a full 200-amp service upgrade, or simply a few dedicated circuits.",
        ],
      },
    ],
    faqs: [
      {
        q: "My Louisville panel is in a damp basement. Should it move during an upgrade?",
        a: "It is worth asking. Persistent moisture corrodes breaker connections and bus bars, and a new panel installed in the same wet spot will age the same way. Relocating adds cost for extending circuits, but if the basement floods or stays humid, moving the panel to a higher, drier location protects the investment.",
      },
      {
        q: "How long will power be off during a panel upgrade in Louisville?",
        a: "For a straightforward swap, typically most of one working day, coordinated between the electrician, the inspection and LG&E's disconnect and reconnect. Ask who schedules each step and what the plan is if inspection runs late, and keep fridge and freezer doors closed during the outage.",
      },
    ],
  },
  "TN/memphis/panel-upgrade": {
    sections: [
      {
        heading: "Memphis heat makes the air conditioner the whole argument",
        body: [
          "In Memphis, the panel question is almost always a cooling question. Summers are long, hot and humid, and the air conditioner runs for months without much rest. Midtown bungalows, Cooper-Young cottages and the postwar ranches of East Memphis were often built with 100-amp services and window units in mind. Add central air, a second system for an addition, or a pool pump, and the main breaker starts tripping in July and August, exactly when losing cooling is hardest on the household.",
          "Ice storms are the other Memphis trigger. When ice brings down limbs and service lines, homeowners discover corroded meter bases, damaged masts and panels that an insurer or a repair crew flags on the spot. If your service entrance was damaged in a storm, the panel upgrade conversation often happens at the same time as the repair, and combining them can avoid paying for two separate utility disconnects.",
        ],
      },
      {
        heading: "MLGW coordination and overhead service lines",
        body: [
          "Memphis Light, Gas and Water is the municipal utility, so disconnect and reconnect scheduling runs through MLGW alongside the permit and inspection. Many Memphis homes have overhead service drops running through mature trees, and the condition of that drop, the mast and the meter base decides how much of the service entrance gets rebuilt with the panel. Ask whether the quote includes that hardware or assumes it can be reused.",
          "A written load calculation matters in Memphis because the cooling load dominates everything else. It should account for the air conditioning, any electric heat strips, the water heater, range, dryer and anything you plan to add, like an EV charger or a workshop. The calculation tells you whether 200 amps is genuinely needed, or whether your 100-amp panel is simply full of breaker spaces while the service itself is adequate, two very different jobs at very different prices.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why does my main breaker trip only on the hottest Memphis afternoons?",
        a: "Because that is when the air conditioner draws its highest load for the longest stretch, on top of everything else in the house. If the service is undersized for the cooling equipment, the main breaker trips at peak demand. A load calculation confirms whether the service, the panel or a single overloaded circuit is the problem.",
      },
      {
        q: "My service line was damaged by ice. Should I upgrade the panel at the same time?",
        a: "Often it makes sense, since the utility disconnect, permit and inspection are already happening for the repair. If the panel is old, full or undersized for your cooling load, combining the work avoids a second outage and a second round of scheduling later.",
      },
    ],
  },
  "NE/omaha/panel-upgrade": {
    sections: [
      {
        heading: "Old Omaha neighborhoods and the winter-summer double load",
        body: [
          "Omaha asks a lot of an electrical service in both directions. Summers are hot and humid enough to run air conditioning hard, and winters bring furnace blowers, space heaters in cold corners, heat tape on pipes and engine block heaters in driveways. The older housing of Dundee, Benson, Field Club and South Omaha, much of it built in the first half of the last century, often still has 100-amp services, and sometimes fuse panels or early breaker boxes with no spare spaces. Split-levels and ranches from the postwar building boom sit in between, frequently at 100 or 150 amps with panels that filled up as basements were finished.",
          "Finishing a basement is the classic Omaha trigger. A family room, a bathroom, a wet bar and a workshop can add several circuits at once, and homeowners discover the panel has neither the spaces nor the calculated capacity. The same happens with a hot tub, a detached garage or an EV charger. A load calculation, rather than a guess, decides whether a subpanel, a panel replacement or a full service upgrade is the right scope.",
        ],
      },
      {
        heading: "OPPD, storm damage and what the quote should include",
        body: [
          "The Omaha Public Power District is the electric utility, and service work is coordinated around its disconnect and reconnect, with a city permit and inspection. Nebraska storms are hard on service entrances: wind, ice and falling limbs bend masts and tear meter bases loose, and that hardware has to be sound before a new panel goes in. Ask whether the quote includes the meter base and mast, who schedules OPPD, and how long the house will be without power, which matters more in January than in May.",
          "Whole-home surge protection is worth discussing while the panel is open, given how much storm activity the area sees and how much of a modern home, furnace controls, appliances, networking gear, is sensitive electronics. It is far easier to add during a panel change than as a separate visit. Also ask about a generator interlock if winter outages worry you, since the panel work is the natural moment to prepare for a portable generator safely.",
        ],
      },
    ],
    faqs: [
      {
        q: "I am finishing my Omaha basement. Do I need a bigger panel?",
        a: "Not automatically, but a finished basement adds lighting, receptacle, bathroom and often heating circuits, and many older Omaha panels have no spare spaces. An electrician should run a load calculation and count available spaces before quoting, because a subpanel sometimes solves a space problem without a full service upgrade.",
      },
      {
        q: "Is surge protection worth adding during a panel upgrade?",
        a: "In storm-prone Nebraska, generally yes. A whole-home surge protector installed at the panel helps protect furnace controls, appliances and electronics from utility-side surges, and adding it while the panel is already being replaced costs far less than a separate trip later.",
      },
    ],
  },
  "NV/reno/panel-upgrade": {
    sections: [
      {
        heading: "High-desert swings: Reno loads a panel in both seasons",
        body: [
          "Reno sits in the high desert, where summer afternoons are hot enough to run air conditioning and winter nights are cold enough that heating equipment works hard. Older homes in Midtown, the Old Southwest and around the university were built with 100-amp services in an era of gas heat and evaporative cooling. The modern version of that house may have a heat pump with electric backup strips, central air, a hot tub for cold evenings and an EV in the garage, a combination the original service was never calculated for.",
          "Heat pumps deserve special attention in the load calculation. The backup heat strips that carry the house through the coldest nights can be the single largest electrical load in the home, and they run exactly when a winter storm is stressing the grid. An electrician sizing a Reno panel should ask how the house is heated before quoting, because a home converting from gas heat to a heat pump may need service work that a like-for-like furnace swap would not.",
        ],
      },
      {
        heading: "NV Energy, wildfire-season outages and planning ahead",
        body: [
          "NV Energy is the electric utility for Reno, and a service change is coordinated with its disconnect and reconnect plus a local permit and inspection. Smoke season and storm outages have made many Reno homeowners think about backup power, and a panel upgrade is the natural moment to add a generator interlock or transfer equipment so a portable generator can run the furnace blower, fridge and a few circuits safely and legally, instead of through extension cords.",
          "Before you call, photograph the panel label and main breaker, and list planned additions honestly: EV charger, hot tub, workshop, heat pump, solar. Solar and battery systems interact with panel busbar limits, so mentioning them up front prevents a quote that has to be redone. Ask for the load calculation in writing and whether the meter base and service conductors are included, since older Reno service entrances sometimes need rebuilding alongside the panel.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will switching to a heat pump force a panel upgrade in Reno?",
        a: "It can. A heat pump's electric backup heat strips are a large load on cold nights, and a 100-amp service that handled a gas furnace may not pass a load calculation with them added. Have the calculation done before the HVAC equipment is ordered so the electrical work is in the budget from the start.",
      },
      {
        q: "Can I add a generator connection during a panel upgrade?",
        a: "Yes, and it is the economical time to do it. An interlock kit or transfer switch installed with the new panel lets a portable generator power selected circuits safely, with no risk of backfeeding the utility lines. Tell the electrician which circuits matter most, usually heat, refrigeration and lighting.",
      },
    ],
  },
  "WA/tacoma/panel-upgrade": {
    sections: [
      {
        heading: "Craftsman houses, heat pumps and aging Pacific Northwest panels",
        body: [
          "Tacoma's North End, Proctor and Hilltop neighborhoods are full of Craftsman and early twentieth-century houses whose electrical systems have been patched through a century of remodels. Many still have 100-amp services, and panels from certain brands installed in the postwar decades have a well-documented record of breakers failing to trip when they should. Insurers and home buyers in Washington increasingly flag those panels, so a panel replacement often enters the conversation during a sale, a refinance or an insurance renewal, not just during a remodel.",
          "The other Tacoma trigger is the heat pump or ductless mini-split. As homeowners move away from oil furnaces and baseboard heat, or add cooling for hotter summers, the new equipment lands on services that were sized for lights and a refrigerator. A load calculation that includes the heat pump, its backup heat if any, the water heater, range and dryer tells you whether 200 amps is needed or whether the existing service can carry the new system with a modern panel.",
        ],
      },
      {
        heading: "Tacoma Power and rain-country service entrances",
        body: [
          "Tacoma Power is the municipal utility, so disconnect and reconnect scheduling runs through it alongside the city permit and inspection. In a climate with months of rain, meter bases and service masts corrode, water finds its way into outdoor panels, and connections loosen. If the meter base shows rust streaks or the panel interior shows moisture or corrosion, replacing that hardware during the upgrade is not upselling, it is preventing the new panel from inheriting the old problem.",
          "Ask for the load calculation in writing, whether the meter base is included, and how long power will be off. If you are planning an EV charger, a hot tub or a future addition, say so now, because panel size and spare spaces are cheap to add during the upgrade and expensive to retrofit. Photographing the panel label and main breaker before you call helps an electrician identify problem brands and service size in one step.",
        ],
      },
    ],
    faqs: [
      {
        q: "My Tacoma panel is an older brand an insurer flagged. Must it be replaced?",
        a: "If it is one of the brands with a documented failure-to-trip history, replacement is the standard recommendation, and some insurers require it for coverage. An electrician can identify the panel from a photo of the label and tell you whether a like-for-like replacement or a full service upgrade makes sense.",
      },
      {
        q: "Can my 100-amp service handle a ductless heat pump?",
        a: "Sometimes. Ductless systems are efficient, but backup heat, water heating, cooking and laundry loads all count in the calculation. A written load calculation gives a definite answer and shows whether load management or a service upgrade is the better path.",
      },
    ],
  },
  "MN/minneapolis/generator-installation": {
    sections: [
      {
        heading: "In Minneapolis, a generator is really about keeping the furnace alive",
        body: [
          "Minneapolis homeowners rarely buy a generator for convenience. They buy it because a winter outage in below-zero weather turns into frozen and burst pipes within hours if the furnace stops. The critical loads are the furnace blower and controls, a sump pump where basements take on spring meltwater, refrigeration, and enough lighting and outlets to live in the house. Sizing starts from that list, not from the square footage, and a system that carries the essential circuits well is often a smarter purchase than one strained to run everything at once.",
          "Older Minneapolis housing, the bungalows and two-stories of the south side, Northeast and Powderhorn, often has 100-amp panels with little spare room, which shapes how transfer equipment is installed. Newer suburbs usually have 200-amp services and more panel space. Either way, the transfer switch or interlock, the equipment that keeps generator power from backfeeding utility lines and endangering line crews, is not optional, and it belongs in every quote.",
        ],
      },
      {
        heading: "Natural gas, propane, permits and cold-weather placement",
        body: [
          "Most Minneapolis standby generators run on natural gas, which means the gas line and meter capacity have to be checked against the generator plus the furnace and water heater running together. Where gas is unavailable or undersized, propane with a properly sized tank is the alternative, and fuel runtime during a multi-day ice storm becomes part of the planning. Xcel Energy is the electric utility, and the installation requires permits and inspection for the electrical and gas work.",
          "Placement matters in a Minnesota winter. The generator needs clearances from windows and doors for exhaust safety, a pad that stays above snow accumulation, and an exhaust path that drifting snow cannot block, since a blocked exhaust can shut the unit down or worse. Ask who sizes the gas line, whether the transfer equipment covers the furnace and sump circuits, how the system is exercised and maintained, and what the plan is for a cold start during the coldest week of the year, which is precisely when it will be needed.",
        ],
      },
    ],
    faqs: [
      {
        q: "What size generator do I need to run my furnace in Minneapolis?",
        a: "It depends on the furnace blower, whether you also want the sump pump, fridge, well pump if you have one, and selected lights and outlets. A proper estimate adds up those essential loads with starting surges, rather than guessing from house size, and often lands on a smaller, more reliable system than homeowners expect.",
      },
      {
        q: "Can a portable generator work instead of a standby unit?",
        a: "Yes, with a properly installed interlock or transfer switch and an outdoor inlet box, a portable generator can run the furnace and essential circuits safely. The trade-offs are manual setup in bad weather, gasoline storage and refueling, and less capacity than a standby system that starts automatically.",
      },
    ],
  },
  "NY/buffalo/generator-installation": {
    sections: [
      {
        heading: "Lake-effect snow is Buffalo's outage pattern",
        body: [
          "Buffalo generator buyers are planning for a specific event: lake-effect snow that drops feet of snow, brings down limbs and lines, and can leave neighborhoods without power while roads are barely passable. In that event the loads that matter are the furnace, a sump pump fighting meltwater, refrigeration and basic lighting. A generator that carries those circuits reliably through a multi-day storm is worth more than a larger unit that was never sized, fueled or placed with Buffalo snow in mind.",
          "Much of Buffalo's housing, the doubles and single-family homes of North Buffalo, South Buffalo and the West Side, is older stock with 100-amp panels and gas furnaces, which actually suits generator planning: gas heat means the electrical load to stay warm is mainly the blower and controls. Suburban homes in Amherst, Clarence and Orchard Park more often have 200-amp services and larger loads like central air that homeowners may or may not choose to back up.",
        ],
      },
      {
        heading: "Gas sizing, snow placement and National Grid coordination",
        body: [
          "Standby generators here typically run on natural gas, so the gas service and line sizing must account for the generator running alongside the furnace and water heater on the coldest night. National Grid is the electric utility, and the work requires permits and inspection. The transfer equipment that prevents backfeeding utility lines is mandatory, and any quote without it is not a complete quote.",
          "Placement is where Buffalo installations succeed or fail. The unit needs code clearances from windows and doors, an exhaust path that snowdrifts cannot bury, and a location the homeowner can actually reach to clear snow during a storm. A generator installed in a spot where lake-effect snow piles against the house can shut itself down on a blocked intake or exhaust exactly when it is needed. Ask how the installer plans for snow accumulation, who sizes the gas line, and which circuits the transfer switch will carry.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will a generator keep my Buffalo home heated during a lake-effect storm?",
        a: "Yes, if it is sized for the furnace blower and controls plus your other essential circuits, and placed so snow cannot block its intake or exhaust. Gas furnaces need relatively little electricity to run, which makes heating one of the most practical loads to back up.",
      },
      {
        q: "Where should a standby generator sit so snow does not disable it?",
        a: "On a pad with required clearances from openings, away from where drifts pile against the house or slide off the roof, and reachable for snow clearing during a storm. The installer should discuss your yard's drifting pattern, not just the shortest gas and electrical runs.",
      },
    ],
  },
  "MO/kansas-city/generator-installation": {
    sections: [
      {
        heading: "Ice in winter, storms in spring: Kansas City plans for both",
        body: [
          "Kansas City homeowners think about generators in two seasons. Winter ice storms coat trees and lines and can leave whole neighborhoods dark for days, with furnaces stopped and pipes at risk. Spring and summer bring severe thunderstorms and tornado risk, where the priority shifts to sump pumps, refrigeration, lighting and a place to charge phones and run a fan. A well-planned system covers the essential circuits for both scenarios instead of chasing whole-house capacity that rarely gets used.",
          "Housing stock shapes the installation. Older homes in Midtown, Brookside and the Northeast often have 100-amp panels and gas heat, so backing up the furnace blower, sump and fridge is very achievable. Newer suburban homes in Lee's Summit, Overland Park's Missouri-side neighbors and the Northland usually have 200-amp services, larger air conditioners and more circuits competing for generator capacity, which makes load selection and load management more important, not less.",
        ],
      },
      {
        heading: "Evergy, fuel choice and honest sizing",
        body: [
          "Evergy is the electric utility on the Missouri side, and generator installation requires permits and inspection, plus transfer equipment that makes backfeeding utility lines impossible. Most standby units run on natural gas, so the gas line and meter capacity must be checked with the furnace and water heater in mind. Propane is the fallback where gas is unavailable, with tank size deciding how many days of runtime an ice storm allows.",
          "Ask for the load list in writing: which circuits the generator will carry, which it will not, and how large motor loads like air conditioners or well pumps are handled, whether by load-shedding modules or by leaving them off the system. Also ask about placement clearances, noise, maintenance and exercise cycles, and whether a portable generator with an interlock would meet your actual needs at lower cost. The honest answer depends on how often you lose power and how long you can comfortably be without heat.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a whole-house generator in Kansas City, or will essential circuits do?",
        a: "For most homes, essential circuits, furnace, sump pump, fridge, lighting and a few outlets, cover what actually matters during ice storms and summer outages. Whole-house systems cost more to buy and fuel, and the extra capacity mostly runs loads you can live without for a few days.",
      },
      {
        q: "Can a portable generator run my furnace safely?",
        a: "Yes, with an interlock or transfer switch and an outdoor inlet installed by an electrician. That setup prevents dangerous backfeeding and lets you power the furnace and selected circuits, at the cost of manual setup and gasoline refueling during the outage.",
      },
    ],
  },
  "MI/detroit/home-rewiring": {
    sections: [
      {
        heading: "Detroit's 1920s brick houses and the wiring inside their walls",
        body: [
          "Detroit has an enormous stock of houses built in the 1910s through 1940s, the brick colonials, bungalows and duplexes of Rosedale Park, East English Village, Bagley and Grandmont, and many still contain original knob-and-tube wiring, sometimes partly replaced in layers by decades of remodels. Knob-and-tube is not automatically an emergency, but it has no ground wire, its insulation grows brittle with age and heat, and it was never meant to be buried under attic insulation or to carry modern kitchen, bathroom and air-conditioning loads. Insurers increasingly ask about it, and buyers' inspectors flag it.",
          "Rewiring a Detroit house is usually phased around how the home is lived in. Kitchens, bathrooms and laundry areas, where water and heavy loads meet, come first, along with any circuits showing overheating, repeated tripping or amateur splices hidden in walls. Plaster walls and solid brick construction make fishing new cable slower than in drywall suburbs, so an electrician experienced with these houses will talk honestly about access holes, patching, and whether a full rewire or a targeted partial rewire fits the budget and the risk.",
        ],
      },
      {
        heading: "DTE service, permits and combining rewiring with a panel",
        body: [
          "DTE Energy is the electric utility, and rewiring work in Detroit requires permits and inspection, which also creates the paper trail insurers and future buyers want to see. If the panel is a fuse box, an undersized 100-amp service, or one of the older brands with a failure-to-trip history, replacing it during the rewire is usually the economical sequence, since new circuits need somewhere modern and grounded to land.",
          "Before calling, note which rooms still have two-prong outlets, where breakers trip, and whether the attic shows knob-and-tube running through insulation, a combination that should be corrected. Ask whether the quote is for a full or partial rewire, how walls will be opened and patched, whether the permit and inspection are included, and how the work is sequenced if you are living in the house. A written scope, room by room, prevents the misunderstandings that plague rewiring jobs.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does knob-and-tube wiring have to be replaced to get insurance in Detroit?",
        a: "Many insurers restrict or price coverage differently when active knob-and-tube is present, and some require its removal. The answer depends on the carrier and the wiring's condition, so ask your insurer directly, and get the electrician's findings in writing either way.",
      },
      {
        q: "Can I rewire part of the house now and the rest later?",
        a: "Yes, phased rewiring is common, starting with kitchens, bathrooms, laundry and any damaged or overloaded circuits. A good plan maps the whole house first, so the panel size and circuit layout chosen now still make sense when the remaining rooms are done.",
      },
    ],
  },
  "MD/baltimore/home-rewiring": {
    sections: [
      {
        heading: "Baltimore rowhouses: shared walls, old wiring, modern loads",
        body: [
          "Baltimore's rowhouses, from Federal Hill and Canton to Hampden, Charles Village and Waverly, were built in an era when a house needed a few lights and perhaps a radio. Many still contain knob-and-tube or early cloth-insulated cable, two-prong outlets throughout, and panels that have been extended with subpanels and creative splices over the decades. Modern life, central air, a renovated kitchen, a finished basement, home offices on every floor, lands on that wiring all at once, and the symptoms are tripping breakers, warm outlets and lights that dim when the air conditioner starts.",
          "Rowhouse construction shapes the work. Shared masonry walls limit where cable can run, finished basements and Formstone fronts complicate access, and the service often enters from the alley at the rear. Electricians who rewire Baltimore rowhouses regularly know how to fish cable through these buildings with minimal damage to plaster, trim and the historic details owners are trying to preserve, and they can say honestly where access holes will be unavoidable.",
        ],
      },
      {
        heading: "BGE, historic districts and sequencing the job",
        body: [
          "BGE is the electric utility, and rewiring requires city permits and inspection. In historic districts, exterior work like a new service entrance or meter location may need additional approval, which is worth checking before the schedule is set. If the panel is undersized or an older problem brand, replacing it as part of the rewire gives the new grounded circuits a proper home and often satisfies insurer and buyer concerns in one project.",
          "A sensible Baltimore rewire is scoped room by room: kitchen and bathroom circuits with modern protection first, then bedrooms and living areas, then the basement and any knob-and-tube buried in attic insulation. Ask whether the quote covers patching, how long power will be off in each phase if you are living there, and whether the permit and inspection are included. Photographing the panel and noting two-prong outlets and tripping circuits before you call makes the first visit far more productive.",
        ],
      },
    ],
    faqs: [
      {
        q: "How disruptive is rewiring an occupied Baltimore rowhouse?",
        a: "It is manageable with a phased plan. Electricians fish cable through walls and ceilings where possible, open small access holes where necessary, and restore power to essential circuits each day. Expect dust, some plaster patching, and a room-by-room schedule agreed in advance.",
      },
      {
        q: "Should the panel be replaced during a rowhouse rewire?",
        a: "Usually yes if it is undersized, full, or an older brand with reliability concerns, because the new grounded circuits need breaker spaces and modern protection. Combining the work also means one permit process and one utility coordination instead of two.",
      },
    ],
  },
  "CA/san-francisco/home-rewiring": {
    sections: [
      {
        heading: "Victorians, Edwardians and a century of layered wiring",
        body: [
          "San Francisco's Victorians in the Mission, Noe Valley and the Haight, and the Edwardian flats of the Richmond and Sunset, contain some of the oldest residential wiring still in daily use in California. Knob-and-tube, cloth-insulated cable, fuse panels and generations of remodel splices often coexist in the same building, sometimes with the original service sized for a house that had neither a modern kitchen nor laundry. The modern loads, induction ranges, heat pumps, EV charging in the garage, home offices, arrive all at once during a remodel and expose every weak point.",
          "Multi-unit buildings add a layer of complexity. In flats and TIC or condo conversions, the question is not only the wiring inside one unit but the building service, meter bank and shared circuits, and who is responsible for what. Establishing that boundary early, with the building's other owners or HOA involved, prevents a rewire that stalls halfway. Fog-belt corrosion on outdoor meter equipment is another local factor an experienced electrician will check.",
        ],
      },
      {
        heading: "Permits, PG&E and planning a rewire around a remodel",
        body: [
          "Electrical work in San Francisco is permitted and inspected through the Department of Building Inspection, and PG&E coordinates the utility side of any service change. Older buildings may also trigger requirements around panel location, working clearances and bringing specific circuits up to current code when walls are opened, which is why rewiring is best planned together with a kitchen or bathroom remodel rather than after the tile is up.",
          "Ask for a room-by-room scope that separates life-safety items, damaged insulation, ungrounded kitchen and bathroom circuits, knob-and-tube in insulation, from convenience upgrades, so the budget can be phased honestly. Confirm whether the quote includes permits, patching and the panel, and how power will be maintained if you are living in the unit. Photographs of the panel, meter bank and any visible knob-and-tube in the attic or basement help an electrician scope the first visit accurately.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is knob-and-tube wiring in a San Francisco Victorian an emergency?",
        a: "Not automatically, but it has no ground, its insulation ages and grows brittle, and it must not be buried in attic insulation. Kitchens, bathrooms and laundry areas should be rewired first, and an electrician can assess condition and prioritize the rest in phases.",
      },
      {
        q: "Who is responsible for rewiring in a condo or TIC building?",
        a: "Typically the unit owner handles wiring inside the unit, while the building service and shared systems are an HOA or co-owner responsibility, but the documents govern. Clarify that boundary before work begins, especially if a panel or service upgrade is involved.",
      },
    ],
  },
  "TX/houston/generator-installation": {
    sections: [
      {
        heading: "Hurricane season and Uri changed what Houston asks a generator to do",
        body: [
          "Houston homeowners buy standby generators for two different disasters. The first is hurricane season, when a storm like Harvey or Beryl can leave neighborhoods without power for days in dangerous heat, with refrigerators warming and medical devices running down. The second is the February 2021 freeze, when Uri knocked out power across Texas in below-freezing weather and burst pipes followed. A generator sized only for lights and a fridge may keep food cold in August, but it will not run central air conditioning, and in a Houston summer that is the load most families actually care about.",
          "Sizing starts with the air conditioner. A typical Houston home with a three- or four-ton central system, an electric range and a pool pump needs a whole-home unit with a managed transfer switch, or a smaller unit paired with load shedding that drops the pool equipment and water heater while the AC runs. An electrician should do a load calculation from your actual equipment nameplates, not a rule of thumb, and tell you plainly which circuits will and will not work during an outage.",
        ],
      },
      {
        heading: "Natural gas, elevation and CenterPoint territory",
        body: [
          "Most Houston standby generators run on natural gas, which avoids storing fuel but depends on the gas line being sized for the generator on top of the furnace, water heater and range. Undersized gas piping is a common reason a new generator stumbles under load, so ask whether the quote includes a gas load calculation and any meter or line upgrade the gas utility requires. Propane is the alternative where gas service is unavailable, but then tank size and refill access during a storm become part of the planning.",
          "Placement matters in a flood-prone city. The generator pad should sit above expected standing water, with the clearances from windows and doors that carbon monoxide safety requires, and not tucked under a low eave where exhaust can collect. CenterPoint Energy delivers electricity in Houston, and the transfer equipment has to be permitted and inspected so the generator can never backfeed the grid and endanger line crews. Before calling, photograph your panel and meter, note whether your home has gas service, and list the loads you refuse to lose: AC, fridge, medical equipment, sump or pool pumps.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will a generator run my whole Houston home, including air conditioning?",
        a: "Only if it is sized for it. Central air is usually the largest load, and starting current is higher than running current. A load calculation tells you whether a whole-home unit, a managed system that sheds pool and water-heating loads, or an essentials-only setup matches your budget and expectations.",
      },
      {
        q: "Is natural gas or propane better for a Houston standby generator?",
        a: "Natural gas is convenient because there is no tank to refill during a long outage, provided the gas line and meter can supply the generator plus your other gas appliances. Propane suits homes without gas service, but you must plan tank size around how many days of runtime you want.",
      },
    ],
  },
  "FL/miami/generator-installation": {
    sections: [
      {
        heading: "In Miami the generator is really about air conditioning and humidity",
        body: [
          "A Miami outage after a hurricane is not just an inconvenience. Without air conditioning, indoor temperatures and humidity climb fast, food spoils, and mold can start in walls that took on water. That is why Miami generator conversations begin with the AC system: how many tons, whether there are two systems, and whether a pool pump, electric water heater and range also need to run. A unit that powers lights and outlets but not cooling leaves the main problem unsolved, so insist on a written load calculation before comparing quotes.",
          "Many Miami homes are concrete block with tile roofs and small side yards, which shapes where a generator can sit. Setbacks from property lines, windows and doors, plus noise rules in some municipalities, can rule out the obvious spot beside the panel. An installer who works in Miami-Dade should raise placement, pad and permitting early, not after the equipment is ordered.",
        ],
      },
      {
        heading: "Salt air, FPL and hurricane-rated installation",
        body: [
          "Coastal air corrodes generator enclosures, fasteners and electrical connections faster than inland air. Aluminum enclosures and regular maintenance matter more in Miami than in most cities, and the transfer switch and conduit fittings should be rated for the environment. Ask what the enclosure is made of and what the maintenance schedule looks like, because a generator that fails to start after two idle hurricane seasons is money wasted.",
          "Florida Power and Light is the electric utility, and the transfer switch installation is permitted and inspected so the generator cannot energize FPL lines during restoration. If your home has a well pump, septic lift station or medical equipment, say so up front, since those loads change the sizing. Also ask how the system behaves in a short outage versus a multi-day one: automatic start, exercise cycles and fuel supply all matter more when the whole county is dark.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a standby generator run my Miami home's central AC?",
        a: "Yes, if it is sized for the AC starting and running load along with everything else you want powered. Two-system homes and pool equipment push the size up quickly. Load management can shed nonessential loads so a smaller unit can still carry cooling.",
      },
      {
        q: "Where can a generator go on a small Miami lot?",
        a: "It needs code clearances from windows, doors and property lines, a level pad, and room for exhaust to disperse safely. On tight lots the best location is often not beside the panel, which affects trenching and wiring cost, so placement should be settled during the estimate.",
      },
    ],
  },
  "FL/tampa/generator-installation": {
    sections: [
      {
        heading: "Tampa Bay outages come with water as well as wind",
        body: [
          "Tampa homeowners think about generators in terms of storm surge, flooding rain and long restoration times after a hurricane crosses the bay. Losing power here means losing air conditioning in extreme humidity, and for homes with sump pumps, well equipment or a pool that overflows, it can also mean water where it should not be. The practical question is which loads keep the house safe and livable for several days: cooling, refrigeration, lights, internet for information, and any medical devices.",
          "Housing ranges from older bungalows in Seminole Heights and Tampa Heights to newer subdivisions toward Wesley Chapel and Riverview. Older homes may have smaller panels that need work before a transfer switch goes in, while newer two-story homes with two AC systems need either a larger generator or load management that stages the systems instead of starting both at once.",
        ],
      },
      {
        heading: "TECO service, gas availability and placement above floodwater",
        body: [
          "Tampa Electric provides power in Tampa, and permitted transfer equipment keeps your generator from backfeeding its lines. Natural gas is available in many but not all neighborhoods, so some homes run propane with a buried or above-ground tank. If you are on propane, tank capacity is your runtime, and delivery trucks may not reach you immediately after a major storm, so size the tank for days, not hours.",
          "Pad elevation deserves real attention in low-lying areas near the bay and the Hillsborough River. A generator sitting in standing water is both ruined and dangerous. Ask the installer how high the pad will be, how the enclosure handles salt air, and who handles permits and inspection. Before calling, note your panel size, whether you have gas service, and the exact loads you want backed up.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long can a Tampa standby generator run during a hurricane outage?",
        a: "On natural gas, as long as gas service continues and the unit is maintained. On propane, runtime depends on tank size and load; air conditioning consumes fuel quickly. Your installer should estimate runtime at your expected load, not at an empty-house load.",
      },
      {
        q: "Do I need a panel upgrade before adding a generator in Tampa?",
        a: "Not always, but older or full panels sometimes cannot accept a transfer switch or the managed loads. The estimate should include inspecting the panel and meter equipment so surprises surface before installation day.",
      },
    ],
  },
  "LA/new-orleans/generator-installation": {
    sections: [
      {
        heading: "After Ida, New Orleans treats backup power as a necessity",
        body: [
          "Hurricane Ida left much of New Orleans without power for days to weeks in punishing late-summer heat, and that experience reshaped how homeowners here think about generators. The goal is usually to keep at least one air conditioner running, along with refrigeration, lights and phone charging, for as long as restoration takes. That means sizing for cooling first, then deciding what else the budget allows, rather than buying the smallest unit on the shelf.",
          "The housing stock adds its own wrinkles. Shotgun houses, camelbacks and raised homes in neighborhoods like Bywater, Mid-City and Uptown often have panels and meters in awkward spots, and some older services are undersized for modern loads even before a generator is added. A good estimate looks at the whole service entrance, not just the generator pad.",
        ],
      },
      {
        heading: "Entergy, gas lines and keeping the unit above water",
        body: [
          "Entergy New Orleans is the electric utility, and transfer equipment must be permitted and inspected so a home generator never energizes street lines while crews work. Many New Orleans homes have natural gas, which makes whole-home standby units practical, but the gas line and meter must be checked against the combined load of generator, furnace, water heater and range. Skipping that calculation is how generators end up starved for fuel exactly when the AC kicks on.",
          "Placement has to respect both carbon monoxide clearances and the city's relationship with water. Pads should sit high enough to stay out of street flooding, with exhaust directed away from windows and neighboring homes on narrow lots. Ask about maintenance plans too: in a city where the generator may sit idle for months and then run for a week, batteries, oil and exercise cycles decide whether it starts when it counts.",
        ],
      },
    ],
    faqs: [
      {
        q: "What size generator do I need to run AC in a New Orleans home?",
        a: "It depends on the AC tonnage, whether there are one or two systems, and what else runs at the same time. A load calculation based on your equipment gives a defensible size; load management can let a mid-size unit carry cooling by shedding other loads.",
      },
      {
        q: "Can my generator run for a week after a hurricane?",
        a: "A natural gas standby unit can, provided gas service holds and the generator is maintained, with oil checks during long runs. Propane runtime is limited by tank size. Ask the installer what servicing a multi-day run requires.",
      },
    ],
  },
  "TX/dallas/generator-installation": {
    sections: [
      {
        heading: "Dallas learned about winter outages the hard way",
        body: [
          "The February 2021 freeze changed generator demand across Dallas. Homes that lost power also lost heat, and burst pipes turned a cold week into months of repairs. Since then, Dallas homeowners ask a different question: not just whether the generator runs lights, but whether it can carry a furnace blower or heat pump, keep pipes from freezing, and still handle summer air conditioning when a thunderstorm knocks out power in August. Those are very different loads, and the sizing conversation should cover both seasons.",
          "Much of Dallas housing is slab-on-grade brick from the postwar decades through newer subdivisions, often with the panel in the garage and the meter on a side wall. That layout usually makes transfer switch installation straightforward, but gas line routing and pad placement near fences and windows still need planning.",
        ],
      },
      {
        heading: "Oncor territory, gas sizing and transfer switch choices",
        body: [
          "Oncor delivers electricity across Dallas, and permitted transfer equipment protects its crews from backfeed. The choice between a whole-home automatic transfer switch, a managed system that sheds loads like the pool pump and second AC, or a manual inlet for a portable generator is really a budget and convenience decision. Whole-home automatic is the set-and-forget option; managed systems cost less; portable inlets are cheapest but require you to be home, haul the unit out and manage fuel in the dark.",
          "If the generator runs on natural gas, the gas meter and piping must support it alongside the furnace and water heater, which matters most during the exact cold snap you bought it for. Ask whether the quote includes that check. Before calling, list your must-run loads for winter and summer separately, photograph the panel, and note whether you have a pool, well or medical equipment.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will a generator keep my Dallas home heated during a winter outage?",
        a: "If it is sized for the heating load, yes. A gas furnace needs electricity for its blower and controls, which is modest; electric heat strips in a heat pump draw far more. Tell the installer your heating type so the load calculation reflects a January night, not just a summer afternoon.",
      },
      {
        q: "Whole-home or portable generator for a Dallas house?",
        a: "Whole-home standby starts automatically and can carry AC, but costs the most. A portable with a proper inlet and interlock costs far less and covers essentials, but you must be home to set it up and refuel it. Never run a portable in a garage or backfeed through a dryer outlet.",
      },
    ],
  },
  "MA/boston/home-rewiring": {
    sections: [
      {
        heading: "Triple-deckers, brownstones and a century of layered wiring",
        body: [
          "Boston's housing was wired in layers. Triple-deckers in Dorchester, Jamaica Plain and Roslindale, brownstones in the South End and Back Bay, and Victorians across the city may contain knob-and-tube wiring from the early 1900s, cloth-insulated cable from the middle of the century, and modern additions spliced in during kitchen and bath remodels. Rewiring here is rarely about one bad circuit; it is about removing the oldest, least safe layers while keeping historic plaster, trim and built-ins intact.",
          "Knob-and-tube deserves special attention because insurers increasingly ask about it during home sales, and covering it with blown-in insulation can create a heat problem the original design never anticipated. A rewire plan should identify where knob-and-tube remains, which circuits are ungrounded, and whether the panel and service can support modern loads like induction ranges, heat pumps and EV charging.",
        ],
      },
      {
        heading: "Permits, Eversource and living in the house during the work",
        body: [
          "Eversource provides electric service in Boston, and rewiring is permitted and inspected, with the scope spelled out so the inspector and the homeowner agree on what was replaced. In multi-unit buildings, coordination matters: common-area circuits, separate meters and who pays for what should be settled before walls open. Ask how the electrician will fish new cable through finished walls with minimal plaster damage, and how patching is handled, because that decision drives much of the final cost.",
          "Most homeowners stay in the house during a rewire, with power restored to key areas each evening, but a full rewire of an occupied triple-decker still means dust, noise and rooms out of service in rotation. Before calling, gather any home inspection report, note where two-prong outlets remain, and list the additions you want, such as grounded kitchen circuits or a charger, so they can be roughed in while walls are open.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does knob-and-tube wiring have to be removed in a Boston home?",
        a: "Not always by law, but insurers may require removal or charge more, and it cannot safely be buried in insulation or extended. Many buyers and lenders treat active knob-and-tube as a defect to cure, so removal during a rewire is usually the practical answer.",
      },
      {
        q: "How much plaster damage does a rewire cause?",
        a: "A careful electrician fishes cable through wall cavities and uses small access holes, especially in historic homes, but some openings are unavoidable around panels, switches and ceilings. Ask upfront how holes are made, who patches them, and whether trim and built-ins are protected.",
      },
    ],
  },
  "WA/seattle/home-rewiring": {
    sections: [
      {
        heading: "Craftsman bungalows and the knob-and-tube question",
        body: [
          "Seattle's Craftsman bungalows in Ballard, Wallingford, Greenwood and West Seattle were built in the 1900s through 1930s, and many still have knob-and-tube wiring in walls and attics, sometimes alongside newer circuits added over the decades. The wiring itself is only part of the issue: it has no ground, its insulation grows brittle with age, and it was never meant to be covered by the attic insulation Seattle homes now have. Rewiring replaces that system with grounded circuits sized for how people actually live, with home offices, heat pumps and induction cooking.",
          "Mid-century ramblers and split-levels present a different version of the same problem: aluminum branch wiring in some homes of that era, undersized panels, and too few circuits for a modern kitchen. The right scope depends on what is actually in the walls, which is why an in-person assessment beats a phone quote.",
        ],
      },
      {
        heading: "Seattle City Light, permits and planning around occupancy",
        body: [
          "Seattle City Light is the municipal utility, and service or panel work is coordinated with its requirements alongside city permits and inspection. If you are adding a heat pump, EV charger or accessory dwelling unit, the rewire is the moment to size the service for all of it at once, rather than opening walls twice. Ask whether the quote includes grounding and bonding updates, smoke and carbon monoxide alarm circuits where required, and labeling the new panel properly.",
          "Seattle's tight lots and finished basements can complicate routing, but they also reward planning: basement ceilings, closets and chases become pathways that limit damage to original woodwork and plaster. Before calling, note where two-prong outlets remain, whether breakers trip under normal loads, and any insurer or inspection comments about wiring type. Those details let an electrician scope the job honestly.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will my insurer care about knob-and-tube in a Seattle home?",
        a: "Often, yes. Many insurers ask about knob-and-tube and may limit coverage or require removal, particularly where it is covered by insulation. If you are buying or selling, expect the question and budget accordingly.",
      },
      {
        q: "Can I live in the house during a rewire?",
        a: "Usually yes. Electricians typically work room by room and restore power to essential areas daily, though kitchens and bathrooms may be out of service in rotation. A full rewire still involves dust and noise, so ask for the sequence before work starts.",
      },
    ],
  },
  "OR/portland/home-rewiring": {
    sections: [
      {
        heading: "Old Portland houses and wiring that predates the appliances",
        body: [
          "Portland's older neighborhoods, Alberta, Irvington, Sellwood, St. Johns and the bungalow streets of the east side, are full of homes built between 1900 and 1940. Many still contain knob-and-tube wiring, fuse panels or early breaker boxes, and ungrounded outlets throughout. The houses are solidly built, which is exactly why owners rewire rather than move: the structure has another century in it, but the electrical system was designed for lights and a radio, not heat pumps, induction ranges and home offices.",
          "A rewire in these homes is as much carpentry awareness as electrical work. Original fir floors, picture rails and built-in hutches are worth protecting, and a good electrician plans cable routes through basements, attics and closets to keep plaster openings small and patchable.",
        ],
      },
      {
        heading: "PGE and Pacific Power, permits and future loads",
        body: [
          "Depending on the neighborhood, Portland homes are served by Portland General Electric or Pacific Power, and service changes are coordinated with the utility alongside city permits and inspection. Portland homeowners frequently combine a rewire with a panel upgrade, a heat pump conversion or an EV charger, and doing them together avoids paying for the same wall openings and inspections twice. Ask whether the service size being installed accounts for the loads you plan in the next decade, not just today's.",
          "Before calling, check whether your panel uses fuses or breakers, look for two-prong outlets, and note any rooms where lights dim when appliances start. If a home inspection mentioned knob-and-tube or aluminum wiring, have that report ready. It helps the electrician distinguish a targeted repair from a full rewire, and gives you a scope you can compare across quotes.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know if my Portland home still has knob-and-tube?",
        a: "Look in the attic or basement for pairs of single wires running through ceramic knobs and tubes, and check for ungrounded two-prong outlets. An electrician can confirm quickly and tell you whether it is active or abandoned.",
      },
      {
        q: "Should I upgrade the panel during a rewire?",
        a: "If the panel is a fuse box, undersized, or a brand with a poor safety record, yes. Combining panel and rewire work shares permit, inspection and wall-opening costs, and leaves capacity for heat pumps and EV charging later.",
      },
    ],
  },
  "GA/atlanta/home-rewiring": {
    sections: [
      {
        heading: "From Grant Park Victorians to postwar ranches",
        body: [
          "Atlanta rewiring jobs split into two families. In Grant Park, Inman Park, Virginia-Highland and West End, Victorian and Craftsman homes may still carry knob-and-tube or cloth-insulated wiring layered with decades of additions. In the postwar ranches and split-levels of Decatur, East Atlanta and the inner suburbs, the issue is more often aluminum branch wiring from the late 1960s and early 1970s, undersized panels, and kitchens with far too few circuits. Both end at the same place: a system that cannot safely carry modern loads.",
          "Atlanta summers make the stakes concrete. Air conditioning runs hard for months, and marginal connections heat up under sustained load. Flickering lights when the AC starts, warm outlet covers, or breakers that trip on hot afternoons are symptoms worth taking seriously rather than resetting and forgetting.",
        ],
      },
      {
        heading: "Georgia Power, permits and combining projects",
        body: [
          "Georgia Power provides electric service in Atlanta, and rewiring is permitted and inspected, with utility coordination when the service or meter equipment changes. Many homeowners pair a rewire with a panel upgrade, a dedicated EV charger circuit, or wiring for a finished basement or accessory unit. Planning those together is cheaper than reopening walls, and the load calculation done for the rewire tells you whether the existing service can carry the additions.",
          "Before calling, note the age of the home, whether outlets are two-prong, and any inspection or insurer comments about wiring type. Photograph the panel label as well. That information separates a full rewire from a partial one, for example replacing only the aluminum branch circuits or only the knob-and-tube sections, which can be the honest scope for some Atlanta homes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is aluminum wiring in an Atlanta ranch house dangerous?",
        a: "Aluminum branch wiring from that era can loosen at connections and overheat if it was not terminated with rated devices. Options range from approved connector retrofits to full rewiring. An electrician should inspect the actual terminations before recommending.",
      },
      {
        q: "Do I need a full rewire or a partial one?",
        a: "It depends on what is in the walls. If only some circuits are knob-and-tube or aluminum, a partial rewire may be sufficient and far less disruptive. The assessment should map wiring types room by room so the scope is evidence-based.",
      },
    ],
  },
  "NY/albany/ev-charger-installation": {
    sections: [
      {
        heading: "Cold winters make home charging matter more in Albany",
        body: [
          "Albany winters are hard on electric vehicles: cold batteries accept charge more slowly and range drops, which makes reliable overnight home charging more valuable than public top-ups in a snowy parking lot. A Level 2 charger in the garage means leaving each morning with a full, preconditioned car, warming the cabin while still plugged in instead of spending battery on heat. For commuters driving to state offices, hospitals and campuses around the Capital District, that routine is the main reason to install at home.",
          "Housing shapes the job. Older homes in Center Square, Pine Hills and the South End may have smaller panels and detached garages, while suburban homes in Colonie, Bethlehem and Guilderland usually have attached garages close to the panel. Distance from panel to parking spot is the single biggest cost driver, so measure it before comparing quotes.",
        ],
      },
      {
        heading: "National Grid, panel capacity and load management",
        body: [
          "National Grid provides electric service in Albany, and charger installation is permitted and inspected. The first question is panel capacity: a 100-amp service in an older home may still support charging with a load-management device that pauses the charger when the house load peaks, avoiding a full service upgrade. Ask the electrician to show the load calculation either way, rather than accepting a blanket yes or no.",
          "Also ask about current utility and state incentive programs for chargers and panel work, since offerings change and paperwork usually has to start before installation. Before calling, photograph your panel with the door open, note where the car parks, and decide whether one charger now or a second later is the plan, because running conduit sized for two chargers during the first install is far cheaper than redoing it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can my older Albany home support a Level 2 charger?",
        a: "Often yes, sometimes with load management. A load calculation based on your panel size and existing loads decides whether a standard circuit, a managed charger or a panel upgrade is the right path.",
      },
      {
        q: "Should the charger go inside or outside the garage?",
        a: "Inside is more convenient in Albany winters and protects the equipment, but a properly rated outdoor installation is fine where the car parks outside. Either way, the circuit needs GFCI protection and a permitted installation.",
      },
    ],
  },
  "AL/huntsville/ev-charger-installation": {
    sections: [
      {
        heading: "A tech workforce and long suburban drives",
        body: [
          "Huntsville's economy runs on engineering, defense and space work around Redstone Arsenal and Cummings Research Park, and EV adoption among that workforce is visibly ahead of much of Alabama. Commutes from Madison, Harvest, Meridianville and Hampton Cove are long enough that home Level 2 charging is the difference between an EV that fits daily life and one that needs constant public charging. Overnight charging also suits the climate: the car preconditions in the garage instead of baking or freezing in a lot.",
          "Most Huntsville-area homes are newer suburban construction with attached garages, which usually makes installation straightforward. The variables are panel location, often on an exterior wall or in a utility area far from the garage, and whether the panel has spare capacity alongside two air conditioning systems running through a long cooling season.",
        ],
      },
      {
        heading: "Huntsville Utilities, TVA power and planning for a second EV",
        body: [
          "Huntsville Utilities delivers electricity locally, sourced through TVA, and charger circuits are permitted and inspected. Ask about any current utility programs for EV charging or off-peak rates, since charging overnight can cost noticeably less than charging at peak hours, and program rules change. A charger with scheduling built in makes that automatic.",
          "Before calling, photograph the panel, note the distance to where the car parks, and think about whether a second EV is likely. Running a larger conduit or a subpanel in the garage during the first installation is a modest extra that saves a second project later, especially in three-car garages common in newer subdivisions. Also confirm the charger connector matches your vehicle and whether a hardwired unit or a plug-in outlet suits your plans.",
        ],
      },
    ],
    faqs: [
      {
        q: "How fast will a Level 2 charger charge my car at home?",
        a: "Typically enough to refill a day's commuting overnight with room to spare. Exact speed depends on the circuit size and what the vehicle can accept; your electrician can match the circuit to the car rather than oversizing by default.",
      },
      {
        q: "Do I need a panel upgrade for an EV charger in Huntsville?",
        a: "Not usually in newer homes, but two AC systems plus electric heat can fill a panel's calculated capacity. A load calculation settles it, and load management is an option if capacity is tight.",
      },
    ],
  },
  "OR/salem/ev-charger-installation": {
    sections: [
      {
        heading: "State workers, commuters and Oregon's EV habits",
        body: [
          "Salem sits on the I-5 corridor between Portland and Eugene, with a large state-government workforce and plenty of commuters who drive real miles every day. Oregon has long had above-average EV adoption, and home Level 2 charging is what makes that practical through wet winters: plug in at night, leave with a full battery and a preconditioned cabin, and skip public chargers in the rain. For households driving to Portland or Corvallis regularly, overnight charging is the core of the ownership experience.",
          "Salem housing ranges from older homes near downtown and South Salem to newer subdivisions in West Salem and Keizer. Older homes may have 100-amp panels and detached garages, while newer ones usually have attached garages and spare capacity. The distance from panel to parking spot and the panel's calculated load decide the scope.",
        ],
      },
      {
        heading: "PGE service, permits and incentives worth checking",
        body: [
          "Portland General Electric serves most of Salem, and charger installation is permitted and inspected. Oregon and utility incentive programs for chargers and panel upgrades have changed over time, so ask the installer what is currently available and whether applications must be filed before work begins. Missing a paperwork deadline is an avoidable way to lose money.",
          "Before calling, photograph your panel, measure the run to the garage, and decide whether you want a hardwired charger or a receptacle for a plug-in unit. Hardwired is cleaner and suits outdoor or carport parking; a receptacle offers flexibility if you move. If a second EV is plausible, say so, since conduit and capacity planned now are far cheaper than a second installation later.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a 100-amp panel in an older Salem home handle EV charging?",
        a: "Sometimes, especially with a load-management device that pauses charging when household demand peaks. A load calculation will show whether that works or whether a panel upgrade is the better investment.",
      },
      {
        q: "Are there incentives for home chargers in Salem?",
        a: "Programs from the state and utilities change periodically and often require pre-approval. Ask your installer to confirm current offerings before signing, and keep the permit and inspection records the programs require.",
      },
    ],
  },
  "GA/atlanta/generator-installation": {
    sections: [
      {
        heading: "Ice storms, summer thunderstorms and Atlanta's tree canopy",
        body: [
          "Atlanta loses power in two distinct ways. Winter ice storms coat the city's dense tree canopy until limbs come down on lines, and a single street in Buckhead or Decatur can sit dark for days while the next street over never flickers. Summer brings the opposite problem: fast afternoon thunderstorms that drop trees and knock out feeders just when air conditioning is working hardest. In both cases the outage is local and unpredictable, which is exactly the situation a standby generator handles well — it starts on its own whether you are home or not.",
          "What the generator has to carry differs by season. In January the critical loads are the furnace blower or heat pump, refrigerator and lights; in July it is central air conditioning, which is the single biggest draw in most Atlanta homes. An electrician sizing a system here should ask which season worries you more, because a unit chosen only for winter essentials will disappoint in a humid August outage, while a whole-home unit with load management can run the AC and shed the dryer or oven until utility power returns.",
        ],
      },
      {
        heading: "Gas service, panel capacity and Georgia Power territory",
        body: [
          "Most in-town Atlanta homes have natural gas, and a gas standby generator avoids the refuelling problem during a multi-day ice event. The catch is supply: the existing gas line and meter were sized for a furnace, water heater and range, and adding a generator can exceed that capacity. Ask whether the quote includes a gas load calculation and coordination with the gas utility if a larger meter is needed — discovering the shortfall after installation means a generator that falters exactly when the AC kicks on.",
          "Georgia Power delivers electricity across most of the metro, and the transfer switch has to be permitted and inspected so your generator can never feed power back into lines crews are repairing. Placement needs clearance from windows and doors for carbon monoxide safety, and on Atlanta's sloped, wooded lots that sometimes means a level pad and a longer trench run than expected. Before calling, photograph your panel and gas meter, note your AC tonnage from the outdoor unit's label, and decide which rooms truly need cooling during an outage.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long can an Atlanta standby generator run during an ice-storm outage?",
        a: "A natural-gas unit runs as long as gas service continues, which is usually unaffected by ice. Propane units depend on tank size, so runtime planning matters more. Either way, the generator should be exercised regularly and serviced so it starts after months of sitting idle.",
      },
      {
        q: "Will a generator keep my Atlanta home cool in a summer outage?",
        a: "Only if it is sized for the air conditioner, including its higher starting current. Many homeowners choose load management that runs the AC while temporarily shedding the dryer, oven or pool equipment. A load calculation from your equipment nameplates settles what is realistic.",
      },
    ],
  },
  "NC/charlotte/generator-installation": {
    sections: [
      {
        heading: "Hurricane remnants and ice: Charlotte's two outage seasons",
        body: [
          "Charlotte sits far enough inland that hurricanes arrive weakened, but weakened is not harmless — storms tracking up through the Carolinas have repeatedly left Mecklenburg County neighborhoods without power for days, with saturated soil letting tall pines and oaks topple onto lines. Winter adds ice storms that do the same damage more slowly. For many Charlotte homeowners the trigger to buy a generator is not a single dramatic event but the second or third multi-day outage in a few years, often with a home office, a freezer full of food or a medical device in the house.",
          "Housing here shapes the electrical work. Much of Charlotte's growth is newer subdivisions in places like Ballantyne, Steele Creek and the northern suburbs, where panels are modern but often already full, while older neighborhoods closer in may have smaller services. A generator project frequently pairs with panel work: making room for the transfer equipment, correcting double-tapped breakers, or upgrading a service that was never sized for today's loads.",
        ],
      },
      {
        heading: "Duke Energy, natural gas and load management choices",
        body: [
          "Duke Energy serves Charlotte, and the interconnection rules are straightforward but not optional: permitted transfer equipment, inspection, and clearances so the generator cannot backfeed the grid. On the fuel side, Piedmont Natural Gas serves much of the area, and the same sizing question applies as anywhere — the gas line must supply the generator on top of the furnace and water heater, or the unit will struggle under load on the coldest night of the year.",
          "Charlotte's summers are hot and humid, so air conditioning usually tops the must-run list, followed by refrigeration, well pumps in outlying areas, and sump pumps in homes with basements. Load-shedding modules let a mid-size generator carry those priorities while pausing the dryer, oven or second AC system. Before calling, list the loads you refuse to lose, check whether your home has gas service, and photograph the panel — those three things determine most of the quote.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a whole-home generator worth it in Charlotte, or is an essentials setup enough?",
        a: "It depends on what an outage costs you. If losing air conditioning in July or heat in January is merely uncomfortable, an essentials setup covering refrigeration, lights and one heating or cooling zone costs less. If someone depends on powered medical equipment or you work from home, whole-home coverage with load management is usually the better fit.",
      },
      {
        q: "Does my Charlotte generator need a permit?",
        a: "Yes — the electrical work, transfer switch and usually the gas connection are permitted and inspected. That process protects line crews from backfeed and confirms clearances for carbon monoxide safety. A reputable installer handles the paperwork as part of the job.",
      },
    ],
  },
  "FL/jacksonville/generator-installation": {
    sections: [
      {
        heading: "River city storms: why Jacksonville plans around the St. Johns",
        body: [
          "Jacksonville's geography drives its outage risk. The St. Johns River splits the city, miles of waterfront and low-lying neighborhoods sit close to sea level, and tropical systems pushing in from the Atlantic bring flooding rain and wind that drops limbs across Duval County's extensive tree cover. Even storms that make landfall elsewhere in Florida can leave Jacksonville feeders down for days. For homeowners here, a generator is less about comfort and more about keeping a hot, humid house habitable and food safe while repairs crawl through a very large city.",
          "Air conditioning is non-negotiable in a Jacksonville outage — indoor temperatures climb fast, and humidity follows. That makes the AC the sizing anchor, with refrigeration, lighting and any medical equipment behind it. Homes with pools face an extra decision: the pump is a meaningful load, and most owners either shed it during outages or accept a larger generator. An honest load calculation, done from nameplates rather than square footage, prevents the common disappointment of a generator that runs everything except the one thing you bought it for.",
        ],
      },
      {
        heading: "JEA territory, gas availability and salt-air placement",
        body: [
          "JEA provides electric service in Jacksonville, and its requirements for transfer equipment and inspection exist to keep your generator from energizing lines that crews believe are dead. Fuel choice needs local checking: natural gas is available in many but not all Jacksonville neighborhoods, so some homes use propane with a buried or above-ground tank sized for several days of runtime. If propane is the route, ask how refills are handled when roads are flooded and every customer calls at once.",
          "Placement deserves thought near the coast and river. The pad should sit above expected standing water, exhaust must clear windows and doors, and enclosures rated for coastal conditions resist the salt air that corrodes ordinary steel. Before calling, confirm whether your street has gas service, photograph your panel and meter, and note the tonnage on your outdoor AC unit — those details decide most of the design.",
        ],
      },
    ],
    faqs: [
      {
        q: "How big a generator does a Jacksonville home need to run air conditioning?",
        a: "It depends on the AC tonnage and what else must run at the same time. Starting current for the compressor is the hard part. Many homes use a mid-size unit with load management that pauses the pool pump, dryer or water heater while the AC runs; a load calculation gives the real answer for your house.",
      },
      {
        q: "Natural gas or propane for a Jacksonville standby generator?",
        a: "Where gas service exists, it removes refuelling worries during a long storm recovery, provided the line and meter can supply the generator plus your other gas appliances. Where it does not, propane works well if the tank is sized for the runtime you want and refill access is planned in advance.",
      },
    ],
  },
  "FL/orlando/generator-installation": {
    sections: [
      {
        heading: "Inland hurricanes still leave Orlando dark",
        body: [
          "Orlando's distance from the coast softens hurricane winds but does not spare the city: storms crossing the peninsula have repeatedly knocked out power across Orange and Seminole counties, and Central Florida's near-daily summer thunderstorms cause shorter outages all season. The pattern homeowners describe is a few long, miserable days after a major storm, then a steady drip of brief interruptions. A standby generator answers both — automatic start for the long event, and no scrambling with extension cords and a portable unit in the rain for the short ones.",
          "Heat is the real enemy in an Orlando outage. Without air conditioning, indoor temperatures and humidity become a health issue for older residents and small children within hours, which is why most generator conversations here start with the AC. Newer subdivisions around Lake Nona, Horizon West and Winter Garden often have large homes with two AC systems; running both at once demands a substantially bigger generator, so many owners choose to cool one zone and shed the rest.",
        ],
      },
      {
        heading: "OUC and Duke Energy, HOA rules and placement",
        body: [
          "Electric service in Orlando is split mainly between OUC in the city and Duke Energy in surrounding areas, and either way the transfer equipment must be permitted and inspected so the generator can never backfeed the grid. Many Orlando neighborhoods also have HOA rules about generator placement, screening and noise, so check your covenants before choosing a spot — moving a pad after installation is expensive.",
          "Natural gas availability varies by neighborhood; where it is absent, propane tanks are common and must be sized for multi-day runtime. Placement needs carbon-monoxide clearances from windows and doors, a pad above standing water in a region famous for afternoon downpours, and enough airflow that the unit does not overheat. Before calling, photograph your panel, note how many AC systems you have and their tonnage, and confirm whether your street has gas service.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a generator run both of my Orlando home's air conditioners?",
        a: "It can, but the generator must be sized for both compressors' starting current plus your other loads, which pushes cost up significantly. Many homeowners run one system — usually the bedrooms — and use load management to pause the second AC, dryer and oven during an outage.",
      },
      {
        q: "Do I need HOA approval for a generator in Orlando?",
        a: "In many subdivisions, yes, at least for placement and screening. Check your HOA covenants early, alongside the city or county permit, so the pad location satisfies both before concrete is poured.",
      },
    ],
  },
  "TN/nashville/home-rewiring": {
    sections: [
      {
        heading: "East Nashville cottages, 1960s ranches and what hides in the walls",
        body: [
          "Nashville's housing stock spans more than a century, and each era left different wiring behind. The Victorian and early-1900s homes in East Nashville, Germantown and Edgehill may still contain knob-and-tube circuits or early cloth-insulated cable, sometimes spliced into later additions by generations of handymen. The brick ranches built through the 1950s and 60s in Donelson, Madison and Woodbine often have two-prong outlets, undersized panels and aluminum branch wiring in some subdivisions. A rewiring project starts with identifying which of these you actually have, because the scope — and the price — follows from that, not from the square footage alone.",
          "Warning signs are usually visible before they are dangerous: outlets that will not hold a plug, lights that dim when the microwave runs, breakers that trip on ordinary loads, or a panel with no room for the circuits a modern kitchen needs. Nashville's growth means many of these houses are being renovated for resale or rental, and insurers and buyers' inspectors increasingly flag knob-and-tube and aluminum wiring. Rewiring during a renovation, while walls are already open, is far cheaper than doing it as a standalone project later.",
        ],
      },
      {
        heading: "NES service, permits and how a rewire is sequenced",
        body: [
          "Nashville Electric Service delivers power across Davidson County, and a rewire that includes a panel or service change involves coordinating the meter disconnect and reconnect with NES alongside the Metro permit and inspection. A good contractor sequences this so the house is without power for hours, not days, and tells you in advance which circuits will be down and when.",
          "Most Nashville rewires are partial rather than total: replace the hazardous or overloaded circuits, add grounded outlets where they matter most — kitchen, bathrooms, laundry, home office — and bring the panel up to modern capacity, leaving sound newer wiring in place. Full rewires make sense when knob-and-tube runs throughout or the house is gutted anyway. Before calling, photograph your panel with the door open, note any two-prong outlets and flickering circuits, and decide which rooms you cannot live without during the work.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does my Nashville home need a full rewire or just partial work?",
        a: "It depends on what is in the walls. Knob-and-tube throughout, widespread aluminum branch wiring or a chronically overloaded panel points toward a full rewire. If the problems are concentrated — one wing, the kitchen, a few ungrounded circuits — a partial rewire with a panel upgrade usually solves them for much less.",
      },
      {
        q: "Will rewiring help with insurance or selling my Nashville home?",
        a: "Often, yes. Many insurers surcharge or refuse homes with active knob-and-tube or certain aluminum wiring, and buyers' inspectors flag both. Documented rewiring with permits removes that obstacle and is a selling point in Nashville's older neighborhoods.",
      },
    ],
  },
  "VA/richmond/home-rewiring": {
    sections: [
      {
        heading: "Fan District rowhouses and the wiring of three centuries",
        body: [
          "Richmond has some of the oldest housing on the East Coast, and its wiring tells the story. Brick rowhouses in the Fan, Church Hill and Jackson Ward may contain knob-and-tube from the first electrification, cloth-insulated cable from mid-century updates, and modern Romex from the last renovation — sometimes all three spliced together in one wall. Postwar subdivisions in Henrico and Chesterfield bring their own era-specific issues: two-prong outlets, 100-amp panels that are now full, and in some 1960s-70s homes, aluminum branch wiring. Identifying what you have is the first step, because each type carries different risks and different remedies.",
          "Old-house rewiring in Richmond also means working around plaster walls, brick party walls and historic-district rules that limit what can change on the exterior. Experienced electricians fish cable through existing chases and closets to minimize plaster damage, and plan outlet locations that satisfy modern code without butchering original woodwork. If you are renovating a kitchen or bathroom anyway, that is the moment to rewire those circuits — open walls cut the cost dramatically compared with fishing through finished plaster later.",
        ],
      },
      {
        heading: "Dominion Energy, inspections and planning the work",
        body: [
          "Dominion Energy provides electric service in Richmond, and any service or panel change needs coordination for the meter work plus city or county permits and inspections. In the city, older services sometimes enter through arrangements that no longer meet code, so a rewire estimate should state plainly whether the service entrance itself is included or assumed sound.",
          "Most Richmond projects are targeted: eliminate active knob-and-tube, ground the kitchen and bathroom circuits, replace a fuse box or undersized panel, and add capacity for modern loads like a heat pump, EV charger or home office. Insurers in Virginia increasingly ask about knob-and-tube and aluminum wiring, so documented, permitted work has value beyond safety. Before calling, photograph your panel, note which outlets are two-prong, and list any circuits that trip, flicker or feel warm — that map helps an electrician scope the job honestly.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is knob-and-tube wiring in my Richmond home dangerous?",
        a: "Knob-and-tube itself was well made for its era, but it has no ground, its insulation is now decades old, and it was never designed for modern loads or for being buried under attic insulation. Where it is active and loaded, replacement is the prudent course, and many insurers require it.",
      },
      {
        q: "Can you rewire a Richmond rowhouse without destroying the plaster?",
        a: "Usually, yes. Electricians fish cable through wall cavities, closets, and existing chases, and use small access holes that patch cleanly. Some openings are unavoidable, but a contractor experienced with old Richmond houses will plan routes to keep damage minimal and tell you where patches will be needed.",
      },
    ],
  },
  "MO/saint-louis/home-rewiring": {
    sections: [
      {
        heading: "Brick two-flats, bungalows and St. Louis wiring eras",
        body: [
          "St. Louis built heavily in brick, and its neighborhoods preserve each wiring era in turn. The two-flats and four-flats of South City, the bungalows of St. Louis Hills and the older homes of Soulard and Benton Park often started with knob-and-tube, gained fuse boxes and cloth-insulated cable mid-century, and picked up partial updates ever since. County subdivisions from the postwar decades add two-prong outlets, 100-amp panels and, in some 1960s and 70s construction, aluminum branch wiring. A rewire estimate that does not start by identifying which of these your house contains is guessing.",
          "Brick construction changes the work itself. Running new cable in a masonry house means fishing through joist bays, using closets and chases, and occasionally surface raceway where walls cannot be opened — all slower than framing-era drywall work, which is why old St. Louis houses cost more per circuit to rewire. The offsetting advantage: these houses are solid, and a modern electrical system removes the single biggest objection insurers and buyers raise about them.",
        ],
      },
      {
        heading: "Ameren Missouri, city versus county permits",
        body: [
          "Ameren Missouri delivers power across the metro, and panel or service changes require coordinating the meter disconnect with Ameren plus permits and inspection from the City of St. Louis or St. Louis County, depending on the address. The two jurisdictions have their own processes, and a contractor who works both sides of the city-county line will know which applies to your house and how inspections are scheduled.",
          "Most projects here are phased: replace the panel and the worst circuits first — kitchen, bathrooms, laundry, any active knob-and-tube — then extend grounded outlets room by room as budget allows. Full rewires make sense during gut renovations, which are common in the city's rehab market. Before calling, photograph your panel or fuse box, note two-prong outlets and problem circuits, and think about future loads like central air, a workshop or an EV charger so the new panel is sized for where the house is going.",
        ],
      },
    ],
    faqs: [
      {
        q: "My St. Louis home still has a fuse box. Does that mean a full rewire?",
        a: "Not necessarily. A fuse box signals an older system, but the branch wiring may be serviceable in places. Usually the right scope is a modern panel plus replacement of knob-and-tube, ungrounded or overloaded circuits, keeping sound newer wiring. An inspection of the actual wiring decides.",
      },
      {
        q: "How disruptive is rewiring a brick St. Louis home?",
        a: "Less than most owners fear. Power is typically off for a day during panel work, then restored circuit by circuit. Fishing cable in masonry houses takes longer and may need small access holes, but a planned route through chases and closets keeps patching modest.",
      },
    ],
  },
  "OH/columbus/home-rewiring": {
    sections: [
      {
        heading: "German Village brick, Clintonville bungalows, postwar suburbs",
        body: [
          "Columbus housing runs from the brick cottages of German Village and the early-1900s homes of Clintonville and Victorian Village to the vast postwar subdivisions of the north and west sides. The oldest homes may still run knob-and-tube or cloth-insulated cable behind plaster; the postwar stock more often has two-prong outlets, 100-amp panels with no spare spaces, and in some late-1960s and 1970s subdivisions, aluminum branch wiring. Each era needs a different remedy, which is why a proper rewire quote begins with opening the panel and sampling the wiring, not with a per-square-foot guess.",
          "Columbus owners usually call for one of three reasons: an insurer flagged the wiring, a renovation exposed something alarming, or modern loads — a home office, a workshop, a heat pump, an EV charger — have outgrown the system. All three are legitimate triggers, and all three are cheaper to address together: if walls are open for a kitchen remodel, that is the moment to replace the circuits behind them rather than fishing cable through finished rooms a year later.",
        ],
      },
      {
        heading: "AEP Ohio, permits and phasing the project",
        body: [
          "AEP Ohio provides electric service in Columbus, and panel or service changes are coordinated with AEP for the meter work, alongside city permits and inspections. Older services in the urban core sometimes need the service entrance itself rebuilt to current code, so estimates should say explicitly whether that is included.",
          "Most Columbus rewires are partial and phased: new panel, grounded kitchen and bathroom circuits, elimination of active knob-and-tube or aluminum branch circuits, then additional outlets and capacity where daily life needs them. Full rewires suit gut renovations and houses where old wiring runs throughout. Before calling, photograph your panel with the door open, list two-prong outlets and tripping circuits, and note planned additions — the panel should be sized for the house you are building toward, not just the one you have.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know if my Columbus home has aluminum wiring?",
        a: "Homes built or rewired roughly between the mid-1960s and mid-1970s are the candidates. An electrician can confirm by inspecting cable markings at the panel and devices. Where aluminum branch wiring exists, the remedies range from approved connectors at every device to full circuit replacement; the right choice depends on condition and extent.",
      },
      {
        q: "Can rewiring be done in phases to spread the cost?",
        a: "Yes, and it often is. The panel and the highest-risk circuits come first, then remaining rooms in later phases. Each phase should be permitted and inspected, and planning the whole sequence up front avoids paying twice for the same wall openings.",
      },
    ],
  },
  "LA/baton-rouge/ev-charger-installation": {
    sections: [
      {
        heading: "Charging at home in Baton Rouge heat and humidity",
        body: [
          "Home charging is where most Baton Rouge EV owners actually fuel up — overnight, off-peak, without a detour. The local wrinkle is climate: garages here sit hot and humid much of the year, and both the charger and the car manage heat while charging, so a hardwired wall unit rated for the environment, mounted with airflow around it, outperforms a bargain plug-in unit baking on a sun-struck wall. Placement also has to respect how the house actually parks: many Baton Rouge homes have carports or detached garages, which means a longer cable run, sometimes trenched, from the panel to where the car sleeps.",
          "The electrical question is capacity. A Level 2 charger is one of the largest continuous loads a home can add, and older panels in neighborhoods like Old Goodwood or Broadmoor may have no room — physically or in load calculation — for a 40- or 50-amp circuit. Newer subdivisions toward Prairieville and Zachary usually have modern 200-amp services but full panels. Either way, a load calculation comes first; sometimes load management that pauses charging when the AC and dryer run avoids a service upgrade entirely.",
        ],
      },
      {
        heading: "Entergy Louisiana, permits and storm-season thinking",
        body: [
          "Entergy Louisiana provides electric service in Baton Rouge, and charger installations are permitted and inspected like other major circuits. If a panel or service upgrade is part of the job, coordination with Entergy for meter work adds scheduling steps your electrician should explain up front.",
          "Storm season deserves a thought: after a hurricane outage, a charged EV is transportation and, for some models, a power source — but only if it was charged before the storm. Owners here often set charging schedules that keep the battery fuller during hurricane season rather than running it low. Before calling, photograph your panel, measure the distance from panel to parking spot, and note whether the run crosses a driveway or slab — those details drive most of the cost difference between quotes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a panel upgrade to charge an EV in Baton Rouge?",
        a: "Not always. It depends on your service size, panel space and calculated load. Many homes add a charger with load management that slows or pauses charging when other big loads run. A load calculation gives a definite answer instead of a guess.",
      },
      {
        q: "Is a plug-in or hardwired charger better in Louisiana humidity?",
        a: "Hardwired units are generally preferred outdoors and in carports: one less connection to corrode or loosen, and they can charge at higher amperage. Plug-in units suit indoor garages where flexibility matters. Either way, the circuit needs a dedicated breaker and proper GFCI protection where code requires it.",
      },
    ],
  },
  "TX/denton/ev-charger-installation": {
    sections: [
      {
        heading: "A university town's mix of older homes and new subdivisions",
        body: [
          "Denton's housing splits into two charging scenarios. Around the university and the older neighborhoods near downtown, homes are smaller, panels are older, and parking may be a carport or a detached garage at the back of the lot — all of which complicate a charger install. In the newer subdivisions spreading toward Argyle and along the I-35 corridor, garages are attached and panels are modern, but they are often completely full of breakers. In both cases the work starts the same way: a load calculation and a look at the physical route from panel to parking spot.",
          "Texas heat matters for equipment choice. A charger mounted on a west-facing garage wall bakes every afternoon, and both charger and vehicle will throttle charging to manage temperature. A shaded or interior mounting location, a unit rated for outdoor heat, and sensible amperage settings keep overnight charging reliable through a Denton August. Most drivers do not need maximum amperage — a moderate circuit that refills the car overnight is easier on the panel and the equipment alike.",
        ],
      },
      {
        heading: "Denton Municipal Electric and what the install involves",
        body: [
          "Denton is unusual in Texas: the city runs its own utility, Denton Municipal Electric, rather than relying on the ERCOT retail market. That means service work and any meter coordination go through the city, and permits and inspections follow city process. An electrician who works in Denton regularly will know the local sequence; one driving in from Dallas may not.",
          "If the load calculation shows no headroom, options include a panel upgrade, a service upgrade, or load management that pauses charging while the AC, range or dryer run. Before calling, photograph your panel with the door open, note where the car parks relative to the panel, and check whether your vehicle or charger offers scheduled charging — overnight scheduling suits both your bill and the grid on peak summer days.",
        ],
      },
    ],
    faqs: [
      {
        q: "How fast will a Level 2 charger refill my car in Denton?",
        a: "A typical 40-amp circuit adds roughly 25 to 35 miles of range per hour, depending on the vehicle — enough to refill most commutes overnight several times over. Higher amperage helps mainly drivers with very long daily distances.",
      },
      {
        q: "My Denton panel is full. Can I still add a charger?",
        a: "Usually yes. Options include tandem breakers where the panel allows them, a subpanel, load management, or a panel upgrade. The right choice depends on the panel's condition and calculated load, which an electrician can assess in one visit.",
      },
    ],
  },
  "TX/waco/ev-charger-installation": {
    sections: [
      {
        heading: "Older Waco homes, new growth and the panel question",
        body: [
          "Waco's housing stock includes plenty of mid-century homes in neighborhoods like Castle Heights and Dean Highland, where panels may be 100-amp, full, or old enough that adding a large continuous load deserves real scrutiny. Newer growth toward Woodway, Hewitt and China Spring brings modern services but, again, panels crowded with breakers. A Level 2 EV charger is one of the biggest loads a home adds, so the first step is always a load calculation — not a guess based on the main breaker size — to see whether the service can carry charging on top of air conditioning, range and dryer.",
          "Central Texas heat shapes the rest of the install. Chargers mounted where afternoon sun hits them, or in unventilated garages, will derate in summer, and the car itself manages battery temperature while charging. A shaded mounting spot, equipment rated for the environment, and moderate amperage settings produce boring, reliable overnight charging — which is the point. Most Waco drivers cover modest daily distances, so a mid-size circuit refills the car well before morning.",
        ],
      },
      {
        heading: "Oncor territory, permits and planning the run",
        body: [
          "Oncor delivers electricity in the Waco area, and charger circuits are permitted and inspected; panel or service upgrades add coordination with Oncor for meter work. The physical run matters as much as the electrical math: a charger on the same wall as the panel is a short, inexpensive job, while a detached garage across a driveway means trenching, conduit and more labor. Quotes vary mostly on this distance, so measure it before comparing prices.",
          "If capacity is tight, load management that pauses charging when other major loads run can avoid a service upgrade, and scheduled overnight charging keeps the car ready without competing with evening AC demand. Before calling, photograph your panel, note the distance and route to the parking spot, and decide where the connector should hang so the cable reaches the charge port without crossing a walkway.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need 200-amp service to charge an EV at my Waco home?",
        a: "Not necessarily. Many 100-amp homes charge successfully with load management or a moderate-amperage circuit, provided the load calculation supports it. Others genuinely need a panel or service upgrade. The calculation, not the breaker size alone, decides.",
      },
      {
        q: "What drives the cost difference between EV charger quotes in Waco?",
        a: "Mainly distance from panel to charger, whether trenching or conduit work is needed, and whether panel or service upgrades are included. Two quotes for the same charger can differ widely because the runs differ — ask each electrician to itemize those parts.",
      },
    ],
  },
  "OH/cincinnati/panel-upgrade": {
    sections: [
      {
        heading: "Federal Pacific, Zinsco and the panels Cincinnati insurers ask about",
        body: [
          "Cincinnati's older neighborhoods — Price Hill, Westwood, Northside, Hyde Park's older streets — are full of homes whose panels date from eras when 100 amps was generous. Some still contain Federal Pacific Stab-Lok or Zinsco panels, brands whose breakers have documented failure-to-trip problems and which many insurers now flag or refuse outright. Even without a notorious brand, a panel with no spare spaces, rust at the bottom, warm breakers or a history of nuisance trips is telling you it has reached the end. A panel upgrade replaces that bottleneck with modern capacity and breaker technology, including the AFCI and GFCI protection current code expects.",
          "Capacity is the other half of the decision. Cincinnati homes are adding heat pumps, EV chargers, home offices and finished basements to services sized for a furnace, a range and lights. A load calculation determines whether a like-for-like panel swap suffices or whether the service itself should grow from 100 to 200 amps — doing the service now, while the meter is already being coordinated, is far cheaper than returning in three years for the EV charger.",
        ],
      },
      {
        heading: "Duke Energy Ohio, permits and what the day looks like",
        body: [
          "Duke Energy provides electric service in Cincinnati, and a panel upgrade involves a permit, inspection, and coordination with Duke for disconnecting and reconnecting the meter — typically a planned outage of several hours, not days. Older service entrances sometimes need rebuilding to current code at the same time: mast, meter base and grounding brought up to standard. A complete quote states whether those items are included or assumed, because that assumption is where surprise costs hide.",
          "Grounding deserves explicit attention in older Cincinnati homes, where water-service grounds may have been compromised by plumbing repairs or plastic pipe. Modern panels need proper grounding electrodes, and verifying them is part of a competent upgrade. Before calling, photograph your panel with the door open and the meter outside, note any insurer letters about the panel brand, and list the loads you plan to add — that list sizes the new panel correctly the first time.",
        ],
      },
    ],
    faqs: [
      {
        q: "My Cincinnati insurer flagged my Federal Pacific panel. How urgent is replacement?",
        a: "Treat it as a priority. The concern is breakers that may not trip on overload, which is a fire risk, and insurers increasingly surcharge or decline these panels. Replacement also restores your ability to add circuits, so it solves capacity and insurability together.",
      },
      {
        q: "Should I upgrade to 200 amps or just replace the panel?",
        a: "If your load calculation shows headroom and no major additions are planned, a modern panel at the same service size may suffice. If an EV charger, heat pump or addition is coming, upgrading the service during the same project avoids paying for meter coordination and permits twice.",
      },
    ],
  },
  "TX/houston/surge-protection": {
    sections: [
      {
        heading: "Gulf thunderstorms, hurricanes and Houston's grid swings",
        body: [
          "Houston homeowners search for whole-home surge protection after a familiar sequence: a Gulf thunderstorm rolls through, the lights flicker twice, and something expensive — an air-conditioner control board, a refrigerator, a garage-door opener — never comes back. Tropical storms and hurricanes add a second pattern. When CenterPoint Energy crews restore feeders section by section after storm damage, voltage can swing as large loads reconnect, and those restoration surges damage electronics in homes that survived the storm itself.",
          "Modern Houston homes are unusually exposed because so much of the house is now electronic. Variable-speed AC systems, tankless water heaters, pool automation, smart thermostats and EV chargers all contain circuit boards that tolerate far less voltage abuse than the motors they replaced. A plug-in strip protects one outlet; it does nothing for the hardwired equipment that costs the most to replace.",
        ],
      },
      {
        heading: "What panel-level protection covers, and what it does not",
        body: [
          "A whole-home surge protective device mounts at the main panel and clamps excess voltage before it spreads through the branch circuits. It is the right first layer for a Houston house, especially in areas with overhead lines and mature trees where lightning and switching surges are routine. It is not lightning-proofing: a direct strike on the service can overwhelm any residential device, which is why layered protection — panel device plus quality point-of-use protection for sensitive electronics — is the honest recommendation.",
          "Installation details matter more than the brand on the box. The device needs short, straight leads to the panel, a breaker sized to its specification, and a grounding system that actually works — a loose or corroded ground connection in Houston's wet clay soil undermines the whole setup. Many devices include indicator lights showing whether protection is still active after a major event. Before calling, photograph your panel with the door open and note any equipment you have already lost to a storm; that history helps an electrician size the protection properly.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will a whole-home surge protector save my AC during a Houston hurricane?",
        a: "It protects against voltage surges, including the swings that can occur when power is restored, which is when many control boards fail. It cannot protect against flooding, physical damage or a direct lightning strike to the service. Keeping the outdoor unit's disconnect off during restoration, then switching it back on once power is stable, adds another layer of caution.",
      },
      {
        q: "Do I still need plug-in surge strips if I have panel protection?",
        a: "For sensitive electronics, yes. The panel device handles large surges entering the home, while point-of-use protection guards against smaller spikes and surges generated inside the house by motors switching on and off. The two layers work together rather than replacing each other.",
      },
    ],
  },
  "TX/dallas/surge-protection": {
    sections: [
      {
        heading: "North Texas hailstorms, spring lightning and Oncor feeders",
        body: [
          "Dallas sits in the part of Texas where spring weather arrives with intent: severe thunderstorms, hail and frequent lightning from roughly March through June, plus ice events in winter that bring limbs down on lines. Homeowners here typically start searching for surge protection after losing a television, a router or an HVAC board in one of those storms — or after a neighbor does. Oncor delivers power across most of the Dallas area, and restoration after storm damage means feeders switching and loads reconnecting, which produces its own voltage transients.",
          "The equipment at risk in a Dallas home has changed. Central air conditioning with electronic controls runs hard for months, pool equipment and sprinkler controllers sit outdoors at the end of long wire runs, and home offices concentrate computers and networking gear on a few circuits. Outdoor circuits deserve special mention: a surge arriving through a pool light or landscape-lighting transformer can travel back into the panel and out through the rest of the house.",
        ],
      },
      {
        heading: "Sizing and installing protection in a Dallas panel",
        body: [
          "Panel-level surge protection is rated by how much surge current it can absorb and the voltage it lets through to your equipment. An electrician should match the device to your service size, confirm the panel has space or a suitable mounting arrangement, and check the grounding electrode system — in Dallas's expansive clay soils, ground rods and connections deserve a visual check rather than an assumption. Short lead lengths between the device and the panel are not cosmetic; every extra foot of wire reduces how well the device clamps a fast-rising surge.",
          "Ask whether the device has status indicators and a replaceable module, because surge protection is partly sacrificial: after absorbing enough events, protection degrades, and you want to know when that happens. Homes with a standby generator or solar inverter should mention it up front, since protection placement relative to transfer equipment affects what is covered during an outage. Before calling, note which electronics you have lost, photograph the panel, and check whether your pool or outdoor circuits have their own protection.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is whole-home surge protection worth it in Dallas?",
        a: "For most homes with modern HVAC electronics, a home office or pool equipment, yes — one panel device protects every circuit, including hardwired equipment no plug-in strip can reach. It reduces risk rather than eliminating it, and it works best combined with point-of-use protection for sensitive electronics.",
      },
      {
        q: "Where does a surge protector get installed, at the meter or the panel?",
        a: "Residential devices are usually installed at the main panel, where they can be inspected and replaced. Meter-base devices exist but are typically utility-controlled. What matters most is short leads, correct breaker sizing and a sound grounding system.",
      },
    ],
  },
  "FL/tampa/surge-protection": {
    sections: [
      {
        heading: "Lightning alley: why Tampa Bay homes take surges seriously",
        body: [
          "The Tampa Bay area is one of the most lightning-active places in the United States, and summer afternoons follow a pattern locals know well: heat builds, storms fire up over the bay and the Gulf, and neighborhoods from Brandon to Carrollwood take strikes that knock out electronics streets away from the actual hit. Surges do not need a direct strike — lightning hitting a tree, a nearby line or even the ground near buried cables induces voltage that travels into homes through power, cable and phone lines alike.",
          "Tampa Electric serves the city, and much of the housing stock — ranch homes from the postwar decades through newer subdivisions toward Riverview and Wesley Chapel — runs central air conditioning nearly year-round. That AC system, with its electronic control board, is often the most expensive surge casualty, followed by pool pumps, refrigerators and the growing list of smart devices. Hurricane season layers on restoration surges when feeders come back after storm damage.",
        ],
      },
      {
        heading: "Layered protection for a Florida home",
        body: [
          "In Tampa, a single panel device is the starting point, not the whole answer. The panel surge protector handles large events entering on the power service; point-of-use protection covers sensitive electronics; and incoming cable or satellite lines should have their own grounding and protection, since a surge entering through a coax line bypasses the panel device entirely. An electrician who only talks about the panel box is giving you half the picture.",
          "Florida's sandy soils make grounding worth verifying rather than assuming, and older Tampa homes sometimes have panels with no spare space, which affects how a device mounts. Ask about the device's surge-current rating, its status indicators, and whether the module is replaceable after a major event. If you have a pool, mention it — pool equipment at the far end of a yard is a common surge entry point. Before calling, list what you have lost in past storms and photograph the panel and any outdoor equipment panels.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can surge protection stop lightning damage in Tampa?",
        a: "No device can guarantee protection from a direct strike, and anyone promising that is overselling. What panel-level protection does well is absorb the far more common induced surges from nearby strikes and utility switching — the events that quietly kill AC boards and electronics across Tampa Bay every summer.",
      },
      {
        q: "My surge protector's light went out after a storm. What does that mean?",
        a: "On most devices the indicator shows whether protection is still active. A dark or red light after a major event usually means the protective module sacrificed itself and needs replacement. The circuits still have power, but they no longer have surge protection until the module is changed.",
      },
    ],
  },
  "FL/orlando/surge-protection": {
    sections: [
      {
        heading: "Central Florida storms and Orlando's afternoon lightning",
        body: [
          "Orlando's summer routine is famous: by mid-afternoon, thunderstorms build over the peninsula and unload lightning across the metro, from downtown to Lake Nona and out toward the attractions corridor. For homeowners the damage pattern is steady rather than dramatic — a router here, a garage-door opener there, an air-conditioner board every few years — until someone adds it up and starts searching for whole-home protection. OUC serves the city itself, with Duke Energy covering much of the surrounding area, and both networks see heavy storm-season switching.",
          "Orlando homes concentrate risk in predictable places. Central AC runs most of the year, pool equipment sits at the end of long outdoor runs in many neighborhoods, and newer construction is loaded with smart switches, connected thermostats and EV charging. Each of those devices contains electronics far more delicate than the appliances they replaced, and none of the hardwired ones can be protected by a plug-in strip.",
        ],
      },
      {
        heading: "What to ask an electrician before installing",
        body: [
          "Start with the panel: is there space for a breaker-mounted or externally mounted device, and is the panel itself in good condition? Older Orlando homes sometimes still have panels that insurers dislike, and surge protection is not a reason to keep a panel that should be replaced — the two projects pair naturally. Next, grounding: Florida's sandy soil can make ground rods less effective, so ask whether the grounding system will be checked, not just assumed.",
          "Then talk layers. The panel device is the first line for surges entering on the power service; cable and internet lines entering the house need their own grounding and protection; and sensitive electronics still benefit from point-of-use protection. Ask about surge-current rating, status indicators and replaceable modules, because in Central Florida a device will eventually absorb a serious event and you want to know when its protection is spent. Before calling, photograph the panel, note past storm losses, and mention any pool, solar or generator equipment.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Orlando's lightning really damage homes that often?",
        a: "Damage usually comes from induced surges — lightning striking nearby lines, trees or ground — rather than direct hits, and Central Florida's storm frequency makes those events routine. The losses tend to be electronics and control boards rather than anything dramatic, which is why they accumulate unnoticed.",
      },
      {
        q: "Will a panel surge protector protect my pool equipment?",
        a: "It protects the circuits feeding the pool equipment from surges entering through the panel, which covers the most common path. Equipment at the far end of a long yard run can also pick up surges locally, so an electrician may recommend additional protection at the pool subpanel.",
      },
    ],
  },
  "GA/atlanta/surge-protection": {
    sections: [
      {
        heading: "Ice, thunderstorms and Atlanta's tree-lined feeders",
        body: [
          "Atlanta's surge problem arrives in two seasons. Summer thunderstorms drop limbs across the city's dense tree canopy and onto Georgia Power lines, producing flickers and switching surges across whole neighborhoods. Winter ice storms do the same damage more slowly, and the restoration that follows — feeders re-energizing section by section — sends its own voltage swings into homes. Homeowners in Buckhead, Decatur, East Atlanta and the suburbs all know the pattern: power blinks, comes back, and something electronic does not.",
          "The modern Atlanta home gives surges plenty of targets. Heat pumps and furnaces with electronic controls, tankless water heaters, home offices, smart lighting and EV chargers all depend on circuit boards. Older in-town homes add another wrinkle: panels that have been added onto for decades, sometimes with grounding that no longer meets current expectations. Surge protection installed on a questionable panel or weak ground delivers only part of its rated performance.",
        ],
      },
      {
        heading: "Installing protection that actually performs",
        body: [
          "A panel-mounted surge protective device clamps excess voltage before it spreads through branch circuits, but its real-world performance depends on installation details: leads kept as short and straight as possible, the correct breaker, and a verified grounding path. In Atlanta's older housing stock, an electrician should look at the whole picture — panel condition, grounding electrode, and whether incoming cable or internet lines are properly bonded, since surges entering on those lines bypass the panel device completely.",
          "Ask about the device's surge-current capacity, its let-through voltage, and whether it has status indicators with a replaceable module. Homes with a standby generator should say so before the quote, because where protection sits relative to the transfer switch determines what is covered while running on generator power. Before calling, photograph the panel with the door open, note equipment lost in past storms, and mention any home-office or medical equipment that makes protection urgent rather than optional.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need surge protection if my Atlanta home has underground lines?",
        a: "Underground service reduces some exposure but does not eliminate surges. Switching events on the utility network, lightning strikes elsewhere on the feeder and surges generated inside the home still reach your equipment. Panel protection remains worthwhile, particularly for hardwired HVAC electronics.",
      },
      {
        q: "Can a surge protector be added to an older Atlanta panel?",
        a: "Usually yes, if the panel is in sound condition and has space or room for an external mount. If the panel is obsolete, corroded or overcrowded, replacing it and adding protection in the same project is often the better long-term answer.",
      },
    ],
  },
  "TN/nashville/surge-protection": {
    sections: [
      {
        heading: "Middle Tennessee storms and Nashville's growth",
        body: [
          "Nashville's weather gives surge protection a clear job. Spring brings severe thunderstorms and tornado outbreaks across Middle Tennessee; summer adds near-daily storm chances; and winter ice occasionally brings down limbs and lines across Davidson County. Nashville Electric Service distributes power in the city, and after storm damage the restoration process — feeders switching, neighborhoods reconnecting — produces voltage transients that damage electronics in homes the storm never touched.",
          "The city's building boom matters electrically. Newer homes in areas like Donelson, Hermitage and the suburbs are packed with electronic loads: variable-speed HVAC, smart panels and switches, EV chargers, home offices. Older homes in East Nashville, Inglewood and closer-in neighborhoods may have panels and grounding from an era when a house had a fraction of today's electronics. Both ends of that spectrum benefit from panel-level protection, for slightly different reasons.",
        ],
      },
      {
        heading: "What good installation looks like in Nashville",
        body: [
          "The device mounts at the main panel and needs short, straight leads, a correctly sized breaker and a grounding system that has actually been checked. In older Nashville homes that check sometimes finds a ground rod connection that has corroded or a bonding jumper that was never installed, and fixing that is part of doing the job properly. Incoming cable and internet lines should be bonded and protected too, since a surge arriving on a coax line ignores the panel device entirely.",
          "Ask about surge-current rating, status indicators and whether the protective module can be replaced after a major event — protection is partly sacrificial, and in Middle Tennessee's storm climate a device will eventually take a serious hit. If you have a generator, pool or detached garage with its own panel, mention it so protection covers those paths as well. Before calling, photograph the panel, list past storm losses, and note any equipment — medical devices, office gear, musical instruments and studio equipment in a music city — that you cannot afford to lose.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will surge protection help during Nashville tornado season?",
        a: "It protects against the voltage surges that accompany storm damage and power restoration, which is when much electronic equipment actually fails. It cannot protect against physical storm damage or flooding, and unplugging sensitive electronics during a severe storm remains a sensible extra step when you are home.",
      },
      {
        q: "How long does a whole-home surge protector last?",
        a: "It depends on how many surges it absorbs. Devices degrade gradually with each event, which is why status indicators matter — they tell you when protection is spent. In storm-prone areas, checking the indicator after major weather is a good habit.",
      },
    ],
  },
  "TX/austin/electrical-inspection": {
    sections: [
      {
        heading: "Buying, selling or insuring an Austin home",
        body: [
          "Electrical inspections in Austin usually start with a transaction. A buyer under contract gets a general home inspection that flags a panel brand, aluminum wiring in a 1970s home, or a tangle of DIY work in the attic, and suddenly an electrician's written opinion decides whether the deal moves. Sellers order them too, after an insurer asks questions about an older panel in a home in Circle C, Hyde Park or anywhere the housing stock predates modern codes. Austin Energy serves the city, and its requirements for service work are part of what a thorough inspection checks against.",
          "The other trigger is a symptom: breakers that trip without an obvious cause, lights that flicker when the AC starts, outlets that feel warm, or a burning smell nobody can locate. Austin's long, hot cooling season stresses connections for months at a time, and a connection that is merely loose in April can overheat by August. An inspection that only looks at the panel and never opens a device box or checks the attic runs will miss exactly those problems.",
        ],
      },
      {
        heading: "What a real inspection covers, and what you receive",
        body: [
          "Expect the panel to be opened and checked for breaker condition, double-tapped conductors, corrosion and proper sizing; the grounding and bonding system verified; a sample of outlets and switches tested, including GFCI protection in kitchens, bathrooms, garages and outdoors; attic and crawlspace wiring looked at where accessible; and smoke and carbon-monoxide detector placement noted. In older Austin homes the inspector should specifically address aluminum branch wiring, ungrounded outlets and any remaining fuse equipment, because those items drive insurance and resale decisions.",
          "The deliverable matters as much as the visit. You should receive a written report that separates safety hazards from code upgrades and cosmetic issues, with photographs, so you can prioritize spending and show an insurer or buyer exactly what was found and fixed. Ask before booking whether the report is itemized that way, whether minor corrections can be made during the visit, and how the findings are priced if you proceed. Before calling, gather any home-inspection report, insurer letter or panel photographs you already have.",
        ],
      },
    ],
    faqs: [
      {
        q: "How is an electrical inspection different from a home inspection in Austin?",
        a: "A general home inspector flags visible concerns but does not open panels or test circuits in depth. A licensed electrician's inspection goes inside the panel and devices, verifies grounding and protection, and produces findings an insurer or buyer can act on. The two reports complement each other.",
      },
      {
        q: "Will an inspection tell me if my Austin panel needs replacing?",
        a: "Yes — panel condition, brand, capacity and signs of overheating are core inspection items. If replacement is recommended, the report should explain why in specific terms, such as corrosion, breaker failure or insufficient capacity for planned loads like an EV charger.",
      },
    ],
  },
  "CA/san-diego/electrical-inspection": {
    sections: [
      {
        heading: "Coastal corrosion, older neighborhoods and San Diego homes",
        body: [
          "San Diego's electrical inspection requests follow the housing stock. Homes in older neighborhoods — North Park, Clairemont, Allied Gardens, parts of Chula Vista and National City — date from decades when panels were smaller, outlets were ungrounded and aluminum wiring appeared in some construction. Buyers discover these items during escrow, insurers ask about them at renewal, and homeowners planning solar, battery storage or an EV charger learn that the existing panel decides what is possible. SDG&E is the utility, and its service requirements frame any upgrade the inspection recommends.",
          "The coast adds a failure mode inland cities see less: salt air corrodes outdoor panels, meter equipment and connections, especially in beach communities and homes with panels on exterior walls. Corrosion raises resistance, resistance makes heat, and heat is what turns a marginal connection into a hazard. An inspection here should pay particular attention to the service equipment, outdoor outlets and lighting, and any panel showing rust, even if everything still works.",
        ],
      },
      {
        heading: "What the inspection should check and document",
        body: [
          "A thorough visit opens the panel to check breaker condition, conductor terminations, double taps and signs of overheating; verifies grounding and bonding; tests GFCI protection where water is present; samples outlets and switches; and looks at accessible attic wiring for damaged insulation, open junction boxes and unpermitted additions. In San Diego, add the outdoor equipment: panel enclosures, disconnects, pool and spa circuits, and landscape lighting transformers all live in the salt air.",
          "You should leave with a written, photographed report that ranks findings — immediate hazards first, then reliability and capacity issues, then optional upgrades — because that ranking is what lets a buyer negotiate, a seller prioritize, or an insurer close a file. Ask whether the electrician can correct minor items during the visit and whether the report distinguishes code requirements from recommendations. Before calling, have any escrow inspection report, insurer notice or solar/EV quote handy; the inspection is far more useful when it answers the specific question you are facing.",
        ],
      },
    ],
    faqs: [
      {
        q: "My San Diego insurer asked about my panel. What will an inspection show?",
        a: "It documents the panel's brand, age indicators, condition and capacity, plus the state of grounding and any hazards. Insurers typically want evidence that obsolete or damaged equipment has been replaced, so a photographed report before and after any work is exactly what closes that request.",
      },
      {
        q: "Should I get an inspection before adding solar or an EV charger?",
        a: "Yes. Both projects depend on panel capacity and condition, and discovering a full or deteriorated panel mid-project causes delays and change orders. An inspection first tells you whether a panel upgrade belongs in the budget from the start.",
      },
    ],
  },
  "CA/san-francisco/electrical-inspection": {
    sections: [
      {
        heading: "Victorians, Edwardians and a century of wiring",
        body: [
          "San Francisco may be the American city where an electrical inspection earns its keep most obviously. Victorians and Edwardians in the Mission, Noe Valley, Bernal Heights and the Richmond were wired when lighting was the main load, then reworked decade after decade — knob-and-tube partially replaced, fuse boxes swapped for small panels, kitchens and in-law units added with varying degrees of permit history. Two homes on the same block can have entirely different electrical systems, and the only way to know what you own is to look.",
          "The triggers are familiar: a purchase in a competitive market where inspection contingencies were waived and the buyer now wants to know what they bought; an insurer or lender asking about knob-and-tube or an old panel; a condo or TIC conversion; or plans for induction cooking, heat pumps or EV charging in a home whose service was sized for gas heat and a few lights. PG&E provides service, and any service upgrade in a dense, older building involves coordination that an inspection should scope honestly.",
        ],
      },
      {
        heading: "What to expect from the visit and the report",
        body: [
          "Expect the panel opened and assessed for capacity, breaker condition and workmanship; grounding and bonding verified, which in older San Francisco homes is sometimes improvised; accessible attic, basement and garage wiring examined for knob-and-tube, damaged insulation and open splices; GFCI and AFCI protection checked in kitchens, baths and bedrooms; and the service entrance and meter equipment evaluated. In multi-unit buildings, which panel serves which unit — and whether common-area loads are properly separated — is its own inspection item.",
          "The written report is the product. It should separate life-safety hazards from capacity limits and from optional modernization, with photographs, so you can phase work sensibly: hazards now, panel and service when you electrify, cosmetics whenever. Ask whether the electrician has experience with older San Francisco housing specifically, because fishing wire through plaster-and-lath and working in tight lightwells is a local skill. Before calling, gather any prior inspection reports, permit history you have, and a list of loads you plan to add.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know if my San Francisco home still has knob-and-tube wiring?",
        a: "An inspection of the attic, basement and panel usually answers it. Knob-and-tube is often partially replaced, so the important question is whether any of it remains active and what it feeds. Insurers care about active knob-and-tube in particular, and the report should state that clearly.",
      },
      {
        q: "Can an older San Francisco home support an EV charger or induction range?",
        a: "Sometimes, with load management; sometimes only after a panel or service upgrade. The inspection measures your existing capacity against planned loads, which is the difference between a quote based on evidence and a surprise during installation.",
      },
    ],
  },
  "IN/indianapolis/electrical-inspection": {
    sections: [
      {
        heading: "Brick ranches, older neighborhoods and Indiana winters",
        body: [
          "Indianapolis electrical inspections tend to start with the city's housing eras. Postwar brick ranches in areas like Broad Ripple, Irvington and the south side were built with modest panels and, in some years, aluminum branch wiring; older homes closer to downtown may layer a century of modifications. Buyers meet these systems during inspection periods, sellers meet them when insurers ask about panel brands, and everyone meets them when a space heater, a workshop tool or a new EV charger asks more of the system than it was built to give. AES Indiana delivers power across the city.",
          "Winter is the stress test. Electric space heaters on old circuits, furnaces cycling constantly and holiday lighting on outdoor outlets all expose weak connections and missing GFCI protection. Basements add their own list: sump pumps, dehumidifiers and laundry equipment in damp spaces where grounding and protection matter most. An inspection that skips the basement in an Indianapolis home has skipped half the story.",
        ],
      },
      {
        heading: "Coverage and the written findings",
        body: [
          "A proper inspection opens the panel to check breaker condition, terminations, double taps and heat damage; verifies grounding and bonding; tests GFCI protection in kitchens, bathrooms, garages, basements and outdoors; samples outlets for grounding and polarity; and examines accessible attic and basement wiring for open junction boxes, damaged cable and unpermitted work. Where aluminum branch wiring exists, the report should say where, and what mitigation options apply at devices and fixtures.",
          "Insist on a written report with photographs that ranks hazards ahead of upgrades. That document is what a buyer uses to negotiate, a seller uses to decide what to fix before listing, and an insurer uses to close a question about your panel. Ask whether minor corrections can be handled during the visit and how follow-up work is quoted. Before calling, pull together any home-inspection report, insurer letter or list of symptoms — tripping breakers, flickering lights, dead outlets — that prompted the call.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does my Indianapolis home have aluminum wiring, and does it matter?",
        a: "Homes built or rewired in certain postwar decades may have aluminum branch circuits. It matters because aluminum connections loosen and overheat when terminated on devices not rated for it. An inspection identifies where it exists and outlines accepted mitigation, from rated devices to pigtailing connections.",
      },
      {
        q: "What does an electrical inspection cost compared with fixing everything?",
        a: "The inspection itself is a diagnostic visit; its value is knowing which items are hazards, which are capacity issues and which can wait. That ranking usually saves money by preventing both over-fixing and the far more expensive surprise of discovering problems mid-project or mid-sale.",
      },
    ],
  },
  "MN/minneapolis/electrical-inspection": {
    sections: [
      {
        heading: "Century homes, winter loads and Minneapolis housing",
        body: [
          "Minneapolis has deep stock of early-twentieth-century homes — foursquares, bungalows and duplexes across Northeast, Powderhorn, Longfellow and the North Side — many still carrying some combination of knob-and-tube remnants, small panels and ungrounded outlets beneath later renovations. Electrical inspections here are triggered by purchases, insurer questions, duplex and rental licensing considerations, and electrification plans: heat pumps, induction ranges and EV chargers all ask questions an old service may not answer. Xcel Energy is the electric utility.",
          "Winter defines the load profile. Furnace blowers, boiler circulators, space heaters in cold rooms, engine block heaters and heat tape on vulnerable pipes all run when connections are coldest and most brittle. Basements hold the mechanical heart of these homes, often with decades of added circuits for laundry, workshops and finished rooms. An inspection should trace what was added, how it was protected, and whether the panel can carry a Minnesota January without nuisance trips or worse.",
        ],
      },
      {
        heading: "What the inspection examines and reports",
        body: [
          "Expect the panel opened for breaker condition, termination quality, double taps and heat signs; grounding and bonding verified; GFCI protection tested in kitchens, baths, laundry, garage and outdoors; outlet sampling for grounding and polarity; and accessible attic and basement wiring checked for active knob-and-tube, open splices and damaged insulation. For duplexes, correct separation of unit and common-area circuits is a specific item worth confirming in writing.",
          "The report should rank findings — hazards, capacity limits, optional upgrades — with photographs, because that ranking drives real decisions: what a buyer negotiates, what a landlord fixes before licensing, what an owner phases over two summers. Ask about experience with older Minneapolis housing and whether minor corrections can be made during the visit. Before calling, gather prior inspection reports, any insurer or city notices, and your list of planned loads such as a heat pump or EV charger.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will an inspection find active knob-and-tube in my Minneapolis home?",
        a: "Usually, yes — attic and basement access typically reveals whether knob-and-tube remains active and what it feeds, even when parts were replaced years ago. The report should distinguish active wiring from abandoned remnants, since insurers and buyers treat them very differently.",
      },
      {
        q: "Is my panel ready for a heat pump or EV charger?",
        a: "That is a capacity question the inspection answers with a load calculation against your existing service. Sometimes load management avoids a service upgrade; sometimes the panel is the bottleneck. Knowing before you sign an HVAC or EV contract prevents expensive mid-project changes.",
      },
    ],
  },
  "MD/baltimore/electrical-inspection": {
    sections: [
      {
        heading: "Rowhouses and a layered electrical history",
        body: [
          "Baltimore's rowhouses give electrical inspections their local character. Homes in Canton, Federal Hill, Hampden, Charles Village and across the city were built in eras when wiring meant lighting circuits, then adapted through decades of panel swaps, kitchen additions, finished basements and, in some neighborhoods, conversions to multiple units. The result is housing where the electrical system is a layered history, and where buyers, insurers and renovators all eventually need someone to read it accurately. BGE provides electric service.",
          "Common triggers include a purchase after a waived or abbreviated inspection, an insurer asking about an older panel, plans for a kitchen renovation or EV charging in a home with a small service, and symptoms — tripping breakers, flickering lights, outlets that stopped working — that suggest connections failing somewhere in the walls. Baltimore basements, often low and damp, concentrate panels, laundry equipment and sump pumps in exactly the conditions where corrosion and missing GFCI protection cause trouble.",
        ],
      },
      {
        heading: "What a thorough inspection covers here",
        body: [
          "The panel comes first: breaker condition, termination quality, double taps, corrosion and capacity against the home's actual loads. Then grounding and bonding, GFCI protection in kitchens, baths, basements and outdoors, outlet sampling, and accessible basement and attic wiring for open junction boxes, damaged cable and unpermitted additions. In converted or multi-unit rowhouses, confirming which panel serves which unit and how common loads are metered is essential, and in older homes the inspector should specifically report on any remaining knob-and-tube or fuse equipment.",
          "You should receive a written, photographed report ranking hazards, capacity issues and optional upgrades. That ranking is what lets a buyer negotiate with evidence, a seller fix the right things before listing, and an insurer close its file. Ask about experience with Baltimore rowhouses specifically — working in tight basements and plaster walls is a local craft — and whether minor corrections can be completed during the visit. Before calling, gather any prior reports, insurer letters and a list of symptoms or planned projects.",
        ],
      },
    ],
    faqs: [
      {
        q: "My Baltimore rowhouse was renovated. Why inspect the electrical system?",
        a: "Renovations often update finishes faster than wiring. An inspection verifies that kitchen and bathroom circuits have proper protection, that added loads did not overload an old panel, and that work in walls and basements was done safely — the items a fresh coat of paint cannot tell you.",
      },
      {
        q: "Can an inspection help with an insurer's panel question?",
        a: "Yes. Insurers typically want documentation of the panel's brand, condition and capacity, and evidence that obsolete or damaged equipment was replaced. A photographed inspection report, plus photos after any corrective work, is usually what satisfies that request.",
      },
    ],
  },
  "TX/fort-worth/surge-protection": {
    sections: [
      {
        heading: "Spring hail, severe storms and Oncor restoration swings",
        body: [
          "Fort Worth homeowners usually start searching for whole-home surge protection the week after a spring storm, not before one. North Texas severe weather — hail, high wind and frequent lightning from roughly March into June — knocks limbs onto lines and trips feeders across neighborhoods from Arlington Heights to Alliance. When Oncor crews re-energize sections after storm damage, voltage can swing as thousands of air conditioners and motors reconnect at once, and those restoration transients are a common way control boards die in houses the storm never touched.",
          "What is at risk in a Fort Worth home has quietly changed. Variable-speed AC systems, tankless water heaters, pool automation, sprinkler controllers and EV chargers all run on circuit boards far more delicate than the equipment they replaced. In the newer subdivisions west and north of the city, long underground service runs and outdoor pool circuits give surges extra paths into the panel. A plug-in strip guards one outlet; it does nothing for the hardwired equipment that costs the most to replace.",
        ],
      },
      {
        heading: "Panel protection, grounding in clay soil, and status lights",
        body: [
          "A panel-mounted surge protective device clamps excess voltage at the main panel before it spreads through branch circuits. In Fort Worth's expansive clay soils, the grounding electrode system deserves an actual look rather than an assumption — connections loosen as soil shrinks and swells with the seasons, and a weak ground undermines the device protecting everything else. Short, straight leads between device and panel matter for the same reason: every extra foot of wire lets more of a fast-rising surge through.",
          "Ask for a device with visible status indicators, because surge protection is partly sacrificial and degrades as it absorbs events over the years; you want to know when it has done its job. Homes with a standby generator, solar inverter or pool equipment should say so up front, since placement relative to transfer equipment decides what stays protected during an outage. Before calling, photograph the panel with the door open and list anything you have already lost to a storm — that history helps an electrician size the protection honestly.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is whole-home surge protection worth it in Fort Worth?",
        a: "For most homes with modern HVAC electronics, pool equipment or a home office, yes — one panel device covers every circuit, including hardwired equipment no strip can reach. It reduces risk rather than eliminating it, and it works best layered with point-of-use protection for sensitive electronics.",
      },
      {
        q: "Can a surge protector stop lightning damage completely?",
        a: "No device can promise that. Panel protection handles the far more common indirect surges from nearby strikes, line switching and restoration. A direct strike on the service can overwhelm residential equipment, which is why unplugging sensitive electronics during a severe storm remains sensible.",
      },
    ],
  },
  "FL/jacksonville/surge-protection": {
    sections: [
      {
        heading: "Afternoon storms, hurricane season and JEA feeders",
        body: [
          "Jacksonville gets both kinds of Florida surge weather: near-daily summer afternoon thunderstorms that pop up over the St. Johns River, and hurricane season from June through November, when tropical systems push wind and water across Duval County. Homeowners here typically search for surge protection after losing a refrigerator board, an AC control or a garage-door opener to one of those patterns — or after JEA restores power section by section following storm damage and the reconnection swings take out equipment in homes that rode out the storm fine.",
          "Older neighborhoods like Riverside, Avondale and Springfield add their own exposure: mature tree canopy over overhead lines, and panels and grounding that may date back decades. Newer growth areas toward the Beaches and Nocatee have the opposite profile — plenty of electronics, pool automation and irrigation controllers, all board-driven. Either way, the expensive failures are rarely the television; they are the hardwired systems no plug-in strip can reach.",
        ],
      },
      {
        heading: "What to check before adding panel-level protection",
        body: [
          "A whole-home device mounts at the main panel and clamps surges before they spread through the house. In Jacksonville's sandy, often wet soil, grounding connections corrode and loosen over time, so an electrician should inspect the ground rod clamp and bonding rather than assume a decades-old connection still works. Homes on well water should mention the well pump and its control box — long wire runs to a pump are a classic surge entry path, and the pump circuit may deserve its own protection.",
          "Layered protection is the honest setup: panel device for large incoming surges, quality point-of-use protection for computers and entertainment gear, and attention to cable and antenna lines, which carry surges in through a side door. Ask whether the device shows status lights so you know when protection has been used up. Before calling, photograph your panel and note past storm losses; if your home took water in a past flood event, say that too, because panel condition changes the conversation.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does surge protection help during a Jacksonville hurricane?",
        a: "It guards against voltage surges, including the swings that occur when power is restored after an outage — a frequent cause of board failures. It cannot protect against flooding or physical damage. Switching off the AC disconnect during restoration and back on once power is stable adds a simple extra layer.",
      },
      {
        q: "My home has a well pump. Does that change anything?",
        a: "Yes. The long run of wire to a well pump and pressure switch can carry surges into the panel, and pump controls are themselves surge-sensitive. Tell the electrician so protection can cover that circuit properly rather than only the house loads.",
      },
    ],
  },
  "FL/fort-lauderdale/surge-protection": {
    sections: [
      {
        heading: "Salt air, FPL restoration and canal-side exposure",
        body: [
          "Fort Lauderdale combines Florida's lightning with a coastal complication: salt air. Corrosion attacks outdoor electrical connections year-round in Broward County, and a corroded ground clamp or loose neutral quietly raises the damage a surge can do when a summer storm or a hurricane-season outage hits. Homeowners here often search for surge protection after a tropical system, when Florida Power & Light restores feeders in stages and reconnection voltage swings damage AC boards, pool automation and refrigerator controls in homes that never lost a shingle.",
          "Waterfront and canal homes carry extra entry paths. Dock lighting, boat lifts, pool equipment and irrigation controllers sit at the end of long outdoor wire runs, and a surge arriving through any of them can travel back to the panel and out through the rest of the house. Inside, the modern load is electronic: variable-speed AC, tankless heaters, smart panels and EV chargers, none of which tolerate voltage abuse the way older motors did.",
        ],
      },
      {
        heading: "Installing protection that survives the coast",
        body: [
          "A panel-mounted device is the first layer, but on the coast the installation details decide whether it works in five years. Connections should be inspected for corrosion, grounding verified rather than assumed, and outdoor equipment circuits considered for their own protection. Lead length between the device and the panel should be as short and straight as the panel allows — long, coiled leads blunt how well any device clamps a fast surge.",
          "Choose a device with status indicators, because protection degrades as it absorbs events and Broward County gives it plenty of work. Pair the panel device with point-of-use protection for sensitive electronics, and do not forget cable and network lines entering the house. Before calling, photograph the panel, note any equipment lost in past storms, and mention dock, pool or generator equipment so the electrician can plan placement around transfer switches and outdoor circuits.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why did my electronics fail after power came back, not during the storm?",
        a: "Restoration is a surge event of its own. As feeders are re-energized and large loads reconnect, voltage can overshoot briefly, and delicate control boards are often the casualties. Panel-level protection is designed to clamp exactly those transients.",
      },
      {
        q: "Does salt-air corrosion really affect surge protection?",
        a: "Yes. Surge devices divert excess energy to ground; if the grounding connection is corroded or loose, that path is compromised and protection drops. A coastal installation should include inspecting and, where needed, renewing the grounding connections.",
      },
    ],
  },
  "FL/saint-petersburg/surge-protection": {
    sections: [
      {
        heading: "A peninsula between the bay and the Gulf",
        body: [
          "Saint Petersburg sits on a peninsula with Tampa Bay on one side and the Gulf on the other, and summer storms build over both bodies of water before drifting across neighborhoods from Shore Acres to Jungle Terrace. The result is a long lightning season and a familiar local story: a strike two streets away, a flicker, and an air-conditioner board or refrigerator control that never recovers. Duke Energy Florida restores storm-damaged feeders in sections, and those reconnection swings add a second, quieter surge pattern after every major outage.",
          "Much of Saint Petersburg's housing stock is older — postwar bungalows and ranch homes, many with panels and grounding that have been patched rather than renewed. Older wiring does not make surges more likely, but weak grounding and loose connections make their consequences worse. At the same time, renovated homes now carry the full modern load of electronics, pool equipment and EV charging, so the value at risk behind an aging panel keeps rising.",
        ],
      },
      {
        heading: "Layered protection for older St. Pete homes",
        body: [
          "Panel-level surge protection is the right first layer, provided the panel itself is sound. An electrician should check the panel's condition, the grounding electrode connection — sandy soil and decades of moisture corrode clamps — and whether there is space or a mounting arrangement for the device with short leads. If the panel is at end of life, combining a panel upgrade with surge protection in one visit is usually the sensible sequence rather than protecting a panel you are about to replace.",
          "Add point-of-use protection for computers and entertainment equipment, and protect cable and antenna entries, which bypass the panel entirely. Ask for status indicators so you can see when the device has absorbed enough events to need replacement. Before calling, photograph the panel with the door open, note the age of the home and any past storm losses, and mention pool or dock equipment if you have it.",
        ],
      },
    ],
    faqs: [
      {
        q: "My St. Petersburg home is older. Should I upgrade the panel first?",
        a: "If the panel is deteriorated, overcrowded or a brand insurers dislike, combining the upgrade with surge protection in one project makes sense. If the panel is sound, a surge device can be added on its own. An inspection of the panel's actual condition decides.",
      },
      {
        q: "Do plug-in strips still matter with whole-home protection?",
        a: "Yes, for sensitive electronics. The panel device handles large surges entering the home; point-of-use protection guards against smaller spikes, including those generated inside the house by motors cycling. The layers complement each other.",
      },
    ],
  },
  "AZ/tucson/surge-protection": {
    sections: [
      {
        heading: "Monsoon lightning over the Sonoran Desert",
        body: [
          "Tucson's surge season arrives with the monsoon. From roughly July into September, afternoon storms build over the Catalinas and Rincons and drop intense lightning across the valley, often with little rain reaching the ground. Homeowners here search for surge protection after a monsoon strike takes out an AC control board, a garage-door opener or the electronics in a rooftop package unit. Tucson Electric Power feeders switching during those storms add smaller transients that accumulate damage quietly over a season.",
          "Desert homes concentrate risk in cooling equipment. Air conditioners and heat pumps run long hours, many homes have rooftop solar with an inverter, and evaporative coolers, pool pumps and irrigation controllers add outdoor circuits at the end of long wire runs. When the one system that keeps a Tucson house livable in August is board-controlled, a single surge becomes an emergency rather than an inconvenience.",
        ],
      },
      {
        heading: "Dry soil, grounding and solar-aware placement",
        body: [
          "Panel-mounted protection clamps surges at the service, but Tucson's dry, rocky soil makes the grounding system the weak link more often than in wetter climates. Ground rods in arid soil can have high resistance, and connections loosen as soil shifts; an electrician should verify the grounding electrode system rather than assume a rod driven decades ago still performs. Short leads between device and panel matter everywhere, and doubly so when the ground path is already working hard.",
          "Homes with rooftop solar should say so before the visit: protection placement relative to the inverter and any transfer equipment affects what is covered, and the solar equipment itself is surge-sensitive. Choose a device with status lights, since monsoon season gives it regular work and protection degrades with each event absorbed. Before calling, photograph the panel, note past monsoon losses, and mention solar, pool or well equipment so placement can be planned properly.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is surge protection worth it in Tucson if storms are seasonal?",
        a: "The monsoon concentrates a year's worth of lightning into a few weeks, and cooling equipment here is both electronic and essential. One panel device protecting the AC, solar inverter and household electronics is inexpensive insurance compared with a single board replacement in August.",
      },
      {
        q: "Does my rooftop solar need surge protection too?",
        a: "Yes. Inverters and monitoring equipment contain sensitive electronics, and the array's long wiring can carry induced surges toward the house. Tell the electrician about the solar system so protection covers both directions of travel.",
      },
    ],
  },
  "VA/virginia-beach/surge-protection": {
    sections: [
      {
        heading: "Nor'easters, hurricanes and Dominion restoration",
        body: [
          "Virginia Beach takes surge weather from two directions: summer thunderstorms rolling off the Chesapeake Bay, and coastal storms — hurricanes in late summer and fall, nor'easters in winter — that bring wind damage and long outages. The calls tend to come after restoration rather than during the storm: Dominion Energy brings feeders back in sections, the returning voltage overshoots briefly, and air-conditioner boards, fridge controls and opener logic boards fail in houses that never lost a shingle.",
          "The city's housing mix shapes the risk. Older neighborhoods near the Oceanfront and along Shore Drive have mature trees over overhead lines and panels of varying vintage. Inland and toward Pungo, larger lots mean well pumps, septic pumps and outbuildings at the end of long wire runs — classic surge entry paths. Military families rotating through the area also inherit homes whose electrical history they do not know, which makes a known layer of protection more valuable, not less.",
        ],
      },
      {
        heading: "What a proper installation checks",
        body: [
          "Protection starts at the main panel, yet the device is only as good as the ground path behind it. Coastal moisture corrodes ground clamps, and older connections loosen; an electrician should inspect bonding and grounding rather than bolt on a device and leave. Leads between the device and panel should be short and straight, the breaker sized to the device specification, and outdoor circuits — pool, dock, well or septic pumps — may each warrant a dedicated device where the cable run is lengthy.",
          "Choose a unit with a visible health light: the protective elements wear down as they absorb events, and a Tidewater storm season gives them steady work. Layer point-of-use protection over computers and entertainment gear, and protect cable entries that bypass the panel. A photo of the open panel, a short list of anything past storms have killed, and a note of generator, well or septic gear will let the electrician plan transfer-switch placement in a single trip.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why do electronics fail when power is restored after a coastal storm?",
        a: "Re-energizing feeders and reconnecting large loads produces brief voltage overshoots. Delicate control boards often fail at that moment rather than during the outage. Panel-level protection clamps those restoration transients.",
      },
      {
        q: "We just moved to Virginia Beach and don't know the home's history. Where do we start?",
        a: "Start with the panel: photograph it, check for a surge device and its status lights, and have grounding and connections inspected. Adding panel protection is a reasonable first upgrade in a coastal home whose past storm losses you cannot know.",
      },
    ],
  },
  "TX/houston/electrical-inspection": {
    sections: [
      {
        heading: "Flood history, insurance questions and aging panels",
        body: [
          "Houston homeowners search for an electrical inspection at three predictable moments: buying or selling a home, answering an insurer's questions about an older panel, and after water has been in the house. The last one matters here more than in most cities. Neighborhoods along the bayous have flooded repeatedly, and a panel or device that took water can corrode internally long after it dries out and appears to work. An inspection that asks about flood history — and looks for waterlines, rust and silt inside enclosures — is worth more than one that only tests outlets.",
          "The housing stock adds its own patterns. Homes built in the late 1960s and 1970s in subdivisions across Harris County may have aluminum branch wiring, which needs proper terminations and devices rated for it. Panels of that era, and some brands insurers now flag on sight, come up constantly in transactions. CenterPoint Energy's service equipment ends at the meter; everything behind it is the homeowner's, which is exactly what an inspection documents.",
        ],
      },
      {
        heading: "What a useful Houston inspection report covers",
        body: [
          "A thorough inspection examines the main panel for overheating, corrosion, double-tapped breakers and improper breaker brands, checks grounding and bonding, tests GFCI protection where water and electricity meet — kitchens, baths, garages, pool equipment — and samples outlets and switches for reversed polarity, open grounds and heat damage. In Houston it should also address the attic: rodent-chewed cable, buried junction boxes and insulation over recessed lights are common findings in homes of every age.",
          "The deliverable is a written, ranked report: immediate hazards first, then code and insurance items, then optional improvements. That ranking is what lets a buyer negotiate, a seller price repairs, or an owner plan work without being sold a full rewire on the spot. Before booking, gather any past flood or insurance correspondence, photograph the panel label, and be ready to say what decision the inspection needs to support.",
        ],
      },
    ],
    faqs: [
      {
        q: "Our Houston home flooded years ago but everything works. Do we still need an inspection?",
        a: "Yes. Floodwater leaves corrosion inside panels, breakers and devices that can cause overheating or failure later, sometimes years later. An inspection can identify which components were submerged and which need replacement even if they currently function.",
      },
      {
        q: "Will an inspection tell me if my panel will pass insurance?",
        a: "It will identify the panel brand, age and condition that insurers ask about, and document hazards that affect insurability. Underwriting rules vary by carrier, but a written report with photos is what an agent needs to give you a straight answer.",
      },
    ],
  },
  "DC/washington/electrical-inspection": {
    sections: [
      {
        heading: "Row houses, knob-and-tube and layered renovations",
        body: [
          "Washington's electrical inspection requests come from its housing: century-old row houses in Capitol Hill, Columbia Heights and Petworth, many renovated in layers over decades, plus condo conversions carved out of former single-family homes. A house may show a modern panel in the basement while original knob-and-tube wiring still feeds ceiling lights two floors up, spliced into newer cable in ways no permit ever recorded. Homeowners search for an inspection when buying, when an insurer asks about wiring type, or when a renovation opens walls and reveals wiring nobody expected.",
          "Pepco delivers power to the meter, but inside these houses the questions are about age and alteration: ungrounded outlets dressed up with three-prong receptacles, fuse-era subpanels still in service, shared neutrals, and junction boxes buried behind drywall during flips. In condo conversions, the panel serving your unit may sit in a common area, and what you are responsible for versus the association is worth establishing before work is needed, not during an emergency.",
        ],
      },
      {
        heading: "What an inspection should document in the District",
        body: [
          "A useful inspection identifies wiring types room by room where accessible, examines the panel for overheating and improper breakers, verifies grounding and bonding, tests GFCI and AFCI protection, and checks for the classic row-house findings: knob-and-tube still energized, open splices in attics and crawlspaces, and outlets with no ground despite three-prong faces. Where a home has a rental or basement unit, the inspection should note how that space is fed and metered.",
          "The report should rank findings — immediate hazards, insurer and code items, and planned improvements — with photos, so a buyer can negotiate and an owner can sequence work across budget years. Older DC homes rarely need everything at once, but they do need an honest map of what is actually in the walls. Before booking, gather any renovation permits or seller disclosures, photograph the panel, and note which rooms have ungrounded outlets or flickering lights.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does knob-and-tube wiring have to be removed in a DC row house?",
        a: "Not automatically, but insurers increasingly refuse or surcharge homes where it remains active, and it cannot be safely buried in insulation or extended. An inspection establishes how much is still energized so you can price phased replacement rather than guess.",
      },
      {
        q: "I'm buying a condo conversion. What should an inspection check?",
        a: "Which panel serves your unit, where it is located, whether the wiring in your walls matches the renovation permits, and what the association owns versus you. Conversions sometimes hide older wiring behind new finishes, which an inspection can sample through outlets and fixtures.",
      },
    ],
  },
  "MO/kansas-city/electrical-inspection": {
    sections: [
      {
        heading: "Century homes, fuse boxes and detached garages",
        body: [
          "Kansas City's inspection demand follows its housing age. Neighborhoods like Hyde Park, Brookside and the older parts of the Northland hold large numbers of homes built between 1900 and 1950, and a steady share still run on fuse panels, knob-and-tube remnants or early breaker panels that have been overloaded by decades of added circuits. Buyers search for an electrical inspection when the home inspection flags the panel, insurers ask about fuses, and owners call after a garage or basement renovation reveals wiring that predates everyone involved.",
          "Detached garages are a Kansas City signature finding: a feeder buried or strung overhead years ago, often undersized for the workshop, freezer or EV charging now expected of it. Evergy's responsibility ends at the meter; the run to the garage, the panel inside the house and everything downstream belong to the homeowner. Winter adds urgency — space heaters on old circuits are how marginal wiring announces itself, usually at the coldest moment of the year.",
        ],
      },
      {
        heading: "What the report should rank for you",
        body: [
          "A thorough inspection examines the panel for overheating, double taps and improper breakers, identifies wiring types including any active knob-and-tube or aluminum branch circuits, verifies grounding and bonding, and tests GFCI protection in kitchens, baths, basements and garages. It should sample outlets for open grounds and reversed polarity — common where two-prong receptacles were swapped for three-prong without adding a ground — and look in the attic for open splices and chewed cable.",
          "The written report should separate immediate hazards from insurance items and from improvements you can schedule, with photos for each finding. In an older Kansas City home that ranking is the difference between a planned panel upgrade and an emergency call in January. Before booking, photograph the panel and any fuse box, note rooms with ungrounded outlets, and mention garage or basement plans so the inspector can judge whether existing feeders can support them.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I still get insurance with a fuse box in Kansas City?",
        a: "Many carriers now decline or surcharge fuse panels, and some require replacement within a set period after purchase. An inspection documenting the panel type and condition lets your agent quote accurately instead of surprising you after closing.",
      },
      {
        q: "Is knob-and-tube wiring dangerous if it has worked for a century?",
        a: "Age alone is not the issue; condition and alteration are. Knob-and-tube that has been spliced into, buried in insulation or overloaded is a genuine hazard, and insurers treat active knob-and-tube harshly regardless. An inspection shows how much remains and what replacement would involve.",
      },
    ],
  },
  "FL/tampa/electrical-inspection": {
    sections: [
      {
        heading: "Four-point inspections and Florida insurance reality",
        body: [
          "In Tampa, an electrical inspection is often really an insurance inspection. Florida carriers commonly require a four-point inspection on older homes — roof, plumbing, HVAC and electrical — before binding or renewing a policy, and the electrical section is where transactions stall. Homeowners search for an inspector after a carrier asks about panel brand and age, or when a buyer's insurer flags a panel the seller never thought about. Tampa Electric delivers power to the meter; the panel behind it, its brand and its condition, is the homeowner's file to document.",
          "Certain panel brands from earlier decades draw automatic scrutiny from Florida insurers, and panels showing rust, overheating or improper breakers compound the problem. Tampa's humidity and storm history matter too: panels in garages and exterior walls corrode, and homes that took wind-driven rain or flooding in past hurricanes can hide corrosion inside enclosures that look fine from outside. An inspection that photographs the panel interior and labels answers the carrier's questions the first time.",
        ],
      },
      {
        heading: "Beyond insurance: what else the inspection should catch",
        body: [
          "A good electrical inspection goes past the four-point form. It checks grounding and bonding, GFCI protection in kitchens, baths, garages and pool areas, aluminum branch wiring in homes of the right era, and the attic for open splices and damaged cable. In Tampa it should also look at pool and lanai circuits, where corrosion and improper bonding are common, and at any generator interlock or transfer equipment added after past storms — hurricane-season improvisations have a long half-life here.",
          "The deliverable is a written report with photos, ranked from immediate hazards to insurance items to optional improvements, so you can hand the carrier exactly what it asked for and still know what your home actually needs. Before booking, have the carrier's letter or the buyer's request in hand, photograph the panel label, and note any past flooding or storm damage so the inspector can look where water has been.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a four-point inspection, and is the electrical part separate?",
        a: "A four-point inspection covers roof, plumbing, HVAC and electrical systems for insurance on older Florida homes. The electrical portion documents panel brand, age and condition plus visible hazards. A standalone electrical inspection goes deeper than the four-point form when you need more than the carrier's minimum.",
      },
      {
        q: "My panel brand is flagged by insurers. Must it be replaced before I can sell?",
        a: "Not always before listing, but buyers' carriers may require replacement before closing or shortly after, which affects negotiations. An inspection report with photos lets you price the replacement into the deal instead of discovering it mid-transaction.",
      },
    ],
  },
  "TN/nashville/electrical-inspection": {
    sections: [
      {
        heading: "Fast growth, flipped homes and older neighborhoods",
        body: [
          "Nashville's inspection requests split between two housing stories. In East Nashville, Germantown and other older neighborhoods, century-old homes have been renovated — sometimes carefully, sometimes cosmetically — and buyers want to know whether the wiring behind new finishes matches the permit history. Across the newer growth areas, the questions are different: builder-grade panels at capacity, added EV chargers and hot tubs, and whether the service can support what the household has become. Nashville Electric Service ends at the meter; everything inside is the owner's to verify.",
          "Flips deserve special attention here. Fresh paint and fixtures can hide ungrounded outlets fitted with three-prong faces, junction boxes buried in walls, and circuits extended without regard to load. Aluminum branch wiring appears in homes from the late 1960s and 1970s in established subdivisions, and it needs correct devices and terminations. An inspection that samples outlets, opens the panel and checks the attic tells a buyer what the listing photos cannot.",
        ],
      },
      {
        heading: "What a Nashville inspection report should give you",
        body: [
          "Expect the panel opened and checked for heat damage, doubled-up breaker wires and mismatched breaker brands; wiring types identified, with any live knob-and-tube or aluminum branch circuits called out; grounding and bonding confirmed; and GFCI/AFCI protection tested where the code expects it. It should note capacity honestly — whether the panel and service can support planned additions like an EV charger, workshop or in-law suite — because that answer shapes renovation budgets across fast-growing Davidson County.",
          "Findings should arrive ranked in writing with photos: hazards now, insurer and code items next, improvements when convenient. That ranking lets a buyer negotiate from evidence and an owner sequence work instead of approving everything under pressure. Before booking, gather seller disclosures and any renovation permits, photograph the panel, and list the rooms with flickering lights, warm outlets or ungrounded receptacles so the inspector can target the sampling.",
        ],
      },
    ],
    faqs: [
      {
        q: "How can an inspection tell if a Nashville flip was done properly?",
        a: "By sampling what cosmetics hide: outlet grounding and polarity, panel condition and breaker types, attic splices, and whether added circuits were run with permits and proper protection. Mismatches between new finishes and old wiring show up quickly under that kind of check.",
      },
      {
        q: "Will an inspection tell me if my panel can handle an EV charger?",
        a: "Yes. A load assessment of the service and panel, documented in the report, shows whether a charger fits as-is, needs load management, or points toward a panel or service upgrade — before you buy the car or the charger.",
      },
    ],
  },
  "MN/saint-paul/electrical-inspection": {
    sections: [
      {
        heading: "Summit Avenue age, winter loads and heat cables",
        body: [
          "Saint Paul holds some of the oldest housing in the Twin Cities — Victorian and early-1900s homes along Summit Avenue, in Highland Park and across the West Side — and electrical inspection requests follow that age. Buyers and insurers ask about knob-and-tube wiring, fuse panels and ungrounded outlets, while owners call after a winter of space heaters, heat cables and a furnace blower all leaning on circuits installed when a house had a dozen lights and no appliances. Xcel Energy's responsibility ends at the meter; the century of wiring behind it is the homeowner's.",
          "Winter is Saint Paul's stress test. Ice-dam heat cables plugged into exterior outlets, engine block heaters, space heaters in cold bedrooms and holiday loads all land on the oldest circuits at the same time. Marginal connections that behave in July overheat in January. An inspection done before heating season, or after a winter of tripped breakers and warm outlet covers, documents which circuits are genuinely overloaded and which are simply old.",
        ],
      },
      {
        heading: "What the inspection should document",
        body: [
          "The work itself: wiring types identified, including any knob-and-tube still carrying current; the panel opened and scanned for heat and wrong-brand breakers; grounding and bonding confirmed; GFCI protection tested in kitchens, baths, basements and garages. In Saint Paul it should pay attention to attic wiring buried in added insulation — knob-and-tube under insulation is a specific hazard — and to exterior outlets and heat-cable circuits that work hardest in winter.",
          "The report should rank findings in writing with photos: immediate hazards, insurer items such as fuse panels or active knob-and-tube, and planned improvements like phased rewiring that can be sequenced over budget years. Older Saint Paul homes rarely need everything at once, but they benefit from an honest map before the next renovation or the next January. Before booking, photograph the panel, note rooms with ungrounded outlets or flicker, and mention any heat cables or space-heater circuits you rely on.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does active knob-and-tube wiring block insurance in Saint Paul?",
        a: "Many carriers decline or surcharge homes with active knob-and-tube, especially where it is buried in insulation. An inspection establishes how much remains energized so replacement can be priced and phased rather than guessed at during a transaction.",
      },
      {
        q: "Our breakers trip every winter. Will an inspection find why?",
        a: "Usually, yes. Winter trips typically trace to overloaded circuits, failing breakers or deteriorated connections, and an inspection with load review can separate those causes and rank the fixes — which may be targeted circuit work rather than a full rewire.",
      },
    ],
  },
  "GA/atlanta/electricians": {
    sections: [
      {
        heading: "What Atlanta homeowners actually call an electrician for",
        body: [
          "Atlanta's housing tells the story of its electrical work. Inside the Perimeter, neighborhoods like Grant Park, Inman Park and Virginia-Highland hold Craftsman bungalows and 1920s–40s houses where original panels, cloth-insulated wiring and too few outlets meet modern loads — home offices, EV chargers, finished basements. Outside it, 1970s–90s subdivisions across DeKalb, Cobb and Gwinnett are hitting the age where builder-grade panels, backstabbed receptacles and failed GFCI devices start showing up as flickering lights and dead outlets.",
          "Storm season adds the second wave of calls. Georgia Power territory around Atlanta sees frequent summer thunderstorms and falling limbs on overhead lines; after restoration, homeowners discover tripped or damaged equipment, and many start asking about whole-home surge protection and generator hookups. Add the steady demand for ceiling fans, recessed lighting, hot tub circuits and panel upgrades ahead of a heat-pump or EV purchase, and most Atlanta electrician searches come down to one question: is my panel and wiring ready for what I want to add?",
        ],
      },
      {
        heading: "Licensing, permits and what to have ready before you call",
        body: [
          "Georgia licenses electricians at the state level through the State Construction Industry Licensing Board, and electrical work beyond minor repairs generally needs a permit from the city or county where the home sits — Atlanta, Decatur, Sandy Springs and unincorporated Fulton or DeKalb each run their own permitting. A licensed electrician should be able to explain which permit applies and arrange the inspection; work done without one can surface later during a home sale or insurance claim.",
          "Before calling, photograph your panel with the door open so the breaker layout and panel brand are visible, and note when the problem happens — only when the AC starts, only in one room, only after rain. If lights dim across the whole house or you smell burning at the panel, treat it as urgent and avoid resetting breakers repeatedly. For planned work like an EV charger or basement finish, a short list of everything you intend to power helps the electrician size circuits honestly instead of guessing.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a permit for electrical work in Atlanta?",
        a: "For panel changes, new circuits and most additions, yes — the permit comes from your city or county and includes an inspection. Simple like-for-like replacements such as a light fixture or outlet are usually treated differently, but a licensed Georgia electrician can confirm what your jurisdiction requires before work starts.",
      },
      {
        q: "Why do my lights flicker when the AC starts in my Atlanta home?",
        a: "A brief dip when a large motor starts can be normal, but noticeable flickering, especially with a humming panel or warm breakers, often points to loose connections, an overloaded or aging panel, or a utility-side issue. Because Atlanta summers run air conditioning hard for months, an electrician will usually check panel connections and load first.",
      },
    ],
  },
  "IL/chicago/electricians": {
    sections: [
      {
        heading: "Conduit, two-flats and why Chicago electrical work is different",
        body: [
          "Chicago is unlike almost any other American city electrically: the city code requires wiring in conduit rather than the Romex cable common elsewhere, which changes how every job is done — adding an outlet means running pipe, not fishing cable through a wall. That is why quotes from outside the city can mislead, and why Chicago electricians plan routes through basements, closets and exterior walls before they open anything.",
          "The building stock drives the rest. Two-flats and three-flats in Logan Square, Pilsen and Rogers Park, brick bungalows on the Northwest and Southwest sides, and vintage condos near the lake often carry a mix of original wiring, fuse-era remnants and decades of partial updates. Common calls involve adding grounded outlets where only two-prong receptacles exist, separating shared circuits between units, upgrading service for central AC or EV charging in a garage, and fixing the mystery dead outlets that come with layered renovations.",
        ],
      },
      {
        heading: "City licensing, winter loads and preparing for a visit",
        body: [
          "Chicago licenses electrical contractors through the city, and permits are part of most panel, service and new-circuit work; buildings with multiple units can involve additional requirements, and condo associations often have their own rules about work hours and common areas. A Chicago electrician should know the conduit code, the permit path for your building type, and whether ComEd needs to be involved for service work.",
          "Winter is when weak systems announce themselves: space heaters on old circuits, heat cables, and furnaces cycling through cold snaps trip breakers that behaved all summer. Before calling, note which breaker trips and what was running, and check whether neighbors lost power too — that separates a building problem from a ComEd outage. Photograph the panel and any fuse box still in service; in a multi-unit building, knowing which panel feeds which unit saves real time on the visit.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why does Chicago require conduit instead of Romex?",
        a: "Chicago's electrical code has long required metal conduit for wiring in most buildings, a stricter standard than the national code allows elsewhere. It protects conductors and provides a grounding path, but it also means adding circuits takes more planning and labor — a key reason Chicago electrical work is priced and scheduled differently.",
      },
      {
        q: "Can an electrician add grounded outlets in an old Chicago two-flat?",
        a: "Usually yes. Depending on the existing conduit and panel capacity, an electrician may extend conduit to new locations, add GFCI protection where a ground is absent, or recommend a panel upgrade first if the service is full. The right approach depends on the building's wiring history, which an on-site look establishes.",
      },
    ],
  },
  "TX/dallas/electricians": {
    sections: [
      {
        heading: "Heat, hail season and the loads Dallas homes carry",
        body: [
          "Dallas electrical work follows the weather. Long, hot summers mean air conditioners running most of the day, and spring storm season brings hail, high wind and lightning across the metroplex. Oncor serves most of Dallas, and after major storms homeowners call about damaged service masts, lost power to part of the house, and equipment that failed when power came back. Surge protection and generator interlocks are perennial Dallas searches for exactly that reason.",
          "The housing spans 1950s ranch homes in Lake Highlands and Casa Linda with original panels, to newer subdivisions in Far North Dallas and beyond where pools, outdoor kitchens and EV chargers stack loads the builder never planned for. Recurring jobs include panel upgrades ahead of a second AC system, dedicated circuits for home offices and workshops, ceiling fan and lighting installs, and troubleshooting breakers that trip only on the hottest afternoons — a classic sign of a circuit or panel at its limit.",
        ],
      },
      {
        heading: "Texas licensing and getting a straight answer on capacity",
        body: [
          "Texas licenses electricians through the Texas Department of Licensing and Regulation (TDLR), and Dallas requires permits and inspections for panel and service work and most new circuits. A licensed electrician should show a TDLR license number and pull the permit in their name; be cautious with anyone who asks you to pull it for them.",
          "Before calling, photograph the panel schedule and note the big loads: AC tonnage if you know it, pool equipment, EV plans, electric dryer or range. If a breaker trips, write down what was running and whether the breaker felt hot. That short list lets an electrician judge whether you need a repair, a dedicated circuit, or a genuine service upgrade — three very different jobs that are often confused in a first phone call.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know if my Dallas home needs a panel upgrade?",
        a: "Common signs are a full panel with no room for new circuits, breakers tripping under normal summer AC load, a panel brand insurers flag, or plans to add an EV charger, pool or second AC system. An electrician performs a load calculation rather than guessing from the panel's amp rating alone.",
      },
      {
        q: "What should I do if only part of my Dallas house lost power after a storm?",
        a: "Check whether neighbors are affected and look — from the ground — for damage to the service mast or meter base, without touching anything. Partial power can mean a lost utility leg or storm damage at the service entrance, which is urgent because motors and AC equipment can be harmed by low voltage.",
      },
    ],
  },
  "TX/houston/electricians": {
    sections: [
      {
        heading: "Humidity, hurricanes and electrical work on the Gulf Coast",
        body: [
          "Houston electricians work in one of the hardest environments in the country: Gulf humidity that corrodes outdoor connections year-round, hurricane season from June through November, and CenterPoint Energy outages that can follow major storms. After events like Hurricane Beryl, the calls stack up in a pattern — damaged service entrances, flooded or corroded panels, dead AC circuits, and homeowners asking about standby generators and surge protection before the next storm.",
          "Inside the Loop, older homes in the Heights, Montrose and Third Ward carry aging panels and wiring that has survived decades of heat and moisture; in the suburbs from Katy to Pearland, newer homes add pools, EV chargers and whole-home generators to builder panels. Flood history matters here more than almost anywhere: any panel, outlet or junction that took water needs professional evaluation, because corrosion keeps working long after surfaces dry.",
        ],
      },
      {
        heading: "Licensing, flood questions and what to tell the electrician",
        body: [
          "Texas electricians are licensed by TDLR, and the City of Houston requires permits and inspections for panel, service and most circuit work. Generator installations also involve gas and placement rules, and transfer equipment must prevent backfeeding CenterPoint lines — a safety and legal requirement, not an optional extra.",
          "Before calling, be ready to say whether the home has ever flooded and how high water reached, since that changes what an electrician inspects first. Photograph the panel and meter area, and note any outlets or breakers that behave differently since a storm. If you smell burning, see sparking, or a panel took water, do not keep resetting breakers — switch off what you safely can and treat the call as urgent.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a standby generator worth it in Houston?",
        a: "For many Houston homeowners the deciding factors are outage length during hurricane season, medical equipment, and how the home handles heat without AC. A properly sized generator with an automatic transfer switch keeps essentials running, but sizing, gas supply and flood-safe placement all need an on-site assessment.",
      },
      {
        q: "My panel got wet during flooding — can it still be used?",
        a: "Do not assume so. Floodwater leaves conductive residue and corrosion inside breakers and bus bars that can fail later or overheat. An electrician should inspect and test the equipment, and replacement of submerged components is commonly required before the system is trusted again.",
      },
    ],
  },
  "MA/boston/electricians": {
    sections: [
      {
        heading: "Triple-deckers, brownstones and old wiring in Boston",
        body: [
          "Boston's electrical work starts with its buildings: triple-deckers in Dorchester, Jamaica Plain and Somerville, brownstones in the Back Bay and South End, and century-old single-family homes whose wiring has been updated in layers. Knob-and-tube remnants, fuse panels, two-prong outlets and shared circuits between units are everyday findings, and condo conversions add the question of what belongs to which unit's panel.",
          "New England winters load these systems hard — electric heat in additions, space heaters, heat pumps increasingly replacing oil boilers — while summer brings window AC units onto circuits never meant for them. Common Boston calls include panel upgrades for heat-pump or EV installations, adding grounded outlets and lighting in renovated kitchens, separating unit circuits in multi-family homes, and the safety inspections buyers and insurers ask for in older properties. Eversource serves most of the city, and service upgrades are coordinated with the utility.",
        ],
      },
      {
        heading: "Massachusetts licensing and historic-home realities",
        body: [
          "Massachusetts licenses electricians through the Board of State Examiners of Electricians, and Boston requires permits for most electrical work beyond minor repairs; multi-family and condo buildings can add association or fire-alarm requirements. In historic districts, exterior work like service masts and meter locations may need additional review, which a local electrician should flag before scheduling.",
          "Before calling, photograph every panel and fuse box you can find — older Boston homes often have more than one — and note which unit or floor each seems to feed. If you are planning a heat pump, EV charger or kitchen renovation, say so early, because panel capacity decides the sequence of the whole project. Flickering lights in one unit only, versus the whole building, is another detail that helps an electrician aim the first visit.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does my Boston home still have knob-and-tube wiring, and is it a problem?",
        a: "Many pre-1940 Boston homes retain some knob-and-tube, sometimes only in ceilings or walls. It lacks a ground and its insulation ages, and insurers often ask about it. An electrician can identify where it remains active and plan replacement in stages, starting with the highest-load areas.",
      },
      {
        q: "Can I add an EV charger or heat pump to an older Boston panel?",
        a: "Often yes, but capacity decides. Many older services are 100 amps or less and already carry heavy winter loads, so a load calculation comes first. Sometimes load management avoids a full service upgrade; sometimes the upgrade is the honest answer, coordinated with Eversource.",
      },
    ],
  },
  "NC/charlotte/electricians": {
    sections: [
      {
        heading: "Fast growth, summer storms and Charlotte's electrical demand",
        body: [
          "Charlotte has grown faster than almost any large American city, and its electrical work shows both ends of that growth. In neighborhoods like Plaza Midwood, NoDa and Dilworth, early-1900s mill houses and bungalows carry aging panels and limited outlets; in the subdivisions spreading through south Charlotte, Ballantyne and the Lake Norman corridor, newer homes add EV chargers, pools, outdoor living spaces and home offices to builder-grade panels.",
          "Duke Energy serves the Charlotte area, and Carolina summer thunderstorms — plus the occasional tropical system pushing inland — make surge protection and generator hookups steady searches. Winter ice storms are the other outage pattern Charlotte homeowners remember. Day to day, the common calls are panel upgrades, dedicated circuits, ceiling fans and recessed lighting, troubleshooting dead outlets, and pre-purchase electrical checks in a market where homes change hands quickly.",
        ],
      },
      {
        heading: "North Carolina licensing and planning bigger projects",
        body: [
          "North Carolina licenses electrical contractors through the State Board of Examiners of Electrical Contractors, and Mecklenburg County handles permits and inspections for most work in Charlotte. Panel changes, service upgrades and generator installations all sit in permit territory, and a licensed contractor should handle that paperwork rather than leaving it to the homeowner.",
          "When you phone, have a panel photo handy and mention anything on your wish list — a charger, a hot tub, a finished bonus room — so the capacity conversation covers the whole plan instead of one project at a time. Note whether problems affect one room or the whole house, and whether they started after a storm. If you are buying or selling, an electrical inspection report that names panel brand, service size and any safety issues is worth asking for explicitly.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much capacity does a Charlotte home need for an EV charger?",
        a: "Most home chargers draw 32 to 48 amps continuously, so the question is whether your panel and service have that headroom alongside AC and other loads. An electrician runs a load calculation; many newer Charlotte homes pass easily, while older 100-amp services may need load management or an upgrade.",
      },
      {
        q: "Are whole-home surge protectors worthwhile in Charlotte?",
        a: "Given frequent summer lightning and storm-related restoration surges, many Charlotte homeowners choose panel-level protection, especially with modern HVAC controls, pool equipment and home offices. It reduces risk from indirect surges and works best layered with point-of-use protection for sensitive electronics.",
      },
    ],
  },
  "CO/denver/electricians": {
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
  "TX/austin/electricians": {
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
  "MD/baltimore/electricians": {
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
  "OH/columbus/electricians": {
    sections: [
      {
        heading: "Growth, winter ice and Columbus electrical demand",
        body: [
          "Columbus is one of the Midwest's growth stories — Intel's development to the east, expanding suburbs in Dublin, New Albany and Grove City, and steady renovation in German Village, Clintonville and the Short North. AEP Ohio serves most of the metro. The electrical work splits accordingly: older homes with fuse boxes, knob-and-tube remnants and 100-amp services on one side; new subdivisions adding EV chargers, finished basements, hot tubs and home offices on the other.",
          "Ohio weather drives its share of calls: summer thunderstorms, winter ice that brings down limbs and lines, and cold snaps that load furnace circuits. After outages, homeowners ask about generator interlocks and surge protection; during renovations, they ask whether the panel can carry a kitchen, a basement finish or a heat pump. Breakers tripping under space heaters in older homes are a winter staple, and pre-purchase electrical checks are common in a competitive housing market.",
        ],
      },
      {
        heading: "Ohio licensing, permits and what to prepare",
        body: [
          "Ohio licenses electrical contractors through the Ohio Construction Industry Licensing Board for commercial work, while residential licensing and permitting run through local jurisdictions — Columbus and its suburbs each have their own requirements for panel, service and circuit work. A reputable electrician will explain which permit applies and arrange inspection.",
          "A photo of the panel (and any fuse box still in service) plus a short list of future projects lets the electrician judge capacity for everything you have in mind, not just today's job. Note whether problems affect one room or the whole house and whether they coincide with storms or cold weather. If you are finishing a basement, involving the electrician before framing is closed saves reopening walls later.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a 100-amp panel enough for a Columbus home?",
        a: "For a smaller home with gas heat and no EV, often yes. Add central AC, electric heat, an EV charger or a finished basement and the math tightens. An electrician's load calculation, based on your actual appliances, gives a defensible answer instead of a rule of thumb.",
      },
      {
        q: "What generator setup makes sense for Columbus ice storms?",
        a: "Many homeowners choose a portable generator with an inlet box and interlock to run furnace, refrigerator and lights, while whole-home standby systems suit those who need AC or medical equipment backed up. Either way, transfer equipment that prevents backfeeding AEP lines is required.",
      },
    ],
  },
  "IN/indianapolis/electricians": {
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
  "FL/jacksonville/electricians": {
    sections: [
      {
        heading: "River city storms and Jacksonville's electrical profile",
        body: [
          "Jacksonville sprawls across Duval County along the St. Johns River, and its electrical work reflects that spread: historic homes in Riverside, Avondale and Springfield with aging panels and mature tree canopy over lines; beach communities from Atlantic Beach to Ponte Vedra with salt-air corrosion on outdoor equipment; and fast-growing suburbs toward Nocatee and the west side adding pools, EV chargers and outdoor kitchens.",
          "JEA provides electric service, and Florida weather sets the agenda — near-daily summer thunderstorms, hurricane season from June through November, and restoration surges after storm outages. Homeowners call about surge protection, generator hookups, corroded or storm-damaged service equipment, and panels that insurers question during policy renewals. Well pumps and septic systems in outlying areas add circuits that matter during outages, and pool equipment is a year-round load most northern cities never think about.",
        ],
      },
      {
        heading: "Florida licensing, insurance questions and preparation",
        body: [
          "Florida licenses electrical contractors through the Department of Business and Professional Regulation, with local permitting in Jacksonville and Duval County for panel, service and most circuit work. Insurance-driven panel replacements are common in Florida, and an electrician familiar with carrier requirements can document the work in the form insurers expect.",
          "Before calling, photograph the panel — including any rust or water staining — and note whether the home has a well, septic, pool or generator plans, since those loads shape capacity decisions. Mention any equipment lost in past storms; that history informs surge-protection sizing. If part of the house lost power after a storm while neighbors are fine, treat it as urgent and avoid running AC on unstable voltage.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why is my insurer asking about my electrical panel in Jacksonville?",
        a: "Florida insurers scrutinize panel age and brand because certain older panels are associated with failure risk, and storm exposure raises the stakes. An electrician can inspect the panel, confirm whether replacement is warranted, and provide documentation for your carrier.",
      },
      {
        q: "What surge protection does a Jacksonville home need?",
        a: "Panel-level protection against lightning-related and restoration surges is the foundation, layered with point-of-use protection for electronics. Homes with pool equipment, well pumps or long overhead service runs benefit most, and grounding condition should be checked as part of the install.",
      },
    ],
  },
};
