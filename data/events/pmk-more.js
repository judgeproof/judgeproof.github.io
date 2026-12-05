/* PMK expansion. Appended so earlier question numbers stay the same. All original.
   Question format: [question, [4 options], correct index, explanation]. */
(function () {
  var E = PFL_EVENTS.pmk;
  var Q = {
    mkt: [
      ['The marketing concept says a business should focus on:', ['Making whatever is cheapest', 'Satisfying customer needs and wants at a profit', 'Only beating competitors', 'Selling as hard as possible'], 1, 'Customer needs come first, and profit follows.'],
      ['Segmenting customers by age and income uses:', ['Demographics', 'Psychographics', 'Geography', 'Behavior'], 0, 'Demographics are measurable traits like age, income and education.'],
      ['Grouping customers by how often they buy is segmenting by:', ['Behavior', 'Geography', 'Demographics', 'Psychographics'], 0, 'Behavioral segments include usage rate and loyalty.'],
      ['A focus group is:', ['A large online survey', 'A small group discussion led by a moderator', 'A sales meeting', 'A government report'], 1, 'Focus groups give deep, qualitative feedback.'],
      ['Census data from the government is:', ['Primary data', 'Secondary data', 'Made-up data', 'Sales data'], 1, 'It already exists and was collected by someone else.'],
      ['In a SWOT analysis, a loyal customer base is a:', ['Strength', 'Weakness', 'Opportunity', 'Threat'], 0, 'Strengths are internal advantages.'],
      ['A growing interest in plant-based food is, for a veggie burger company, a(n):', ['Strength', 'Weakness', 'Opportunity', 'Threat'], 2, 'Opportunities are favorable outside trends.'],
      ['Marketing research should begin by:', ['Buying ads', 'Defining the problem', 'Hiring a celebrity', 'Lowering prices'], 1, 'A clear problem guides what data to collect.'],
      ['Positioning is:', ['Where a store is located', 'The image a product holds in customers\' minds compared with competitors', 'A pricing law', 'Shelf placement only'], 1, 'Positioning shapes how customers see a brand.'],
      ['Which is a marketing function?', ['Channel management', 'Payroll', 'Tax filing', 'Building maintenance'], 0, 'Marketing functions include channel management, pricing, promotion, selling and research.'],
      ['Mass marketing means:', ['Marketing one product to everyone the same way', 'Targeting a small niche', 'Personal selling only', 'No promotion'], 0, 'It ignores segment differences.'],
      ['A niche market is:', ['The whole population', 'A small, specific segment with special needs', 'A competitor', 'A government buyer'], 1, 'Niche brands serve a focused group very well.'],
      ['Business-to-business (B2B) marketing sells to:', ['Individual consumers', 'Other businesses', 'Only governments', 'Students'], 1, 'B2B examples include office supplies sold to companies.'],
      ['Customer data used in marketing must be handled:', ['Carelessly', 'Ethically and securely, respecting privacy', 'Publicly', 'Without consent ever'], 1, 'Privacy laws and trust require protecting data.']
    ],
    product: [
      ['In the introduction stage, a company usually spends heavily on:', ['Promotion to build awareness', 'Discounting old stock', 'Closing stores', 'Nothing'], 0, 'New products need customers to learn about them.'],
      ['A product in decline might be:', ['Heavily promoted at full price', 'Discontinued, sold cheaply or refreshed', 'Launched again unchanged', 'Patented'], 1, 'Companies harvest, drop or reinvent declining products.'],
      ['Brand equity is:', ['The cost of making a product', 'The added value a strong brand name brings', 'A loan', 'A tax'], 1, 'Strong brands can charge more and win loyalty.'],
      ['A store brand (private label) is:', ['A product made under the retailer\'s own name', 'A national brand', 'An illegal copy', 'A franchise'], 0, 'Store brands are often cheaper than national brands.'],
      ['Adding a new flavor to an existing snack is a:', ['Line extension', 'New brand', 'Price change', 'Channel change'], 0, 'Line extensions use an existing brand name.'],
      ['A warranty helps sell a product by:', ['Lowering quality', 'Reducing the buyer\'s risk', 'Raising taxes', 'Hiding defects'], 1, 'It promises repairs or replacement if something goes wrong.'],
      ['The first step in new product development is usually:', ['Launch', 'Idea generation', 'Pricing', 'Test marketing'], 1, 'Many ideas are screened before a few move forward.'],
      ['Test marketing means:', ['Selling a product in a limited area before full launch', 'Testing ads on employees only', 'Giving away all products', 'Patenting the product'], 0, 'It reveals problems before a costly national launch.'],
      ['Product mix refers to:', ['All the products a company sells', 'Ingredients in one product', 'Ad channels', 'Store hours'], 0, 'It includes every product line a company offers.'],
      ['Which is an example of a service?', ['A lawn-mowing business', 'A bicycle', 'A bag of chips', 'A phone case'], 0, 'Services are intangible activities.'],
      ['Planned obsolescence means:', ['Designing products to be replaced after a certain time', 'Making products last forever', 'Lowering prices', 'Giving free repairs'], 0, 'It encourages repeat purchases but can upset customers.'],
      ['A package label must often include:', ['Ingredients, warnings and the manufacturer', 'The CEO\'s phone number', 'Competitor prices', 'Employee names'], 0, 'Labels inform and protect consumers.'],
      ['Quality is especially hard to keep consistent for services because they are:', ['Tangible', 'Variable', 'Storable', 'Patented'], 1, 'Service quality depends on who provides it and when.'],
      ['A brand mark is:', ['The symbol or design part of a brand', 'The price tag', 'The warranty', 'The barcode'], 0, 'Think of a logo you recognize without words.']
    ],
    price: [
      ['Which factor should a business consider first when setting a price?', ['Only what feels right', 'Costs, competition and customer demand', 'The CEO\'s favorite number', 'Last year\'s weather'], 1, 'Good prices cover costs and fit the market.'],
      ['Prestige pricing means:', ['Setting high prices to signal quality and status', 'Pricing below cost', 'Matching competitors exactly', 'Bundling items'], 0, 'Luxury brands use high prices to build image.'],
      ['Selling a printer cheap and charging more for ink is:', ['Captive (complementary) product pricing', 'Price skimming', 'Price fixing', 'Bait and switch'], 0, 'Profit comes from the required add-on product.'],
      ['A "3 for $10" offer is an example of:', ['Multiple-unit pricing', 'Prestige pricing', 'Price skimming', 'Price fixing'], 0, 'It encourages buying more at once.'],
      ['When demand is elastic, a price increase usually causes sales to:', ['Rise sharply', 'Fall noticeably', 'Stay exactly the same', 'Become illegal'], 1, 'Elastic demand is sensitive to price changes.'],
      ['Which product usually has inelastic demand?', ['Life-saving medicine', 'Designer sunglasses', 'Movie tickets', 'Candy bars'], 0, 'People buy necessities even when prices rise.'],
      ['A markdown is:', ['A price reduction', 'A price increase', 'A tax', 'A fee'], 0, 'Markdowns clear slow-moving stock.'],
      ['A $60 jacket is marked down 25%. The sale price is:', ['$45', '$35', '$15', '$75'], 0, '$60 × 0.25 = $15 off, so $45.'],
      ['Loss leader pricing means:', ['Selling an item at or below cost to bring customers in', 'Raising prices on popular items', 'Pricing based on luxury', 'Charging fees'], 0, 'Stores hope shoppers buy other, profitable items too.'],
      ['Price discrimination that harms competition is regulated by:', ['Antitrust law', 'Copyright law', 'Zoning law', 'Tax law'], 0, 'Laws like the Robinson-Patman Act limit unfair price differences.'],
      ['Dynamic pricing changes prices based on:', ['Real-time demand', 'The day of the week only', 'Random chance', 'Employee preferences'], 0, 'Ride-share and airline prices change with demand.'],
      ['Cost-plus pricing means:', ['Adding a set markup to the cost', 'Pricing below cost', 'Matching the market leader', 'Free pricing'], 0, 'It guarantees each sale covers cost plus profit.'],
      ['An item costs $15 and sells for $25. Markup on the selling price (retail) is:', ['40%', '67%', '60%', '25%'], 0, '($25 − $15) ÷ $25 = 40%.'],
      ['Which is an example of psychological pricing?', ['$49.99 instead of $50', '$50 flat', 'Price fixing', 'Wholesale pricing'], 0, 'Prices just under a round number feel cheaper.']
    ],
    promo: [
      ['A short-term coupon for 20% off is:', ['Sales promotion', 'Public relations', 'Personal selling', 'Branding'], 0, 'Sales promotions push people to buy now.'],
      ['Sponsoring a local youth soccer team mainly builds:', ['Goodwill and public image', 'Price competition', 'Inventory', 'Patents'], 0, 'Community involvement is a public relations tool.'],
      ['A press release is used in:', ['Public relations', 'Personal selling', 'Pricing', 'Distribution'], 0, 'It shares news with the media.'],
      ['Which is an example of earned media?', ['A paid TV ad', 'A news story about your product', 'A billboard you rent', 'A sponsored post you paid for'], 1, 'Earned media is free coverage you earn, not buy.'],
      ['Paid search ads appear when:', ['People search related keywords online', 'Someone walks by a store', 'A radio plays', 'A newspaper prints'], 0, 'Advertisers pay to show up for search terms.'],
      ['Frequency in advertising means:', ['How many people see an ad', 'How many times a person sees an ad', 'How much an ad costs', 'How long an ad is'], 1, 'Reach is how many people; frequency is how often.'],
      ['Reach in advertising means:', ['The number of different people who see the ad', 'The ad\'s length', 'The ad\'s cost', 'The ad\'s color'], 0, 'Reach measures audience size.'],
      ['The "Desire" step of AIDA aims to:', ['Get attention', 'Make the customer want the product', 'Close the sale', 'Lower the price'], 1, 'Show benefits that make customers want it.'],
      ['Influencers must disclose paid partnerships because:', ['It is honest and required by advertising rules', 'It is optional', 'It lowers views', 'Brands demand secrecy'], 0, 'Consumers deserve to know when content is paid.'],
      ['A loyalty punch card ("buy 9, get the 10th free") is a:', ['Sales promotion', 'Public relations activity', 'Pricing law', 'Distribution channel'], 0, 'It rewards repeat buying.'],
      ['Which channel lets a small business precisely target ads by age and interest?', ['Social media advertising', 'Highway billboards', 'Mass radio', 'Flyers dropped from planes'], 0, 'Social platforms allow detailed targeting.'],
      ['Puffery in advertising is:', ['Exaggerated but vague praise like "the best coffee in town"', 'A false factual claim', 'A coupon', 'A press release'], 0, 'Puffery is generally legal; specific false claims are not.'],
      ['False advertising is regulated by the:', ['Federal Trade Commission (FTC)', 'Federal Reserve', 'SEC', 'FDIC'], 0, 'The FTC protects consumers from deceptive ads.'],
      ['A promotional budget is best set by:', ['Picking a random number', 'Linking spending to goals and expected results', 'Copying a competitor exactly', 'Spending nothing'], 1, 'The objective-and-task method ties dollars to goals.']
    ],
    sell: [
      ['Prospecting in sales means:', ['Finding potential customers', 'Closing the sale', 'Delivering the product', 'Collecting payment'], 0, 'Salespeople look for qualified leads.'],
      ['An open-ended question during a sale is:', ['"What will you use it for?"', '"Do you want it?"', '"Is that all?"', '"Cash or card?"'], 0, 'Open-ended questions get customers talking about needs.'],
      ['A trial close is:', ['Testing whether the customer is ready to buy', 'Ending the conversation', 'A refund', 'A complaint'], 0, '"Which color do you prefer?" checks readiness.'],
      ['The best way to handle a price objection is to:', ['Argue', 'Show the value and benefits that justify the price', 'Ignore it', 'Insult competitors'], 1, 'Help the customer see what they get for the price.'],
      ['Following up after a sale mainly helps to:', ['Build relationships and repeat business', 'Raise the price', 'Cancel the order', 'Avoid the customer'], 0, 'Follow-up shows you care about satisfaction.'],
      ['A retailer is:', ['A business that sells directly to consumers', 'A manufacturer', 'A shipping company only', 'A bank'], 0, 'Retailers are the last step before the consumer.'],
      ['Intensive distribution means:', ['Selling a product in as many places as possible', 'Selling in one store only', 'Selling only online', 'Not selling'], 0, 'Snacks and soda use intensive distribution.'],
      ['Exclusive distribution is common for:', ['Luxury cars', 'Chewing gum', 'Bottled water', 'Paper towels'], 0, 'Limited dealers protect a premium image.'],
      ['Physical distribution includes:', ['Transportation, warehousing and order processing', 'Advertising', 'Pricing', 'Hiring'], 0, 'It gets products where they need to be.'],
      ['A customer says, "I need to think about it." A good response is:', ['Pressure them to decide now', 'Ask what questions remain and offer helpful information', 'Walk away', 'Lower the price immediately'], 1, 'Uncover the real concern behind the delay.'],
      ['E-commerce is:', ['Buying and selling online', 'A type of tax', 'Door-to-door sales', 'A wholesale warehouse'], 0, 'Online sales are a fast-growing channel.'],
      ['Which is a benefit statement?', ['"It has a 12-hour battery."', '"You can use it all day at school without charging."', '"It weighs 8 ounces."', '"It comes in blue."'], 1, 'Benefits explain value to the customer.'],
      ['Product knowledge helps a salesperson by:', ['Answering questions confidently and matching products to needs', 'Talking more than listening', 'Avoiding customers', 'Raising prices'], 0, 'Customers trust knowledgeable salespeople.'],
      ['A salesperson who pressures customers into products they don\'t need is acting:', ['Ethically', 'Unethically', 'Efficiently', 'Legally required'], 1, 'Ethical selling focuses on real customer needs.']
    ]
  };
  var F = [
    ['mkt', 'Marketing concept', 'The idea that a business should focus on satisfying customer needs and wants at a profit.'],
    ['mkt', 'Positioning', 'The image a product holds in customers\' minds compared with competitors.'],
    ['product', 'Line extension', 'Adding a new version, like a flavor or size, to an existing brand.'],
    ['product', 'Test marketing', 'Selling a new product in a limited area before a full launch.'],
    ['price', 'Elastic vs. inelastic demand', 'Elastic demand changes a lot with price; inelastic demand barely changes, as with necessities.'],
    ['price', 'Loss leader', 'An item priced at or below cost to bring shoppers into the store.'],
    ['promo', 'Reach vs. frequency', 'Reach is how many people see an ad; frequency is how many times each person sees it.'],
    ['promo', 'Earned media', 'Free publicity, like news stories or shares, that a business earns rather than pays for.'],
    ['sell', 'Prospecting', 'Finding and qualifying potential customers.'],
    ['sell', 'Intensive vs. exclusive distribution', 'Intensive sells everywhere possible; exclusive limits sales to a few chosen outlets.']
  ];
  var S = [
    {
      id: 'pmk-social', title: 'Going Viral on a Budget', topic: 'promo', level: 'Intermediate',
      you: 'A digital marketing specialist.',
      judge: 'Mr. Ahmed, 52, owner of a family-run pizza restaurant.',
      situation: 'Mr. Ahmed\'s restaurant has great reviews but few customers under 30. He spends $800 a month on newspaper ads and has a social media page he hasn\'t posted on in a year. A nearby college has 8,000 students. He wants a plan to reach younger customers.',
      goals: ['Explain the promotional mix and which parts fit his goal.', 'Recommend social media strategies to reach college students.', 'Suggest sales promotions that attract and keep new customers.', 'Explain how to measure the campaign\'s success.'],
      followUps: [
        { q: 'Should I stop the newspaper ads?', tip: 'Test shifting part of the budget to social media, and track which channel brings customers.' },
        { q: 'What should I post?', tip: 'Behind-the-scenes videos, specials, student deals, user photos and short videos of pizza being made.' },
        { q: 'Should I pay an influencer?', tip: 'A local student creator could work well. Require disclosure and track results with a code.' },
        { q: 'What deal would bring students in?', tip: 'Student ID discounts, late-night specials or a loyalty card.' },
        { q: 'How will I know it worked?', tip: 'Track coupon codes, followers, engagement, and sales from customers under 30.' }
      ]
    },
    {
      id: 'pmk-research', title: 'Will It Sell?', topic: 'mkt', level: 'Advanced',
      you: 'A marketing research manager.',
      judge: 'Ms. Bradley, 61, founder of a skincare company.',
      situation: 'Ms. Bradley wants to launch a $45 skincare line for men. Her team is split: some think it will be a hit, others think men won\'t pay that much. She wants to invest $250,000 in production but asks how to find out first whether there is demand.',
      goals: ['Explain the steps of the marketing research process.', 'Compare primary and secondary research methods for this decision.', 'Recommend specific research to test demand and price.', 'Explain how the results should guide the launch decision.'],
      followUps: [
        { q: 'Can\'t I just trust my instincts?', tip: 'Research lowers the risk of losing $250,000. Instincts plus data make better decisions.' },
        { q: 'What secondary data could help?', tip: 'Industry reports on men\'s grooming sales, competitor prices and trends.' },
        { q: 'What primary research would you do?', tip: 'Surveys, focus groups with target customers, and a small test market or online pre-sale.' },
        { q: 'How do I test if $45 is the right price?', tip: 'Ask customers to compare price points and test different prices in a small market.' },
        { q: 'What if the results are mixed?', tip: 'Adjust the product, price or target segment, or launch smaller first.' }
      ]
    }
  ];
  var O = {
    'pmk-social': 'My pizza is great and the reviews prove it, but I never see young people in here. There is a whole college down the street. I spend money on newspaper ads every month. What should I do differently?',
    'pmk-research': 'I want to launch a men\'s skincare line at forty-five dollars, but half my team thinks men won\'t pay that. Before I spend a quarter million dollars, how do I find out if it will sell?'
  };
  Object.keys(Q).forEach(function (k) { Q[k].forEach(function (r) { E.quizzes[k].push({ q: r[0], o: r[1], a: r[2], x: r[3] }); }); });
  F.forEach(function (f, i) { E.flashcards.push({ id: E.id + 'm' + (i + 1), topic: f[0], term: f[1], def: f[2] }); });
  Array.prototype.push.apply(E.scenarios, S);
  Object.keys(O).forEach(function (k) { E.openers[k] = O[k]; });
})();
