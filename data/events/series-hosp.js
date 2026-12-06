/* Individual series: Hotel and Lodging Management, Quick Serve Restaurant Management,
   Restaurant and Food Service Management. All content is original. */
PFL_SERIES({
  id: 'hlm', code: 'HLM', name: 'Hotel & Lodging Management', base: 'pht', cluster: 'Hospitality & Tourism',
  topic: 'hlmx', topicName: 'Hotel Leadership & Rooms Division', look: 'credit',
  guide: {
    icon: '🗝️',
    intro: 'Leading a hotel: the rooms division, staffing, budgets, safety and keeping guests and owners happy.',
    sections: [
      ['The rooms division', '<p>The rooms division includes the <strong>front office</strong>, <strong>reservations</strong>, <strong>housekeeping</strong> and often <strong>guest services</strong> and security. It usually earns the largest share of a hotel\'s revenue and profit.</p>'],
      ['Running the numbers', '<p>Managers track occupancy, ADR and RevPAR daily, compare results to the budget and the competitive set (similar nearby hotels), and forecast demand to plan staffing. Labor is often the biggest controllable cost.</p>'],
      ['Safety and security', '<p>Hotels protect guests with key card systems, trained staff, emergency plans, fire safety and privacy for guest information. Staff never give out room numbers.</p>'],
      ['Ownership and management', '<p>Many hotels are owned by one company, branded by another (franchise) and run by a third (a <strong>management company</strong>). The general manager balances brand standards, owner profit goals and guest satisfaction.</p>']
    ],
    vocab: [['Rooms division', 'The departments that sell and service guest rooms.'], ['Competitive set', 'A group of similar nearby hotels used to compare performance.'], ['Management contract', 'An agreement where a company runs a hotel for its owner for a fee.'], ['Walk', 'Relocating a guest with a reservation to another hotel when rooms are oversold.']],
    formulas: [['RevPAR index', 'Your RevPAR ÷ Competitive set RevPAR × 100', '$95 ÷ $100 × 100 = 95 (below fair share)']],
    notes: ['When a judge plays an owner, connect every idea to revenue, cost and guest satisfaction.'],
    cheat: ['Rooms division earns most hotel profit', 'Track occupancy, ADR, RevPAR vs. budget and comp set', 'Never give out room numbers', 'Owner, brand and management company can all be different']
  },
  flashcards: [
    ['Rooms division', 'Front office, reservations, housekeeping and guest services: the heart of hotel revenue.'],
    ['Competitive set', 'Similar nearby hotels used as a benchmark for performance.'],
    ['RevPAR index', 'Your RevPAR compared with the competitive set. Over 100 means you beat your fair share.'],
    ['Management company', 'A company hired to operate a hotel on behalf of its owner.'],
    ['Walking a guest', 'Moving a guest with a reservation to another hotel when the hotel is overbooked, at the hotel\'s cost.'],
    ['Labor forecasting', 'Scheduling staff based on expected occupancy and events.']
  ],
  questions: [
    ['Which part of a hotel usually earns the most profit?', ['Rooms division', 'Gift shop', 'Parking', 'Laundry'], 0, 'Rooms have high profit margins once the building is open.'],
    ['A hotel\'s competitive set is:', ['Its staff', 'A group of similar nearby hotels used for comparison', 'Its loyalty members', 'Its suppliers'], 1, 'Comparing to peers shows true performance.'],
    ['A RevPAR index of 110 means the hotel:', ['Is beating its fair share of revenue', 'Is losing money', 'Has 110 rooms', 'Is 10% full'], 0, 'Above 100 means outperforming the competitive set.'],
    ['A guest calls asking for a friend\'s room number. Staff should:', ['Give it out', 'Offer to connect the call or take a message without revealing the number', 'Read the guest list aloud', 'Hang up'], 1, 'Protecting guest privacy and safety comes first.'],
    ['Labor is scheduled mainly based on:', ['Forecast occupancy and events', 'Random guesses', 'Last year\'s weather', 'Employee preference only'], 0, 'Matching staff to demand controls cost and service.'],
    ['A management company running a hotel:', ['Always owns the building', 'Operates the hotel for the owner, usually for a fee', 'Only cleans rooms', 'Sets federal laws'], 1, 'Ownership and management are often separate.'],
    ['When a hotel "walks" a guest, it should:', ['Charge the guest extra', 'Arrange and pay for a comparable room nearby and transportation', 'Ask the guest to leave', 'Ignore the guest'], 1, 'Good walk policies protect loyalty.'],
    ['The night audit in a hotel:', ['Cleans the lobby', 'Balances the day\'s guest charges and payments', 'Plans weddings', 'Fixes elevators'], 1, 'It closes out the day\'s financial records.'],
    ['Room attendants are typically assigned work by:', ['Number of rooms or credits to clean in a shift', 'Their age', 'Guest tips', 'Room price only'], 0, 'Housekeeping sets productivity standards.'],
    ['What is a hotel key card system mainly used for?', ['Guest security and access control', 'Marketing', 'Billing only', 'Decoration'], 0, 'Cards can be re-coded for each guest, stop working at checkout and record which doors were opened.'],
    ['A hotel\'s "pace" report shows:', ['Bookings on the books for future dates compared with past years', 'Employee walking speed', 'Elevator speed', 'Check-in times'], 0, 'Pace helps forecast and adjust prices.'],
    ['Brand standards are:', ['Rules a franchise hotel must follow for quality and consistency', 'Optional suggestions', 'Tax laws', 'Guest reviews'], 0, 'They keep the guest experience consistent across locations.'],
    ['Which helps reduce housekeeping costs without hurting service?', ['Optional daily cleaning for multi-night stays', 'Skipping cleaning between guests', 'Using no checklists', 'Cutting all staff'], 0, 'Many hotels let guests opt out of daily service.'],
    ['A guest leaves a wallet in a room. The hotel should:', ['Keep it', 'Log it in lost and found and contact the guest', 'Throw it away', 'Give it to staff'], 1, 'Lost and found procedures build trust.'],
    ['Which is an example of a hotel amenity?', ['A fitness center', 'A tax', 'A room rate', 'A lease'], 0, 'Amenities add value for guests.'],
    ['The general manager\'s main job is to:', ['Clean rooms', 'Lead all departments to meet guest, owner and brand goals', 'Only work the front desk', 'Cook'], 1, 'GMs balance service, profit and standards.'],
    ['Emergency plans in hotels should include:', ['Evacuation routes, staff roles and guest communication', 'Only marketing', 'Room rates', 'Menu prices'], 0, 'Preparation protects guests and staff.'],
    ['Guest satisfaction scores help managers:', ['Find service problems and track improvement', 'Set taxes', 'Hire chefs only', 'Avoid guests'], 0, 'Scores guide training and investments.'],
    ['Upselling at the front desk might mean:', ['Offering a room upgrade for a fee at check-in', 'Charging hidden fees', 'Refusing service', 'Cancelling reservations'], 0, 'Upgrades add revenue and improve the stay.'],
    ['Why do hotels track guest preferences in their system?', ['To personalize future stays', 'To sell the data', 'To raise prices only', 'It is required by law'], 0, 'Remembering preferences builds loyalty.']
  ],
  scenarios: [
    ['hlm-reviews', 'Falling Behind the Competition', 'Advanced', 'A newly hired hotel general manager.', 'Mr. Castillo, 61, the hotel\'s owner.',
      'The 180-room hotel\'s RevPAR index has dropped from 104 to 88 in a year. Reviews mention slow check-in, worn carpets and unfriendly staff. Staff turnover in housekeeping is 70%. Mr. Castillo wants a plan before he decides whether to sell.',
      ['Explain what the RevPAR index shows and why it dropped.', 'Identify the main causes using the reviews and turnover data.', 'Recommend a plan covering staff, service and the property.', 'Explain how you will measure progress for the owner.'],
      [['What does the index drop really mean?', 'The hotel now earns less than its fair share compared with similar hotels.'], ['Why does housekeeping turnover matter so much?', 'Constant new staff means slower cleaning, inconsistent rooms and unhappy guests.'], ['Should I spend money on renovations?', 'Target visible fixes guests mention first, like carpets, and plan bigger work over time.'], ['How do we speed up check-in?', 'Better staffing at peak times, mobile check-in and pre-assigned rooms.'], ['How will I know it is working?', 'Track the RevPAR index, review scores and turnover monthly.']],
      'Our numbers have been sliding for a year and the reviews are getting worse. I am thinking about selling. Convince me there is a plan to turn this hotel around.'],
    ['hlm-convention', 'The Convention Rush', 'Intermediate', 'A front office manager.', 'Ms. Rhodes, the hotel\'s general manager.',
      'A 600-person convention arrives Thursday, and 400 guests will check in between 3 and 5 p.m. Last year, the same event caused 45-minute lines and complaints. The front desk normally has three agents on shift.',
      ['Explain how forecasting helps plan staffing.', 'Recommend ways to speed up check-in for a large group.', 'Explain how other departments must coordinate.', 'Explain how to handle guest complaints during the rush.'],
      [['How many agents do we need?', 'Use the arrival forecast to add agents and cross-trained staff during the peak.'], ['How can we avoid long lines?', 'Pre-printed keys, a separate group check-in table, and mobile check-in.'], ['What if rooms aren\'t ready?', 'Coordinate with housekeeping to prioritize convention rooms and offer luggage storage.'], ['How do we keep guests happy while they wait?', 'Water stations, honest wait times and friendly staff walking the line.'], ['What should we learn after the event?', 'Review wait times, complaints and what worked for next year.']],
      'Last year this convention turned our lobby into a disaster. I don\'t want a repeat. What is your plan for Thursday?'],
    ['hlm-security', 'A Guest Safety Scare', 'Beginner', 'The hotel\'s guest services manager.', 'Mrs. Lin, 66, a guest traveling alone.',
      'Mrs. Lin says a stranger knocked on her door late at night claiming to be maintenance, and she did not request any service. She is frightened and wants to know whether she is safe and what the hotel will do.',
      ['Respond with empathy and take her concern seriously.', 'Explain the hotel\'s security procedures.', 'Explain immediate steps you will take to protect her.', 'Explain how the hotel will prevent this in the future.'],
      [['How do I know that wasn\'t one of your workers?', 'Check the maintenance log and security records, and tell her what you find.'], ['Can I change rooms?', 'Yes, offer a new room, discreetly, and new key cards.'], ['How do I know it\'s really your staff next time?', 'Staff wear name badges, and she can call the front desk to confirm before opening.'], ['What will you do about the stranger?', 'Review cameras, alert security, and contact police if needed.'], ['Why should I stay here again?', 'Follow up personally and explain the changes made.']],
      'Excuse me. Someone knocked on my door around midnight saying he was from maintenance. I never asked for anything. I didn\'t open it, but I\'m scared. What is going on?']
  ]
});

PFL_SERIES({
  id: 'qsrm', code: 'QSRM', name: 'Quick Serve Restaurant Management', base: 'pht', cluster: 'Hospitality & Tourism',
  topic: 'qsr', topicName: 'Quick Serve Operations', look: 'income',
  guide: {
    icon: '🍔',
    intro: 'Running a fast, consistent, profitable quick serve restaurant: speed of service, staffing, drive-thru and digital orders.',
    sections: [
      ['Speed and consistency', '<p>Quick serve guests expect fast, accurate orders that taste the same every visit. Managers track <strong>speed of service</strong> (especially drive-thru times), order accuracy and food quality. Standard procedures and station setup keep things moving.</p>'],
      ['Labor and scheduling', '<p>Sales follow a pattern of rushes (lunch, dinner) and slow periods. Managers schedule more staff for peaks and fewer for slow times to control <strong>labor cost percentage</strong>. Cross-trained crew can move to where they are needed.</p>'],
      ['Digital and delivery', '<p>Mobile ordering, kiosks and third-party delivery apps bring more orders but add complexity and commission costs. Clear pickup areas and order timing keep in-store and digital guests happy.</p>'],
      ['Franchising', '<p>Many quick serve brands are franchises. Franchisees follow brand standards, pay fees and royalties, and benefit from national marketing and proven systems.</p>']
    ],
    vocab: [['Speed of service', 'How long it takes from order to delivery, often timed at the drive-thru.'], ['Labor cost percentage', 'Labor cost ÷ sales.'], ['Royalty', 'An ongoing fee a franchisee pays the franchisor, often a percent of sales.'], ['Throughput', 'How many orders a restaurant can serve in a period.']],
    formulas: [['Labor cost percentage', 'Labor cost ÷ Sales × 100', '$6,000 ÷ $24,000 × 100 = 25%'], ['Average check', 'Total sales ÷ Number of orders', '$4,500 ÷ 500 = $9']],
    notes: ['Quick serve judges care about speed, accuracy, cost and the crew. Use a number for each.'],
    cheat: ['Speed + accuracy + consistency', 'Schedule to sales peaks', 'Labor cost % = labor ÷ sales', 'Franchisees pay fees and royalties for a proven system']
  },
  flashcards: [
    ['Speed of service', 'The time from when a guest orders to when they get their food.'],
    ['Labor cost percentage', 'Labor cost ÷ sales. A key number for quick serve managers.'],
    ['Average check', 'Total sales ÷ number of orders. Raised by upselling and combos.'],
    ['Franchise royalty', 'An ongoing fee, often a percentage of sales, paid to the franchisor.'],
    ['Throughput', 'The number of orders served in a set time, like orders per hour.'],
    ['Third-party delivery', 'Apps that deliver a restaurant\'s food for a commission.']
  ],
  questions: [
    ['Quick serve guests usually value most:', ['Long, formal meals', 'Speed, convenience and consistency', 'Table service', 'Live music'], 1, 'Quick serve is built around fast, reliable food.'],
    ['Labor cost is $6,000 on $24,000 in sales. The labor cost percentage is:', ['20%', '25%', '40%', '4%'], 1, '$6,000 ÷ $24,000 = 25%.'],
    ['Sales are $4,500 from 500 orders. The average check is:', ['$9', '$4.50', '$90', '$45'], 0, '$4,500 ÷ 500 = $9.'],
    ['Suggesting a combo meal instead of a single sandwich mainly raises:', ['Labor cost', 'Average check', 'Food safety risk', 'Wait time only'], 1, 'Upselling increases each order\'s value.'],
    ['Staff schedules should be built mainly around:', ['Expected sales by hour', 'Employee preferences only', 'Random rotation', 'The weather only'], 0, 'Match staff to demand peaks.'],
    ['A franchisee usually pays the franchisor:', ['Nothing', 'An initial fee and ongoing royalties', 'Only taxes', 'Employee wages'], 1, 'In return they get the brand, system and support.'],
    ['Drive-thru times are slow. Which helps most?', ['Fewer staff at peak', 'Clear station roles, order confirmation screens and pre-prepped items', 'Bigger menus', 'Turning off timers'], 1, 'Simple systems and setup speed service.'],
    ['Throughput means:', ['Orders served per period', 'Tips per hour', 'Rent per month', 'Menu length'], 0, 'Higher throughput at peak means more sales.'],
    ['A key downside of third-party delivery apps is:', ['They charge commissions that cut profit', 'They bring no orders', 'They are illegal', 'They lower food quality always'], 0, 'Commissions can be large, so pricing must account for them.'],
    ['Order accuracy is important because mistakes:', ['Cost food, time and guest trust', 'Speed up service', 'Lower costs', 'Never matter'], 0, 'Remakes and complaints hurt profit and loyalty.'],
    ['Cross-training crew members helps by:', ['Letting them cover any station during rushes or absences', 'Making schedules harder', 'Raising turnover', 'Slowing service'], 0, 'Flexibility keeps the line moving.'],
    ['A quick serve manager notices high food waste at closing. A good fix is:', ['Cooking to forecasted demand in smaller batches', 'Cooking more', 'Ignoring it', 'Raising prices only'], 0, 'Batch cooking to demand cuts waste.'],
    ['Limited menus in quick serve help mainly with:', ['Speed and consistency', 'Higher labor cost', 'Longer waits', 'More waste'], 0, 'Fewer items mean faster prep and less inventory.'],
    ['Mobile ordering helps restaurants by:', ['Shortening lines and raising average checks', 'Increasing wait times', 'Removing the need for food safety', 'Lowering accuracy'], 0, 'Digital menus make add-ons easy.'],
    ['High crew turnover in quick serve can be reduced by:', ['Better training, fair scheduling and recognition', 'Fewer breaks', 'Unpredictable shifts', 'Less communication'], 0, 'Respect and stability help keep crew.'],
    ['A "limited time offer" (LTO) is used to:', ['Create urgency and bring guests back', 'Remove items permanently', 'Raise taxes', 'Train staff'], 0, 'LTOs add excitement and test new items.'],
    ['Which is an example of a brand standard?', ['Each burger gets exactly two pickles', 'Workers choose their own recipes', 'Prices vary by mood', 'Menus change daily at random'], 0, 'Standards keep food consistent across locations.'],
    ['Peak hours for most quick serve restaurants are:', ['Lunch and dinner', '3 a.m. only', 'Mid-afternoon only', 'Never'], 0, 'Staffing and prep focus on these rushes.'],
    ['A shift manager\'s pre-shift meeting helps:', ['Set goals, share specials and assign stations', 'Delay the shift', 'Skip training', 'Avoid communication'], 0, 'Short huddles get the crew aligned.'],
    ['Which number best shows drive-thru performance?', ['Average time from order to pickup', 'Number of tables', 'Rent', 'Menu font size'], 0, 'Speed of service is the key drive-thru measure.']
  ],
  scenarios: [
    ['qsrm-drivethru', 'The Slow Drive-Thru', 'Intermediate', 'A quick serve restaurant general manager.', 'Mr. Holt, 50, the franchise owner.',
      'Average drive-thru time has risen from 3 minutes to 5.5 minutes during lunch, and lunch sales are down 12%. Mobile orders are growing and often collide with drive-thru orders in the kitchen. The lunch shift is usually short one person.',
      ['Explain why speed of service matters to sales.', 'Identify likely causes of the slowdown.', 'Recommend staffing, station and process changes.', 'Explain how to track and measure improvement.'],
      [['How much is this really costing me?', 'Slower lines mean cars leave or skip the restaurant, as the 12% sales drop shows.'], ['Should I just hire one more person?', 'Staffing to the forecast helps, plus better station roles and prep.'], ['How do we handle mobile and drive-thru together?', 'Separate the mobile pickup, time mobile orders and assign a dedicated person at peak.'], ['What can we prep before lunch?', 'Pre-portion ingredients and set up stations fully before the rush.'], ['How will we know it\'s working?', 'Track drive-thru times by hour, order accuracy and lunch sales weekly.']],
      'My lunch drive-thru is getting slower and sales are dropping. Customers are complaining online. What is going on and how do we fix it?'],
    ['qsrm-labor', 'Labor Costs Out of Control', 'Advanced', 'A district manager for a quick serve chain.', 'Ms. Burke, 44, a store manager.',
      'Ms. Burke\'s store has labor at 34% of sales, while the company target is 26%. She schedules the same number of crew every hour, even during slow afternoons, and overtime is common. Sales are $30,000 a week.',
      ['Calculate current labor cost and the target labor cost.', 'Explain how scheduling to sales patterns controls labor.', 'Recommend ways to cut overtime and idle time.', 'Explain how to make changes without hurting service or morale.'],
      [['How far off am I?', '34% of $30,000 is $10,200; 26% is $7,800. That is $2,400 a week over target.'], ['Won\'t fewer staff hurt service?', 'Cut during slow hours, not rushes, so service stays fast when it matters.'], ['How do I stop overtime?', 'Track hours daily, stagger shifts and use part-time crew.'], ['What can slow-hour staff do?', 'Prep, cleaning and training, so every hour is productive.'], ['How do I tell the crew?', 'Be honest, explain the goal and give fair, predictable schedules.']],
      'Corporate says my labor costs are way too high. But if I cut people, my service will suffer. What do you want me to do?'],
    ['qsrm-complaint', 'The Wrong Order Again', 'Beginner', 'A quick serve shift manager.', 'Mr. Franklin, 63, a regular customer.',
      'Mr. Franklin comes in every morning. This week his order was wrong three times, including a sandwich with an ingredient he is allergic to. He is upset and says he is done with the restaurant.',
      ['Apologize and show empathy, especially about the allergy.', 'Fix the immediate problem.', 'Explain how the restaurant will improve order accuracy and allergy safety.', 'Win back his loyalty.'],
      [['Do you understand I could have gotten sick?', 'Take it seriously, apologize sincerely and explain allergy procedures.'], ['Why does this keep happening?', 'Be honest about the cause, like rushed orders, and explain the fix.'], ['How do I know it won\'t happen again?', 'Order confirmation, allergy flags on tickets and crew training.'], ['What are you going to do for me?', 'Replace the order and offer something that shows you value him.'], ['Why should I keep coming here?', 'He is a valued regular; follow up personally next visit.']],
      'Three times this week you got my order wrong. Today there was something in my sandwich I am allergic to. I have been coming here for years, but I think I am done.']
  ]
});

PFL_SERIES({
  id: 'rfsm', code: 'RFSM', name: 'Restaurant & Food Service Management', base: 'pht', cluster: 'Hospitality & Tourism',
  topic: 'rfs', topicName: 'Restaurant Management', look: 'budgeting',
  guide: {
    icon: '🍷',
    intro: 'Managing a full-service restaurant: menu and pricing, prime cost, table turnover, staffing and the guest experience.',
    sections: [
      ['Prime cost', '<p><strong>Prime cost</strong> is food and beverage cost plus labor cost, usually the biggest expenses. Many full-service restaurants aim to keep prime cost around 60% to 65% of sales.</p>'],
      ['Menu planning and pricing', '<p>A menu is the restaurant\'s main sales tool. Managers price items using food cost, competition and perceived value, and use <strong>menu engineering</strong> to highlight items that are both popular and profitable.</p>'],
      ['Seating and turnover', '<p><strong>Table turnover</strong> is how many times a table is used in a shift. Reservations, efficient service and quick table resets raise turnover without rushing guests.</p>'],
      ['The team', '<p>Front of house (hosts, servers, bartenders) and back of house (chefs, cooks, dishwashers) must work together. Clear training, pre-shift meetings and fair tip and scheduling practices help keep staff.</p>']
    ],
    vocab: [['Prime cost', 'Food and beverage cost plus labor cost.'], ['Table turnover', 'How many times a table is seated during a meal period.'], ['Covers', 'The number of guests served.'], ['Mise en place', 'Having all ingredients prepped and in place before service.']],
    formulas: [['Prime cost percentage', '(Food & beverage cost + Labor cost) ÷ Sales × 100', '($15,000 + $16,000) ÷ $50,000 × 100 = 62%'], ['Table turnover', 'Parties served ÷ Number of tables', '120 ÷ 30 = 4 turns']],
    notes: ['Back recommendations with prime cost, turnover or average check numbers.'],
    cheat: ['Prime cost = food & beverage + labor', 'Many aim for prime cost around 60-65% of sales', 'Menu engineering: promote popular and profitable items', 'Faster resets raise table turnover']
  },
  flashcards: [
    ['Prime cost', 'Food and beverage cost plus labor cost, the largest restaurant expenses.'],
    ['Table turnover', 'Parties served ÷ number of tables in a meal period.'],
    ['Covers', 'The number of guests served in a period.'],
    ['Mise en place', 'French for "everything in its place": prepping before service.'],
    ['Menu engineering', 'Analyzing items by popularity and profit to design and price the menu.'],
    ['Comp', 'An item given free to a guest, often to fix a service problem.']
  ],
  questions: [
    ['Prime cost includes:', ['Rent and utilities', 'Food and beverage cost plus labor', 'Advertising', 'Taxes'], 1, 'They are the biggest controllable costs.'],
    ['Food and beverage cost is $15,000, labor is $16,000 and sales are $50,000. Prime cost percentage is:', ['31%', '62%', '50%', '75%'], 1, '$31,000 ÷ $50,000 = 62%.'],
    ['A restaurant with 30 tables serves 120 parties at dinner. Table turnover is:', ['3', '4', '90', '150'], 1, '120 ÷ 30 = 4 turns.'],
    ['"Covers" in a restaurant means:', ['Tablecloths', 'Guests served', 'Menu pages', 'Lids'], 1, 'A cover is one guest.'],
    ['Mise en place means:', ['Cleaning after service', 'Prepping and organizing everything before service', 'Seating guests', 'Writing the menu'], 1, 'Good prep keeps the kitchen fast.'],
    ['In menu engineering, a popular, high-profit item is often called a:', ['Star', 'Dog', 'Puzzle', 'Plowhorse'], 0, 'Stars should be featured prominently.'],
    ['A low-popularity, low-profit item is often called a:', ['Star', 'Dog', 'Puzzle', 'Plowhorse'], 1, 'Dogs are candidates to remove from the menu.'],
    ['Which raises table turnover without rushing guests?', ['Quick table resets and efficient order timing', 'Ignoring guests', 'Removing chairs', 'Turning off lights'], 0, 'Smooth service frees tables sooner.'],
    ['Reservations help a restaurant mainly by:', ['Predicting demand and spacing out seating', 'Raising taxes', 'Cutting the menu', 'Lowering food quality'], 0, 'They help staffing and prep.'],
    ['A server suggests a wine that pairs with the guest\'s meal. This is:', ['Suggestive selling', 'Price fixing', 'A comp', 'Overbooking'], 0, 'It adds value and raises the check.'],
    ['Which is a back-of-house position?', ['Host', 'Line cook', 'Server', 'Bartender'], 1, 'Back of house is the kitchen.'],
    ['Responsible alcohol service includes:', ['Checking IDs and not serving visibly intoxicated guests', 'Serving anyone who pays', 'Offering free drinks to speed turnover', 'Ignoring local laws'], 0, 'Restaurants can be liable for over-serving.'],
    ['A guest\'s steak is overcooked. A good manager response is:', ['Apologize, replace it quickly and consider a comp', 'Argue about cooking temperature', 'Ignore it', 'Charge extra'], 0, 'Fast, gracious recovery keeps the guest.'],
    ['Why do restaurants use standardized recipes?', ['Consistent taste and cost every time', 'To slow service', 'To confuse cooks', 'To avoid ordering'], 0, 'Guests expect the same dish each visit.'],
    ['Which is a fixed cost for a restaurant?', ['Monthly rent', 'Food for each plate', 'Hourly wages for extra staff', 'Napkins per guest'], 0, 'Rent stays the same regardless of covers.'],
    ['A pre-shift meeting is used to:', ['Share specials, goals and reservations for the shift', 'Close the restaurant', 'Do payroll', 'Count inventory'], 0, 'It aligns the team before service.'],
    ['Menu descriptions influence sales because they:', ['Make dishes sound appealing and highlight value', 'Raise taxes', 'Are required by law to be long', 'Slow down service'], 0, 'Good descriptions steer choices.'],
    ['A restaurant\'s beverage sales usually have:', ['Higher profit margins than food', 'No profit', 'Higher costs than food', 'No effect on sales'], 0, 'Drinks often have lower cost percentages.'],
    ['A third-party reservation app charges per guest. The manager should:', ['Compare its cost with the business it brings in', 'Always say yes', 'Never use technology', 'Raise prices on all items'], 0, 'Every channel should earn its cost.'],
    ['High server turnover can be reduced by:', ['Fair section assignments, training and respect', 'Unpredictable schedules', 'Cutting breaks', 'Less communication'], 0, 'Staff stay where they feel treated fairly.']
  ],
  scenarios: [
    ['rfsm-prime', 'The Prime Cost Problem', 'Advanced', 'A restaurant consultant.', 'Mr. Ellison, 58, owner of an upscale steakhouse.',
      'The steakhouse has $90,000 in monthly sales, $34,000 in food and beverage cost and $32,000 in labor. Beef prices rose sharply. The menu has 45 items, and several sell only a few times a week. Mr. Ellison wants to keep quality high.',
      ['Calculate prime cost and its percentage of sales.', 'Explain how menu engineering can improve profit.', 'Recommend ways to control food and labor cost without hurting quality.', 'Explain how to adjust pricing for rising beef costs.'],
      [['How bad is my prime cost?', '$66,000 ÷ $90,000 is about 73%, well above the 60-65% many aim for.'], ['Should I cut menu items?', 'Remove or rework low-selling, low-profit items, which also cuts waste and inventory.'], ['How do I handle beef prices?', 'Adjust prices on beef dishes, try different cuts and promote high-margin items.'], ['How can I lower labor without hurting service?', 'Schedule to covers by hour and cross-train staff.'], ['How do I track progress?', 'Review prime cost weekly and food cost by item.']],
      'Beef prices are killing me, and my accountant says my costs are way out of line. I won\'t cut quality. What can I do?'],
    ['rfsm-turnover', 'Weekend Wait Times', 'Intermediate', 'A restaurant general manager.', 'Ms. Warren, the restaurant\'s owner.',
      'On weekends, the restaurant has 90-minute waits and many guests leave. Inside, tables sit empty for 10 minutes after guests leave while waiting to be reset. The restaurant does not take reservations, and servers have large sections.',
      ['Explain table turnover and why it matters.', 'Identify causes of slow turnover.', 'Recommend changes to seating, service and reservations.', 'Explain how to improve the guest experience while they wait.'],
      [['How much business are we losing?', 'Each walkout is a lost check, and slow resets reduce turns per night.'], ['Should we take reservations?', 'A mix of reservations and walk-ins can balance demand and reduce waits.'], ['How do we reset tables faster?', 'Assign bussers, set a reset standard and have the host communicate with the floor.'], ['Are the server sections too big?', 'Smaller sections at peak let servers pace tables better.'], ['How do we keep waiting guests happy?', 'Accurate wait times, a text-when-ready system and a bar area.']],
      'People are waiting an hour and a half on weekends, and some just leave. But I see empty tables inside! What is going on?'],
    ['rfsm-staff', 'The New Server Team', 'Beginner', 'A restaurant manager.', 'Mr. Gibson, 52, owner of a family restaurant.',
      'Mr. Gibson hired six new servers for summer, but reviews say service is slow and servers don\'t know the menu. Training was one shift of shadowing. Two experienced servers say they are tired of fixing others\' mistakes.',
      ['Explain why training matters for service and sales.', 'Recommend a structured training program.', 'Explain how to support experienced servers.', 'Explain how to measure service quality.'],
      [['Isn\'t one shift of shadowing enough?', 'Not for menu knowledge and service steps. Use several shifts, tests and feedback.'], ['What should training cover?', 'Menu items and allergens, the POS system, service steps, suggestive selling and teamwork.'], ['How do I keep my experienced servers happy?', 'Recognize them, pay trainers extra and give them a role in training.'], ['How fast can new servers be ready?', 'Set clear milestones, like passing a menu test before taking a full section.'], ['How do I know service is improving?', 'Track reviews, ticket times, check averages and guest feedback.']],
      'I hired a bunch of new servers for summer, and the reviews are terrible. My veterans are frustrated too. How do I fix this before it gets worse?']
  ]
});
