/* Principles of Hospitality and Tourism. All content is original. */
window.PFL_EVENTS = window.PFL_EVENTS || {};
PFL_EVENTS.pht = {
  id: 'pht', code: 'PHT', name: 'Principles of Hospitality & Tourism', area: 'Hospitality and tourism topics',
  blurb: 'Practice Principles of Hospitality and Tourism role-plays like the real event, then lock in the concepts.',
  exam: 'a Principles business administration exam',
  look: { lodging: 'saving', food: 'budgeting', travel: 'investing', service: 'income', hmkt: 'credit' },
  topics: { lodging: 'Lodging Operations', food: 'Food & Beverage', travel: 'Travel & Tourism', service: 'Guest Service', hmkt: 'Hospitality Marketing & Revenue' },

  guides: {
    lodging: {
      icon: '🏨',
      intro: 'How hotels run day to day, from the front desk to housekeeping, and the numbers managers watch.',
      sections: [
        { h: 'Departments', body: '<ul><li><strong>Front office:</strong> reservations, check-in and check-out, guest requests.</li><li><strong>Housekeeping:</strong> cleaning rooms and public areas, often the largest department.</li><li><strong>Food and beverage:</strong> restaurants, room service and banquets.</li><li><strong>Engineering and security:</strong> maintenance and guest safety.</li><li><strong>Sales:</strong> group and corporate business.</li></ul>' },
        { h: 'Types of lodging', body: '<p>Full-service hotels offer restaurants and many amenities. Limited-service hotels focus on rooms at lower prices. Resorts are destinations in themselves. Extended-stay properties add kitchens for longer visits. Bed and breakfasts are small and personal.</p>' },
        { h: 'Key numbers', body: '<p><strong>Occupancy rate</strong> is the share of rooms sold. <strong>Average daily rate (ADR)</strong> is the average price per room sold. <strong>RevPAR</strong> (revenue per available room) combines both and is the main measure of hotel performance.</p>' }
      ],
      vocab: [['Occupancy rate', 'Rooms sold divided by rooms available.'], ['ADR', 'Average daily rate: room revenue divided by rooms sold.'], ['RevPAR', 'Revenue per available room: room revenue divided by rooms available.'], ['Overbooking', 'Accepting more reservations than rooms to make up for no-shows.']],
      formulas: [{ name: 'Occupancy rate', eq: 'Rooms sold ÷ Rooms available × 100', ex: '160 ÷ 200 × 100 = 80%' }, { name: 'ADR', eq: 'Room revenue ÷ Rooms sold', ex: '$20,800 ÷ 160 = $130' }, { name: 'RevPAR', eq: 'Room revenue ÷ Rooms available (or ADR × occupancy)', ex: '$20,800 ÷ 200 = $104' }],
      notes: ['A hotel can raise RevPAR by filling more rooms, charging more per room, or both.'],
      cheat: ['Occupancy = rooms sold ÷ rooms available', 'ADR = room revenue ÷ rooms sold', 'RevPAR = ADR × occupancy', 'Housekeeping is usually the largest department']
    },
    food: {
      icon: '🍽️',
      intro: 'Running restaurants and food service safely and profitably.',
      sections: [
        { h: 'Food safety', body: '<p>Keep hot foods hot and cold foods cold. The temperature <strong>danger zone</strong> where bacteria grow fastest is 41°F to 135°F in many food codes. Prevent <strong>cross-contamination</strong> by separating raw and ready-to-eat foods, and wash hands often.</p>' },
        { h: 'Controlling costs', body: '<p><strong>Food cost percentage</strong> shows how much of each sales dollar goes to ingredients. Managers control it with portion control, standard recipes, smart purchasing, and <strong>FIFO</strong> (first in, first out) rotation to cut waste.</p>' },
        { h: 'Service styles', body: '<p>Quick service (order at a counter), fast casual (higher quality, still counter service), casual dining (table service, relaxed) and fine dining (formal, high-priced). Catering and banquets serve events.</p>' }
      ],
      vocab: [['Danger zone', 'The temperature range where bacteria grow fastest.'], ['FIFO', 'First in, first out: use older stock before newer stock.'], ['Food cost percentage', 'Food cost divided by food sales.'], ['Portion control', 'Serving consistent amounts to control cost and quality.']],
      formulas: [{ name: 'Food cost percentage', eq: 'Cost of food ÷ Food sales × 100', ex: '$9,600 ÷ $32,000 × 100 = 30%' }],
      notes: ['If a case mentions rising costs, talk about portion control, waste, menu pricing and supplier choices.'],
      cheat: ['Danger zone: about 41°F to 135°F', 'FIFO cuts waste', 'Food cost % = food cost ÷ food sales', 'Standard recipes keep quality and cost consistent']
    },
    travel: {
      icon: '✈️',
      intro: 'Why people travel, how the tourism industry fits together, and how destinations attract visitors.',
      sections: [
        { h: 'Parts of the industry', body: '<p>Tourism includes <strong>transportation</strong> (airlines, cruise lines, rail, rental cars), <strong>lodging</strong>, <strong>food and beverage</strong>, <strong>attractions and entertainment</strong>, and <strong>travel services</strong> like tour operators and travel agencies.</p>' },
        { h: 'Types of travelers', body: '<p><strong>Leisure</strong> travelers go for fun or to visit family and are often price-sensitive. <strong>Business</strong> travelers go for work, book later and value convenience. Other trends include ecotourism, cultural tourism and adventure travel.</p>' },
        { h: 'Destination marketing', body: '<p>A <strong>destination marketing organization (DMO)</strong>, often called a convention and visitors bureau, promotes a city or region to visitors and event planners. Tourism brings jobs and tax revenue but must be balanced with protecting the community and environment (<strong>sustainable tourism</strong>).</p>' }
      ],
      vocab: [['Ecotourism', 'Responsible travel to natural areas that protects the environment and local people.'], ['Tour operator', 'A company that packages travel services into one product.'], ['DMO', 'Destination marketing organization: promotes an area to visitors.'], ['Seasonality', 'Changes in demand at different times of year.']],
      formulas: [],
      notes: ['Match the trip or package to the traveler type: price for leisure, convenience for business.'],
      cheat: ['Transportation, lodging, food, attractions, travel services', 'Leisure travelers: price-sensitive; business: convenience', 'DMOs promote destinations', 'Sustainable tourism protects the place people visit']
    },
    service: {
      icon: '🛎️',
      intro: 'Creating great guest experiences and fixing problems so guests return.',
      sections: [
        { h: 'Moments of truth', body: '<p>Every contact a guest has with a business, from the website to the goodbye, is a <strong>moment of truth</strong> that shapes their opinion. Hospitality workers anticipate needs, use the guest\'s name and go a little beyond what is expected.</p>' },
        { h: 'Service recovery', body: '<p>When something goes wrong: <strong>listen</strong>, <strong>apologize</strong>, <strong>solve</strong> the problem quickly, <strong>thank</strong> the guest and <strong>follow up</strong>. Empowering staff to fix problems on the spot, within limits, speeds recovery.</p>' },
        { h: 'Reviews and loyalty', body: '<p>Online reviews strongly influence bookings. Respond to every review politely, especially negative ones. Loyalty programs reward repeat guests with points, upgrades and perks.</p>' }
      ],
      vocab: [['Moment of truth', 'Any interaction that shapes how a guest sees the business.'], ['Service recovery', 'Steps taken to fix a service failure and win back the guest.'], ['Empowerment', 'Giving employees authority to solve guest problems on their own.'], ['Guest loyalty', 'When guests choose the same business again and again.']],
      formulas: [],
      notes: ['Judges often play upset guests. Stay calm, apologize sincerely and offer a choice of solutions.'],
      cheat: ['Every contact is a moment of truth', 'Recovery: listen, apologize, solve, thank, follow up', 'Empower staff to fix problems', 'Respond to every online review']
    },
    hmkt: {
      icon: '📣',
      intro: 'How hospitality businesses attract guests and set prices to earn the most from every room and seat.',
      sections: [
        { h: 'Revenue management', body: '<p>Rooms and seats are <strong>perishable</strong>: an empty room tonight can never be sold again. Revenue management sets prices by demand, raising rates on busy dates and offering deals on slow ones. This is also called <strong>dynamic pricing</strong>.</p>' },
        { h: 'Distribution channels', body: '<p>Guests book directly (hotel website or phone) or through <strong>online travel agencies (OTAs)</strong>, which charge the hotel a commission. Hotels encourage direct booking with member rates and perks.</p>' },
        { h: 'Target markets and packages', body: '<p>Hotels target segments like families, business travelers and event groups. <strong>Packages</strong> bundle a room with extras, like breakfast or attraction tickets, to add value and fill slow periods.</p>' }
      ],
      vocab: [['Perishability', 'A service that is not sold by a certain time is lost forever.'], ['Dynamic pricing', 'Changing prices based on demand.'], ['OTA', 'Online travel agency: a third-party booking website that charges a commission.'], ['Package', 'A bundle of travel services sold together at one price.']],
      formulas: [{ name: 'OTA commission cost', eq: 'Booking revenue × Commission rate', ex: '$400 × 0.18 = $72' }],
      notes: ['Use the hotel\'s numbers to show how a pricing or package idea raises revenue.'],
      cheat: ['Empty rooms are lost revenue forever', 'Raise prices on busy dates, discount slow ones', 'OTAs bring guests but charge commission', 'Packages add value and fill slow periods']
    }
  },

  flashcards: [
    { id: 'pht1', topic: 'lodging', term: 'Occupancy rate', def: 'Rooms sold ÷ rooms available. 160 of 200 rooms sold is 80% occupancy.' },
    { id: 'pht2', topic: 'lodging', term: 'Average daily rate (ADR)', def: 'Room revenue ÷ rooms sold. The average price guests paid per room.' },
    { id: 'pht3', topic: 'lodging', term: 'RevPAR', def: 'Revenue per available room: room revenue ÷ rooms available, or ADR × occupancy.' },
    { id: 'pht4', topic: 'lodging', term: 'Front office', def: 'The department that handles reservations, check-in, check-out and guest requests.' },
    { id: 'pht5', topic: 'lodging', term: 'Overbooking', def: 'Taking more reservations than rooms, expecting some no-shows. Hotels must have a plan if everyone arrives.' },
    { id: 'pht6', topic: 'food', term: 'Temperature danger zone', def: 'The range, about 41°F to 135°F in many food codes, where bacteria grow fastest.' },
    { id: 'pht7', topic: 'food', term: 'Cross-contamination', def: 'Spreading harmful bacteria from one food or surface to another, like raw chicken to salad.' },
    { id: 'pht8', topic: 'food', term: 'FIFO', def: 'First in, first out. Use older stock before newer stock to reduce spoilage.' },
    { id: 'pht9', topic: 'food', term: 'Food cost percentage', def: 'Cost of food ÷ food sales. Many restaurants aim for about 28% to 35%.' },
    { id: 'pht10', topic: 'food', term: 'Standard recipe', def: 'A written recipe with exact amounts and steps, so every dish tastes and costs the same.' },
    { id: 'pht11', topic: 'travel', term: 'Leisure vs. business traveler', def: 'Leisure travelers go for fun and watch price. Business travelers go for work and value convenience and flexibility.' },
    { id: 'pht12', topic: 'travel', term: 'Ecotourism', def: 'Travel to natural areas that conserves the environment and supports local people.' },
    { id: 'pht13', topic: 'travel', term: 'Tour operator', def: 'A company that combines transportation, lodging and activities into a package.' },
    { id: 'pht14', topic: 'travel', term: 'Seasonality', def: 'Demand rising and falling at different times of year, like beach towns in summer.' },
    { id: 'pht15', topic: 'travel', term: 'Sustainable tourism', def: 'Tourism that meets visitors\' needs while protecting the environment and local community.' },
    { id: 'pht16', topic: 'service', term: 'Moment of truth', def: 'Any contact that shapes a guest\'s opinion of the business.' },
    { id: 'pht17', topic: 'service', term: 'Service recovery', def: 'Listen, apologize, solve, thank and follow up to win back an unhappy guest.' },
    { id: 'pht18', topic: 'service', term: 'Employee empowerment', def: 'Letting staff solve guest problems on the spot, within set limits.' },
    { id: 'pht19', topic: 'service', term: 'Anticipating needs', def: 'Meeting a guest\'s needs before they ask, like offering an umbrella when it rains.' },
    { id: 'pht20', topic: 'service', term: 'Online reputation', def: 'What reviews and social media say about a business. Respond to reviews politely and quickly.' },
    { id: 'pht21', topic: 'hmkt', term: 'Perishability', def: 'Unsold rooms, seats or tables for a date can never be sold again.' },
    { id: 'pht22', topic: 'hmkt', term: 'Revenue management', def: 'Setting prices and availability by demand to earn the most revenue.' },
    { id: 'pht23', topic: 'hmkt', term: 'Online travel agency (OTA)', def: 'A third-party booking website that brings guests but charges the hotel a commission.' },
    { id: 'pht24', topic: 'hmkt', term: 'Travel package', def: 'Several travel services bundled together at one price.' },
    { id: 'pht25', topic: 'hmkt', term: 'Loyalty program', def: 'Rewards like points and upgrades that encourage guests to return.' }
  ],

  quizzes: {
    lodging: [
      { q: 'A 200-room hotel sells 160 rooms tonight. Its occupancy rate is:', o: ['60%', '80%', '125%', '40%'], a: 1, x: '160 ÷ 200 = 0.80, or 80%.' },
      { q: 'Room revenue is $20,800 from 160 rooms sold. The ADR is:', o: ['$104', '$130', '$160', '$208'], a: 1, x: '$20,800 ÷ 160 = $130 per room sold.' },
      { q: 'Using the same hotel (200 rooms, $20,800 revenue), RevPAR is:', o: ['$104', '$130', '$80', '$208'], a: 0, x: '$20,800 ÷ 200 available rooms = $104.' },
      { q: 'Which department is usually the largest in a hotel?', o: ['Sales', 'Housekeeping', 'Accounting', 'Security'], a: 1, x: 'Housekeeping cleans every room every day, so it needs the most staff.' },
      { q: 'A hotel with kitchens in each room for long stays is a(n):', o: ['Resort', 'Extended-stay hotel', 'Bed and breakfast', 'Motel'], a: 1, x: 'Extended-stay properties serve guests staying a week or more.' },
      { q: 'Hotels overbook mainly because:', o: ['They want to upset guests', 'Some guests cancel or don\'t show up', 'It is required by law', 'It lowers taxes'], a: 1, x: 'Overbooking makes up for no-shows, but the hotel needs a plan to relocate guests if needed.' }
    ],
    food: [
      { q: 'The temperature danger zone in many food codes is about:', o: ['0°F to 32°F', '41°F to 135°F', '150°F to 200°F', '32°F to 41°F'], a: 1, x: 'Bacteria grow fastest between about 41°F and 135°F.' },
      { q: 'Using older milk before newer milk is called:', o: ['LIFO', 'FIFO', 'Portion control', 'Upselling'], a: 1, x: 'First in, first out reduces spoilage.' },
      { q: 'Food costs are $9,600 and food sales are $32,000. The food cost percentage is:', o: ['30%', '33%', '3.3%', '70%'], a: 0, x: '$9,600 ÷ $32,000 = 0.30, or 30%.' },
      { q: 'Cutting raw chicken and then salad on the same board risks:', o: ['Cross-contamination', 'Overbooking', 'Seasonality', 'Shrinkage'], a: 0, x: 'Bacteria from raw meat can spread to ready-to-eat food.' },
      { q: 'A restaurant\'s food costs are rising. Which helps most?', o: ['Bigger portions', 'Standard recipes and portion control', 'Throwing out leftovers daily', 'Ignoring waste'], a: 1, x: 'Consistent portions and recipes keep costs predictable.' },
      { q: 'Ordering at a counter with higher-quality food than fast food describes:', o: ['Fine dining', 'Fast casual', 'Banquet service', 'Room service'], a: 1, x: 'Fast casual mixes counter service with fresher, higher-quality food.' }
    ],
    travel: [
      { q: 'Which traveler usually books last minute and values flexibility over price?', o: ['A family on vacation', 'A business traveler', 'A student on spring break', 'A retiree on a cruise'], a: 1, x: 'Business trips are often planned on short notice and paid by the company.' },
      { q: 'A company that bundles flights, hotels and tours into one product is a:', o: ['Tour operator', 'DMO', 'Bank', 'Franchise'], a: 0, x: 'Tour operators create travel packages.' },
      { q: 'Travel to a rainforest that supports local guides and protects wildlife is:', o: ['Ecotourism', 'Business travel', 'Overbooking', 'Seasonality'], a: 0, x: 'Ecotourism focuses on nature, conservation and local communities.' },
      { q: 'A ski town is busy in winter and quiet in summer. This is:', o: ['Perishability', 'Seasonality', 'Inflation', 'Upselling'], a: 1, x: 'Demand changes with the seasons.' },
      { q: 'A convention and visitors bureau mainly:', o: ['Runs hotels', 'Promotes a destination to visitors and event planners', 'Sets airline prices', 'Inspects restaurants'], a: 1, x: 'It is a destination marketing organization.' },
      { q: 'Which is a benefit of tourism for a community?', o: ['More traffic', 'Jobs and tax revenue', 'Higher pollution', 'Crowded parks'], a: 1, x: 'Tourism creates jobs and taxes, but communities must manage its downsides.' }
    ],
    service: [
      { q: 'A guest\'s first impression of a hotel\'s website is an example of a:', o: ['Moment of truth', 'Variance', 'Danger zone', 'Package'], a: 0, x: 'Every contact, even online, shapes the guest\'s opinion.' },
      { q: 'The first step in service recovery is to:', o: ['Offer a discount', 'Listen to the guest', 'Explain hotel policy', 'Call security'], a: 1, x: 'Listening comes first so the guest feels heard.' },
      { q: 'Letting a front desk agent give a free breakfast to an unhappy guest is:', o: ['Empowerment', 'Overbooking', 'Seasonality', 'Micromanagement'], a: 0, x: 'Empowered staff fix problems fast without waiting for a manager.' },
      { q: 'How should a hotel handle a negative online review?', o: ['Ignore it', 'Argue with the guest', 'Respond politely, apologize and explain the fix', 'Delete it'], a: 2, x: 'A calm public response shows future guests you care.' },
      { q: 'Offering a guest an umbrella before they ask because it is raining shows:', o: ['Anticipating needs', 'Upselling', 'Cross-selling', 'Revenue management'], a: 0, x: 'Great service meets needs before the guest has to ask.' },
      { q: 'Loyalty programs mainly aim to:', o: ['Raise room prices', 'Encourage repeat stays', 'Lower staff pay', 'Reduce reviews'], a: 1, x: 'Rewards give guests a reason to choose the same brand again.' }
    ],
    hmkt: [
      { q: 'An empty hotel room tonight is lost revenue forever. This is called:', o: ['Seasonality', 'Perishability', 'Liquidity', 'Diversification'], a: 1, x: 'Services cannot be stored and sold later.' },
      { q: 'Raising room rates for a big concert weekend is an example of:', o: ['Dynamic pricing', 'FIFO', 'Price fixing', 'Overbooking'], a: 0, x: 'Prices change with demand.' },
      { q: 'An OTA charges an 18% commission on a $400 booking. The commission is:', o: ['$18', '$72', '$40', '$328'], a: 1, x: '$400 × 0.18 = $72.' },
      { q: 'Why do hotels encourage guests to book directly?', o: ['To avoid OTA commissions', 'Because OTAs are illegal', 'To raise taxes', 'To reduce occupancy'], a: 0, x: 'Direct bookings keep more revenue and build a relationship with the guest.' },
      { q: 'A "stay two nights, get breakfast and zoo tickets" offer is a:', o: ['Package', 'Penalty', 'Overbooking policy', 'Franchise'], a: 0, x: 'Packages bundle extras to add value and attract guests.' },
      { q: 'A hotel fills slow Sunday nights best by:', o: ['Raising Sunday prices', 'Offering a weekend package or Sunday discount', 'Closing on Sundays', 'Ignoring it'], a: 1, x: 'Deals on low-demand nights turn empty rooms into revenue.' }
    ]
  },

  scenarios: [
    {
      id: 'pht-overbooked', title: 'No Room at the Inn', topic: 'service', level: 'Intermediate',
      you: 'The front desk manager at a downtown hotel.',
      judge: 'Mr. and Mrs. Davis, a couple in their 60s celebrating their 40th anniversary.',
      situation: 'The hotel overbooked and the Davises\' prepaid ocean-view suite is not available. It is 10 p.m. and they are tired after a long drive. A sister hotel 10 minutes away has a suite available. You are allowed to cover the sister hotel stay, offer free transportation and give a future free night.',
      goals: ['Use service recovery steps to calm the guests.', 'Explain the situation honestly without blaming others.', 'Offer a solution with real value that fits the special occasion.', 'Explain how you will follow up and win back their loyalty.'],
      followUps: [
        { q: 'We booked this months ago. How could this happen?', tip: 'Be honest: the hotel overbooked to cover no-shows, and it is your responsibility to fix it now.' },
        { q: 'Why should we accept another hotel?', tip: 'Describe the sister hotel suite, free ride, and that you cover the cost. Add a special touch for the anniversary.' },
        { q: 'What about our anniversary dinner here tomorrow?', tip: 'Keep the reservation, add a complimentary dessert or upgrade, and arrange transportation.' },
        { q: 'Will this happen again if we come back?', tip: 'Promise the free night with a guaranteed suite, and give them your direct contact.' },
        { q: 'What will you do so other guests don\'t go through this?', tip: 'Review overbooking limits and how the walk-guest policy is handled.' }
      ]
    },
    {
      id: 'pht-foodcost', title: 'The Profit Is Disappearing', topic: 'food', level: 'Intermediate',
      you: 'A restaurant consultant.',
      judge: 'Ms. Romano, 52, owner of a family Italian restaurant.',
      situation: 'Ms. Romano\'s sales are steady at $40,000 a month, but food costs rose from $11,200 to $15,600. Cooks portion pasta by eye, there are no written recipes, and the walk-in cooler is often disorganized with spoiled produce. She is thinking about raising every menu price by $3.',
      goals: ['Calculate food cost percentage before and after the increase.', 'Identify likely causes of the higher costs.', 'Recommend controls like standard recipes, portion control and FIFO.', 'Explain the risks of a large across-the-board price increase.'],
      followUps: [
        { q: 'How bad are these numbers really?', tip: '$11,200 ÷ $40,000 = 28%; $15,600 ÷ $40,000 = 39%. That eats $4,400 of profit a month.' },
        { q: 'Why not just raise prices?', tip: 'Big increases can drive away regulars. Fix waste first, then adjust prices on specific items.' },
        { q: 'What is FIFO and why should I care?', tip: 'Use older stock first and label dates so less food spoils.' },
        { q: 'My cooks have been here for years. Do they really need recipes?', tip: 'Standard recipes keep taste and cost consistent, and help train new staff.' },
        { q: 'How do I track if things are improving?', tip: 'Check food cost percentage weekly, take inventory counts and track waste.' }
      ]
    },
    {
      id: 'pht-revenue', title: 'Filling the Slow Season', topic: 'hmkt', level: 'Advanced',
      you: 'A revenue manager for a beach resort.',
      judge: 'Mr. Bennett, the resort\'s general manager.',
      situation: 'The 150-room resort runs 95% occupancy in summer at $260 a night, but only 40% from November to February at $150. Half of all bookings come through OTAs that charge 18% commission. Mr. Bennett wants to cut winter rates to $99 to fill rooms.',
      goals: ['Calculate and compare RevPAR for summer and winter.', 'Explain perishability and revenue management.', 'Recommend target markets and packages for the slow season.', 'Suggest ways to increase direct bookings and lower commission costs.'],
      followUps: [
        { q: 'Won\'t $99 rooms fill the hotel?', tip: 'Maybe, but compare RevPAR. Deep discounts can hurt the brand. Target specific groups instead.' },
        { q: 'Who travels to a beach in winter?', tip: 'Retirees, remote workers, conferences, weddings, sports teams and visitors from cold regions.' },
        { q: 'What kind of package would work?', tip: 'Stay three nights with meals, spa or local attractions at a bundled price.' },
        { q: 'How do we get people to book with us directly?', tip: 'Member rates, perks for direct booking, email marketing and an easy website.' },
        { q: 'How will we know if it worked?', tip: 'Track occupancy, ADR, RevPAR and share of direct bookings month by month.' }
      ]
    },
    {
      id: 'pht-tour', title: 'Planning the Group Trip', topic: 'travel', level: 'Beginner',
      you: 'A travel agent at a local agency.',
      judge: 'Mrs. Washington, 67, organizing a trip for her retirement community group of 20.',
      situation: 'Mrs. Washington wants a 5-day trip for 20 retirees with a budget of about $1,200 per person. Several members use canes, and the group loves history and good food. She is deciding between planning everything herself or buying a package from a tour operator.',
      goals: ['Explain the parts of the travel industry involved in the trip.', 'Compare a tour operator package with planning it independently.', 'Recommend destination and activity ideas that fit the group\'s needs and interests.', 'Explain travel insurance and accessibility considerations.'],
      followUps: [
        { q: 'Isn\'t it cheaper to plan it myself?', tip: 'Maybe, but tour operators get group rates and handle problems. Compare total cost and effort.' },
        { q: 'How do we make it easy for members with canes?', tip: 'Choose accessible hotels and attractions, limit walking, and plan rest breaks.' },
        { q: 'Do we need travel insurance?', tip: 'Recommend it for older travelers: it can cover cancellations and medical issues away from home.' },
        { q: 'When is the best time to go?', tip: 'Shoulder seasons often cost less and are less crowded.' },
        { q: 'What should I ask a tour operator?', tip: 'What is included, group size, pace, cancellation policy and reviews.' }
      ]
    }
  ],
  openers: {
    'pht-overbooked': 'We have been driving for six hours, it is our fortieth anniversary, and you are telling us the suite we paid for months ago is not available? What are you going to do about this?',
    'pht-foodcost': 'My sales are the same as last year, but somehow I am making a lot less money. I think I will just raise every price on the menu by three dollars. What do you think?',
    'pht-revenue': 'Summer is great, but winter is killing us. I want to drop winter rooms to ninety-nine dollars and fill the place. Can you give me your thoughts?',
    'pht-tour': 'Hello, dear. I am planning a trip for twenty friends from my retirement community. We love history and good food, and a few of us use canes. Where do I start?'
  }
};
