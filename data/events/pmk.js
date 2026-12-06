/* Principles of Marketing. All content is original. */
window.PFL_EVENTS = window.PFL_EVENTS || {};
PFL_EVENTS.pmk = {
  id: 'pmk', code: 'PMK', name: 'Principles of Marketing', area: 'Marketing topics',
  blurb: 'Practice Principles of Marketing role-plays like the real event, then lock in the concepts.',
  exam: 'a Principles business administration exam',
  look: { mkt: 'investing', product: 'saving', price: 'taxes', promo: 'budgeting', sell: 'income' },
  topics: { mkt: 'Marketing Basics & Research', product: 'Product & Service Management', price: 'Pricing', promo: 'Promotion', sell: 'Selling & Distribution' },

  guides: {
    mkt: {
      icon: '🎯',
      intro: 'What marketing really is, who a business is trying to reach, and how research guides decisions.',
      sections: [
        { h: 'The marketing mix', body: '<p>The <strong>4 Ps</strong> are <strong>product</strong> (what you sell), <strong>price</strong> (what it costs), <strong>place</strong> (how it gets to customers) and <strong>promotion</strong> (how you communicate). Marketing decisions balance all four for a target market.</p>' },
        { h: 'Target markets', body: '<p><strong>Market segmentation</strong> divides customers into groups by <em>demographics</em> (age, income), <em>geography</em> (location), <em>psychographics</em> (lifestyle, values) and <em>behavior</em> (how they buy and use products). A <strong>target market</strong> is the group a business chooses to focus on.</p>' },
        { h: 'Marketing research', body: '<p><strong>Primary data</strong> is collected first-hand through surveys, interviews, focus groups and observation. <strong>Secondary data</strong> already exists, like government reports or industry studies. A <strong>SWOT analysis</strong> lists strengths, weaknesses, opportunities and threats.</p>' }
      ],
      vocab: [['Target market', 'The specific group of customers a business aims to reach.'], ['Psychographics', 'Customer lifestyles, values, interests and attitudes.'], ['Primary data', 'New information collected for a specific purpose.'], ['SWOT analysis', 'A review of strengths, weaknesses, opportunities and threats.']],
      formulas: [{ name: 'Market share', eq: 'Company sales ÷ Total market sales × 100', ex: '$1.5M ÷ $12M × 100 = 12.5%' }],
      notes: ['In nearly every marketing role-play, name the target market first and tie every idea back to it.'],
      cheat: ['4 Ps: product, price, place, promotion', 'Segment by demographics, geography, psychographics, behavior', 'Primary data = new; secondary = already exists', 'SWOT: strengths and weaknesses are internal; opportunities and threats are external']
    },
    product: {
      icon: '📦',
      intro: 'Developing, branding and managing products and services through their life.',
      sections: [
        { h: 'Product life cycle', body: '<p>Products move through <strong>introduction</strong> (low sales, heavy promotion), <strong>growth</strong> (sales rise fast, competitors arrive), <strong>maturity</strong> (sales level off, price competition) and <strong>decline</strong> (sales fall). Marketing strategy changes at each stage.</p>' },
        { h: 'Branding', body: '<p>A <strong>brand</strong> is the name, logo and identity that make a product recognizable. Strong brands build <strong>brand loyalty</strong> and let companies charge more. Packaging protects the product and promotes it on the shelf.</p>' },
        { h: 'Goods vs. services', body: '<p>Services are <strong>intangible</strong> (can\'t be touched), <strong>perishable</strong> (can\'t be stored), <strong>inseparable</strong> (made and used at the same time) and <strong>variable</strong> (quality depends on who provides them).</p>' }
      ],
      vocab: [['Product life cycle', 'The stages a product goes through: introduction, growth, maturity, decline.'], ['Brand equity', 'The extra value a well-known brand name adds to a product.'], ['Product line', 'A group of related products sold by one company.'], ['Intangible', 'Something that cannot be touched, like a service.']],
      formulas: [],
      notes: ['Identify the life cycle stage from the case, then recommend a strategy that fits it.'],
      cheat: ['Life cycle: introduction, growth, maturity, decline', 'Strong brands earn loyalty and higher prices', 'Services: intangible, perishable, inseparable, variable', 'Packaging protects and promotes']
    },
    price: {
      icon: '🏷️',
      intro: 'Setting prices that cover costs, attract customers and beat competitors.',
      sections: [
        { h: 'Pricing strategies', body: '<ul><li><strong>Penetration pricing:</strong> start low to win market share quickly.</li><li><strong>Price skimming:</strong> start high for early buyers, then lower over time.</li><li><strong>Competitive pricing:</strong> price based on competitors.</li><li><strong>Psychological pricing:</strong> prices like $9.99 that feel lower.</li><li><strong>Bundle pricing:</strong> several products for one price.</li></ul>' },
        { h: 'Markup', body: '<p><strong>Markup</strong> is the amount added to cost to get the selling price. Businesses must cover their costs and earn a profit, while staying at a price customers will pay.</p>' },
        { h: 'Pricing laws', body: '<p><strong>Price fixing</strong> (competitors agreeing on prices) and <strong>bait-and-switch</strong> (advertising a deal you won\'t really sell) are illegal. Prices must be honest and clearly shown.</p>' }
      ],
      vocab: [['Penetration pricing', 'Setting a low starting price to gain customers quickly.'], ['Price skimming', 'Setting a high starting price, then lowering it over time.'], ['Markup', 'The amount added to cost to set the selling price.'], ['Price fixing', 'Competitors illegally agreeing on prices.']],
      formulas: [{ name: 'Markup on cost', eq: '(Price − Cost) ÷ Cost × 100', ex: '($30 − $20) ÷ $20 × 100 = 50%' }, { name: 'Selling price from markup', eq: 'Cost × (1 + Markup %)', ex: '$20 × 1.40 = $28' }, { name: 'Break-even units', eq: 'Fixed costs ÷ (Price − Variable cost)', ex: '$9,000 ÷ ($15 − $6) = 1,000 units' }],
      notes: ['Back any price recommendation with cost, competitor prices and what the target market will pay.'],
      cheat: ['Penetration = start low; skimming = start high', 'Markup % = (price − cost) ÷ cost', 'Psychological pricing: $9.99', 'Price fixing and bait-and-switch are illegal']
    },
    promo: {
      icon: '📣',
      intro: 'How businesses communicate with customers to inform, persuade and remind them.',
      sections: [
        { h: 'The promotional mix', body: '<ul><li><strong>Advertising:</strong> paid messages in media like TV, social media or billboards.</li><li><strong>Sales promotion:</strong> short-term deals such as coupons, contests and samples.</li><li><strong>Public relations:</strong> earning positive news coverage and goodwill.</li><li><strong>Personal selling:</strong> one-on-one communication with customers.</li><li><strong>Digital and social media:</strong> content, influencers and targeted ads.</li></ul>' },
        { h: 'Planning a campaign', body: '<p>Set a clear goal, choose the target market, pick the right channels, set a budget and a timeline, then measure results. <strong>AIDA</strong> describes how good promotion works: Attention, Interest, Desire, Action.</p>' },
        { h: 'Measuring results', body: '<p>Track sales, website visits, coupon redemptions, engagement and <strong>return on investment</strong>. Social media allows precise targeting and fast feedback.</p>' }
      ],
      vocab: [['Promotional mix', 'The combination of advertising, sales promotion, public relations and personal selling.'], ['AIDA', 'Attention, Interest, Desire, Action: the steps that lead to a purchase.'], ['Public relations', 'Activities that build a positive public image, often through earned media.'], ['Influencer marketing', 'Partnering with people who have large, trusted online audiences.']],
      formulas: [{ name: 'Campaign ROI', eq: '(Revenue from campaign − Cost) ÷ Cost × 100', ex: '($12,000 − $4,000) ÷ $4,000 × 100 = 200%' }],
      notes: ['Recommend specific channels your target market actually uses, with a budget and a way to measure success.'],
      cheat: ['Mix: advertising, sales promotion, PR, personal selling, digital', 'AIDA: attention, interest, desire, action', 'Campaign: goal, target, channels, budget, timeline, measure', 'ROI = (revenue − cost) ÷ cost']
    },
    sell: {
      icon: '🤝',
      intro: 'Personal selling and how products get from the maker to the customer.',
      sections: [
        { h: 'Steps of the sale', body: '<ol><li><strong>Approach</strong> the customer.</li><li><strong>Determine needs</strong> by asking questions and listening.</li><li><strong>Present</strong> the product, focusing on benefits, not just features.</li><li><strong>Overcome objections.</strong></li><li><strong>Close</strong> the sale.</li><li><strong>Suggestion selling</strong> of related items.</li><li><strong>Follow up</strong> after the sale.</li></ol>' },
        { h: 'Features and benefits', body: '<p>A <strong>feature</strong> is a fact about the product ("waterproof"). A <strong>benefit</strong> is what it does for the customer ("your phone survives a rainy hike"). Customers buy benefits.</p>' },
        { h: 'Channels of distribution', body: '<p>A <strong>direct channel</strong> goes from producer to consumer (a company website). An <strong>indirect channel</strong> uses intermediaries like wholesalers and retailers. <strong>Omnichannel</strong> retail connects stores, websites and apps into one experience.</p>' }
      ],
      vocab: [['Objection', 'A customer\'s concern or reason for not buying yet.'], ['Feature vs. benefit', 'A feature is a product fact; a benefit is the value to the customer.'], ['Wholesaler', 'A business that buys in bulk from producers and sells to retailers.'], ['Omnichannel', 'A connected shopping experience across stores, online and mobile.']],
      formulas: [{ name: 'Sales commission', eq: 'Sales × Commission rate', ex: '$18,000 × 0.05 = $900' }],
      notes: ['When the judge plays a customer, ask about their needs before you pitch anything.'],
      cheat: ['Approach, needs, present, objections, close, suggest, follow up', 'Customers buy benefits, not features', 'Direct channel vs indirect channel', 'Treat objections as questions to answer']
    }
  },

  flashcards: [
    { id: 'pmk1', topic: 'mkt', term: 'Marketing mix (4 Ps)', def: 'Product, price, place and promotion.' },
    { id: 'pmk2', topic: 'mkt', term: 'Target market', def: 'The specific group of customers a business focuses its marketing on.' },
    { id: 'pmk3', topic: 'mkt', term: 'Market segmentation', def: 'Dividing a market into groups by demographics, geography, psychographics or behavior.' },
    { id: 'pmk4', topic: 'mkt', term: 'Primary vs. secondary data', def: 'Primary data is collected new, like a survey. Secondary data already exists, like a government report.' },
    { id: 'pmk5', topic: 'mkt', term: 'SWOT analysis', def: 'Strengths and weaknesses (internal) plus opportunities and threats (external).' },
    { id: 'pmk6', topic: 'product', term: 'Product life cycle', def: 'Introduction, growth, maturity and decline.' },
    { id: 'pmk7', topic: 'product', term: 'Brand loyalty', def: 'When customers keep choosing the same brand instead of competitors.' },
    { id: 'pmk8', topic: 'product', term: 'Service characteristics', def: 'Services are intangible, perishable, inseparable and variable.' },
    { id: 'pmk9', topic: 'product', term: 'Product line', def: 'A group of closely related products sold by one company.' },
    { id: 'pmk10', topic: 'product', term: 'Packaging', def: 'The container and design that protect a product and promote it on the shelf.' },
    { id: 'pmk11', topic: 'price', term: 'Penetration pricing', def: 'A low starting price used to gain market share quickly.' },
    { id: 'pmk12', topic: 'price', term: 'Price skimming', def: 'A high starting price for early buyers, lowered over time.' },
    { id: 'pmk13', topic: 'price', term: 'Markup', def: 'The amount added to cost to set the price. Markup % = (price − cost) ÷ cost.' },
    { id: 'pmk14', topic: 'price', term: 'Psychological pricing', def: 'Prices like $19.99 that feel lower than $20.' },
    { id: 'pmk15', topic: 'price', term: 'Bait and switch', def: 'Advertising a low-priced item, then pushing a pricier one instead. It is illegal.' },
    { id: 'pmk16', topic: 'promo', term: 'Promotional mix', def: 'Advertising, sales promotion, public relations, personal selling and digital marketing.' },
    { id: 'pmk17', topic: 'promo', term: 'AIDA', def: 'Attention, Interest, Desire, Action: the path from noticing to buying.' },
    { id: 'pmk18', topic: 'promo', term: 'Sales promotion', def: 'Short-term incentives like coupons, samples and contests.' },
    { id: 'pmk19', topic: 'promo', term: 'Public relations', def: 'Building a positive image through news coverage, events and community work.' },
    { id: 'pmk20', topic: 'promo', term: 'Influencer marketing', def: 'Working with trusted online creators to reach their audiences.' },
    { id: 'pmk21', topic: 'sell', term: 'Steps of a sale', def: 'Approach, determine needs, present, overcome objections, close, suggestion sell, follow up.' },
    { id: 'pmk22', topic: 'sell', term: 'Feature vs. benefit', def: 'A feature is what the product has. A benefit is what it does for the customer.' },
    { id: 'pmk23', topic: 'sell', term: 'Objection', def: 'A customer concern, like price or timing, that a salesperson should address.' },
    { id: 'pmk24', topic: 'sell', term: 'Channel of distribution', def: 'The path a product takes from producer to consumer, direct or through intermediaries.' },
    { id: 'pmk25', topic: 'sell', term: 'Suggestion selling', def: 'Recommending related items after a sale, like a case with a new phone.' }
  ],

  quizzes: {
    mkt: [
      { q: 'Which is NOT one of the 4 Ps of marketing?', o: ['Product', 'Price', 'People', 'Promotion'], a: 2, x: 'The 4 Ps are product, price, place and promotion.' },
      { q: 'Grouping customers by lifestyle and values is segmenting by:', o: ['Demographics', 'Geography', 'Behavior', 'Psychographics'], a: 3, x: 'Psychographics covers interests, attitudes and lifestyles.' },
      { q: 'A business surveys 300 of its customers. This survey produces:', o: ['Primary data', 'Secondary data', 'Census data', 'Financial data'], a: 0, x: 'It is new information collected for a specific purpose.' },
      { q: 'In a SWOT analysis, a new competitor opening nearby is a:', o: ['Strength', 'Threat', 'Opportunity', 'Weakness'], a: 1, x: 'Threats are external factors that could hurt the business.' },
      { q: 'A company sells $1.5 million in a $12 million market. Its market share is:', o: ['12.5%', '8%', '15%', '1.5%'], a: 0, x: '$1.5M ÷ $12M = 0.125, or 12.5%.' },
      { q: 'A target market is:', o: ['Every possible customer', 'The specific group a business focuses on', 'Only current customers', 'A competitor\'s customers'], a: 1, x: 'Focusing on one group makes marketing more effective.' }
    ],
    product: [
      { q: 'Sales are rising fast and competitors are entering. The product is in the:', o: ['Introduction stage', 'Maturity stage', 'Growth stage', 'Decline stage'], a: 2, x: 'Growth brings rapid sales increases and new competition.' },
      { q: 'Which stage usually has the most price competition and flat sales?', o: ['Introduction', 'Growth', 'Development', 'Maturity'], a: 3, x: 'In maturity, many competitors fight over a stable market.' },
      { q: 'A haircut cannot be stored and sold tomorrow. This shows a service is:', o: ['Tangible', 'Durable', 'Perishable', 'Separable'], a: 2, x: 'Unused service capacity is lost.' },
      { q: 'Customers who buy the same sneaker brand every time show:', o: ['Bait and switch', 'Price skimming', 'Market saturation', 'Brand loyalty'], a: 3, x: 'Loyal customers stick with a brand they trust.' },
      { q: 'A company that sells regular, diet and cherry versions of a soda has a:', o: ['Product line', 'Monopoly', 'Channel', 'Franchise'], a: 0, x: 'Related products sold together form a product line.' },
      { q: 'Packaging serves two main purposes:', o: ['Raising taxes and prices', 'Protecting and promoting the product', 'Hiring and training', 'Shipping and billing'], a: 1, x: 'Good packaging keeps the product safe and catches the eye.' }
    ],
    price: [
      { q: 'A new streaming service starts at a very low price to attract subscribers fast. This is:', o: ['Price skimming', 'Penetration pricing', 'Prestige pricing', 'Price fixing'], a: 1, x: 'Penetration pricing builds market share quickly.' },
      { q: 'A new game console launches at a high price that drops over time. This is:', o: ['Odd pricing', 'Penetration pricing', 'Bundle pricing', 'Price skimming'], a: 3, x: 'Early buyers pay more, then the price drops to reach more buyers.' },
      { q: 'An item costs $20 and sells for $30. The markup on cost is:', o: ['33%', '10%', '50%', '150%'], a: 2, x: '($30 − $20) ÷ $20 = 0.50, or 50%.' },
      { q: 'A product costs $20 and the store uses a 40% markup on cost. The price is:', o: ['$28', '$24', '$40', '$60'], a: 0, x: '$20 × 1.40 = $28.' },
      { q: 'Two rival gas stations secretly agree to charge the same high price. This is:', o: ['Competitive pricing', 'Bundling', 'Psychological pricing', 'Price fixing'], a: 3, x: 'Price fixing is illegal because it removes competition.' },
      { q: 'Fixed costs are $9,000, price is $15 and variable cost is $6. The break-even point is:', o: ['600 units', '1,500 units', '1,000 units', '9,000 units'], a: 2, x: '$9,000 ÷ ($15 − $6) = 1,000 units.' }
    ],
    promo: [
      { q: 'A "buy one, get one free" weekend deal is an example of:', o: ['Public relations', 'Sales promotion', 'Personal selling', 'Branding'], a: 1, x: 'Sales promotions are short-term incentives to buy now.' },
      { q: 'A local paper writes a story about a store\'s charity drive. This is:', o: ['Public relations', 'Advertising', 'Sales promotion', 'Personal selling'], a: 0, x: 'Earned news coverage is public relations.' },
      { q: 'In AIDA, the "A" at the end stands for:', o: ['Attention', 'Action', 'Advertising', 'Awareness'], a: 1, x: 'Attention, Interest, Desire, Action. The goal is getting the customer to act.' },
      { q: 'A $4,000 campaign brings in $12,000 in sales. The ROI is:', o: ['200%', '300%', '33%', '8,000%'], a: 0, x: '($12,000 − $4,000) ÷ $4,000 = 2.0, or 200%.' },
      { q: 'The best way to reach teenagers with a new snack is usually:', o: ['Newspaper ads', 'Radio talk shows', 'Social media and short videos', 'Billboards near offices'], a: 2, x: 'Choose channels the target market actually uses.' },
      { q: 'The first step in planning a promotional campaign is to:', o: ['Pick a font', 'Hire an influencer', 'Buy ads', 'Set a clear goal'], a: 3, x: 'A goal guides the target, channels, budget and how you measure success.' }
    ],
    sell: [
      { q: 'What should a salesperson do right after approaching a customer?', o: ['Close the sale', 'Suggest add-ons', 'Determine the customer\'s needs', 'Lower the price'], a: 2, x: 'Ask questions and listen before presenting any product.' },
      { q: '"This jacket keeps you warm and dry on cold game days" describes a:', o: ['Feature', 'Channel', 'Objection', 'Benefit'], a: 3, x: 'It explains what the jacket does for the customer.' },
      { q: 'A customer says, "It\'s more than I wanted to spend." This is a(n):', o: ['Close', 'Objection', 'Approach', 'Benefit'], a: 1, x: 'Respond by showing value, offering options or explaining payment plans.' },
      { q: 'Recommending a screen protector after selling a phone is:', o: ['Suggestion selling', 'Bait and switch', 'Price fixing', 'Public relations'], a: 0, x: 'Suggestion selling adds related items that help the customer.' },
      { q: 'A bakery selling only through its own website uses a(n):', o: ['Indirect channel', 'Wholesaler', 'Direct channel', 'Agent'], a: 2, x: 'Direct channels go straight from producer to consumer.' },
      { q: 'A salesperson earns 5% commission on $18,000 in sales. The commission is:', o: ['$90', '$360', '$1,800', '$900'], a: 3, x: '$18,000 × 0.05 = $900.' }
    ]
  },

  scenarios: [
    {
      id: 'pmk-launch', title: 'Launching the Smoothie Bar', topic: 'mkt', level: 'Beginner',
      you: 'A marketing consultant.',
      judge: 'Ms. Lopez, 48, who is opening a smoothie bar near a high school and a gym.',
      situation: 'Ms. Lopez opens in six weeks with a $5,000 marketing budget. She thinks "everyone likes smoothies" so she plans to advertise in the local newspaper to reach the whole town. Nearby are a high school, a gym and an office park. A national smoothie chain is two miles away.',
      goals: ['Explain market segmentation and identify the best target markets.', 'Use the 4 Ps to describe a marketing plan for the shop.', 'Recommend promotion channels that fit the target markets and budget.', 'Explain how to measure whether the marketing worked.'],
      followUps: [
        { q: 'Why not market to everyone?', tip: 'A focused target market gets more from a small budget. Teens, gym members and office workers have different needs.' },
        { q: 'Is the newspaper a good idea?', tip: 'Probably not for teens and gym-goers. Social media, gym partnerships and student deals fit better.' },
        { q: 'How do I compete with the big chain?', tip: 'Local ingredients, personal service, loyalty cards and community events.' },
        { q: 'How should I spend $5,000?', tip: 'Split across a grand opening promotion, social media ads, gym partnerships and a loyalty program.' },
        { q: 'How will I know what works?', tip: 'Use unique coupon codes per channel, track sales and ask customers how they heard about the shop.' }
      ]
    },
    {
      id: 'pmk-pricing', title: 'Pricing the New Headphones', topic: 'price', level: 'Intermediate',
      you: 'A product marketing manager at an electronics company.',
      judge: 'Mr. Shah, the company\'s vice president of sales.',
      situation: 'The company is launching wireless headphones that cost $42 each to make. Competitors sell similar headphones for $79 to $99, and one premium brand charges $149. Your headphones have longer battery life than all competitors. Mr. Shah wants to price them at $59 "to steal everyone\'s customers."',
      goals: ['Explain penetration pricing and price skimming and when each works.', 'Calculate the markup at different possible prices.', 'Recommend a launch price using cost, competitors and product benefits.', 'Explain how pricing affects brand image.'],
      followUps: [
        { q: 'Won\'t $59 win the most customers?', tip: 'Maybe, but the markup is only about 40% and it can make the product seem cheap. Compare it with a $79 to $89 price.' },
        { q: 'What is the markup at $89?', tip: '($89 − $42) ÷ $42 is about 112%.' },
        { q: 'Should we just match the premium brand?', tip: 'Only if the brand and features support it. Longer battery life is a strong benefit to highlight.' },
        { q: 'Could we use psychological pricing?', tip: 'Yes, like $84.99, which feels lower than $85.' },
        { q: 'How do we test our price?', tip: 'Survey target customers, test prices online or in limited markets, and track sales.' }
      ]
    },
    {
      id: 'pmk-decline', title: 'The Fading Favorite', topic: 'product', level: 'Advanced',
      you: 'A brand manager at a snack company.',
      judge: 'Ms. Foster, 56, the company\'s marketing director.',
      situation: 'The company\'s classic cheese crackers sold well for 30 years, but sales have dropped 12% a year for three years. Younger shoppers see the brand as "something my grandparents eat," and healthier snacks are taking shelf space. Ms. Foster wants to know whether to discontinue, refresh or reposition the product.',
      goals: ['Identify the product life cycle stage and explain how you know.', 'Explain options for a product in this stage.', 'Recommend product, packaging or promotion changes to reach younger buyers.', 'Explain how research should guide the decision.'],
      followUps: [
        { q: 'Should we just discontinue it?', tip: 'Consider loyal older buyers and brand equity first. A refresh can extend the life cycle.' },
        { q: 'What would a refresh look like?', tip: 'New flavors, a healthier version, modern packaging and new snack sizes.' },
        { q: 'How do we reach younger shoppers?', tip: 'Social media, influencers, nostalgic campaigns and sampling at events.' },
        { q: 'What research should we do first?', tip: 'Surveys and focus groups with current and lapsed buyers, plus secondary research on snack trends.' },
        { q: 'How do we avoid losing our loyal customers?', tip: 'Keep the original product available while testing new versions.' }
      ]
    },
    {
      id: 'pmk-sale', title: 'The Big Appliance Sale', topic: 'sell', level: 'Intermediate',
      you: 'A salesperson at a home appliance store.',
      judge: 'Mr. and Mrs. Grant, a couple in their 60s replacing their 20-year-old refrigerator.',
      situation: 'The Grants want a reliable refrigerator for about $1,200. They are looking at a $1,099 basic model and a $1,499 model with better energy efficiency, a longer warranty and an ice maker. Mr. Grant worries about price; Mrs. Grant wants it to last. The store offers free delivery and haul-away on purchases over $1,000.',
      goals: ['Use questions to determine the customers\' needs.', 'Present products using benefits, not just features.', 'Handle the price objection respectfully.', 'Close the sale and use suggestion selling appropriately.'],
      followUps: [
        { q: 'Why should we pay $400 more?', tip: 'Show value: energy savings over time, longer warranty and features they will use. Let them decide.' },
        { q: 'How much will the efficient one save on electricity?', tip: 'Explain the yellow energy label and estimate yearly savings, without promising exact numbers.' },
        { q: 'Do we really need the extended warranty?', tip: 'Explain what it covers and its cost honestly. Don\'t pressure them.' },
        { q: 'What about getting rid of our old fridge?', tip: 'Free delivery and haul-away is a benefit to mention for orders over $1,000.' },
        { q: 'Is there anything else we need?', tip: 'Suggest only helpful extras, like a water filter for the ice maker.' }
      ]
    }
  ],
  openers: {
    'pmk-launch': 'Hi! I am opening my smoothie bar in six weeks. Everyone likes smoothies, so I am going to put a big ad in the newspaper to reach the whole town. Sound good?',
    'pmk-pricing': 'Our new headphones are ready to launch. I want to price them at fifty-nine dollars and steal every competitor\'s customer. Tell me why that\'s not the right call, if it isn\'t.',
    'pmk-decline': 'Our cheese crackers were a best seller for thirty years, but sales keep sliding. Some people want to cut the product. What do you recommend?',
    'pmk-sale': 'Hello. Our refrigerator finally died after twenty years. We would like to stay around twelve hundred dollars, but we want something that lasts. What do you have?'
  }
};
