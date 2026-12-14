export const shippingBase = "/florida-car-shipping";
export type Area = {
  slug: string;
  name: string;
  county: string;
  headline: string;
  intro: string;
  tips: { title: string; text: string }[];
  question: string;
  answer: string;
};
export const areas: Area[] = [
  {
    "slug": "daytona-beach",
    "name": "Daytona Beach",
    "county": "Volusia County",
    "headline": "Beachside or mainland? Start with the pickup address",
    "intro": "For a Daytona Beach move, tell Ark whether the car is on the mainland or beachside. A condo garage, hotel drive or short beachside street may not give a transporter room to load. If the truck cannot reach the address, arrange a nearby legal place to meet before pickup day.",
    "tips": [
      {
        "title": "Beachside buildings",
        "text": "Check with the property manager about loading hours and whether a carrier can pull in without blocking the entrance."
      },
      {
        "title": "Seasonal and event-week moves",
        "text": "Give Ark your earliest handoff and latest acceptable pickup, especially if you are leaving town during a busy event week."
      }
    ],
    "question": "Can I hand off the keys before I leave Daytona Beach?",
    "answer": "If you will be out of town, ask Ark about designating a local contact who can meet the driver, hand over the keys and review the condition report."
  },
  {
    "slug": "daytona-beach-shores",
    "name": "Daytona Beach Shores",
    "county": "Volusia County",
    "headline": "Plan a condo handoff before booking",
    "intro": "For condos and hotels along the coastal corridor, the car may be parked under a height-restricted garage or behind a gate. Give Ark the building address and describe where the car can be brought out. Don't assume a transporter can use the same entrance as your car.",
    "tips": [
      {
        "title": "Garage access",
        "text": "Confirm the garage exit clearance for your own vehicle and whether you need a resident pass to move it out."
      },
      {
        "title": "After checkout",
        "text": "If you leave before pickup, appoint a person who can access the vehicle and meet the driver."
      }
    ],
    "question": "Can the carrier pick up below my building?",
    "answer": "Only if the carrier confirms the space is safe and permitted. Plan a legal surface-level handoff if the garage or driveway won't work."
  },
  {
    "slug": "ormond-beach",
    "name": "Ormond Beach",
    "county": "Volusia County",
    "headline": "Tell us which side of the Halifax River",
    "intro": "A mainland address and an address on the barrier island can have very different loading options. Give Ark the exact pickup ZIP code and say whether the street ends in a turnaround, has a gate or requires the driver to cross to the beachside.",
    "tips": [
      {
        "title": "Loading space",
        "text": "If the vehicle is on a narrow residential street, agree on a permitted pull-in with the driver."
      },
      {
        "title": "Vehicle protection",
        "text": "If you are moving a collector car, ask about enclosed transport and disclose low clearance before the truck is assigned."
      }
    ],
    "question": "Can I meet the carrier on the mainland?",
    "answer": "Ask Ark to coordinate a mainland meeting if it is easier to access. Use a permitted loading spot confirmed with the carrier rather than assuming a public lot is available."
  },
  {
    "slug": "holly-hill",
    "name": "Holly Hill",
    "county": "Volusia County",
    "headline": "Set a practical pickup spot near your address",
    "intro": "When the pickup is at a small business or in a neighborhood near the river, share the entrance and where a long trailer can wait without blocking traffic. If the car is stored behind a building, verify that it can be moved to the handoff point before the driver arrives.",
    "tips": [
      {
        "title": "Business pickups",
        "text": "Provide the on-site contact and gate hours if someone at a shop or storage facility is releasing the car."
      },
      {
        "title": "Keys and access",
        "text": "Confirm who can retrieve the keys if the owner isn't present."
      }
    ],
    "question": "What if the car is at a repair shop?",
    "answer": "Have the shop confirm the vehicle is cleared for release and tell Ark if it cannot run, steer or brake. That helps the carrier plan the pickup equipment."
  },
  {
    "slug": "south-daytona",
    "name": "South Daytona",
    "county": "Volusia County",
    "headline": "Make space for loading before move-out day",
    "intro": "On a residential move, tell Ark if the driveway is steep or the street is too tight for a long truck. If the pickup is at an apartment property, get the property's permission for the loading location and separate the car handoff from other movers where possible.",
    "tips": [
      {
        "title": "Apartment move",
        "text": "Give the driver an entrance that won't be blocked by a moving truck or delivery vehicle."
      },
      {
        "title": "Inspection",
        "text": "Have the car available in good light so the driver and your contact can review its exterior condition together."
      }
    ],
    "question": "Can a family member meet the truck instead of me?",
    "answer": "Ask Ark to record the alternate contact in advance. That person should have access to the vehicle and know where to meet and what to inspect."
  },
  {
    "slug": "port-orange",
    "name": "Port Orange",
    "county": "Volusia County",
    "headline": "Coordinate gates, hours and the right side of town",
    "intro": "If the pickup is in a gated community or on a cul-de-sac, share access restrictions up front. Give Ark both the street address and ZIP code so the carrier can plan the handoff rather than using Port Orange alone.",
    "tips": [
      {
        "title": "Community rules",
        "text": "Check whether large commercial vehicles are allowed and what hours apply."
      },
      {
        "title": "Vehicle not running",
        "text": "Tell Ark if it needs to be rolled out of a driveway or cannot steer or brake. Don't move it on your own if it isn't safe."
      }
    ],
    "question": "Can the truck come through a community gate?",
    "answer": "That depends on property rules and available space. If the gate or roads won't work, coordinate a legal meeting point with the carrier."
  },
  {
    "slug": "ponce-inlet",
    "name": "Ponce Inlet",
    "county": "Volusia County",
    "headline": "Confirm a coastal handoff before the truck heads out",
    "intro": "For a vehicle stored near the inlet, don't assume a long transporter can turn around at the property. Supply the address and describe the entrance and road. Ask whether a nearby inland handoff is simpler if the property has limited access.",
    "tips": [
      {
        "title": "Trailer turnaround",
        "text": "Identify whether the site has a through route rather than relying on a cul-de-sac or backing out."
      },
      {
        "title": "Storage release",
        "text": "If the vehicle is parked at a second home, arrange for someone with keys and gate access to meet the carrier."
      }
    ],
    "question": "Should I meet the transporter by a beach access ramp?",
    "answer": "Don't use a ramp or assume parking is available. Ask the carrier to confirm a legal, safe meeting point before driving the vehicle there."
  },
  {
    "slug": "new-smyrna-beach",
    "name": "New Smyrna Beach",
    "county": "Volusia County",
    "headline": "Keep beach parking separate from carrier pickup",
    "intro": "If your car is near the beach, plan the carrier handoff on a suitable paved site rather than on the sand or at a beach ramp. Give Ark the actual address and whether you can bring the car to a meeting point.",
    "tips": [
      {
        "title": "Beachside versus inland",
        "text": "Specify which side of the river the vehicle is on so the driver can plan the approach."
      },
      {
        "title": "Seasonal stays",
        "text": "If your rental or condo checkout comes first, confirm a local contact or a handoff window before you leave."
      }
    ],
    "question": "Can I use a beach parking area for loading?",
    "answer": "Parking access doesn't automatically mean a transporter may load there. Check with the property or parking operator and have the carrier confirm room to maneuver."
  },
  {
    "slug": "edgewater",
    "name": "Edgewater",
    "county": "Volusia County",
    "headline": "Tell Ark how the car can leave its storage spot",
    "intro": "A vehicle kept on a side street, at a shop or stored on private property may need a different pickup plan. Provide the exact address, gate or lot hours, and whether the car moves under its own power.",
    "tips": [
      {
        "title": "Storage facilities",
        "text": "Confirm release authorization before the scheduled pickup. Give Ark the facility contact if the car is not at your home."
      },
      {
        "title": "Avoid surprises",
        "text": "Mention gravel, soft ground, steep grades or limited space so the carrier can choose a suitable loading location."
      }
    ],
    "question": "Can I get a quote if the car has been parked for months?",
    "answer": "Yes. State whether it starts, rolls, steers and brakes now, not how it worked when it was parked. Those details affect the transport options."
  },
  {
    "slug": "deland",
    "name": "DeLand",
    "county": "Volusia County",
    "headline": "Plan for the difference between downtown and outlying addresses",
    "intro": "A downtown curb and a long private drive have different access limits. Give Ark the full address, describe the approach and let the carrier confirm whether the truck can reach the vehicle before scheduling.",
    "tips": [
      {
        "title": "Downtown pickup",
        "text": "Share any loading restrictions or tight turns instead of assuming the carrier can wait on the curb."
      },
      {
        "title": "Rural or private drives",
        "text": "Flag unpaved approaches, low branches and gates. Ask whether you should bring the car to an agreed location."
      }
    ],
    "question": "Can a classic car be picked up from a private garage?",
    "answer": "Ask about enclosed transport and share the garage exit, vehicle clearance and condition. You may need to arrange a paved, level handoff outside the property."
  },
  {
    "slug": "deltona",
    "name": "Deltona",
    "county": "Volusia County",
    "headline": "Build a pickup window around your move",
    "intro": "For household moves in southwest Volusia, give Ark the exact Deltona ZIP code and a realistic handoff window. Neighborhood road layouts vary; don't count on a transporter being able to stop beside a moving van.",
    "tips": [
      {
        "title": "Align your dates",
        "text": "Tell Ark which dates are flexible and when keys or property access end."
      },
      {
        "title": "Two vehicles",
        "text": "List each vehicle separately if you need to move more than one; size and running condition can differ."
      }
    ],
    "question": "What if my household truck and car carrier overlap?",
    "answer": "Arrange separate times or a different legal loading location with the car carrier so neither truck blocks access."
  },
  {
    "slug": "palm-coast",
    "name": "Palm Coast",
    "county": "Flagler County",
    "headline": "Confirm your neighborhood access and delivery contact",
    "intro": "Palm Coast is not one pickup point. Start with the full address and ZIP code, then tell Ark whether the property has a gated entrance, HOA restrictions or a driveway that won't accommodate a trailer.",
    "tips": [
      {
        "title": "New home delivery",
        "text": "If you have not moved in yet, name a contact who can meet the carrier and check the vehicle at delivery."
      },
      {
        "title": "Enclosed options",
        "text": "For collector or low-clearance cars, note ground clearance and ask which loading setup is available."
      }
    ],
    "question": "Can my car be delivered before I arrive in Palm Coast?",
    "answer": "Only arrange that if someone you authorize can meet the driver and accept the vehicle, or if a separate storage arrangement is confirmed."
  },
  {
    "slug": "flagler-beach",
    "name": "Flagler Beach",
    "county": "Flagler County",
    "headline": "Choose a handoff that works off the beachfront",
    "intro": "For a beachside home or short-term rental, describe the space available to stop and turn. Tell Ark when the property is accessible and ask the carrier to confirm a paved, permitted meeting point if the beachfront street is tight.",
    "tips": [
      {
        "title": "Short-term rental",
        "text": "Coordinate with the host if loading might affect the driveway or guest parking."
      },
      {
        "title": "Weather changes",
        "text": "Keep your handoff contact reachable so the carrier can confirm any last-minute changes if conditions affect access."
      }
    ],
    "question": "What if beachside access changes before pickup?",
    "answer": "Tell Ark as soon as you know. Confirm the new safe meeting spot with the carrier rather than showing up at the original address."
  },
  {
    "slug": "volusia-county",
    "name": "Volusia County",
    "county": "Volusia County",
    "headline": "Compare coastal and inland handoffs",
    "intro": "Volusia covers coastal locations like Daytona Beach and New Smyrna Beach and inland locations like DeLand and Deltona. Plan around the exact pickup and delivery addresses, not the county name alone. Use these local guides for the handoff details that matter in each area.",
    "tips": [
      {
        "title": "Coastal moves",
        "text": "Beachside condos, rentals and narrow driveways may require a separate meeting spot."
      },
      {
        "title": "Inland moves",
        "text": "Share private-drive conditions and whether the carrier has room to turn around before it heads out."
      }
    ],
    "question": "Does the carrier always pick up at my address?",
    "answer": "No. Exact access depends on the truck and the location. Tell Ark about restrictions up front so the carrier can arrange a legal, accessible alternative if needed."
  },
  {
    "slug": "flagler-county",
    "name": "Flagler County",
    "county": "Flagler County",
    "headline": "Plan your Flagler County pickup by address",
    "intro": "Flagler handoffs can range from a gated Palm Coast community to a beachside Flagler Beach property. Supply the exact ZIP code and confirm who will be there to release the vehicle and what access is available.",
    "tips": [
      {
        "title": "Palm Coast pickup",
        "text": "Ask the property or association about truck access before confirming a pickup time."
      },
      {
        "title": "Flagler Beach pickup",
        "text": "A paved meeting point away from a tight beachfront drive may be more practical if the carrier approves."
      }
    ],
    "question": "What should I include in a Flagler County quote request?",
    "answer": "Send the origin and destination ZIP codes, year and model, pickup window, running condition and any gate or loading restriction you already know about."
  },
  {
    "slug": "florida-to-georgia",
    "name": "Florida to Georgia",
    "county": "Interstate routes",
    "headline": "Plan the next handoff north or south",
    "intro": "Request a quote for a vehicle moving between Florida and Georgia, in either direction. An ocean-side move toward Savannah and a delivery in metro Atlanta are different trips even if both end in Georgia. Start with the actual ZIP codes and tell Ark what windows each end can accept.",
    "tips": [
      {
        "title": "Coastal versus inland",
        "text": "A coastal Georgia handoff near Savannah or Brunswick isn't interchangeable with an inland destination. Specify the delivery ZIP and any loading restrictions up front."
      },
      {
        "title": "Short-notice moves",
        "text": "If you are relocating for work or buying from an auction, confirm the release date and who can meet the driver at each end."
      }
    ],
    "question": "Can I ship from Georgia back to Florida later?",
    "answer": "Yes. Request the return leg separately, including its own ZIP codes and pickup window. Don't assume the outbound price or schedule applies to the return."
  },
  {
    "slug": "florida-to-maryland",
    "name": "Florida to Maryland",
    "county": "Interstate routes",
    "headline": "Coordinate both ends of your East Coast move",
    "intro": "Get a quote for Florida-to-Maryland or Maryland-to-Florida car shipping. A handoff in the Baltimore area is different from a delivery to a Montgomery County neighborhood or Maryland's Eastern Shore. Give Ark the actual ZIP codes and tell both contacts which window they can cover.",
    "tips": [
      {
        "title": "Seasonal moves",
        "text": "If the car is moving ahead of you, assign a contact at each end and share the key handoff plan before you travel."
      },
      {
        "title": "Garage and street access",
        "text": "For an apartment or urban delivery, confirm the carrier's staging location, not just the passenger-car parking address."
      }
    ],
    "question": "Can I set up the Maryland and Florida legs together?",
    "answer": "Include both directions in your request, but allow each leg its own dates, pickup instructions and quote."
  },
  {
    "slug": "florida-to-midwest",
    "name": "Florida to the Midwest",
    "county": "Interstate routes",
    "headline": "Quote the specific Midwest market, not the region",
    "intro": "Ask Ark about car shipping between Florida and a Midwest destination such as Ohio, Illinois, Indiana or Michigan. Those markets aren't one route or one price. Share the exact ZIP pair and say whether the vehicle is relocating permanently, returning after the season or shipping for a purchase.",
    "tips": [
      {
        "title": "Seasonal and winter moves",
        "text": "Give a realistic pickup window and a reachable destination contact; severe weather can affect loading conditions and travel timing."
      },
      {
        "title": "Open or enclosed",
        "text": "Open is an option for many daily drivers. Discuss enclosed transport for specialty cars or when you want extra protection from road exposure."
      }
    ],
    "question": "Can I get one estimate for any Midwest destination?",
    "answer": "A quote requires a specific destination ZIP and vehicle. If you are choosing between destinations, request separate estimates rather than relying on a regional average."
  }
];
