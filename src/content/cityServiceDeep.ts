import type { Faq } from "./types";

/**
 * Deep local content for indexable city x service money pages (batches 3-4, 2026-12-14).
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
};
