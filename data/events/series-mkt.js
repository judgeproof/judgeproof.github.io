/* Individual series in the Marketing cluster: Apparel and Accessories, Automotive Services,
   Business Services, Food Marketing, Marketing Communications, Retail Merchandising,
   Sports and Entertainment. All content is original. */
PFL_SERIES({
  id: 'aam', code: 'AAM', name: 'Apparel & Accessories Marketing', base: 'pmk', cluster: 'Marketing',
  topic: 'apparel', topicName: 'Fashion Retail', look: 'credit',
  guide: {
    icon: '👗',
    intro: 'How fashion moves from runway to rack: trends, seasons, visual merchandising and selling apparel profitably.',
    sections: [
      ['The fashion cycle', '<p>Styles move through <strong>introduction</strong>, <strong>rise</strong>, <strong>peak</strong>, <strong>decline</strong> and <strong>obsolescence</strong>. A <strong>fad</strong> rises and falls fast; a <strong>classic</strong> stays popular for years. Buyers plan assortments months ahead by season.</p>'],
      ['Visual merchandising', '<p>Window displays, mannequins, lighting and fixtures attract shoppers and show how to wear items together. Grouping by color, outfit or theme encourages <strong>add-on sales</strong>.</p>'],
      ['Assortment and markdowns', '<p>Stores balance <strong>breadth</strong> (how many different styles) and <strong>depth</strong> (how many sizes and colors of each). Unsold seasonal items are marked down to make room for new stock.</p>'],
      ['Trends shaping apparel', '<p>Online shopping, easy returns, social media influence, resale and growing interest in <strong>sustainable fashion</strong> are changing how people buy clothes.</p>']
    ],
    vocab: [['Fad', 'A style that becomes popular quickly and fades quickly.'], ['Classic', 'A style that stays in demand for a long time.'], ['Assortment', 'The mix of styles, sizes and colors a store carries.'], ['Fast fashion', 'Low-cost clothing produced quickly to follow trends.']],
    formulas: [['Sell-through rate', 'Units sold ÷ Units received × 100', '240 ÷ 300 × 100 = 80%']],
    notes: ['Connect your ideas to the target customer\'s style, budget and where they shop.'],
    cheat: ['Fashion cycle: introduction, rise, peak, decline, obsolescence', 'Fad = fast; classic = lasting', 'Visual merchandising sells outfits, not single items', 'Sell-through = sold ÷ received']
  },
  flashcards: [
    ['Fashion cycle', 'The stages a style moves through: introduction, rise, peak, decline and obsolescence.'],
    ['Fad vs. classic', 'A fad is popular briefly; a classic stays popular for years.'],
    ['Visual merchandising', 'Displaying products in an attractive way to boost sales.'],
    ['Sell-through rate', 'Units sold ÷ units received. Shows how well a style is selling.'],
    ['Breadth vs. depth', 'Breadth is the number of different styles; depth is sizes and colors of each style.'],
    ['Sustainable fashion', 'Clothing made and sold in ways that reduce harm to people and the environment.']
  ],
  questions: [
    ['A style that becomes extremely popular for a few months then disappears is a:', ['Classic', 'Staple', 'Fad', 'Basic'], 2, 'Fads rise and fall quickly.'],
    ['A plain white T-shirt that sells every year is an example of a:', ['Fad', 'Markdown', 'Trend forecast', 'Classic'], 3, 'Classics have steady, long-term demand.'],
    ['A store receives 300 jackets and sells 240. The sell-through rate is:', ['60%', '80%', '125%', '24%'], 1, '240 ÷ 300 = 80%.'],
    ['Dressing a mannequin in a full outfit mainly encourages:', ['Add-on sales', 'Returns', 'Shoplifting', 'Markdowns'], 0, 'Shoppers see how items work together.'],
    ['Carrying many different styles of jeans increases a store\'s:', ['Depth', 'Shrinkage', 'Breadth', 'Markup'], 2, 'Breadth is variety of styles.'],
    ['Carrying many sizes and colors of one jean style increases:', ['Depth', 'Breadth', 'Sell-through', 'Royalties'], 0, 'Depth is how much of each style.'],
    ['At the peak of the fashion cycle, a style is:', ['Brand new', 'Discontinued', 'Obsolete', 'Most widely popular'], 3, 'Peak means mass acceptance.'],
    ['Seasonal markdowns are used mainly to:', ['Raise profit per item', 'Make room for new merchandise', 'Punish customers', 'Increase inventory'], 1, 'Clearing old stock frees space and cash.'],
    ['Apparel buyers plan purchases:', ['The day before a season', 'Months ahead of a season', 'Only after it ends', 'Never'], 1, 'Production and shipping take time.'],
    ['Fast fashion is criticized mainly for:', ['High prices', 'Lack of stores', 'Slow trends', 'Environmental waste and labor concerns'], 3, 'Quick, cheap production can harm people and the planet.'],
    ['A shopper who wants trendy items first, at higher prices, is a:', ['Fashion leader (innovator)', 'Laggard', 'Wholesaler', 'Discount shopper'], 0, 'Innovators adopt styles early.'],
    ['Which helps reduce online apparel returns?', ['Removing descriptions', 'Hiding product photos', 'Detailed size charts and fit reviews', 'Charging hidden fees'], 2, 'Better fit info means fewer wrong sizes.'],
    ['A private label clothing line is:', ['Illegal', 'A designer brand only', 'Sold under the store\'s own brand', 'A wholesale market'], 2, 'Private labels often have higher margins.'],
    ['Resale apps for clothing appeal especially to shoppers who value:', ['Formal wear only', 'Only new items', 'Full price', 'Sustainability and lower prices'], 3, 'Secondhand fashion is a growing trend.'],
    ['Visual merchandising includes:', ['Payroll', 'Lighting, displays and fixtures', 'Taxes', 'Shipping contracts'], 1, 'It shapes how products look in-store.'],
    ['A trend forecaster helps apparel companies:', ['Predict what styles customers will want', 'Set taxes', 'Hire cashiers', 'Count inventory'], 0, 'Forecasts guide design and buying.'],
    ['Accessories are often placed near registers because they:', ['Are heavy', 'Encourage impulse purchases', 'Are rarely bought', 'Cost the most'], 1, 'Small, low-cost items invite quick add-ons.'],
    ['A store\'s target customer is teens. The best promotion channel is likely:', ['Short-form video and social media', 'Newspaper classifieds', 'Fax', 'Trade journals'], 0, 'Reach customers where they spend time.'],
    ['Size inclusivity in apparel means:', ['No size labels', 'Only small sizes', 'One size fits all', 'Offering a wide range of sizes'], 3, 'It reaches more customers.'],
    ['Influencer try-on videos help sell apparel by:', ['Hiding prices', 'Lowering quality', 'Showing fit and style on real people', 'Ending trends'], 2, 'Shoppers trust real demonstrations.']
  ],
  scenarios: [
    ['aam-markdown', 'Too Many Puffer Jackets', 'Intermediate', 'An assistant buyer for a clothing store chain.', 'Ms. Shaw, 49, the chain\'s merchandise manager.',
      'A warm winter left 2,000 puffer jackets unsold with a sell-through rate of only 45%. Spring merchandise arrives in three weeks. The jackets cost $40 and were priced at $110.',
      ['Explain sell-through and what 45% means.', 'Recommend a markdown and clearance strategy.', 'Suggest promotions to move the jackets.', 'Explain how to plan better for next season.'],
      [['How big a markdown should we take?', 'Start with a meaningful markdown, then deepen it on a schedule. Every price above $40 still recovers cost.'], ['Could we save them for next year?', 'Storage costs money and styles may look dated. Weigh holding against clearing.'], ['What promotions would work?', 'Bundle with accessories, online flash sales and a "winter clearance" event.'], ['Why did this happen?', 'Weather hurt demand. Planning tools and smaller initial orders reduce risk.'], ['How do we avoid this next year?', 'Order in waves, track sell-through weekly and reorder hot sellers.']],
      'We are stuck with two thousand puffer jackets and spring stock lands in three weeks. What is the plan?'],
    ['aam-display', 'The Boring Window', 'Beginner', 'A visual merchandiser.', 'Mr. Quinn, 55, owner of a boutique.',
      'Mr. Quinn\'s boutique windows have not changed in months, and foot traffic is down. Clothes inside are grouped by type, so shoppers rarely buy outfits. He has a small budget.',
      ['Explain how visual merchandising affects sales.', 'Recommend window and in-store display changes.', 'Explain how outfit displays increase add-on sales.', 'Explain how to measure the impact.'],
      [['Do displays really matter that much?', 'Windows are the first thing shoppers see. Fresh displays pull people in.'], ['How often should I change the windows?', 'Every few weeks and for each season or holiday.'], ['How do I show outfits?', 'Group tops, bottoms and accessories together by color or theme.'], ['Can I do this cheaply?', 'Use what he has: lighting, props, color blocking and mannequins.'], ['How will I know it worked?', 'Track foot traffic, items per sale and sales of displayed items.']],
      'Fewer people come in than last year. My nephew says my window looks boring. What should I change?'],
    ['aam-sustain', 'The Eco Line', 'Advanced', 'A marketing manager for a clothing brand.', 'Mr. Owens, 60, the brand\'s president.',
      'The brand wants to launch a sustainable clothing line made from recycled materials. It will cost 30% more to make. Younger customers say they care about sustainability, but research shows many still buy based on price.',
      ['Explain the market opportunity for sustainable fashion.', 'Recommend a target market and positioning.', 'Recommend pricing and promotion that avoid greenwashing.', 'Explain how to measure success.'],
      [['Will people really pay more?', 'Some will. Target the segment that values it and show clear proof.'], ['How should we price it?', 'A modest premium tied to quality and durability, not just the label.'], ['What is greenwashing?', 'Misleading claims about being eco-friendly. Use specific, honest facts.'], ['How do we promote it?', 'Behind-the-scenes content, certifications and influencer partners who care about the issue.'], ['How do we know it worked?', 'Sales, repeat buyers, brand perception surveys and social engagement.']],
      'Everyone says young shoppers want sustainable clothes, but my sales team says they only care about price. Should we launch this eco line?']
  ]
});

PFL_SERIES({
  id: 'asm', code: 'ASM', name: 'Automotive Services Marketing', base: 'pmk', cluster: 'Marketing',
  topic: 'auto', topicName: 'Automotive Services', look: 'taxes',
  guide: {
    icon: '🚗',
    intro: 'Marketing car sales and service: dealerships, repair shops, building trust and keeping customers for the life of their vehicles.',
    sections: [
      ['The automotive business', '<p>Dealerships earn money from new and used vehicle sales, <strong>financing and insurance (F&amp;I)</strong>, parts and service. Independent repair shops and quick-lube centers compete for service work.</p>'],
      ['Service and trust', '<p>Many customers worry about being overcharged for repairs. <strong>Service advisors</strong> build trust by explaining problems clearly, giving written estimates, showing old parts and prioritizing safety repairs over optional ones.</p>'],
      ['Retention', '<p>Customers who service their cars where they bought them are more likely to buy their next car there. Maintenance reminders, loyalty programs and great service keep them coming back.</p>'],
      ['Changing industry', '<p>Electric vehicles need less routine maintenance, online car buying is growing, and connected cars can alert owners when service is due.</p>']
    ],
    vocab: [['Service advisor', 'The employee who meets customers, explains repairs and writes estimates.'], ['F&I', 'Financing and insurance: the dealership department that arranges loans, leases and add-on protection.'], ['Extended warranty', 'A service contract that covers repairs after the factory warranty ends.'], ['Customer retention', 'Keeping existing customers coming back.']],
    formulas: [['Service retention rate', 'Customers who returned ÷ Total customers × 100', '660 ÷ 1,100 × 100 = 60%']],
    notes: ['Auto customers want honesty. Explain repairs simply and separate "needed now" from "can wait."'],
    cheat: ['Dealer revenue: new, used, F&I, parts and service', 'Trust: clear estimates, show old parts, safety first', 'Service customers often buy their next car there', 'EVs and online buying are changing the industry']
  },
  flashcards: [
    ['Service advisor', 'Explains repairs to customers, gives estimates and coordinates with technicians.'],
    ['F&I department', 'Arranges car loans, leases and add-on products like extended warranties.'],
    ['Extended warranty', 'A paid contract covering repairs after the factory warranty ends.'],
    ['Customer retention', 'Keeping customers returning for service and future purchases.'],
    ['Leasing vs. buying a car', 'Leasing has lower payments but no ownership; buying builds equity in the vehicle.'],
    ['Preventive maintenance', 'Scheduled service, like oil changes, that prevents bigger problems.']
  ],
  questions: [
    ['Which dealership department arranges car loans and leases?', ['Financing and insurance (F&I)', 'Parts', 'Service', 'Detailing'], 0, 'F&I also sells add-on protection products.'],
    ['Customers who service cars at the dealer where they bought them are more likely to:', ['Never return', 'Buy their next car there', 'File complaints', 'Sell their car privately'], 1, 'Service builds the relationship.'],
    ['A service advisor builds trust most by:', ['Rushing customers', 'Pushing every possible repair', 'Hiding prices', 'Explaining repairs clearly with written estimates'], 3, 'Clarity and honesty build loyalty.'],
    ['Showing customers the worn parts that were replaced mainly:', ['Raises prices', 'Wastes time', 'Proves the work was needed', 'Is illegal'], 2, 'It reassures customers they were not overcharged.'],
    ['Oil changes and tire rotations are examples of:', ['Recalls', 'Collision repair', 'Preventive maintenance', 'Leasing'], 2, 'Regular care prevents costly breakdowns.'],
    ['An extended warranty is:', ['Free forever', 'A loan', 'Car insurance', 'A paid contract that covers repairs after the factory warranty'], 3, 'Customers weigh its cost against possible repairs.'],
    ['A vehicle recall is issued when:', ['Sales are slow', 'A safety defect is found', 'A model is popular', 'Prices rise'], 1, 'Recall repairs are typically free to owners.'],
    ['Electric vehicles generally need:', ['Less routine maintenance than gas cars', 'More oil changes', 'No tires', 'Daily service'], 0, 'EVs have fewer moving parts and no oil changes.'],
    ['Maintenance reminder emails and texts help shops by:', ['Ending warranties', 'Raising taxes', 'Lowering quality', 'Bringing customers back on schedule'], 3, 'Reminders drive repeat visits.'],
    ['Leasing a car usually means:', ['Owning it immediately', 'Lower monthly payments but returning the car at the end', 'No mileage limits', 'No payments'], 1, 'Leases often have mileage limits.'],
    ['Which helps an independent repair shop compete with dealers?', ['Lower labor rates and personal service', 'Higher prices only', 'Ignoring reviews', 'Fewer services'], 0, 'Independents often win on price and relationships.'],
    ['A customer says, "Your price is higher than the shop down the street." A good response is:', ['Ignore it', 'Insult the other shop', 'Explain the value: certified technicians, quality parts and warranty', 'Refuse service'], 2, 'Show what the price includes.'],
    ['Online reviews matter to auto shops because:', ['They are required by law', 'They set prices', 'They replace mechanics', 'Customers use them to judge trust before choosing'], 3, 'Trust is the main factor in choosing a shop.'],
    ['A dealership offering a free car wash with every service is using:', ['Price fixing', 'A value-added service', 'A recall', 'Leasing'], 1, 'Small extras improve satisfaction.'],
    ['OEM parts are:', ['Made by the vehicle\'s original manufacturer', 'Used parts', 'Illegal parts', 'Generic only'], 0, 'Aftermarket parts are made by other companies.'],
    ['Connected cars can help service marketing by:', ['Ending maintenance', 'Hiding problems', 'Alerting owners and shops when service is due', 'Raising taxes'], 2, 'Data enables timely reminders.'],
    ['Which is a fair way to present optional repairs?', ['Say everything is urgent', 'Separate safety-critical repairs from ones that can wait', 'Hide the cost', 'Do work without approval'], 1, 'Honest prioritizing builds trust.'],
    ['Doing repair work without the customer\'s approval is:', ['Unethical and often illegal', 'Normal', 'Required', 'A good upsell'], 0, 'Customers must authorize work and costs.'],
    ['Shop A had 1,100 customers last year and 660 came back. Its retention rate is:', ['40%', '167%', '66%', '60%'], 3, '660 ÷ 1,100 = 60%.'],
    ['Buying a car online appeals to customers who want:', ['Higher prices', 'Long dealership visits', 'Convenience and less pressure', 'No information'], 2, 'Online tools let buyers compare at home.']
  ],
  scenarios: [
    ['asm-trust', 'Is This Repair Really Needed?', 'Beginner', 'A service advisor at a car dealership.', 'Mrs. Coleman, 68, a retired teacher.',
      'Mrs. Coleman came in for an oil change. The technician found worn brake pads (a safety issue) and recommended a $180 cabin air filter and a $250 fluid flush that could wait. She feels pressured and suspects the dealer is trying to take advantage of her.',
      ['Build trust and respond to her concerns calmly.', 'Explain each recommendation in simple terms.', 'Separate safety repairs from optional ones.', 'Help her make an informed decision.'],
      [['Are you just trying to make money off me?', 'Acknowledge the worry, show the inspection report and worn parts, and let her decide.'], ['What happens if I don\'t fix the brakes?', 'Explain the safety risk and possible damage to other parts.'], ['Do I really need the other items now?', 'Be honest: they can wait. Note them for a future visit.'], ['Can I get it cheaper elsewhere?', 'She can, but explain the value of certified technicians and warranty.'], ['Can you give me a written estimate?', 'Yes, always provide written estimates before work.']],
      'I came in for an oil change, and now you are telling me I need over five hundred dollars of work. Honestly, I feel like you are taking advantage of me.'],
    ['asm-retention', 'Where Did Our Service Customers Go?', 'Intermediate', 'The service marketing manager at a car dealership.', 'Mr. Webb, 57, the dealership general manager.',
      'Only 35% of people who buy cars at the dealership come back for service after the first year. Customers say the service department is expensive, hard to book and slow. Independent shops nearby advertise lower prices.',
      ['Explain why service retention matters to the dealership.', 'Identify reasons customers leave.', 'Recommend a retention plan with promotions and service improvements.', 'Explain how to measure success.'],
      [['Why should I care about service if we already sold the car?', 'Service brings steady profit and makes the next car sale more likely.'], ['Can we compete on price?', 'Offer competitive prices on common services and maintenance packages.'], ['How do we make booking easier?', 'Online scheduling, text updates and loaner or shuttle options.'], ['What promotions would bring people back?', 'Prepaid maintenance plans, reminders and loyalty rewards.'], ['How will we know it worked?', 'Track retention rate, repeat visits and satisfaction scores.']],
      'We sell plenty of cars, but most buyers never come back for service. The shops down the street are eating our lunch. What is your plan?'],
    ['asm-ev', 'Getting Ready for Electric', 'Advanced', 'A marketing consultant for an independent repair shop.', 'Mr. Delaney, 62, owner of a 30-year-old repair shop.',
      'Electric vehicle sales in his area are rising. EVs need fewer oil changes and engine repairs, which are 40% of his revenue. He is unsure whether to invest $60,000 in EV equipment and training or focus on gas vehicles until he retires in 8 years.',
      ['Explain how EVs change the auto service market.', 'Identify new service opportunities.', 'Weigh the costs and benefits of investing now.', 'Recommend a marketing plan for his decision.'],
      [['Will EVs really hurt my business?', 'Yes, over time. Oil and engine work shrink, but tires, brakes and suspension remain.'], ['What services do EVs still need?', 'Tires, brakes, alignment, cabin filters, suspension and some battery and cooling work.'], ['Is $60,000 worth it if I retire in 8 years?', 'Compare expected new revenue to cost; a stronger business may also sell for more.'], ['How would I market EV service?', 'Certifications, local online ads and partnerships with EV owner groups.'], ['Could I start smaller?', 'Train one technician and add equipment as demand grows.']],
      'More and more of my customers are buying electric cars. I have been fixing engines for thirty years. Do I need to change, or can I ride it out until I retire?']
  ]
});

PFL_SERIES({
  id: 'bsm', code: 'BSM', name: 'Business Services Marketing', base: 'pmk', cluster: 'Marketing',
  topic: 'bizsvc', topicName: 'Marketing to Businesses', look: 'income',
  guide: {
    icon: '💼',
    intro: 'Marketing services that businesses buy from other businesses, like IT support, cleaning, consulting and software.',
    sections: [
      ['B2B buying', '<p>Business buyers make decisions in groups (a <strong>buying center</strong>), compare proposals carefully and focus on value, reliability and return on investment. Sales cycles are longer and relationships matter.</p>'],
      ['Selling services', '<p>Because services are intangible, providers use case studies, testimonials, free trials and clear contracts to reduce the buyer\'s risk. A <strong>service level agreement (SLA)</strong> spells out what the client can expect.</p>'],
      ['Pricing models', '<p>Common models include hourly rates, project fees, monthly <strong>retainers</strong> and <strong>subscriptions</strong>, like software sold as a service (SaaS). Subscriptions create steady, predictable revenue.</p>'],
      ['Keeping clients', '<p>Losing clients (<strong>churn</strong>) is costly. Regular check-ins, reporting results and an account manager who knows the client help retain business.</p>']
    ],
    vocab: [['B2B', 'Business-to-business: selling to other businesses.'], ['Service level agreement', 'A contract stating the service quality and response times a client will receive.'], ['Retainer', 'A regular fee paid to keep a service provider available.'], ['Churn rate', 'The percentage of clients who stop doing business in a period.']],
    formulas: [['Churn rate', 'Clients lost ÷ Clients at start × 100', '6 ÷ 120 × 100 = 5%']],
    notes: ['B2B judges want to hear return on investment: how the service saves them money or time.'],
    cheat: ['B2B: group decisions, longer sales cycles, ROI focus', 'Reduce risk with case studies, trials and SLAs', 'Hourly, project, retainer, subscription pricing', 'Churn = clients lost ÷ clients at start']
  },
  flashcards: [
    ['B2B marketing', 'Marketing products or services to other businesses.'],
    ['Buying center', 'The group of people in a company involved in a purchase decision.'],
    ['Service level agreement (SLA)', 'A contract defining service standards like response times.'],
    ['Retainer', 'A recurring fee that keeps a provider\'s services available.'],
    ['Churn rate', 'The share of clients lost in a period.'],
    ['Case study', 'A story showing how a provider solved a real client\'s problem, used to win new clients.']
  ],
  questions: [
    ['B2B marketing means selling to:', ['Individual consumers', 'Students', 'Only the government', 'Other businesses'], 3, 'Business-to-business.'],
    ['Compared with consumer purchases, B2B purchases usually:', ['Are decided by one person instantly', 'Involve several people and longer decisions', 'Are cheaper', 'Never use contracts'], 1, 'Buying centers review options carefully.'],
    ['A service level agreement defines:', ['Employee birthdays', 'The company logo', 'The service quality and response times promised', 'Office hours only'], 2, 'SLAs set clear expectations.'],
    ['A monthly fee that keeps a marketing agency available is a:', ['Retainer', 'Commission', 'Royalty', 'Dividend'], 0, 'Retainers create steady revenue.'],
    ['A company had 120 clients and lost 6 this year. The churn rate is:', ['5%', '6%', '20%', '50%'], 0, '6 ÷ 120 = 5%.'],
    ['Case studies help sell business services by:', ['Lowering quality', 'Hiding prices', 'Avoiding contracts', 'Showing proof of results for real clients'], 3, 'Proof reduces the buyer\'s risk.'],
    ['SaaS stands for:', ['Simple accounting software', 'Sales and a service', 'Software as a service', 'Service after sale'], 2, 'Software is sold by subscription instead of purchased once.'],
    ['Subscription pricing benefits the provider mainly by:', ['Removing all costs', 'Creating predictable recurring revenue', 'Ending customer service', 'Raising churn'], 1, 'Steady income helps planning.'],
    ['Business buyers care most about:', ['Flashy colors only', 'Value, reliability and return on investment', 'The salesperson\'s age', 'Free snacks'], 1, 'Purchases must make business sense.'],
    ['A free trial helps sell a service because it:', ['Lets buyers experience the value with less risk', 'Costs nothing ever', 'Is required by law', 'Ends the relationship'], 0, 'Trials make intangible services feel real.'],
    ['An account manager\'s main job is to:', ['File taxes', 'Fix computers', 'Clean offices', 'Keep and grow relationships with existing clients'], 3, 'Retention and upselling are key.'],
    ['A request for proposal (RFP) is:', ['A job application', 'A tax form', 'A document a business sends asking providers to bid', 'A press release'], 2, 'Providers respond with proposals and pricing.'],
    ['Which is the best way to find B2B clients?', ['Random flyers at a mall', 'TV cartoons', 'Networking, LinkedIn, referrals and industry events', 'Billboards for teens'], 2, 'B2B relies on targeted relationships.'],
    ['A cleaning company shows a client a report of tasks completed each month. This mainly:', ['Proves value and builds trust', 'Raises costs only', 'Ends contracts', 'Lowers quality'], 0, 'Reporting makes intangible work visible.'],
    ['Referrals are powerful in business services because:', ['They replace contracts', 'They cost the most', 'They are random', 'Buyers trust recommendations from peers'], 3, 'Word of mouth lowers perceived risk.'],
    ['Charging a fixed price for a whole website redesign is:', ['Hourly pricing', 'Project-based pricing', 'A retainer', 'A royalty'], 1, 'The client knows the total cost up front.'],
    ['Why might a business outsource IT support?', ['To avoid all costs', 'To make IT worse', 'Because it is required', 'To get expert help without hiring a full-time staff'], 3, 'Outsourcing can save money and add expertise.'],
    ['A key reason B2B clients leave is:', ['Great service', 'Too many results', 'Poor communication and unmet expectations', 'Clear contracts'], 2, 'Regular check-ins prevent surprises.'],
    ['Thought leadership content, like expert blog posts, helps a service firm:', ['Lower taxes', 'Build credibility with potential clients', 'Hire faster', 'Hide prices'], 1, 'Showing expertise attracts buyers.'],
    ['A contract renewal is a good time to:', ['Review results and discuss added services', 'Ignore the client', 'Raise prices without explanation', 'Cancel service'], 0, 'Show value and look for growth.']
  ],
  scenarios: [
    ['bsm-proposal', 'Winning the Contract', 'Intermediate', 'A sales manager for a commercial cleaning company.', 'Ms. Grant, 52, facilities director at a medical office building.',
      'Ms. Grant\'s current cleaning company misses tasks and is slow to respond to problems. She is comparing three bids. Yours is 10% higher than the cheapest. She needs reliable, health-code-level cleaning and fast response.',
      ['Identify the client\'s needs and buying concerns.', 'Explain the value of your service beyond price.', 'Explain how a service level agreement protects her.', 'Close with a clear proposal and next steps.'],
      [['Why should I pay 10% more?', 'Show what the price includes: trained staff, medical-grade cleaning, inspections and response times.'], ['How do I know you\'ll be better than my current company?', 'Offer references, case studies and a trial period.'], ['What happens if you miss something?', 'The SLA sets response times and remedies like credits.'], ['How will I know the work is done?', 'Checklists and monthly reports.'], ['What contract length do you need?', 'Offer a reasonable term with an exit clause if standards aren\'t met.']],
      'My current cleaning company keeps missing things, and in a medical building that is a big deal. I have three bids, and yours isn\'t the cheapest. Why should I choose you?'],
    ['bsm-churn', 'Losing Software Clients', 'Advanced', 'The customer success manager at a scheduling software company.', 'Mr. Fry, 47, the company\'s CEO.',
      'The company sells scheduling software to salons for $99 a month. Monthly churn rose from 2% to 6%. Exit surveys say the software is hard to set up and support is slow. Marketing keeps spending to replace lost clients.',
      ['Explain churn and why it matters for a subscription business.', 'Identify the causes from the exit surveys.', 'Recommend onboarding and support improvements.', 'Explain how to measure retention.'],
      [['How bad is 6% churn?', 'Losing 6% a month means losing about half of all clients within a year (0.94 to the 12th power is about 0.48) unless they are replaced.'], ['Isn\'t it easier to just find new clients?', 'New clients cost more to win than keeping current ones.'], ['How do we fix setup problems?', 'Guided onboarding, setup calls, videos and a checklist.'], ['How do we improve support?', 'Faster response targets, live chat and a help center.'], ['How do we know it\'s working?', 'Track monthly churn, support response time and client satisfaction.']],
      'We keep signing up new salons, but just as many are canceling. Marketing says we need a bigger ad budget. What do you think?'],
    ['bsm-network', 'The New Consultant', 'Beginner', 'A business mentor.', 'Ms. Ortega, 44, who just started an HR consulting business.',
      'Ms. Ortega left a corporate HR job to consult for small businesses. She has a website but no clients after two months. She has been running social media ads aimed at the general public.',
      ['Explain how B2B marketing differs from consumer marketing.', 'Identify her target market.', 'Recommend ways to find and win clients.', 'Explain how to price her services.'],
      [['Why aren\'t my ads working?', 'They target the general public instead of small business owners who buy HR help.'], ['Who should I target?', 'Small businesses without an HR department, in specific industries.'], ['How do I find them?', 'Networking events, chamber of commerce, LinkedIn and referrals from accountants and lawyers.'], ['How should I price?', 'Project fees for specific needs and monthly retainers for ongoing support.'], ['How do I prove I\'m good?', 'Case studies from past work, a free consultation and testimonials.']],
      'I started my HR consulting business two months ago and I have zero clients. My ads get likes but no calls. What am I doing wrong?']
  ]
});

PFL_SERIES({
  id: 'fms', code: 'FMS', name: 'Food Marketing', base: 'pmk', cluster: 'Marketing',
  topic: 'grocery', topicName: 'Grocery & Food Retail', look: 'saving',
  guide: {
    icon: '🛒',
    intro: 'How food gets from farms and factories to grocery shelves, and how stores win shoppers in a low-margin business.',
    sections: [
      ['The food industry', '<p>Food moves from <strong>producers</strong> (farms, manufacturers) through <strong>wholesalers and distributors</strong> to <strong>retailers</strong> like supermarkets, warehouse clubs, convenience stores and online grocers. Grocery profit margins are thin, often just a few percent.</p>'],
      ['Store layout', '<p>Fresh departments (produce, dairy, meat, bakery) are often on the outside walls, so shoppers pass many products. Eye-level shelves and <strong>end caps</strong> (displays at aisle ends) sell the most.</p>'],
      ['Perishables and shrink', '<p>Perishable foods spoil, so stores rotate stock (FIFO), order carefully and mark down items near their date. <strong>Shrink</strong> from spoilage, damage and theft directly cuts profit.</p>'],
      ['Brands and trends', '<p>Stores sell national brands and their own <strong>private label</strong> brands, which usually earn higher margins. Trends include online ordering, healthy and plant-based foods, local sourcing and convenience meals.</p>']
    ],
    vocab: [['End cap', 'A display at the end of an aisle.'], ['Slotting fee', 'A fee a manufacturer pays a retailer to place a new product on shelves.'], ['Private label', 'A product sold under the store\'s own brand.'], ['Shrink', 'Inventory lost to spoilage, damage, theft or errors.']],
    formulas: [['Gross margin', '(Sales − Cost of goods) ÷ Sales × 100', '($2.50 − $1.80) ÷ $2.50 × 100 = 28%']],
    notes: ['Grocery margins are thin, so small improvements in shrink or basket size matter a lot.'],
    cheat: ['Producer → distributor → retailer', 'Fresh around the edges; eye level and end caps sell most', 'FIFO and markdowns reduce perishable shrink', 'Private labels earn higher margins']
  },
  flashcards: [
    ['End cap', 'A display at the end of an aisle, one of the highest-selling spots.'],
    ['Slotting fee', 'Money manufacturers pay retailers to get shelf space for new products.'],
    ['Private label', 'A store-brand product, usually cheaper for shoppers and more profitable for the store.'],
    ['Shrink', 'Lost inventory from spoilage, theft, damage or errors.'],
    ['Perishables', 'Foods that spoil quickly, like produce, dairy and meat.'],
    ['Basket size', 'The average amount a shopper spends per trip.']
  ],
  questions: [
    ['Grocery stores typically have profit margins that are:', ['Very high', 'Thin, often a few percent', 'Over 50%', 'Zero always'], 1, 'High volume makes up for low margins.'],
    ['Why are milk and eggs often at the back of the store?', ['Refrigerators must be there', 'They are heavy', 'It is required by law', 'Shoppers pass many other products on the way'], 3, 'Layout encourages more purchases.'],
    ['An end cap is:', ['A price tag', 'A shopping cart', 'A display at the end of an aisle', 'A type of coupon'], 2, 'End caps get lots of attention.'],
    ['A manufacturer pays a grocery chain to place a new snack on shelves. This is a:', ['Slotting fee', 'Royalty', 'Tariff', 'Dividend'], 0, 'Shelf space is valuable.'],
    ['Store brands (private labels) usually give the store:', ['Lower margins', 'No profit', 'Higher margins', 'More slotting fees'], 2, 'The store skips the national brand markup.'],
    ['Produce thrown out because it spoiled is part of:', ['Slotting', 'Markup', 'Revenue', 'Shrink'], 3, 'Shrink reduces profit.'],
    ['FIFO in a grocery store means:', ['Sell newest first', 'Sell older stock before newer stock', 'Free items for owners', 'Price everything the same'], 1, 'It reduces spoilage.'],
    ['An item costs the store $1.80 and sells for $2.50. The gross margin is:', ['28%', '39%', '72%', '18%'], 0, '$0.70 ÷ $2.50 = 28%.'],
    ['Products at eye level usually:', ['Sell worst', 'Sell best', 'Are free', 'Are expired'], 1, 'Shoppers notice them first.'],
    ['A warehouse club differs from a supermarket mainly by:', ['Selling bulk sizes, often with a membership fee', 'Having no food', 'Charging higher prices', 'Only selling online'], 0, 'Bulk buying lowers unit prices.'],
    ['Weekly grocery circulars and app deals are used to:', ['Train staff', 'Raise prices', 'Reduce traffic', 'Drive store visits with featured prices'], 3, 'Featured deals bring shoppers in.'],
    ['A loss leader in a grocery store might be:', ['Store cleaning', 'Expensive caviar', 'Turkeys priced very low before Thanksgiving', 'Parking fees'], 2, 'Shoppers buy other items too.'],
    ['Online grocery pickup appeals mainly to shoppers who value:', ['Fewer choices', 'Browsing aisles slowly', 'Higher prices', 'Convenience and saving time'], 3, 'Busy families like quick pickup.'],
    ['Food distributors mainly:', ['Cook meals', 'Grow crops', 'Move products from producers to retailers and restaurants', 'Set taxes'], 2, 'They handle storage and delivery.'],
    ['Marking down bread near its sell-by date helps reduce:', ['Shrink', 'Sales', 'Traffic', 'Taxes'], 0, 'Selling at a discount beats throwing it away.'],
    ['Sampling a new cheese in-store mainly helps:', ['Raise taxes', 'Shoppers try it and buy', 'Lower quality', 'Increase shrink only'], 1, 'Trying lowers the risk of buying something new.'],
    ['A "buy local" display highlights:', ['Store employees', 'Imported goods only', 'Expired food', 'Products from nearby farms and makers'], 3, 'Many shoppers like supporting local producers.'],
    ['Nutrition labels are required to:', ['List employees', 'Show the store\'s profit', 'Inform consumers about ingredients and nutrients', 'Show slotting fees'], 2, 'Labels help shoppers make choices.'],
    ['Basket size means:', ['The average amount spent per shopping trip', 'Cart dimensions', 'Number of aisles', 'Store size'], 0, 'Raising basket size grows sales.'],
    ['A meal kit display near the meat counter is an example of:', ['Price fixing', 'Cross-merchandising related products', 'Shrink', 'Slotting'], 1, 'Placing related items together boosts add-on sales.']
  ],
  scenarios: [
    ['fms-shrink', 'Throwing Away Profit', 'Intermediate', 'A grocery store produce manager.', 'Mr. Torres, 56, the store director.',
      'The produce department throws away $3,500 of spoiled produce a week, about 9% of produce sales. Orders are placed by habit, older stock is often hidden behind fresh deliveries, and there are no markdowns for ripe items.',
      ['Explain shrink and its effect on a thin-margin business.', 'Identify causes of the produce waste.', 'Recommend ordering, rotation and markdown changes.', 'Explain how to track improvement.'],
      [['Is $3,500 a week really that big a deal?', 'That is about $182,000 a year, and with thin margins it wipes out a lot of profit.'], ['How do we order better?', 'Use sales data by day and season, and order more often in smaller amounts.'], ['What is the fix for rotation?', 'FIFO: move older product to the front when stocking.'], ['Won\'t markdowns cut into profit?', 'Selling at a discount recovers some cost instead of none.'], ['Could we donate food instead?', 'Yes, donating safe food helps the community and may offer tax benefits.']],
      'Our produce shrink numbers are terrible. We are throwing away thousands of dollars a week. What do you recommend?'],
    ['fms-launch', 'Getting on the Shelf', 'Advanced', 'A sales representative for a small hot sauce company.', 'Ms. Hale, 51, a regional grocery chain buyer.',
      'Your company wants its hot sauce in the chain\'s 40 stores. Ms. Hale has limited shelf space, expects a slotting fee and wants proof that the product will sell. Your company has strong sales at farmers markets and online, with a 4.8-star rating.',
      ['Explain why the product will sell and who will buy it.', 'Explain how you will support sales in stores.', 'Respond to concerns about slotting fees and shelf space.', 'Propose a plan to start the partnership.'],
      [['Why should I give you shelf space?', 'Show sales data, reviews and the growing hot sauce trend.'], ['Can you pay the slotting fee?', 'Negotiate: offer a smaller test in a few stores or promotional support instead.'], ['How will you help it sell?', 'In-store demos, social media pushing shoppers to the stores, and promotions.'], ['What if it doesn\'t sell?', 'Agree on a test period with clear sales goals.'], ['Can you deliver to 40 stores?', 'Explain production capacity and distributor plans.']],
      'I get pitched new sauces every week and my shelves are full. Why should your hot sauce get a spot in my stores?'],
    ['fms-online', 'The Online Grocery Push', 'Beginner', 'A marketing coordinator for a local grocery chain.', 'Mrs. Fletcher, 64, the chain\'s owner.',
      'The chain has 5 stores and no online ordering. Big competitors offer pickup and delivery, and the chain\'s younger customers are shopping elsewhere. Mrs. Fletcher worries online orders will be expensive and that shoppers will buy fewer impulse items.',
      ['Explain why online grocery shopping matters to customers.', 'Compare pickup and delivery options.', 'Explain how to protect sales and costs.', 'Recommend a launch and promotion plan.'],
      [['Will people really buy groceries online?', 'Many busy families and young shoppers do, and they are leaving for competitors.'], ['Isn\'t delivery expensive?', 'Start with curbside pickup, which costs less, and add delivery later or through a partner.'], ['Won\'t we lose impulse sales?', 'Use suggested items and deals in the app.'], ['How should we promote it?', 'Free first pickup, in-store signs, email and social media.'], ['How do we measure success?', 'Online orders, basket size and returning customers.']],
      'All the big stores have online ordering now, and my younger customers are leaving. But I think it will cost a fortune. Do we really need it?']
  ]
});

PFL_SERIES({
  id: 'mcs', code: 'MCS', name: 'Marketing Communications', base: 'pmk', cluster: 'Marketing',
  topic: 'mcomm', topicName: 'Campaigns & Media', look: 'budgeting',
  guide: {
    icon: '📢',
    intro: 'Planning campaigns that deliver one clear message across every channel, and measuring whether they work.',
    sections: [
      ['Integrated marketing communications', '<p><strong>IMC</strong> means every message, from ads to social posts to packaging, shares the same voice and goal. Consistency builds recognition and trust.</p>'],
      ['Planning a campaign', '<p>A <strong>creative brief</strong> sets the objective, target audience, key message, tone, channels, budget and deadlines. Media planners choose channels and timing to reach the audience efficiently.</p>'],
      ['Paid, owned and earned media', '<ul><li><strong>Paid:</strong> ads you buy.</li><li><strong>Owned:</strong> channels you control, like your website, email list and social accounts.</li><li><strong>Earned:</strong> free coverage, reviews and shares.</li></ul>'],
      ['Measuring results', '<p>Key metrics include reach, impressions, <strong>click-through rate</strong>, conversion rate, cost per thousand impressions (<strong>CPM</strong>) and return on ad spend.</p>']
    ],
    vocab: [['IMC', 'Integrated marketing communications: one consistent message across all channels.'], ['Creative brief', 'A document that guides a campaign\'s message, audience and goals.'], ['CPM', 'Cost per thousand impressions.'], ['Click-through rate', 'Clicks ÷ impressions.']],
    formulas: [['CPM', 'Ad cost ÷ Impressions × 1,000', '$600 ÷ 120,000 × 1,000 = $5'], ['Click-through rate', 'Clicks ÷ Impressions × 100', '900 ÷ 60,000 × 100 = 1.5%'], ['Conversion rate', 'Purchases ÷ Clicks × 100', '45 ÷ 900 × 100 = 5%']],
    notes: ['Always tie the campaign to a measurable goal and say how you will track it.'],
    cheat: ['IMC = one voice everywhere', 'Brief: objective, audience, message, tone, channels, budget', 'Paid, owned, earned media', 'CPM = cost ÷ impressions × 1,000']
  },
  flashcards: [
    ['Integrated marketing communications', 'Coordinating all messages and channels so a brand speaks with one voice.'],
    ['Creative brief', 'A short document guiding a campaign: goal, audience, message, tone and channels.'],
    ['Paid, owned and earned media', 'Paid = ads bought; owned = your own channels; earned = free publicity and shares.'],
    ['CPM', 'Cost per thousand impressions: ad cost ÷ impressions × 1,000.'],
    ['Click-through rate', 'Clicks ÷ impressions. Shows how compelling an ad is.'],
    ['Brand voice', 'The consistent personality and tone a brand uses in its messages.']
  ],
  questions: [
    ['Integrated marketing communications means:', ['Every channel shares one consistent message', 'Each ad has a different style', 'Only using TV', 'Avoiding social media'], 0, 'Consistency builds recognition.'],
    ['A creative brief usually includes:', ['Tax returns', 'Employee pay', 'Objective, target audience and key message', 'Store hours'], 2, 'It guides everyone working on the campaign.'],
    ['A company\'s email newsletter is an example of:', ['Paid media', 'Shared costs', 'Earned media', 'Owned media'], 3, 'The company controls the channel.'],
    ['A news article praising a product is:', ['Paid media', 'Earned media', 'Owned media', 'A retainer'], 1, 'It was earned, not bought.'],
    ['An ad costs $600 and gets 120,000 impressions. The CPM is:', ['$0.50', '$50', '$5', '$200'], 2, '$600 ÷ 120,000 × 1,000 = $5.'],
    ['An ad gets 900 clicks from 60,000 impressions. The click-through rate is:', ['1.5%', '15%', '0.15%', '6.7%'], 0, '900 ÷ 60,000 = 1.5%.'],
    ['Of 900 clicks, 45 people buy. The conversion rate is:', ['0.5%', '45%', '20%', '5%'], 3, '45 ÷ 900 = 5%.'],
    ['Brand voice refers to:', ['The CEO\'s speaking voice', 'The consistent personality and tone in a brand\'s messages', 'Radio volume', 'A legal contract'], 1, 'A playful or serious voice should stay consistent.'],
    ['Retargeting ads are shown to people who:', ['Have never heard of you', 'Already visited your website', 'Work for you', 'Live overseas only'], 1, 'They remind interested shoppers to return.'],
    ['A/B testing in advertising means:', ['Grading ads A to F', 'Running only one ad', 'Comparing two versions to see which performs better', 'Testing employees'], 2, 'Data shows which message works.'],
    ['Impressions measure:', ['Website speed', 'How many people buy', 'Ad cost', 'How many times an ad is displayed'], 3, 'One person can create several impressions.'],
    ['A media plan decides:', ['Which channels, when, and how much to spend', 'Product ingredients', 'Employee schedules', 'Store layout'], 0, 'It maximizes reach within budget.'],
    ['A crisis communication plan helps a company:', ['Avoid the media forever', 'Hide problems', 'Raise prices', 'Respond quickly and honestly when something goes wrong'], 3, 'Fast, honest responses protect reputation.'],
    ['User-generated content is:', ['Ads made by the company', 'Content customers create about a brand', 'Legal documents', 'Price lists'], 1, 'It feels authentic to other shoppers.'],
    ['A call to action (CTA) tells the audience:', ['What to do next, like "Shop now"', 'The company history', 'Tax information', 'The CEO\'s name'], 0, 'CTAs turn interest into action.'],
    ['A campaign\'s objective should be:', ['Secret', 'Vague', 'Specific and measurable', 'Unlimited'], 2, 'SMART objectives make success clear.'],
    ['Which channel offers the most precise audience targeting?', ['Highway billboards', 'Digital and social media ads', 'Broadcast TV', 'Printed flyers'], 1, 'Digital ads target by age, interests and location.'],
    ['Return on ad spend (ROAS) compares:', ['Clicks to followers', 'Ad length to cost', 'Revenue from ads to the cost of ads', 'Staff to customers'], 2, 'It shows whether ads pay off.'],
    ['A press kit helps a company:', ['Give journalists key information and images', 'Do payroll', 'Count inventory', 'Fix equipment'], 0, 'It makes earning media coverage easier.'],
    ['Advertising claims must be:', ['Approved by competitors', 'As exaggerated as possible', 'Secret', 'Truthful and supported by evidence'], 3, 'The FTC prohibits deceptive advertising.']
  ],
  scenarios: [
    ['mcs-campaign', 'The Grand Reopening Campaign', 'Intermediate', 'A marketing communications manager at an agency.', 'Mr. Barker, 58, owner of a newly renovated bowling alley.',
      'Mr. Barker spent $400,000 renovating his bowling alley with new lanes, an arcade and a restaurant. He has a $15,000 marketing budget for the reopening in six weeks and wants to attract families, teens and corporate groups.',
      ['Write a clear campaign objective and key message.', 'Recommend a mix of paid, owned and earned media.', 'Tailor messages to each target segment.', 'Explain how to measure the campaign\'s success.'],
      [['What should the main message be?', 'One consistent theme, like "Bowling is back," adjusted for each audience.'], ['How should I split the $15,000?', 'Social ads, local influencers, a launch event, email and signage, with a plan for each.'], ['How do we get free publicity?', 'A grand opening event with local media and community leaders.'], ['How do we reach corporate groups?', 'Direct outreach, LinkedIn and team-building packages.'], ['How will I know it worked?', 'Track bookings, coupon codes, website visits and social engagement.']],
      'We just finished a huge renovation and we reopen in six weeks. I have fifteen thousand dollars for marketing. How do we make a splash?'],
    ['mcs-crisis', 'The Viral Complaint', 'Advanced', 'The communications director for a regional coffee chain.', 'Ms. Pruitt, 53, the chain\'s CEO.',
      'A customer\'s video of rude service at one store went viral with 2 million views. Comments are calling for a boycott. The company has not responded yet, and local news is asking for a statement.',
      ['Explain why a fast, honest response matters.', 'Recommend what the company should say and where.', 'Explain how to handle the employee and the customer.', 'Recommend steps to rebuild the brand\'s reputation.'],
      [['Should we just stay quiet until it blows over?', 'Silence looks like not caring. Respond quickly and sincerely.'], ['What should our statement say?', 'Apologize, explain what you are doing to fix it and how you will prevent it.'], ['Where should we respond?', 'On the platform where it went viral, plus your own channels and the news.'], ['What do we do about the employee?', 'Follow fair HR procedures privately; don\'t publicly blame.'], ['How do we rebuild trust?', 'Training, community outreach and showing real changes over time.']],
      'A video of one of our employees being rude to a customer has two million views and people are talking about a boycott. The news wants a statement. What do we do?'],
    ['mcs-metrics', 'Is Our Advertising Working?', 'Beginner', 'A digital marketing analyst.', 'Mr. Adler, 46, owner of an online pet supply store.',
      'Mr. Adler spent $5,000 on ads last month. Ad A got 200,000 impressions, 2,000 clicks and 40 sales. Ad B got 80,000 impressions, 1,600 clicks and 96 sales. He wants to know which ad worked better and what to do next.',
      ['Calculate click-through and conversion rates for both ads.', 'Explain what the metrics show.', 'Recommend how to adjust the budget.', 'Explain how to keep testing and improving.'],
      [['Ad A got more impressions. Isn\'t it better?', 'Not necessarily. Ad B had a 2% click-through rate and 6% conversion, versus 1% and 2% for Ad A.'], ['Which ad should get more money?', 'Shift budget toward Ad B, since it turns viewers into buyers.'], ['What is A/B testing?', 'Running two versions to see which performs better, then using the winner.'], ['What else should I track?', 'Cost per sale, return on ad spend and repeat customers.'], ['How often should I check results?', 'Weekly, adjusting budgets as data comes in.']],
      'I spent five thousand dollars on ads last month and I am not sure which one worked. One got way more views. Should I put all my money there?']
  ]
});

PFL_SERIES({
  id: 'rms', code: 'RMS', name: 'Retail Merchandising', base: 'pmk', cluster: 'Marketing',
  topic: 'retail', topicName: 'Retail Operations & Merchandising', look: 'investing',
  guide: {
    icon: '🏬',
    intro: 'Running a store\'s merchandise: buying, pricing, displaying, protecting and selling the right products at the right time.',
    sections: [
      ['Merchandise planning', '<p>Retailers plan what to buy using sales history and forecasts. <strong>Open-to-buy</strong> is the budget left for new purchases in a period. The goal: the right products, in the right amounts, at the right time and price.</p>'],
      ['Store layout and planograms', '<p>A <strong>planogram</strong> is a diagram showing exactly where each product goes on a shelf. Layouts guide traffic flow, and high-demand items are often placed to lead shoppers past other products.</p>'],
      ['Loss prevention', '<p><strong>Shrinkage</strong> comes from shoplifting, employee theft, damage and paperwork errors. Stores reduce it with cameras, tags, staff training, good customer service and regular inventory counts.</p>'],
      ['Omnichannel retail', '<p>Shoppers move between stores, websites and apps. Options like <strong>buy online, pick up in store (BOPIS)</strong> and in-store returns of online orders connect the channels.</p>']
    ],
    vocab: [['Open-to-buy', 'The amount of money left to spend on new merchandise in a period.'], ['Planogram', 'A diagram showing where products go on shelves.'], ['Shrinkage', 'Inventory lost to theft, damage or errors.'], ['BOPIS', 'Buy online, pick up in store.']],
    formulas: [['Stock turnover', 'Net sales ÷ Average inventory at retail', '$600,000 ÷ $150,000 = 4 times'], ['Shrinkage rate', 'Lost inventory value ÷ Sales × 100', '$12,000 ÷ $800,000 × 100 = 1.5%']],
    notes: ['Retail judges want ideas that raise sales per shopper or cut shrink. Use the numbers in the case.'],
    cheat: ['Right product, amount, time, price, place', 'Open-to-buy = remaining buying budget', 'Planograms control shelf placement', 'Shrink: theft, damage, errors']
  },
  flashcards: [
    ['Open-to-buy', 'The budget remaining to buy new merchandise in a period.'],
    ['Planogram', 'A visual plan showing exactly where each product goes on a shelf.'],
    ['Stock turnover', 'How many times inventory sells and is replaced in a period.'],
    ['Loss prevention', 'Efforts to reduce shrinkage from theft, damage and errors.'],
    ['BOPIS', 'Buy online, pick up in store: connects online and in-store shopping.'],
    ['Impulse purchase', 'An unplanned buy, often encouraged by displays near registers.']
  ],
  questions: [
    ['Open-to-buy is:', ['Store hours', 'The money left for buying new merchandise in a period', 'A sale event', 'An employee benefit'], 1, 'It keeps buyers within budget.'],
    ['A planogram shows:', ['Profit margins', 'Employee schedules', 'Sales taxes', 'Where each product goes on a shelf'], 3, 'It keeps displays consistent and effective.'],
    ['Net sales are $600,000 and average inventory at retail is $150,000. Stock turnover is:', ['6 times', '0.25 times', '4 times', '450 times'], 2, '$600,000 ÷ $150,000 = 4.'],
    ['Losing $12,000 of inventory on $800,000 in sales is a shrinkage rate of:', ['1.5%', '15%', '0.15%', '6.7%'], 0, '$12,000 ÷ $800,000 = 1.5%.'],
    ['Which is a common cause of shrinkage?', ['Shoplifting', 'Higher sales', 'Good displays', 'Customer loyalty'], 0, 'Theft, damage and errors all cause shrink.'],
    ['Friendly greetings from staff can reduce shoplifting because:', ['They lower prices', 'Shoppers feel noticed', 'They are required', 'They slow sales'], 1, 'Attentive service deters theft.'],
    ['BOPIS stands for:', ['Best of products in stock', 'Buy one, pay in store', 'Buy online, pick up in store', 'Bulk order pricing in store'], 2, 'It blends online and in-store shopping.'],
    ['Candy and small items near the checkout encourage:', ['Layaway', 'Returns', 'Shrinkage', 'Impulse purchases'], 3, 'Shoppers grab them while waiting.'],
    ['A high stock turnover usually means:', ['Products are selling quickly', 'Products are not selling', 'The store is closed', 'Prices are too high'], 0, 'Fast turnover means fresh stock and less money tied up.'],
    ['A retailer\'s buyer is responsible for:', ['Running payroll', 'Cleaning the store', 'Choosing and purchasing merchandise to sell', 'Fixing computers'], 2, 'Buyers decide what the store carries.'],
    ['Seasonal merchandise like swimsuits should arrive:', ['After it ends', 'Before the season starts', 'Only in winter', 'Never'], 1, 'Shoppers buy ahead of the season.'],
    ['Which layout guides shoppers along one main path past all departments?', ['No layout', 'Random layout', 'Warehouse only', 'Racetrack (loop) layout'], 3, 'Loop layouts maximize exposure to products.'],
    ['Cycle counts mean:', ['Counting sales only', 'Counting bikes', 'Counting customers', 'Counting part of inventory regularly instead of all at once'], 3, 'Frequent partial counts keep records accurate.'],
    ['A store offers in-store returns for online orders mainly to:', ['Lose money', 'Make shopping easier and bring people into stores', 'Avoid customers', 'Raise shrink'], 1, 'Returners often buy something else.'],
    ['Cross-merchandising means:', ['Raising prices', 'Selling to competitors', 'Displaying related products together', 'Moving stores'], 2, 'Chips near salsa boosts both.'],
    ['Point-of-sale (POS) data helps retailers:', ['See what sells, when and where', 'Avoid all customers', 'Hide prices', 'Train pets'], 0, 'Sales data guides buying and staffing.'],
    ['A retailer marks down slow-moving items mainly to:', ['Free cash and space for better sellers', 'Increase inventory', 'Raise profits on those items', 'Punish customers'], 0, 'Clearing stock keeps assortments fresh.'],
    ['Visual merchandising standards help chain stores:', ['Lower quality', 'Raise taxes', 'Hire faster', 'Look consistent across locations'], 3, 'Consistency strengthens the brand.'],
    ['Which helps reduce employee theft?', ['Ignoring inventory', 'Clear policies, controls and audits', 'No cameras', 'No cash procedures'], 1, 'Accountability discourages theft.'],
    ['A store\'s average transaction value rises when:', ['Prices drop', 'Fewer items are bought', 'Shoppers buy more or higher-priced items per visit', 'Stores close early'], 2, 'Suggestive selling and bundles help.']
  ],
  scenarios: [
    ['rms-shrink', 'The Shrink Problem', 'Intermediate', 'A loss prevention manager for a retail chain.', 'Ms. Dixon, 50, a store manager.',
      'Ms. Dixon\'s store has a 3% shrinkage rate on $2 million in sales, while the company average is 1.4%. Expensive headphones and cosmetics go missing most. The store has cameras but no one watches them, and staff rarely greet customers.',
      ['Calculate the cost of the store\'s shrinkage.', 'Identify likely causes.', 'Recommend loss prevention steps that don\'t hurt the shopping experience.', 'Explain how to track progress.'],
      [['How much is this costing us?', '3% of $2 million is $60,000; at the company average it would be $28,000.'], ['Should we lock everything up?', 'Lock only the highest-risk items, and use display models for electronics.'], ['How does greeting customers help?', 'Shoppers who feel noticed are less likely to steal, and service improves.'], ['What about employee theft?', 'Clear policies, controls on returns and voids, and regular audits.'], ['How will we know it\'s working?', 'Track shrink by category with regular cycle counts.']],
      'Corporate is all over me about shrinkage. We are losing way more than other stores. What should we do?'],
    ['rms-layout', 'Reworking the Store Layout', 'Beginner', 'A retail merchandising consultant.', 'Mr. Pearson, 59, owner of a hardware store.',
      'Mr. Pearson\'s hardware store has crowded aisles, no clear signs and popular items scattered around. Customers often ask employees where things are, and many leave without finding what they need. Sales per customer have been flat.',
      ['Explain how store layout affects sales.', 'Recommend layout, signage and display changes.', 'Explain how to use cross-merchandising.', 'Explain how to measure results.'],
      [['Does layout really change sales?', 'Yes. Shoppers who can find things easily buy more and come back.'], ['Where should popular items go?', 'Place them so shoppers walk past related products on the way.'], ['How do I help customers find things?', 'Clear aisle signs, department labels and maps.'], ['What is cross-merchandising?', 'Putting related items together, like paint, brushes and tape.'], ['How will I know it helped?', 'Track average sale, items per transaction and customer questions.']],
      'Customers keep asking my staff where things are, and some walk out with nothing. My store has been this way for twenty years. What should I change?'],
    ['rms-omni', 'Connecting Store and Online', 'Advanced', 'An omnichannel manager for a home goods retailer.', 'Mrs. Hsu, 57, the company president.',
      'The retailer\'s online sales grew 40% while store sales fell 8%. The website and stores have different prices and promotions, online orders can\'t be returned in stores, and store staff see online shoppers as competition.',
      ['Explain what omnichannel retail means.', 'Identify problems caused by separate channels.', 'Recommend ways to connect online and in-store shopping.', 'Explain how to measure omnichannel success.'],
      [['Are online sales hurting our stores?', 'They can help stores when connected, like BOPIS and in-store returns bringing people in.'], ['Should prices be the same online and in stores?', 'Consistent pricing builds trust and avoids confusion.'], ['How do we get store staff on board?', 'Give them credit for online sales tied to their store.'], ['What is BOPIS and why does it matter?', 'Buy online, pick up in store: it saves shipping and brings shoppers into stores.'], ['How do we measure success?', 'Total customer spending across channels, pickup orders and repeat customers.']],
      'Online sales are booming but our stores are struggling, and the two teams act like rivals. How do we fix this?']
  ]
});

PFL_SERIES({
  id: 'sem', code: 'SEM', name: 'Sports & Entertainment Marketing', base: 'pmk', cluster: 'Marketing',
  topic: 'sports', topicName: 'Sports & Entertainment', look: 'insurance',
  guide: {
    icon: '🏟️',
    intro: 'Marketing teams, events, concerts and venues: sponsorships, ticketing, licensing and building passionate fans.',
    sections: [
      ['Revenue sources', '<p>Sports and entertainment organizations earn money from <strong>tickets</strong>, <strong>media rights</strong>, <strong>sponsorships</strong>, <strong>licensed merchandise</strong>, concessions and premium seating like suites.</p>'],
      ['Sponsorship', '<p>Companies pay to connect their brand with a team, event or venue. <strong>Naming rights</strong> put a sponsor\'s name on a stadium or event. Good sponsorships fit the brand and reach its target market, and sponsors measure their return.</p>'],
      ['Ticketing and pricing', '<p><strong>Dynamic pricing</strong> changes ticket prices based on demand, such as opponent, day and weather. Season tickets create loyal, predictable revenue; group sales and promotions fill seats for low-demand games.</p>'],
      ['Fan engagement', '<p>Fans are emotionally attached to teams and artists. Social media, behind-the-scenes content, in-game experiences and loyalty programs build engagement even when a team is losing.</p>']
    ],
    vocab: [['Sponsorship', 'Paying to associate a brand with a team, event or venue.'], ['Naming rights', 'The right to name a venue or event, usually bought by a sponsor.'], ['Licensing', 'Allowing another company to use a team\'s logo on products for a fee or royalty.'], ['Fan engagement', 'How involved and connected fans feel with a team or entertainer.']],
    formulas: [['Attendance rate', 'Tickets sold ÷ Seating capacity × 100', '13,500 ÷ 18,000 × 100 = 75%']],
    notes: ['Sponsors want measurable results: reach, fan engagement and sales. Show how they will get them.'],
    cheat: ['Revenue: tickets, media, sponsors, merchandise, concessions', 'Sponsorships must fit the brand and target market', 'Dynamic pricing fills seats and raises revenue', 'Engaged fans stay loyal through losing seasons']
  },
  flashcards: [
    ['Sponsorship', 'A company pays to link its brand to a team, event or venue.'],
    ['Naming rights', 'A sponsor pays to put its name on a stadium, arena or event.'],
    ['Licensed merchandise', 'Products using a team or artist\'s logo, made under a licensing agreement.'],
    ['Media rights', 'Fees paid by broadcasters and streaming services to show games or events.'],
    ['Dynamic ticket pricing', 'Changing ticket prices based on demand.'],
    ['Fan engagement', 'Building fans\' emotional connection through content, events and experiences.']
  ],
  questions: [
    ['A bank pays to have its name on a stadium. This is:', ['Licensing', 'Dynamic pricing', 'Media rights', 'Naming rights'], 3, 'Naming rights are a major sponsorship.'],
    ['A company pays a team to use its logo on T-shirts. This is:', ['A ticket sale', 'A media right', 'A licensing agreement', 'Ambush marketing'], 2, 'The team earns fees or royalties.'],
    ['Fees paid by TV networks and streaming services to show games are:', ['Concessions', 'Media rights', 'Naming rights', 'Season tickets'], 1, 'Media rights are a huge revenue source.'],
    ['An arena with 18,000 seats sells 13,500 tickets. The attendance rate is:', ['75%', '25%', '133%', '13.5%'], 0, '13,500 ÷ 18,000 = 75%.'],
    ['Ticket prices that rise for a rivalry game and fall for a weekday game use:', ['Cost-plus pricing', 'Price fixing', 'Dynamic pricing', 'Bundling only'], 2, 'Prices follow demand.'],
    ['Ambush marketing is when a company:', ['Buys media rights', 'Pays for naming rights', 'Sells tickets', 'Connects itself to an event without paying to sponsor it'], 3, 'It is controversial and sometimes restricted.'],
    ['Season ticket holders are valuable because they:', ['Provide loyal, predictable revenue', 'Never attend', 'Pay the least', 'Cause shrink'], 0, 'They also often buy concessions and merchandise.'],
    ['A good sponsorship fit means:', ['The sponsor is the biggest company', 'The event\'s audience matches the sponsor\'s target market', 'It is the cheapest option', 'There are no fans'], 1, 'Fit makes the sponsorship effective.'],
    ['Which is an example of fan engagement?', ['Cancelling events', 'Raising parking prices', 'Locking gates early', 'Behind-the-scenes player videos on social media'], 3, 'Content builds connection.'],
    ['Group sales packages are often used to:', ['Reduce attendance', 'Raise prices for sold-out games', 'Fill seats for lower-demand events', 'Avoid families'], 2, 'Discounts for groups bring in crowds.'],
    ['Premium seating, like luxury suites, mainly targets:', ['Corporate clients and high-income fans', 'Students on a budget', 'Players', 'Referees'], 0, 'Suites offer comfort, food and hospitality.'],
    ['Merchandise sales often rise when:', ['The team loses every game', 'A team wins or a star player joins', 'The season ends', 'Stores close'], 1, 'Excitement drives buying.'],
    ['A concert promoter mainly:', ['Writes songs', 'Plays the instruments', 'Builds stages only', 'Organizes and markets live events'], 3, 'Promoters handle booking, tickets and promotion.'],
    ['Sponsors measure return on their investment by tracking:', ['Players\' heights', 'Brand exposure, engagement and sales', 'Weather', 'Stadium age'], 1, 'Sponsorships must show results.'],
    ['Secondary ticket markets are where:', ['Players buy tickets', 'Teams first sell tickets', 'Fans resell tickets they already bought', 'Tickets are free'], 2, 'Resale prices also signal demand.'],
    ['An esports tournament sponsor most likely wants to reach:', ['Young, digital-savvy audiences', 'Only retirees', 'Farmers only', 'No one'], 0, 'Esports audiences skew young.'],
    ['A promotional giveaway, like a free bobblehead night, is used to:', ['Raise taxes', 'Lower attendance', 'Boost attendance at specific games', 'Train staff'], 2, 'Giveaways draw crowds.'],
    ['Why might a losing team still sell tickets?', ['Fans prefer losing', 'Strong fan loyalty and good game-day experiences', 'Tickets are illegal to refuse', 'There are no other events'], 1, 'Experience and loyalty matter beyond wins.'],
    ['Athlete endorsements help brands by:', ['Removing ads', 'Lowering quality', 'Ending sponsorships', 'Connecting products to admired personalities'], 3, 'Fans trust athletes they admire.'],
    ['Concessions include:', ['Food and drinks sold at events', 'Media rights', 'Player contracts', 'Naming rights'], 0, 'Concessions are an important revenue source.']
  ],
  scenarios: [
    ['sem-attendance', 'Empty Seats', 'Intermediate', 'The marketing director for a minor league baseball team.', 'Mr. Gaines, 62, the team owner.',
      'The team\'s 7,000-seat stadium averages 3,100 fans, a 44% attendance rate. The team lost more than it won last season. Tickets are the same price for every game, and the team has a small social media following.',
      ['Calculate attendance and explain why it matters.', 'Recommend pricing changes to fill seats.', 'Recommend promotions and fan engagement ideas.', 'Explain how to measure success.'],
      [['How do we fill seats with a losing team?', 'Sell the experience: family fun, promotions, food and entertainment, not just wins.'], ['Should we lower prices?', 'Use dynamic pricing: lower prices for slow nights, higher for big weekend games.'], ['What promotions work?', 'Giveaways, fireworks nights, kids run the bases, theme nights and group packages.'], ['How do we grow social media?', 'Behind-the-scenes content, player features, contests and fan photos.'], ['How do we know it worked?', 'Track attendance rate, per-fan spending and social growth.']],
      'Our stadium is less than half full most nights. We lost a lot last year, and people just don\'t come out. What can marketing do?'],
    ['sem-sponsor', 'Selling the Sponsorship', 'Advanced', 'A sponsorship sales manager for a music festival.', 'Ms. Adeyemi, 50, marketing vice president of a sports drink company.',
      'The 3-day festival draws 60,000 fans, mostly ages 18 to 30. You are offering a $150,000 sponsorship with stage naming rights, sampling booths and social media posts. Ms. Adeyemi wants to know how the sponsorship will reach her target market and show results.',
      ['Identify how the festival audience fits her brand.', 'Explain each part of the sponsorship package.', 'Explain how results will be measured.', 'Respond to concerns and close the deal.'],
      [['Why is this worth $150,000?', 'Show reach: 60,000 attendees plus social reach, matched to her target age group.'], ['How will you prove results?', 'Track samples given out, social engagement, coupon redemptions and surveys.'], ['What if attendance is lower than expected?', 'Offer performance guarantees or added value.'], ['How do we stand out from other sponsors?', 'Category exclusivity and interactive activations, like a hydration lounge.'], ['Can we customize the package?', 'Yes, adjust elements to fit her goals and budget.']],
      'We get lots of sponsorship pitches. Tell me exactly how your festival helps us reach young adults, and how I will know it was worth the money.'],
    ['sem-merch', 'The Merch Table', 'Beginner', 'A merchandise manager for a touring band.', 'Mr. Russo, 48, the band\'s manager.',
      'The band sells T-shirts at concerts, but sales are slow: about 1 shirt for every 20 fans. The table is in a dark corner, there are only two designs, and it only takes cash.',
      ['Explain why merchandise matters to revenue and fan loyalty.', 'Recommend product, display and placement changes.', 'Recommend ways to make buying easier.', 'Explain how to sell merchandise online.'],
      [['Why does merch matter so much?', 'It brings extra revenue and turns fans into walking advertisements.'], ['What should we sell?', 'More designs, tour-exclusive items, hats, posters and a range of prices.'], ['Where should the table be?', 'Near entrances and exits, well lit, with clear signs.'], ['Why does taking cards matter?', 'Many fans don\'t carry cash, so you lose sales.'], ['Can we sell online too?', 'Yes, an online store and pre-orders let fans buy before and after shows.']],
      'Our merch sales at shows are pretty weak. Most fans walk right past the table. How can we sell more?']
  ]
});
