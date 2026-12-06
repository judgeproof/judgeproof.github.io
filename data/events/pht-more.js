/* PHT expansion. Appended so earlier question numbers stay the same. All original.
   Question format: [question, [4 options], correct index, explanation]. */
(function () {
  var E = PFL_EVENTS.pht;
  var Q = {
    lodging: [
      ['Which department handles guest check-in and check-out?', ['Housekeeping', 'Front office', 'Engineering', 'Accounting'], 1, 'The front office is the guest\'s main point of contact.'],
      ['A resort differs from a typical hotel because it:', ['Has no rooms', 'Is a destination with activities and amenities on site', 'Only serves business travelers', 'Never has restaurants'], 1, 'Resorts offer recreation so guests can stay on property.'],
      ['A limited-service hotel usually offers:', ['Rooms with few extras, often with free breakfast', 'Fine dining and a spa', 'Casinos', 'Golf courses'], 0, 'Limited-service hotels keep prices low by skipping big amenities.'],
      ['A hotel\'s ADR is $120 and occupancy is 75%. RevPAR is:', ['$90', '$160', '$195', '$45'], 0, '$120 × 0.75 = $90.'],
      ['A "no-show" is a guest who:', ['Checks out early', 'Has a reservation but never arrives', 'Complains', 'Books online'], 1, 'No-shows leave rooms empty unless the hotel overbooks or charges a fee.'],
      ['Which department maintains heating, plumbing and elevators?', ['Engineering (maintenance)', 'Sales', 'Front office', 'Food and beverage'], 0, 'Engineering keeps the building and equipment working.'],
      ['A guaranteed reservation means:', ['The room is held all night because the guest gave a card or deposit', 'The guest gets a free room', 'The room is upgraded', 'The guest must arrive by noon'], 0, 'The hotel holds the room, and may charge if the guest doesn\'t show.'],
      ['A hotel franchise owner pays fees to:', ['Use a brand name, reservation system and standards', 'Avoid taxes', 'Skip inspections', 'Own the brand'], 0, 'Franchisees gain brand recognition in exchange for fees.'],
      ['The property management system (PMS) in a hotel tracks:', ['Reservations, room status and guest billing', 'Only payroll', 'Only food orders', 'Only advertising'], 0, 'The PMS is the hotel\'s central software.'],
      ['Room status "OOO" usually means a room is:', ['Occupied', 'Out of order and cannot be sold', 'Clean and ready', 'Reserved for a VIP'], 1, 'Out-of-order rooms need repairs before guests can use them.'],
      ['Why does housekeeping communicate room status to the front desk quickly?', ['So rooms can be sold and guests checked in sooner', 'To lower wages', 'To avoid cleaning', 'For advertising'], 0, 'Fast updates reduce guest wait times.'],
      ['Hotel security is responsible for:', ['Guest and employee safety', 'Setting room rates', 'Cooking meals', 'Writing reviews'], 0, 'Security protects people and property.'],
      ['A concierge helps guests with:', ['Restaurant reservations, directions and tickets', 'Cleaning rooms', 'Fixing elevators', 'Payroll'], 0, 'Concierges are local experts who arrange services.'],
      ['A 300-room hotel sells 210 rooms. Occupancy is:', ['70%', '30%', '90%', '143%'], 0, '210 ÷ 300 = 0.70, or 70%.']
    ],
    food: [
      ['Hot food held for service should be kept at or above about:', ['100°F', '135°F', '41°F', '70°F'], 1, 'Hot holding above about 135°F keeps food out of the danger zone.'],
      ['Cold food should be stored at or below about:', ['41°F', '60°F', '75°F', '135°F'], 0, 'Refrigeration below about 41°F slows bacteria.'],
      ['Which is the most important habit for preventing foodborne illness?', ['Wearing a hat', 'Proper handwashing', 'Using fancy plates', 'Playing music'], 1, 'Handwashing stops the spread of germs.'],
      ['A menu item costs $4 to make and sells for $16. Its food cost percentage is:', ['25%', '400%', '40%', '75%'], 0, '$4 ÷ $16 = 0.25, or 25%.'],
      ['A restaurant wants a 30% food cost on a dish that costs $6. The menu price should be about:', ['$20', '$18', '$8', '$36'], 0, '$6 ÷ 0.30 = $20.'],
      ['"Front of house" in a restaurant refers to:', ['The kitchen', 'Areas guests see, like the dining room and host stand', 'Storage', 'The office'], 1, 'Back of house is the kitchen and storage.'],
      ['Which allergen practice is safest?', ['Guessing ingredients', 'Telling the kitchen about allergies and using separate tools', 'Removing an ingredient by hand from a finished plate', 'Ignoring mild allergies'], 1, 'Cross-contact can make allergic guests very sick.'],
      ['A banquet event order (BEO) lists:', ['All details of an event\'s food, setup and timing', 'Employee wages', 'Room rates', 'Tax rules'], 0, 'Every department uses the BEO to run the event.'],
      ['Menu engineering means:', ['Building the restaurant', 'Designing a menu to highlight popular, profitable items', 'Fixing kitchen equipment', 'Hiring cooks'], 1, 'Placement and descriptions steer guests to high-profit dishes.'],
      ['Which is an example of upselling at a restaurant?', ['Suggesting a premium side or dessert', 'Refusing service', 'Giving a free meal', 'Taking payment'], 0, 'Upselling raises the check while adding value for the guest.'],
      ['Portion control tools include:', ['Scales and measuring scoops', 'Menus', 'Music', 'Tablecloths'], 0, 'Measured portions keep cost and quality steady.'],
      ['Labor cost percentage is:', ['Labor cost ÷ sales', 'Sales ÷ labor cost', 'Food cost ÷ labor', 'Rent ÷ sales'], 0, 'Managers watch labor cost alongside food cost.'],
      ['A health inspection mainly checks:', ['Menu prices', 'Food safety and sanitation practices', 'Advertising', 'Employee uniforms only'], 1, 'Inspectors check storage, temperatures, cleaning and hygiene.'],
      ['Receiving deliveries properly includes:', ['Checking temperatures, quality and quantities against the order', 'Signing without looking', 'Leaving boxes outside', 'Storing raw meat above produce'], 0, 'Catching problems at the door prevents waste and illness.']
    ],
    travel: [
      ['Which is part of the transportation sector of tourism?', ['A cruise line', 'A museum', 'A hotel', 'A restaurant'], 0, 'Airlines, cruise lines, trains and rental cars move travelers.'],
      ['An all-inclusive resort typically includes:', ['Only the room', 'Room, meals, drinks and many activities for one price', 'Only airfare', 'Nothing'], 1, 'One price covers most of the vacation.'],
      ['Cultural tourism focuses on:', ['Beaches only', 'History, art, traditions and local life', 'Business meetings', 'Shopping malls'], 1, 'Travelers seek to learn about a place\'s culture.'],
      ['Shoulder season is:', ['The busiest time of year', 'The period between peak and off-peak seasons', 'A holiday', 'A type of tour'], 1, 'Prices are often lower and crowds smaller.'],
      ['A passport is required for:', ['Most international travel', 'Driving a car', 'Staying in a hotel', 'Domestic train trips'], 0, 'International trips usually require a passport, and sometimes a visa.'],
      ['Travel insurance can cover:', ['Trip cancellations and medical emergencies', 'Hotel upgrades', 'Free meals', 'Airline miles'], 0, 'It protects travelers from unexpected costs.'],
      ['MICE in tourism stands for:', ['Meetings, incentives, conventions and exhibitions', 'Maps, inns, cars and events', 'Motels, islands, cruises and excursions', 'Marketing, investing, credit and economics'], 0, 'MICE is the business events side of tourism.'],
      ['Overtourism happens when:', ['Too few visitors come', 'Too many visitors harm a place and its residents', 'Hotels close', 'Prices fall'], 1, 'Crowding can damage environments and local quality of life.'],
      ['Which group most likely values packaged tours?', ['Travelers who want convenience and planned activities', 'Business travelers on a tight schedule', 'Independent travelers who want total freedom to change plans', 'Local residents'], 0, 'Packages handle the details for the traveler.'],
      ['A destination\'s attractions are usually grouped as natural or:', ['Seasonal', 'Built (man-made)', 'Domestic', 'Private'], 1, 'Natural attractions (national parks, beaches) exist on their own; built attractions (theme parks, museums, stadiums) are made by people.'],
      ['Business travelers often need:', ['Wi-Fi, workspaces and flexible bookings', 'Kids\' clubs', 'Long beach stays', 'Water parks'], 0, 'Work needs shape their choices.'],
      ['Tourism affects a local economy mainly through:', ['Visitor spending that supports jobs and taxes', 'Raising crime only', 'Lower population', 'Fewer businesses'], 0, 'Visitor dollars flow to many local businesses.'],
      ['A travel agency mainly:', ['Builds airplanes', 'Helps travelers plan and book trips', 'Inspects restaurants', 'Runs national parks'], 1, 'Agents give advice and handle bookings.'],
      ['A traveler who wants hiking, rafting and zip-lining is interested in:', ['Adventure tourism', 'Business travel', 'Medical tourism', 'Culinary tourism'], 0, 'Adventure tourism focuses on active experiences.']
    ],
    service: [
      ['Greeting guests by name mainly helps to:', ['Speed up check-in', 'Make guests feel welcome and valued', 'Raise prices', 'Lower costs'], 1, 'Personal touches build loyalty.'],
      ['A guest says the room is too noisy. The best response is:', ['"Every room is noisy."', 'Apologize and offer to move them to a quieter room', 'Ignore the call', 'Charge them more'], 1, 'Quickly solve the problem with an option.'],
      ['Service standards are:', ['Written expectations for how staff serve guests', 'Room rates', 'Tax laws', 'Menu prices'], 0, 'Standards keep service consistent across staff.'],
      ['Which is an example of going above and beyond?', ['Leaving a birthday card for a guest you learned is celebrating', 'Checking in a guest', 'Cleaning a room', 'Answering the phone'], 0, 'Small surprises create memorable experiences.'],
      ['A guest\'s lifetime value means:', ['The total they are likely to spend over their whole relationship with the business', 'One night\'s room rate', 'Their age', 'Their tip'], 0, 'It counts all expected visits, not one stay, so losing one guest can mean losing years of business.'],
      ['When a guest is angry, staff should avoid:', ['Listening', 'Arguing or blaming the guest', 'Apologizing', 'Offering solutions'], 1, 'Arguing makes the problem worse.'],
      ['Mystery shoppers in hospitality are used to:', ['Steal ideas', 'Secretly evaluate service quality', 'Clean rooms', 'Book rooms cheaply'], 1, 'They give honest feedback on the guest experience.'],
      ['Which body language shows good service?', ['Arms crossed', 'Smiling and making eye contact', 'Looking at a phone', 'Turning away'], 1, 'Open, friendly body language welcomes guests.'],
      ['Guest surveys help a business:', ['Learn what guests like and what to fix', 'Raise taxes', 'Avoid all complaints', 'Hire faster'], 0, 'Feedback guides improvements.'],
      ['Cultural awareness in hospitality means:', ['Treating all guests exactly the same in every way', 'Respecting different customs and needs of guests', 'Avoiding international guests', 'Speaking louder'], 1, 'Understanding differences improves service for everyone.'],
      ['A guest requests a late checkout. A good response is:', ['"No, rules are rules."', 'Check availability and offer what is possible', 'Ignore the request', 'Charge double automatically'], 1, 'Flexibility within limits keeps guests happy.'],
      ['Teamwork matters in hotels because:', ['Departments depend on each other to serve guests', 'Only managers serve guests', 'Guests never notice', 'It lowers wages'], 0, 'Housekeeping, front desk and maintenance all affect each stay.'],
      ['Responding to a positive review mainly:', ['Shows appreciation and encourages return visits', 'Is a waste of time', 'Lowers ratings', 'Is not allowed'], 0, 'Thanking guests builds relationships.'],
      ['ADA compliance in hotels means:', ['Providing accessible rooms and facilities for guests with disabilities', 'Advertising discounts', 'Setting room rates', 'Hiring only adults'], 0, 'The Americans with Disabilities Act requires accessibility.']
    ],
    hmkt: [
      ['Which guest segment usually books weeks ahead and is price-sensitive?', ['Leisure families', 'Last-minute business travelers', 'Airline crews', 'Hotel staff'], 0, 'Families often plan ahead to find deals.'],
      ['A hotel\'s average rate is higher on weekdays than weekends. Its main guests are likely:', ['Business travelers', 'Families', 'Students', 'Local residents'], 0, 'Business demand is strongest Monday to Thursday.'],
      ['A "rack rate" is:', ['A hotel\'s standard published rate before discounts', 'A gym fee', 'A tax', 'A parking charge'], 0, 'Discounts are taken off the rack rate.'],
      ['Group sales target:', ['Weddings, conferences and sports teams booking many rooms', 'Single travelers only', 'Hotel employees', 'Online reviewers'], 0, 'Groups fill many rooms at once.'],
      ['Social media is useful for hotels because it:', ['Shows guests real experiences and builds engagement', 'Replaces all staff', 'Lowers occupancy', 'Is free of any effort'], 0, 'Photos and stories inspire bookings.'],
      ['A hotel requires a two-night minimum on a busy weekend. This is a:', ['Length-of-stay restriction', 'Penalty', 'Tax', 'Franchise rule'], 0, 'It prevents one-night stays from blocking longer bookings.'],
      ['Which is an example of a value-added offer?', ['Free parking and breakfast with the room', 'Higher rates', 'Extra fees', 'Fewer amenities'], 0, 'Adding perks increases value without cutting the rate.'],
      ['Brand loyalty programs collect guest data that helps hotels:', ['Personalize offers and service', 'Raise taxes', 'Avoid guests', 'Close rooms'], 0, 'Knowing preferences improves the guest experience.'],
      ['A restaurant runs a "happy hour" from 3 to 5 p.m. mainly to:', ['Fill slow hours', 'Lower quality', 'Close early', 'Reduce staff'], 0, 'Deals attract guests during low-demand times.'],
      ['Positioning a hotel as "the family-friendly choice" means:', ['Shaping how a target market sees it compared with competitors', 'Raising prices', 'Moving the building', 'Removing amenities'], 0, 'Positioning creates a clear image in guests\' minds.'],
      ['Search engine optimization (SEO) helps a hotel website:', ['Show up higher in search results', 'Lower room prices', 'Hire staff', 'Clean rooms'], 0, 'Better visibility brings more direct bookings.'],
      ['A business traveler is most likely to respond to:', ['Fast Wi-Fi, location near offices and loyalty points', 'Kids eat free', 'Water park access', 'Long weekend packages'], 0, 'Match the offer to the segment.'],
      ['Yield (revenue) management aims to:', ['Sell the right room to the right guest at the right price', 'Keep prices the same all year', 'Always lower prices', 'Avoid forecasting'], 0, 'It balances price and demand to maximize revenue.'],
      ['A partnership where a hotel sells discounted tickets to a nearby theme park is an example of:', ['Cross-promotion', 'Overbooking', 'Price fixing', 'Seasonality'], 0, 'Both businesses benefit by reaching each other\'s customers.']
    ]
  };
  var F = [
    ['lodging', 'Property management system (PMS)', 'Hotel software that tracks reservations, room status and guest billing.'],
    ['lodging', 'Concierge', 'A hotel employee who helps guests with reservations, tickets, directions and local tips.'],
    ['food', 'Front of house vs. back of house', 'Front of house is where guests are served; back of house is the kitchen and storage.'],
    ['food', 'Menu engineering', 'Designing a menu to steer guests toward popular, profitable items.'],
    ['travel', 'All-inclusive', 'A package where one price covers lodging, meals, drinks and many activities.'],
    ['travel', 'MICE', 'Meetings, incentives, conventions and exhibitions: the business events part of tourism.'],
    ['service', 'Service standards', 'Written expectations for how every employee serves guests.'],
    ['service', 'Guest lifetime value', 'The total a guest might spend over all their future visits.'],
    ['hmkt', 'Rack rate', 'A hotel\'s standard published room rate before discounts.'],
    ['hmkt', 'Value-added offer', 'Adding perks, like free breakfast, instead of cutting the price.']
  ];
  var S = [
    {
      id: 'pht-wedding', title: 'The Wedding Block', topic: 'hmkt', level: 'Intermediate',
      you: 'A group sales manager at a hotel.',
      judge: 'Mrs. Kaplan, 58, planning her daughter\'s wedding.',
      situation: 'Mrs. Kaplan wants a block of 40 rooms for two nights in June, the hotel\'s busy season, plus a reception for 150 guests. Her budget is tight. She wants a discounted room rate and asks what happens if not all guests book their rooms.',
      goals: ['Explain how a room block works, including the cutoff date.', 'Explain how demand affects the group rate in June.', 'Suggest value-added perks instead of deeper discounts.', 'Explain the contract terms she should understand before signing.'],
      followUps: [
        { q: 'What if only 25 guests book rooms?', tip: 'Explain the cutoff date and attrition clause: unbooked rooms may be released or she may owe a fee.' },
        { q: 'Why can\'t you give me a bigger discount?', tip: 'June is peak demand, so rooms could sell at full price. Offer perks instead.' },
        { q: 'What perks could you add?', tip: 'A free suite for the couple, welcome bags, late checkout, or a discount on the reception.' },
        { q: 'Should I pick different dates?', tip: 'Shoulder-season or Sunday dates could lower costs significantly.' },
        { q: 'What should I check in the contract?', tip: 'Room rate, cutoff date, attrition, deposits, cancellation policy and food and beverage minimums.' }
      ]
    },
    {
      id: 'pht-safety', title: 'The Health Inspection', topic: 'food', level: 'Advanced',
      you: 'A food safety consultant.',
      judge: 'Mr. Delgado, 47, manager of a busy diner.',
      situation: 'Mr. Delgado\'s diner failed a health inspection. The inspector found raw chicken stored above lettuce, a cooler at 46°F, and employees not washing hands between tasks. The diner must pass a re-inspection in two weeks or face closure. Staff turnover is high and training is informal.',
      goals: ['Explain the risks behind each violation.', 'Explain proper storage order, temperatures and handwashing.', 'Create a plan to pass the re-inspection.', 'Recommend ongoing training and checks to keep standards up.'],
      followUps: [
        { q: 'Why does it matter where the chicken goes?', tip: 'Raw meat juices can drip onto ready-to-eat food. Store raw meat on the lowest shelves.' },
        { q: 'Is 46 degrees really that bad?', tip: 'Yes. It is in the danger zone, so bacteria can grow. Fix or replace the cooler and check food safety.' },
        { q: 'How do I get busy cooks to wash their hands?', tip: 'Train, post reminders, make sinks easy to reach and have managers model it.' },
        { q: 'What can I do in two weeks?', tip: 'Fix equipment, reorganize storage, train every employee, and use daily checklists and temperature logs.' },
        { q: 'How do I keep this from happening again?', tip: 'Formal training for new hires, food safety certification for managers, and regular self-inspections.' }
      ]
    }
  ];
  var O = {
    'pht-wedding': 'Hello! My daughter is getting married in June and I need about forty rooms and a place for the reception. Our budget is tight. Can you give us a good discount, and what happens if people don\'t book?',
    'pht-safety': 'We failed our health inspection and I have two weeks before they come back. My staff keeps changing and nobody really trained them. Where do I even start?'
  };
  Object.keys(Q).forEach(function (k) { Q[k].forEach(function (r) { E.quizzes[k].push({ q: r[0], o: r[1], a: r[2], x: r[3] }); }); });
  F.forEach(function (f, i) { E.flashcards.push({ id: E.id + 'm' + (i + 1), topic: f[0], term: f[1], def: f[2] }); });
  Array.prototype.push.apply(E.scenarios, S);
  Object.keys(O).forEach(function (k) { E.openers[k] = O[k]; });
})();
