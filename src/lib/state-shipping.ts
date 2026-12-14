export type StateShipping = {
  slug: string;
  name: string;
  region: string;
  examples: string;
  heading: string;
  details: string;
  tip: string;
  existing?: string;
};
export const stateHub = "/car-shipping";
export const stateShipping: StateShipping[] = [
  {
    "slug": "alabama",
    "name": "Alabama",
    "region": "South",
    "examples": "Birmingham, Huntsville, Mobile",
    "heading": "Mountain roads, metro lots and Gulf Coast handoffs",
    "details": "Share whether the vehicle is at a Birmingham-area shop, a Huntsville residence or a Mobile-area facility. Ask the receiver where a long carrier can enter and whether it can turn around without backing onto a busy road.",
    "tip": "If the destination is a Mobile terminal rather than a street address, tell Ark before booking. Terminal releases and port handling need separate confirmation."
  },
  {
    "slug": "alaska",
    "name": "Alaska",
    "region": "West",
    "examples": "Anchorage, Fairbanks, Juneau",
    "heading": "Confirm the road or marine leg before booking",
    "details": "Provide the final city and how you expect the car to get there. A road-accessible address in Anchorage is different from a destination such as Juneau, which requires a water or air connection from the road network.",
    "tip": "Ask Ark to confirm whether it can coordinate the specific route. Do not assume a quote includes ferry or vessel charges, border requirements, terminal handling, or a connection to an off-road destination."
  },
  {
    "slug": "arizona",
    "name": "Arizona",
    "region": "West",
    "examples": "Phoenix, Tucson, Flagstaff",
    "heading": "Desert heat and high-country weather",
    "details": "A Phoenix garage and a Flagstaff residential pickup need different access plans. Give the driver a reachable contact and, for a mountain address, an alternate paved loading point if weather makes the original location unsuitable.",
    "tip": "For a car stored for the summer, check that it starts and that keys and garage access are available before your pickup window begins."
  },
  {
    "slug": "arkansas",
    "name": "Arkansas",
    "region": "South",
    "examples": "Little Rock, Fayetteville, Fort Smith",
    "heading": "Plan for paved access beyond town",
    "details": "Tell Ark if the pickup requires a steep approach, a narrow county road or a long gravel drive, especially outside the main metro areas. Arrange an alternate paved handoff if there isn't enough space for a transporter to turn.",
    "tip": "For college move-in near Fayetteville, verify parking and loading restrictions with the property before choosing a pickup window."
  },
  {
    "slug": "california",
    "name": "California",
    "region": "West",
    "examples": "Los Angeles, Bay Area, San Diego, Central Valley",
    "heading": "Use the real metro address, not the nearest big city",
    "details": "For a move in Los Angeles or the Bay Area, garages, hillside streets and delivery restrictions can affect where loading is possible. Give the ZIP where the car is actually parked and confirm that someone can move it to a permitted meeting point if needed.",
    "tip": "For a Central Valley dealership or auction pickup, provide the receiving or release entrance and its hours; the showroom address may not be the transporter entrance."
  },
  {
    "slug": "colorado",
    "name": "Colorado",
    "region": "West",
    "examples": "Denver, Colorado Springs, Western Slope",
    "heading": "Separate the Front Range from mountain access",
    "details": "Give both ZIP codes and disclose if a steep private road, snow or restricted turnaround affects pickup. Ask about a paved handoff lower down if your destination is at a mountain property.",
    "tip": "If you're moving to a ski property, confirm who can accept the car if weather changes the delivery window. Don't schedule your own flight around an estimated truck arrival."
  },
  {
    "slug": "connecticut",
    "name": "Connecticut",
    "region": "Northeast",
    "examples": "Hartford, New Haven, Fairfield County",
    "heading": "Plan around station-area garages and tight residential streets",
    "details": "A New Haven garage, a Hartford lot and a Fairfield County driveway have different access constraints. Share any low bridges or vehicle restrictions the property identifies and let the carrier choose its approach.",
    "tip": "If you commute by rail and won't be at the address, designate a release contact. Don't assume a station parking lot allows commercial loading."
  },
  {
    "slug": "delaware",
    "name": "Delaware",
    "region": "South",
    "examples": "Wilmington, Dover, Delaware beaches",
    "heading": "Distinguish northern Delaware from a coastal rental",
    "details": "Give the actual ZIP, not a nearby city across the state line. For a coastal rental, ask the host where a transporter can legally stop and how long you retain access after checkout.",
    "tip": "Tell Ark whether the delivery is at a business in northern Delaware or a beach property further south; the quote should reflect the real handoff."
  },
  {
    "slug": "florida",
    "name": "Florida",
    "region": "South",
    "examples": "Miami, Fort Lauderdale, Tampa, Orlando",
    "heading": "",
    "details": "",
    "tip": "",
    "existing": "/florida-car-shipping"
  },
  {
    "slug": "georgia",
    "name": "Georgia",
    "region": "South",
    "examples": "Atlanta, Savannah, Brunswick, Macon",
    "heading": "Choose the actual receiver: metro, coastal or inland",
    "details": "An Atlanta-area delivery differs from a coastal yard or an inland home. Tell Ark who can receive the car, the location's receiving hours and whether the truck can reach the actual address.",
    "tip": "If the vehicle is going through a coastal terminal, confirm paperwork and booking scope before treating it as a normal delivery. For Atlanta or Florida–Georgia moves, use the related guides below."
  },
  {
    "slug": "hawaii",
    "name": "Hawaii",
    "region": "West",
    "examples": "Oʻahu, Maui, Hawaiʻi Island, Kauaʻi",
    "heading": "Identify the island and ocean leg",
    "details": "A move to or from Hawaii requires ocean transport; the island, port and mainland endpoint determine what has to be coordinated. Ask Ark to confirm availability for the specific islands and whether terminal or door service is possible.",
    "tip": "Before booking, confirm who handles port drop-off and collection, vehicle preparation, and charges for each leg. A mainland carrier quote does not by itself cover ocean freight or inter-island transport."
  },
  {
    "slug": "idaho",
    "name": "Idaho",
    "region": "West",
    "examples": "Boise, Twin Falls, Idaho Falls, northern Idaho",
    "heading": "Give the real corridor and alternate pickup point",
    "details": "Treasure Valley and northern Idaho addresses are not interchangeable. For an outlying pickup, describe winter access, gravel grades or gates and have a paved meeting point in mind.",
    "tip": "If you're collecting a car from a rural property without reliable reception, share the driveway landmarks and confirm directions before the driver leaves town."
  },
  {
    "slug": "illinois",
    "name": "Illinois",
    "region": "Midwest",
    "examples": "Chicago, suburbs, Rockford, Springfield",
    "heading": "Separate downtown curb access from suburban receiving",
    "details": "A Chicago high-rise or downtown curb may not fit a long transporter. Ask the property about commercial loading and identify a permitted meeting point. Outside the city, confirm the correct municipality and ZIP.",
    "tip": "For a dealer or rail-adjacent yard, give the exact receiver and release number. Rail or terminal handling should not be assumed from a street-to-street quote."
  },
  {
    "slug": "indiana",
    "name": "Indiana",
    "region": "Midwest",
    "examples": "Indianapolis, Fort Wayne, South Bend",
    "heading": "Plan around auction release and metro timing",
    "details": "Provide the actual lot location and the date the vehicle can be released. If you are sending a car to central Indianapolis, separate the final delivery entrance from the main office or employee gate.",
    "tip": "Tell Ark about event-day access or an inflexible receiving deadline; send a backup contact who can meet the carrier if the pickup window shifts."
  },
  {
    "slug": "iowa",
    "name": "Iowa",
    "region": "Midwest",
    "examples": "Des Moines, Cedar Rapids, Davenport",
    "heading": "Check farm-road access before sending a transporter",
    "details": "An Iowa vehicle at a farm, dealership or apartment may each need a different truck approach. Tell Ark if a gravel drive, low branches or soft shoulder prevents safe loading.",
    "tip": "If the vehicle is stored out of town, verify its current running and braking condition and ask about a paved handoff instead of assuming a farm lane works."
  },
  {
    "slug": "kansas",
    "name": "Kansas",
    "region": "Midwest",
    "examples": "Wichita, Topeka, Kansas City suburbs",
    "heading": "Keep the Kansas and Missouri ZIPs straight",
    "details": "A Kansas City-area quote must use the actual state and ZIP. Give the exact address and note whether the vehicle is at a house, dealer, secured lot or a rural pickup away from the metro.",
    "tip": "For a rural Kansas handoff, provide a contact who can confirm the road conditions and meet the driver at a paved location if the driveway isn't suitable."
  },
  {
    "slug": "kentucky",
    "name": "Kentucky",
    "region": "South",
    "examples": "Louisville, Lexington, northern Kentucky",
    "heading": "Confirm the right side of the river",
    "details": "A northern Kentucky address may be described as Cincinnati, and a Louisville-area receiver may actually be across the Ohio River. Use the pickup and delivery ZIP codes and give Ark the right receiving entrance.",
    "tip": "At a rural or private property, identify gates, grades and low clearance. If there isn't space to turn, arrange a permitted nearby meeting point."
  },
  {
    "slug": "louisiana",
    "name": "Louisiana",
    "region": "South",
    "examples": "New Orleans, Baton Rouge, Shreveport",
    "heading": "Check curb access and coastal disruption",
    "details": "For a New Orleans-area pickup, ask whether narrow streets or event restrictions affect loading. If severe weather closes an approach, keep an alternate handoff contact and location available.",
    "tip": "If shipping from a dealership or port-related yard, ask the property to confirm release and gate access. A quote for a street address doesn't establish a terminal booking."
  },
  {
    "slug": "maine",
    "name": "Maine",
    "region": "Northeast",
    "examples": "Portland, Bangor, Downeast Maine",
    "heading": "Confirm peninsulas, islands and seasonal access",
    "details": "A Portland-area lot and a remote coastal address aren't the same shipment. Provide the actual ZIP and say whether reaching the vehicle requires a ferry, a seasonal road or a narrow peninsula approach.",
    "tip": "For a seasonal home, arrange a person with keys and check whether a mainland pickup is simpler. Ferry transport is not included unless explicitly confirmed."
  },
  {
    "slug": "maryland",
    "name": "Maryland",
    "region": "South",
    "examples": "Baltimore, Montgomery County, Eastern Shore",
    "heading": "Distinguish a street delivery from a terminal or shore handoff",
    "details": "Use the actual Maryland ZIP and flag parking garages, gated properties, dealer lots or an Eastern Shore destination. If there is a bridge approach or a narrow shore road, let the carrier choose a workable meeting point.",
    "tip": "If the car is going to or from Florida, review the Maryland–Florida guide. Port of Baltimore paperwork or terminal handling requires separate confirmation."
  },
  {
    "slug": "massachusetts",
    "name": "Massachusetts",
    "region": "Northeast",
    "examples": "Boston, Worcester, Cape Cod",
    "heading": "Account for garage clearance and coastal access",
    "details": "Tell Ark if the Boston-area car is under a building with limited clearance or at a Cape property with tight streets. Use the actual pickup ZIP and ask where loading can happen without blocking traffic.",
    "tip": "For an island destination, separate the mainland car handoff from any ferry reservation. Confirm who is responsible for each leg before committing."
  },
  {
    "slug": "michigan",
    "name": "Michigan",
    "region": "Midwest",
    "examples": "Detroit, Grand Rapids, Upper Peninsula",
    "heading": "Specify peninsula and storage conditions",
    "details": "A move into metro Detroit is distinct from a delivery in the Upper Peninsula. Share the destination address and any winter gates or storage rules before the carrier sets a pickup or drop-off plan.",
    "tip": "For a seasonal or collector car, confirm that the battery works, the vehicle is accessible, and the person releasing it can describe any clearance restrictions."
  },
  {
    "slug": "minnesota",
    "name": "Minnesota",
    "region": "Midwest",
    "examples": "Twin Cities, Rochester, Duluth",
    "heading": "Prepare a clear winter loading area",
    "details": "For cold-season moves, tell Ark whether the car is outdoors, in a garage, or on an icy grade. Arrange a plowed, permitted handoff where the car and carrier can stop safely.",
    "tip": "If you're flying before the car arrives, give the receiver the delivery ZIP and an alternate contact number. Winter road conditions can change a carrier's arrival window."
  },
  {
    "slug": "mississippi",
    "name": "Mississippi",
    "region": "South",
    "examples": "Jackson, Gulfport, Tupelo",
    "heading": "Specify the real handoff along the Gulf or inland",
    "details": "Tell Ark if the car is at a Jackson-area business, a Gulf Coast rental or a rural property. An exact ZIP and the site's loading policy are more useful than naming a region alone.",
    "tip": "If heavy weather, a gate or a long driveway prevents access, confirm a paved alternative with the carrier instead of redirecting after it arrives."
  },
  {
    "slug": "missouri",
    "name": "Missouri",
    "region": "Midwest",
    "examples": "St. Louis, Kansas City, Springfield",
    "heading": "Quote the correct metro side and branch location",
    "details": "Supply the street address and state for any St. Louis- or Kansas City-area handoff. If a dealer operates several branches, confirm which lot has the car and where staff expects a transporter.",
    "tip": "For an Ozarks-area drop-off, flag narrow, winding or steep roads if applicable and ask about a permitted level handoff."
  },
  {
    "slug": "montana",
    "name": "Montana",
    "region": "West",
    "examples": "Billings, Bozeman, Missoula",
    "heading": "Give a reachable contact for long approaches",
    "details": "Provide the actual town and ZIP for ranch, mountain or rural addresses so the carrier can evaluate the actual turnaround and loading area. Allow time for the final approach rather than assuming a fixed arrival.",
    "tip": "If the last road is seasonal or can't handle a long trailer, plan a paved town handoff and check who can bring the vehicle there."
  },
  {
    "slug": "nebraska",
    "name": "Nebraska",
    "region": "Midwest",
    "examples": "Omaha, Lincoln, Grand Island",
    "heading": "Coordinate rural and city handoffs separately",
    "details": "An Omaha apartment, a Lincoln student move and a rural address west of town present different access issues. Send the correct ZIP and describe driveway surface, gate access and nearby legal loading space.",
    "tip": "For a fleet or family move, list each vehicle with dimensions or modifications and identify whether every vehicle can be released from the same site."
  },
  {
    "slug": "nevada",
    "name": "Nevada",
    "region": "West",
    "examples": "Las Vegas, Henderson, Reno",
    "heading": "Separate hotel loading from high-desert delivery",
    "details": "In Las Vegas, a guest garage or rideshare lane usually isn't a workable truck handoff. For a Reno-area or outlying trip, give the correct ZIP and disclose seasonal or private-road access.",
    "tip": "Ask the hotel or property operator where loading may take place and assign an alternate contact if you're departing before the pickup window."
  },
  {
    "slug": "new-hampshire",
    "name": "New Hampshire",
    "region": "Northeast",
    "examples": "Manchester, Concord, seacoast, White Mountains",
    "heading": "Check mountain-road access and winter timing",
    "details": "For a White Mountains property, share the address and describe steep grades, long private drives or snow access. A Manchester or seacoast pickup may instead require attention to parking or property rules.",
    "tip": "If the carrier cannot load at the house safely, choose an approved paved meeting point before pickup and confirm who can move the car there."
  },
  {
    "slug": "new-jersey",
    "name": "New Jersey",
    "region": "Northeast",
    "examples": "Newark, Jersey City, central New Jersey, shore",
    "heading": "Distinguish high-rise, coastal and port moves",
    "details": "Share where the car is actually parked. A Jersey City garage, a shore house and a Newark-area terminal have different loading and release requirements.",
    "tip": "Do not use an airport passenger curb or port terminal as an assumed pickup point. Confirm site permission, release paperwork and access for a long carrier."
  },
  {
    "slug": "new-mexico",
    "name": "New Mexico",
    "region": "West",
    "examples": "Albuquerque, Santa Fe, Las Cruces",
    "heading": "Plan paved handoffs for remote addresses",
    "details": "For a long driveway or a rural road, provide the exact ZIP, describe the road surface and ask whether a paved meeting point is safer. In a walkable historic area, check whether commercial loading is restricted.",
    "tip": "Disclose if a stored vehicle needs to be rolled out or cannot steer or brake; that affects what equipment can be arranged."
  },
  {
    "slug": "new-york",
    "name": "New York",
    "region": "Northeast",
    "examples": "New York City, Long Island, Albany, Buffalo",
    "heading": "Separate city truck access from upstate or island delivery",
    "details": "An NYC garage or narrow curb can require a permitted handoff outside the property. Use the borough and exact ZIP, not simply New York. Long Island and upstate destinations need their own route estimates.",
    "tip": "If the carrier suggests meeting off a restricted street, confirm the location and permission in advance. The car owner or their contact should be able to reach it."
  },
  {
    "slug": "north-carolina",
    "name": "North Carolina",
    "region": "South",
    "examples": "Charlotte, Triangle, Asheville, coastal towns",
    "heading": "Give the actual mountain, metro or coastal location",
    "details": "State the pickup ZIP and whether a narrow mountain road, a Charlotte parking deck or a coastal rental affects the handoff. Share any gate or loading-hour restrictions before the carrier sets its approach.",
    "tip": "For a beach rental, plan around checkout and ask whether an authorized contact can stay available after you leave."
  },
  {
    "slug": "north-dakota",
    "name": "North Dakota",
    "region": "Midwest",
    "examples": "Fargo, Bismarck, Minot, western North Dakota",
    "heading": "Build flexibility into remote and winter pickups",
    "details": "Use the exact ZIP and flag sites with limited phone reception or winter road access. For distant work sites, give the name of the gate or a permitted nearby town location for the handoff.",
    "tip": "If you are shipping a work pickup, disclose size, lift kits and any accessories that change the height or fit."
  },
  {
    "slug": "ohio",
    "name": "Ohio",
    "region": "Midwest",
    "examples": "Cleveland, Columbus, Cincinnati",
    "heading": "",
    "details": "",
    "tip": "",
    "existing": "/florida-car-shipping/ohio"
  },
  {
    "slug": "oklahoma",
    "name": "Oklahoma",
    "region": "South",
    "examples": "Oklahoma City, Tulsa, Lawton",
    "heading": "Set the release contact and watch weather access",
    "details": "Give the exact lot or driveway entrance and what time the vehicle is available. If severe weather makes the loading site inaccessible, agree on a backup location or revised handoff window with the carrier.",
    "tip": "When arranging multiple dealership vehicles, confirm who can release each one and whether they are all stored at the same address."
  },
  {
    "slug": "oregon",
    "name": "Oregon",
    "region": "West",
    "examples": "Portland, Salem, Eugene, Bend",
    "heading": "Account for city access and crossings to inland Oregon",
    "details": "A Portland-area pickup and a Central Oregon delivery face different road and loading conditions. Use the exact ZIPs, note any winter approach or steep access and let the carrier confirm its route.",
    "tip": "For coastal or outlying properties, identify a safe paved location if the truck can't use the driveway. A map pin does not guarantee trailer access."
  },
  {
    "slug": "pennsylvania",
    "name": "Pennsylvania",
    "region": "Northeast",
    "examples": "Philadelphia, Harrisburg, Pittsburgh",
    "heading": "Send the actual metro area and street approach",
    "details": "A Philadelphia high-rise, a Pittsburgh hillside address and a central Pennsylvania dealer lot require different loading plans. Provide the exact ZIP, garage restrictions and the site contact.",
    "tip": "For a vehicle at a repair or auction lot, confirm it is ready for release and report whether it starts, rolls, steers and brakes."
  },
  {
    "slug": "rhode-island",
    "name": "Rhode Island",
    "region": "Northeast",
    "examples": "Providence, Warwick, Newport",
    "heading": "Confirm coastal and neighborhood loading space",
    "details": "Use the real Rhode Island handoff address and say whether a narrow street, water crossing or garage is involved. If the coastal property has limited room, plan a permitted meeting point rather than blocking local traffic.",
    "tip": "For an island handoff that requires a ferry, ask Ark to confirm the separate leg and fees before scheduling."
  },
  {
    "slug": "south-carolina",
    "name": "South Carolina",
    "region": "South",
    "examples": "Charleston, Columbia, Greenville",
    "heading": "Separate Charleston terminal access from inland delivery",
    "details": "A street pickup in Greenville or Columbia is different from a Charleston vehicle at a terminal or constrained downtown property. Submit the exact ZIP and describe any gate, release or turnaround requirements.",
    "tip": "For a coastal second home, arrange a local handoff contact and ask the property about loading hours if you will not be there."
  },
  {
    "slug": "south-dakota",
    "name": "South Dakota",
    "region": "Midwest",
    "examples": "Sioux Falls, Rapid City, Black Hills",
    "heading": "Plan for grades and rural turnaround",
    "details": "Give the exact ZIP if the delivery is in the Black Hills or along a rural road. Flag steep terrain, narrow driveways or seasonal restrictions and arrange a paved meeting point with the carrier where needed.",
    "tip": "If the vehicle is coming from a specialty event, provide a receiver contact and a window that accounts for event traffic and parking restrictions."
  },
  {
    "slug": "tennessee",
    "name": "Tennessee",
    "region": "South",
    "examples": "Nashville, Memphis, Knoxville",
    "heading": "Confirm which city and where the truck can stop",
    "details": "A Nashville garage, a Memphis commercial yard and an East Tennessee property need different handoff plans. Tell Ark where the vehicle is stored and whether a steep driveway, venue traffic or gate limits access.",
    "tip": "If the pickup involves live-event traffic or a time-limited valet area, coordinate a legal handoff that does not depend on the truck arriving at an exact hour."
  },
  {
    "slug": "texas",
    "name": "Texas",
    "region": "South",
    "examples": "Dallas–Fort Worth, Houston, Laredo",
    "heading": "Use the actual Texas metro or U.S. handoff",
    "details": "Texas is not a single shipping lane. Distinguish the vehicle's actual DFW lot, the Houston-area receiver and any domestic Laredo handoff before requesting a route-specific quote.",
    "tip": "If part of the journey involves a port or crossing into Mexico, confirm those arrangements separately. The Texas pages deal with U.S. vehicle transport."
  },
  {
    "slug": "utah",
    "name": "Utah",
    "region": "West",
    "examples": "Salt Lake City, Provo, St. George",
    "heading": "Know whether the car is in a valley, resort or desert town",
    "details": "Use the correct destination ZIP and disclose if the final address has winter restrictions, steep access or no truck turnaround. A resort delivery may work better at a permitted lower-elevation meeting point.",
    "tip": "If you can only release the car before a flight, designate a local contact and share the property's loading rules with the carrier."
  },
  {
    "slug": "vermont",
    "name": "Vermont",
    "region": "Northeast",
    "examples": "Burlington, Rutland, Montpelier",
    "heading": "Check private roads and seasonal driveway access",
    "details": "Let Ark know if the pickup is on a steep lane, private gravel road or a driveway affected by snow or thaw. Provide a safe paved alternative rather than assuming a loaded truck can use the same route as a passenger car.",
    "tip": "For a vehicle at a seasonal house, confirm who has keys and can be available even if you have already traveled south."
  },
  {
    "slug": "virginia",
    "name": "Virginia",
    "region": "South",
    "examples": "Northern Virginia, Richmond, Hampton Roads",
    "heading": "Identify the exact metro and delivery restrictions",
    "details": "An Arlington garage, a Richmond dealership and a Hampton Roads terminal are different types of delivery. Give Ark the exact ZIP and name the property contact who can confirm outdoor loading or gate requirements.",
    "tip": "If the vehicle is on a military or other controlled site, ask the receiving organization about access and arrange an approved external meeting point if needed."
  },
  {
    "slug": "washington",
    "name": "Washington",
    "region": "West",
    "examples": "Seattle, Tacoma, Spokane",
    "heading": "Separate Puget Sound terminal moves from inland handoffs",
    "details": "For Seattle or Tacoma, distinguish a street address, secured yard or terminal. For an inland delivery, describe any driveway or seasonal access limits and let the carrier choose the route.",
    "tip": "If the last leg uses a ferry or a terminal appointment, ask Ark what is actually included rather than assuming it is part of a mainland road quote."
  },
  {
    "slug": "west-virginia",
    "name": "West Virginia",
    "region": "South",
    "examples": "Charleston, Morgantown, Eastern Panhandle",
    "heading": "Plan for steep streets and the exact regional ZIP",
    "details": "Tell Ark about hillside streets, sharp bends or an unpaved approach. An Eastern Panhandle address and a Charleston delivery are different routes, even if the receiving person describes both as West Virginia.",
    "tip": "Arrange a paved, level handoff if the driver's trailer can't reach the property; mention non-running vehicles so the carrier can plan how to load them."
  },
  {
    "slug": "wisconsin",
    "name": "Wisconsin",
    "region": "Midwest",
    "examples": "Milwaukee, Madison, Green Bay",
    "heading": "Coordinate winter access and move-out timing",
    "details": "Flag snow storage, icy driveway grades or garage height restrictions before the carrier arrives. For a Madison campus pickup, confirm move-out loading rules and who can release the keys.",
    "tip": "If the car is garaged for the winter, test whether it starts and can roll out beforehand; ask about options if it doesn't."
  },
  {
    "slug": "wyoming",
    "name": "Wyoming",
    "region": "West",
    "examples": "Cheyenne, Casper, Jackson",
    "heading": "Plan around winter access and long rural approaches",
    "details": "Use your precise Wyoming ZIP instead of the nearest major town. If the approach leads through a steep valley, mountain property or remote road, disclose what the transporter can expect before pickup.",
    "tip": "Share a reachable backup contact and identify a paved alternate if closures, wind restrictions or an unsuitable driveway prevent the original handoff."
  }
];
export function statePath(state: StateShipping) {
  return state.existing ?? `${stateHub}/${state.slug}`;
}
