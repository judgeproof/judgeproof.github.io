/* Extra content for the mkt group, added with PFL_PLUS (see plus-helper.js). All content is original.
   Covers the Marketing cluster instructional areas the base pack was missing (channel management,
   marketing-information management, market planning, customer relations, economics, emotional
   intelligence, financial analysis, operations, communication and professional development, business law),
   more questions for the existing topics, event-specific questions, role-plays and exam blueprints. */
PFL_PLUS('pmk', {
  topics: {
    mk_chan: {
      name: 'Channel Management', look: 'investing',
      guide: {
        icon: '🚚',
        intro: 'How products travel from producer to customer: channel members, distribution choices, logistics and keeping channel partners working together.',
        sections: [
          ['Channel members and what they do', '<p>Intermediaries such as <strong>wholesalers</strong>, <strong>distributors</strong>, <strong>agents and brokers</strong> and <strong>retailers</strong> earn their place by doing work the producer would otherwise do: <strong>breaking bulk</strong> (splitting large shipments into smaller lots), <strong>assorting</strong> (gathering products from many makers in one place), storing, transporting, financing and sharing market information. Agents and brokers bring buyers and sellers together but never take ownership of the goods.</p>'],
          ['Choosing a channel', '<p>A <strong>direct channel</strong> sells straight to the customer; an <strong>indirect channel</strong> uses intermediaries. Short channels fit perishable, custom or expensive products. Long channels fit cheap, everyday goods bought in small amounts by many people. Many firms use <strong>multiple channels</strong>, like a website plus retail partners.</p><ul><li><strong>Intensive</strong> distribution: everywhere possible (gum, bottled water).</li><li><strong>Selective</strong> distribution: a limited number of chosen outlets (mid-priced appliances).</li><li><strong>Exclusive</strong> distribution: one or very few outlets per area (luxury cars).</li></ul>'],
          ['Logistics and the supply chain', '<p>The <strong>supply chain</strong> covers every step from raw materials to the customer. <strong>Physical distribution</strong> includes transportation, warehousing, inventory control and order processing. Air is fastest but costliest; water is slow but cheap for bulk; trucks are flexible door to door; rail moves heavy loads over land. <strong>Distribution centers</strong> move goods in and out quickly, while warehouses store them. <strong>Reverse logistics</strong> handles returns, repairs and recycling.</p>'],
          ['Channel relationships', '<p><strong>Vertical conflict</strong> happens between levels (a maker and its retailers); <strong>horizontal conflict</strong> happens at the same level (two dealers fighting over territory). The <strong>channel captain</strong> is the member with the most power to lead. Sharing sales data, honoring agreements and fair treatment keep partners cooperating. Some firms gain control through <strong>vertical integration</strong>, owning other levels of the channel.</p>']
        ],
        vocab: [['Breaking bulk', 'Dividing large shipments into smaller quantities for resale.'], ['Channel captain', 'The channel member with the most power to direct the channel.'], ['Reverse logistics', 'Moving goods backward from customers for returns, repair or recycling.'], ['Drop shipping', 'The supplier ships straight to the end customer, so the seller never holds the stock.'], ['Selective distribution', 'Selling through a limited number of chosen outlets.']],
        formulas: [['Order fill rate', 'Orders shipped complete and on time ÷ Total orders × 100', '368 ÷ 400 × 100 = 92%']],
        notes: ['In a role-play about getting products to customers, name the channel, explain why it fits the product and target market, and mention how you will keep partners happy.'],
        cheat: ['Intermediaries break bulk, assort, store, ship, finance and inform', 'Intensive = everywhere; selective = some; exclusive = one per area', 'Air fast and pricey; water slow and cheap; trucks flexible', 'Vertical conflict = different levels; horizontal = same level', 'Reverse logistics = returns, repairs, recycling']
      },
      flashcards: [
        ['Breaking bulk', 'An intermediary splits a large shipment into smaller lots that buyers can use.'],
        ['Vertical vs. horizontal channel conflict', 'Vertical is between levels (maker vs. retailer); horizontal is between members at the same level.'],
        ['Reverse logistics', 'Handling goods that flow back from customers: returns, repairs and recycling.'],
        ['Drop shipping', 'The seller takes the order but the supplier ships directly to the customer.']
      ],
      questions: [
        ['A wholesaler buys a full truckload of canned soup and resells it to small grocers by the case. Which channel function is it performing?', ['Breaking bulk', 'Sorting by grade', 'Prospecting', 'Vertical integration'], 0, 'Breaking bulk means dividing a large shipment into smaller quantities that smaller buyers can use.'],
        ['Gathering products from many different producers so a retailer can buy them all in one place is called:', ['Backhauling', 'Breaking bulk', 'Assorting', 'Licensing'], 2, 'Assorting builds a variety of goods from many sources in one place.'],
        ['A manufacturer and its retailers argue over who should pay for in-store displays. This is:', ['Reverse logistics', 'Horizontal channel conflict', 'Dual distribution', 'Vertical channel conflict'], 3, 'Vertical conflict happens between different levels of the same channel.'],
        ['Two franchise locations of the same chain compete for the same neighborhood customers. This is:', ['Vertical channel conflict', 'Horizontal channel conflict', 'Channel captaincy', 'Selective distribution'], 1, 'Horizontal conflict happens between members at the same level of the channel.'],
        ['The member of a distribution channel with the most power to direct how the channel works is the:', ['Freight forwarder', 'Drop shipper', 'Broker', 'Channel captain'], 3, 'Often a large manufacturer or retailer takes this leading role.'],
        ['An intermediary who brings buyers and sellers together but never takes ownership of the goods is a(n):', ['Wholesaler', 'Agent or broker', 'Retailer', 'Merchant distributor'], 1, 'Agents and brokers earn fees or commissions without owning the products.'],
        ['A brand of mid-priced kitchen mixers is sold only through a limited number of chosen department stores. This is:', ['Selective distribution', 'Intensive distribution', 'Exclusive distribution', 'Direct distribution'], 0, 'Selective distribution uses some, but not all, possible outlets.'],
        ['A skateboard company sells through its own website and through independent skate shops. It is using:', ['Exclusive distribution', 'Only a direct channel', 'Multiple channels', 'Reverse logistics'], 2, 'Using direct and indirect channels together reaches more customers.'],
        ['Handling returned products, repairs and recycling as they move back from customers is called:', ['Forward integration', 'Reverse logistics', 'Breaking bulk', 'Cross-docking'], 1, 'Reverse logistics manages the backward flow of goods.'],
        ['Which transportation mode is usually the fastest but the most expensive per pound?', ['Pipeline', 'Rail', 'Water', 'Air'], 3, 'Air is used for urgent, light or high-value goods because of its cost.'],
        ['Which mode is best for moving huge amounts of low-value bulk goods, like grain, overseas?', ['Delivery van', 'Air freight', 'Water (cargo ship)', 'Courier service'], 2, 'Ships are slow but very cheap per ton for bulk cargo.'],
        ['Drop shipping means:', ['The supplier ships orders directly to the customer, so the seller never holds the inventory', 'The seller ships every order from its own warehouse', 'The retailer buys extra stock to get a volume discount', 'The customer must pick up orders at the factory'], 0, 'Drop shipping lowers the seller\'s inventory costs but gives it less control over delivery.'],
        ['A clothing manufacturer buys the chain of stores that sells its products. This is:', ['Horizontal integration', 'Forward vertical integration', 'Breaking bulk', 'Selective distribution'], 1, 'Owning a later stage of the channel is forward vertical integration.'],
        ['A distribution center differs from a traditional storage warehouse mainly because it:', ['Sells directly to walk-in shoppers', 'Holds seasonal goods for several years', 'Moves goods in and out quickly instead of storing them long-term', 'Is always owned by the government'], 2, 'Distribution centers focus on speed and flow to stores or customers.'],
        ['A distributor received 400 orders and shipped 368 of them complete and on time. What is its fill rate?', ['108%', '8%', '87%', '92%'], 3, '368 ÷ 400 = 0.92, or 92%.'],
        ['Just-in-time (JIT) inventory aims to:', ['Receive materials only as they are needed, cutting storage costs', 'Store a full year of supplies at once', 'Place one large order every year', 'Keep as much safety stock as possible'], 0, 'JIT keeps inventory low by timing deliveries to need.'],
        ['A major risk of just-in-time inventory is that:', ['Storage costs become extremely high', 'A single supplier delay can halt production or empty shelves', 'Products spoil from sitting too long', 'Rent for warehouses doubles'], 1, 'With little stock on hand, there is no cushion if deliveries are late.'],
        ['Which situation best supports using a short channel with few or no intermediaries?', ['The product is perishable or custom-made', 'The product is cheap and bought everywhere', 'Buyers are spread worldwide and buy tiny amounts', 'The producer cannot afford its own sales staff'], 0, 'Short channels get perishable and custom goods to buyers quickly and with fewer handoffs.'],
        ['Barcodes and RFID tags help channel management mainly by:', ['Replacing the need for retailers', 'Improving the product\'s ingredients', 'Setting legal minimum prices', 'Tracking inventory as it moves through the supply chain'], 3, 'Scanning gives accurate, real-time inventory information.'],
        ['A supply chain includes:', ['Only the factory floor', 'Only the retailers', 'Every business and step involved, from raw materials to the final customer', 'Only the trucking company'], 2, 'It links suppliers, makers, distributors, retailers and customers.'],
        ['Channel partners share point-of-sale data with each other mainly to:', ['Coordinate inventory and reduce stockouts and overstock', 'Agree on fixed prices', 'Avoid serving customers', 'Start channel conflict'], 0, 'Shared data helps everyone order the right amounts at the right time.'],
        ['A small jam maker sells to a regional distributor, which sells to grocery stores, which sell to shoppers. This is:', ['Reverse logistics', 'A direct channel', 'Exclusive franchising', 'An indirect channel'], 3, 'Any channel that uses intermediaries is indirect.'],
        ['Which is an ethical practice in channel management?', ['Delaying payments to suppliers on purpose', 'Secretly undercutting partners after signing a deal with them', 'Honoring agreements and treating channel partners fairly', 'Sharing a partner\'s private data with its rivals'], 2, 'Trust between partners keeps the channel working smoothly.']
      ]
    },

    mk_mim: {
      name: 'Marketing-Information Management', look: 'saving',
      guide: {
        icon: '🔎',
        intro: 'Gathering, analyzing and using information to make smarter marketing decisions, from survey design to data dashboards.',
        sections: [
          ['Marketing information systems', '<p>A <strong>marketing information system</strong> continually gathers, sorts, analyzes and shares data. Sources include <strong>internal data</strong> (sales records, website analytics, loyalty programs), <strong>marketing intelligence</strong> about competitors and trends, <strong>syndicated research</strong> bought from research firms, and new research projects.</p>'],
          ['The research process', '<ol><li>Define the problem.</li><li>Choose the research design.</li><li>Pick the sample and collect data.</li><li>Analyze the data.</li><li>Report findings and recommend actions.</li></ol><p><strong>Exploratory</strong> research generates ideas; <strong>descriptive</strong> research measures who, what, where and how many; <strong>causal</strong> (experimental) research tests cause and effect.</p>'],
          ['Collecting good data', '<p>Methods include surveys, interviews, focus groups, observation and experiments. A <strong>sample</strong> represents the whole population; in a <strong>random sample</strong> everyone has an equal chance of being picked. Avoid <strong>leading</strong> and <strong>double-barreled</strong> questions. <strong>Quantitative</strong> data is numbers; <strong>qualitative</strong> data explains feelings and reasons.</p>'],
          ['Using results', '<p>Good research is <strong>valid</strong> (measures what it claims) and <strong>reliable</strong> (would repeat with similar results). Marketers use dashboards, sales forecasts and trends to decide. Always collect personal data with consent and protect it.</p>']
        ],
        vocab: [['Marketing information system', 'An ongoing system that collects and organizes data for marketing decisions.'], ['Sample', 'A smaller group chosen to represent a whole population.'], ['Leading question', 'A question worded to push a particular answer.'], ['Validity', 'Whether research measures what it is supposed to measure.'], ['Reliability', 'Whether research would give similar results if repeated.']],
        formulas: [['Survey response rate', 'Completed surveys ÷ Surveys sent × 100', '180 ÷ 1,200 × 100 = 15%'], ['Percent change', '(New − Old) ÷ Old × 100', '(460 − 400) ÷ 400 × 100 = 15%']],
        notes: ['When a case asks "how do we find out?", lay out the research steps, pick a method that fits the question and budget, and say how results will drive the decision.'],
        cheat: ['Define problem → design → collect → analyze → report', 'Exploratory = ideas; descriptive = measure; causal = cause and effect', 'Random sample = equal chance for everyone', 'Avoid leading and double-barreled questions', 'Valid = measures the right thing; reliable = repeatable']
      },
      flashcards: [
        ['Exploratory vs. descriptive vs. causal research', 'Exploratory finds ideas; descriptive measures facts; causal tests whether one thing causes another.'],
        ['Random sample', 'A sample in which every member of the population has an equal chance of being chosen.'],
        ['Double-barreled question', 'A survey question that asks about two things at once, making answers unclear.'],
        ['Syndicated research', 'Data a research firm collects and sells to many businesses.']
      ],
      questions: [
        ['A marketing information system is best described as:', ['A single survey done once a year', 'An ongoing system for gathering, analyzing and sharing data for marketing decisions', 'A commission plan for salespeople', 'A schedule for shipping orders'], 1, 'It keeps information flowing continuously to decision makers.'],
        ['Research that explores a vague problem to generate ideas, often through interviews or focus groups, is:', ['A census', 'Descriptive research', 'Causal research', 'Exploratory research'], 3, 'Exploratory research helps define the problem and suggest possibilities.'],
        ['A chain changes only its window displays in some stores to see whether the new displays raise sales. This is:', ['Secondary research', 'Exploratory research', 'Causal (experimental) research', 'Syndicated research'], 2, 'Changing one variable and measuring the effect tests cause and effect.'],
        ['Research that answers who, what, where, when and how many, such as a survey of shopper ages, is:', ['Descriptive research', 'Exploratory research', 'Causal research', 'Intuitive research'], 0, 'Descriptive research measures and describes characteristics.'],
        ['Quantitative data is:', ['In-depth opinions in customers\' own words', 'Numerical data that can be counted and measured', 'Only photos and videos', 'Always secondary data'], 1, 'Numbers allow statistics like averages and percentages.'],
        ['Qualitative research is most useful for:', ['Totaling monthly sales', 'Calculating exact market share', 'Counting inventory', 'Understanding the feelings and reasons behind customer behavior'], 3, 'It digs into the "why" with interviews and focus groups.'],
        ['In marketing research, a sample is:', ['A free product given to shoppers', 'Every member of the population', 'A smaller group chosen to represent the whole population', 'A competitor\'s sales report'], 2, 'Studying a sample is faster and cheaper than studying everyone.'],
        ['In a random sample:', ['Every member of the population has an equal chance of being chosen', 'The researcher picks people they know', 'Only volunteers respond', 'Only loyal customers are included'], 0, 'Random selection reduces bias.'],
        ['A store surveys only shoppers who visit at 10 a.m. on weekdays about its overall customer base. The results may suffer from:', ['Too much reliability', 'Sampling bias', 'Causal error', 'Secondary data'], 1, 'Weekday morning shoppers may not represent working adults or students.'],
        ['Which survey question is leading?', ['"How many times did you visit last month?"', '"How would you rate our new menu from 1 to 5?"', '"Don\'t you agree our new menu is amazing?"', '"Which item did you order today?"'], 2, 'It pushes the respondent toward a positive answer.'],
        ['"Was our staff fast and friendly?" is a poor survey question because it is:', ['Double-barreled', 'Open-ended', 'A rating scale', 'A screening question'], 0, 'It asks about two different things, so one answer cannot cover both.'],
        ['A scale that runs from "strongly disagree" to "strongly agree" is a:', ['Census', 'Likert scale', 'Focus group', 'Sales forecast'], 1, 'Likert scales measure attitudes in degrees.'],
        ['A business emails 1,200 surveys and gets 180 completed. What is the response rate?', ['85%', '18%', '6.7%', '15%'], 3, '180 ÷ 1,200 = 0.15, or 15%.'],
        ['Watching how shoppers move through a store without asking them questions is the:', ['Secondary method', 'Survey method', 'Interview method', 'Observation method'], 3, 'Observation records actual behavior.'],
        ['Website analytics showing which pages visitors view before buying are an example of:', ['Internal data from the company\'s own records', 'Government census data', 'Focus group data', 'Syndicated research'], 0, 'The company collects this data through its own systems.'],
        ['Data a research firm collects regularly and sells to many businesses is called:', ['A focus group', 'Primary research', 'Syndicated research', 'A pilot test'], 2, 'Many companies share the cost by buying the same data.'],
        ['In the marketing research process, what step comes right after collecting the data?', ['Defining the problem', 'Analyzing the data', 'Selecting the sample', 'Designing the questionnaire'], 1, 'Data must be analyzed before findings and recommendations are reported.'],
        ['Validity in research means:', ['The study was inexpensive', 'The study measures what it is supposed to measure', 'The sample was very large', 'The survey was short'], 1, 'A valid survey on satisfaction actually measures satisfaction.'],
        ['Reliability in research means:', ['Repeating the study would produce similar results', 'The researcher is well liked', 'The data came from secondary sources', 'The sample was chosen by convenience'], 0, 'Reliable results are consistent.'],
        ['Before collecting personal data from customers, a business should:', ['Plan to sell it to other companies', 'Collect it quietly without telling anyone', 'Get consent and explain how the data will be used', 'Skip any privacy policy'], 2, 'Consent and transparency protect customers and the business.'],
        ['A marketing dashboard is:', ['A pricing regulation', 'A part inside a delivery truck', 'A type of focus group', 'A visual display of key metrics in one place'], 3, 'Dashboards let managers spot trends quickly.'],
        ['A sales forecast predicts:', ['Future sales for a period using past data and trends', 'Last year\'s tax payments', 'Employee work schedules', 'Competitors\' salaries'], 0, 'Forecasts guide buying, staffing and budgets.'],
        ['Weekly sign-ups rose from 400 to 460. What is the percent increase?', ['86%', '60%', '13%', '15%'], 3, '(460 − 400) ÷ 400 = 0.15, or 15%.']
      ]
    },

    mk_plan: {
      name: 'Market Planning', look: 'budgeting',
      guide: {
        icon: '🗺️',
        intro: 'Turning research into a plan: objectives, target-market strategies, positioning, budgets and checking results.',
        sections: [
          ['The marketing plan', '<p>A typical plan includes an <strong>executive summary</strong>, a <strong>situation analysis</strong> (SWOT, competitors, environment), <strong>objectives</strong>, <strong>target market and positioning</strong>, the <strong>marketing mix strategies</strong>, a <strong>budget</strong>, a timeline and <strong>controls</strong> for measuring results.</p>'],
          ['Objectives, strategies and tactics', '<p>Objectives should be <strong>SMART</strong>: specific, measurable, attainable, relevant and time-bound. A <strong>strategy</strong> is the overall approach; a <strong>tactic</strong> is a specific action that carries it out. A <strong>contingency plan</strong> is ready if conditions change.</p>'],
          ['Targeting strategies', '<ul><li><strong>Undifferentiated (mass):</strong> one offer for everyone.</li><li><strong>Differentiated:</strong> different offers for several segments.</li><li><strong>Concentrated (niche):</strong> all effort on one segment.</li></ul><p><strong>Positioning</strong> shapes how the target sees the brand versus competitors. A <strong>perceptual map</strong> plots brands on two attributes, and a <strong>unique selling proposition</strong> states what makes the brand different.</p>'],
          ['Budgets and control', '<p>Budgets may be set as a <strong>percentage of sales</strong>, by matching competitors, or by the <strong>objective-and-task</strong> method. In the control stage, marketers compare results with goals, analyze sales by product and territory, <strong>benchmark</strong> against competitors and adjust.</p>']
        ],
        vocab: [['SMART objective', 'A goal that is specific, measurable, attainable, relevant and time-bound.'], ['Perceptual map', 'A chart showing how customers view brands on two attributes.'], ['Unique selling proposition', 'The specific benefit that sets a product apart.'], ['Contingency plan', 'A backup plan for when conditions change.'], ['Customer lifetime value', 'The total profit or revenue a customer brings over the whole relationship.']],
        formulas: [['Sales growth', '(This period − Last period) ÷ Last period × 100', '($230,000 − $200,000) ÷ $200,000 × 100 = 15%'], ['Percentage-of-sales budget', 'Projected sales × Budget %', '$500,000 × 6% = $30,000'], ['Customer lifetime value (simple)', 'Average purchase × Purchases per year × Years as a customer', '$40 × 10 × 3 = $1,200']],
        notes: ['Judges love a SMART objective. Say exactly what you will achieve, by when, and how you will measure it.'],
        cheat: ['Plan: summary, situation, objectives, target, mix, budget, timeline, control', 'SMART = specific, measurable, attainable, relevant, time-bound', 'Mass vs. differentiated vs. concentrated targeting', 'Strategy = overall approach; tactic = specific action', 'Control: compare results to goals, then adjust']
      },
      flashcards: [
        ['SMART objective', 'Specific, measurable, attainable, relevant and time-bound, like "raise online sales 15% by June 30."'],
        ['Concentrated (niche) targeting', 'Focusing all marketing effort on one narrow segment.'],
        ['Perceptual map', 'A chart that plots how customers see competing brands on two attributes, such as price and quality.'],
        ['Strategy vs. tactic', 'A strategy is the overall plan; a tactic is a specific action that carries it out.']
      ],
      questions: [
        ['Which of these marketing objectives is SMART?', ['Become the best brand in the world', 'Sell a lot more products', 'Increase online sales by 15% by June 30', 'Get more popular soon'], 2, 'It is specific, measurable and has a deadline.'],
        ['A marketing plan usually opens with:', ['Only the final budget', 'An executive summary and situation analysis', 'A list of every employee', 'Product photos with no text'], 1, 'Readers first need the big picture and current situation.'],
        ['Marketing one product with one message to the entire market is:', ['Undifferentiated (mass) marketing', 'Concentrated marketing', 'Differentiated marketing', 'Micromarketing'], 0, 'Mass marketing ignores differences between segments.'],
        ['A shoe company designs separate products and ads for runners, hikers and basketball players. It is using:', ['Undifferentiated marketing', 'Differentiated marketing', 'Concentrated marketing', 'Horizontal integration'], 1, 'It targets several segments, each with its own offer.'],
        ['A tiny bakery focuses all its marketing on customers who need gluten-free cakes. It is using:', ['Intensive distribution', 'Mass marketing', 'Differentiated marketing', 'Concentrated (niche) marketing'], 3, 'It serves one narrow segment very well.'],
        ['A perceptual (positioning) map shows:', ['Where employees sit in the office', 'Store locations on a city map', 'How customers view brands compared on two attributes, like price and quality', 'Trucking routes between warehouses'], 2, 'It reveals gaps and crowded spots in the market.'],
        ['A unique selling proposition is:', ['Always the lowest price in the market', 'The specific benefit that makes a product different from competitors', 'A contract between two businesses', 'A sales tax on new products'], 1, 'A USP gives customers a clear reason to choose the brand.'],
        ['Sales were $200,000 last year and $230,000 this year. What is the sales growth?', ['23%', '30%', '13%', '15%'], 3, '($230,000 − $200,000) ÷ $200,000 = 0.15, or 15%.'],
        ['A company budgets 6% of projected sales of $500,000 for marketing. The budget is:', ['$30,000', '$3,000', '$300,000', '$50,000'], 0, '$500,000 × 0.06 = $30,000.'],
        ['The control stage of market planning involves:', ['Choosing the company name', 'Brainstorming the first product idea', 'Comparing actual results with goals and making adjustments', 'Designing the logo'], 2, 'Control keeps the plan on track.'],
        ['A situation analysis in a marketing plan examines:', ['The company\'s current internal and external environment', 'Only the owner\'s personal opinions', 'Next year\'s holiday calendar', 'The office furniture budget'], 0, 'It includes SWOT, competitors and market trends.'],
        ['Environmental scanning means:', ['Counting inventory', 'Cleaning the store each night', 'Running a recycling program', 'Monitoring outside forces like the economy, technology, laws and competitors'], 3, 'Scanning helps marketers spot opportunities and threats early.'],
        ['A tactic differs from a strategy because a tactic is:', ['The long-term overall direction', 'A specific short-term action that carries out the strategy', 'The company\'s mission statement', 'A legal requirement'], 1, 'A strategy might be "build teen awareness"; a tactic is a weekly short-video series.'],
        ['Market potential is:', ['Last year\'s profit', 'One company\'s sales last month', 'The total possible sales of a product in a market', 'A competitor\'s price list'], 2, 'It sets an upper limit for planning.'],
        ['Repositioning a brand means:', ['Removing the logo from packages', 'Moving the factory to a new city', 'Cutting the price to zero', 'Changing how customers perceive it to fit new goals or trends'], 3, 'Brands reposition to reach new segments or update an old image.'],
        ['Analyzing sales by territory helps marketers:', ['See which regions are doing well or poorly', 'Plan employee birthdays', 'Hide results from managers', 'Choose package colors'], 0, 'Weak regions may need more support or a new approach.'],
        ['Which is an external factor in a situation analysis?', ['The company\'s brand reputation', 'A new government regulation', 'Employee skills', 'The company\'s own budget'], 1, 'External factors come from outside the business.'],
        ['A contingency plan in marketing is:', ['A coupon offer', 'The main advertising campaign', 'A backup plan for when conditions change or goals are missed', 'A product warranty'], 2, 'It prepares the business to react quickly.'],
        ['Customer lifetime value helps planners decide:', ['How much it is worth spending to win and keep a customer', 'Which logo color to use', 'How many chairs to buy', 'What the tax rate is'], 0, 'If a customer is worth $1,200, spending $50 to win one can make sense.'],
        ['A customer spends $40 per visit, visits 10 times a year and stays for 3 years. What is the simple customer lifetime value?', ['$4,000', '$400', '$120', '$1,200'], 3, '$40 × 10 × 3 = $1,200.'],
        ['Benchmarking means:', ['Building benches for a store', 'Comparing your performance with competitors or industry leaders', 'Lowering all prices', 'Copying a competitor\'s trademark'], 1, 'Benchmarks show where to improve.']
      ]
    },

    mk_cust: {
      name: 'Customer Relations', look: 'income',
      guide: {
        icon: '😊',
        intro: 'Building relationships that keep customers coming back: service, complaints, loyalty and customer data.',
        sections: [
          ['Why relationships matter', '<p>Keeping a current customer usually costs far less than winning a new one, and loyal customers buy more and refer friends. A <strong>brand promise</strong> sets what customers should experience every time, and <strong>service standards</strong> make that experience consistent.</p>'],
          ['Handling complaints', '<ol><li><strong>Listen</strong> without interrupting.</li><li><strong>Apologize</strong> and show empathy.</li><li><strong>Solve</strong> the problem or offer options.</li><li><strong>Follow up</strong> to make sure the customer is satisfied.</li></ol><p>Fixing a failure well, called <strong>service recovery</strong>, can make a customer more loyal than before. <strong>Empowered</strong> employees can solve problems on the spot.</p>'],
          ['Tools for loyalty', '<p><strong>Customer relationship management (CRM)</strong> software stores purchase history and preferences so service can be personal. Loyalty programs reward repeat buying. Feedback surveys and the <strong>Net Promoter Score</strong> measure how customers feel.</p>'],
          ['Every touchpoint counts', '<p>A <strong>touchpoint</strong> is any place a customer meets the brand: ads, website, social media, store, phone support, packaging and receipts. Respond to online reviews politely, set realistic expectations and treat every customer with respect.</p>']
        ],
        vocab: [['Brand promise', 'What a company commits that customers will experience.'], ['Service recovery', 'Fixing a service failure in a way that wins the customer back.'], ['CRM', 'Customer relationship management: tools and practices for tracking and improving customer relationships.'], ['Touchpoint', 'Any point of contact between a customer and a brand.'], ['Net Promoter Score', 'Percent of promoters minus percent of detractors.']],
        formulas: [['Customer retention rate', '(Customers at end − New customers) ÷ Customers at start × 100', '(520 − 80) ÷ 500 × 100 = 88%'], ['Net Promoter Score', '% Promoters − % Detractors', '60% − 15% = 45']],
        notes: ['When the judge plays an upset customer, listen first, apologize sincerely, then offer a specific fix and a follow-up.'],
        cheat: ['Keeping customers costs less than finding new ones', 'Complaints: listen, apologize, solve, follow up', 'Empowered staff fix problems fast', 'CRM = track history and personalize', 'NPS = promoters − detractors']
      },
      flashcards: [
        ['Service recovery', 'Fixing a service failure so well that the customer stays loyal.'],
        ['Customer relationship management (CRM)', 'Software and practices that track customer history to personalize service and build loyalty.'],
        ['Customer touchpoint', 'Any interaction with the brand: ads, website, store, support, packaging.'],
        ['Net Promoter Score (NPS)', 'Percent of promoters minus percent of detractors, from a "would you recommend us?" question.']
      ],
      questions: [
        ['When a customer complains, the first step should be to:', ['Blame another department', 'Explain company policy right away', 'Listen without interrupting', 'Offer a refund before hearing the problem'], 2, 'Listening shows respect and reveals the real issue.'],
        ['Customer relationship management (CRM) software mainly helps a business:', ['Track customer interactions and preferences to personalize service', 'Calculate payroll taxes', 'Design company logos', 'Print shipping labels'], 0, 'Knowing customer history makes service more personal.'],
        ['A brand promise is:', ['A slogan with no meaning behind it', 'Only a written product warranty', 'A one-time discount code', 'What a company commits customers will experience every time'], 3, 'Every employee should help keep the brand promise.'],
        ['Empowering front-line employees means:', ['Cutting their training', 'Requiring a manager for every small issue', 'Giving them authority to solve customer problems on the spot', 'Reducing their pay'], 2, 'Fast solutions make customers happier.'],
        ['A store started the year with 500 customers, ended with 520 and gained 80 new customers. What is its retention rate?', ['104%', '88%', '84%', '96%'], 1, '(520 − 80) ÷ 500 = 0.88, or 88%.'],
        ['A survey finds 60% promoters and 15% detractors. What is the Net Promoter Score?', ['75', '45', '60', '15'], 1, '60 − 15 = 45.'],
        ['Why do businesses work hard to keep current customers?', ['The law requires it', 'New customers never buy anything', 'Current customers spend nothing', 'Keeping a customer usually costs less than winning a new one'], 3, 'Loyal customers also buy more and refer others.'],
        ['A customer is angry that a delivery arrived late. Which response is best?', ['"I\'m sorry it arrived late. Let me find out what happened and make it right."', '"That\'s not my department."', '"Deliveries are always late this time of year."', '"You should have ordered earlier."'], 0, 'Apologize, take ownership and move toward a solution.'],
        ['A loyalty program mainly encourages:', ['Higher shipping costs', 'One-time purchases', 'Repeat purchases by rewarding customers', 'Fewer store visits'], 2, 'Rewards give customers a reason to come back.'],
        ['A barista remembers a regular customer\'s usual order. This mainly builds:', ['Customer loyalty and positive feelings', 'Shrinkage', 'Price competition', 'Legal risk'], 0, 'Personal attention makes customers feel valued.'],
        ['A customer posts a negative review online. The business should usually:', ['Argue with the customer publicly', 'Respond politely, acknowledge the problem and offer to make it right', 'Post fake positive reviews', 'Ignore it'], 1, 'Other shoppers notice how a business handles criticism.'],
        ['Customer service standards help a business by:', ['Raising prices automatically', 'Removing the need for training', 'Making service consistent across employees and locations', 'Replacing products'], 2, 'Standards set clear expectations for every employee.'],
        ['"Under-promise and over-deliver" means:', ['Exaggerate product features', 'Promise everything the customer asks for', 'Deliver late but at a low price', 'Set realistic expectations, then exceed them'], 3, 'Beating expectations creates delighted customers.'],
        ['A customer keeps interrupting while you try to help. You should:', ['Interrupt back', 'Raise your voice to be heard', 'Walk away until they stop', 'Stay calm, listen and keep the focus on solving the problem'], 3, 'Staying calm prevents the situation from getting worse.'],
        ['Service recovery refers to:', ['Restocking shelves after a sale', 'The steps a business takes to fix a service failure and win the customer back', 'Recovering stolen merchandise', 'Cleaning the store after closing'], 1, 'Good recovery can turn an upset customer into a loyal one.'],
        ['Customer touchpoints are:', ['Every place a customer interacts with a brand, like ads, websites, stores and support', 'Only the cash register', 'Only the product itself', 'Only the receipt'], 0, 'Each touchpoint shapes the overall experience.'],
        ['Which shows good customer relations on the phone?', ['Eating while talking', 'Putting callers on long holds with no explanation', 'Using the caller\'s name, speaking clearly and summarizing next steps', 'Using slang and jargon'], 2, 'Courtesy and clarity build trust.'],
        ['Collecting customer feedback after a purchase mainly helps a business:', ['Avoid customers', 'Raise taxes', 'Find problems and improve its products and service', 'Cancel warranties'], 2, 'Feedback shows what to keep doing and what to fix.'],
        ['Serving customers with disabilities or language differences respectfully mainly shows:', ['Poor company policy', 'Price discrimination', 'Bait and switch', 'Inclusive, professional customer service'], 3, 'Every customer deserves respect and access.'],
        ['A customer asks for something that is against company policy. The best approach is to:', ['Politely explain what you can do and offer alternatives', 'Say no and walk away', 'Break the policy secretly', 'Make the customer feel foolish for asking'], 0, 'Focus on what you can do, not only what you can\'t.']
      ]
    },

    mk_econ: {
      name: 'Economics for Marketers', look: 'taxes',
      guide: {
        icon: '📈',
        intro: 'The economic forces behind every marketing decision: scarcity, supply and demand, competition and the business cycle.',
        sections: [
          ['Scarcity and choices', '<p>Wants are unlimited but resources are limited, so every choice has an <strong>opportunity cost</strong>: the value of the next-best option given up. In a <strong>market economy</strong>, buyers and sellers decide what is produced, and prices come from supply and demand.</p>'],
          ['Supply and demand', '<p>When demand rises and supply stays the same, prices rise. When supply rises and demand stays the same, prices fall. The <strong>equilibrium price</strong> is where quantity supplied equals quantity demanded. A <strong>shortage</strong> occurs when demand exceeds supply at the current price; a <strong>surplus</strong> is the reverse. <strong>Substitutes</strong> replace each other (coffee and tea); <strong>complements</strong> are used together (printers and ink).</p>'],
          ['Market structures', '<ul><li><strong>Perfect competition:</strong> many sellers, identical products.</li><li><strong>Monopolistic competition:</strong> many sellers, slightly different products (restaurants).</li><li><strong>Oligopoly:</strong> a few large firms (airlines, wireless carriers).</li><li><strong>Monopoly:</strong> one seller, no close substitutes.</li></ul>'],
          ['The big picture', '<p><strong>GDP</strong> measures a country\'s total output. <strong>Inflation</strong> is a general rise in prices. The <strong>business cycle</strong> moves through expansion, peak, contraction and trough; in a recession, shoppers cut back on luxuries. Marketing adds <strong>utility</strong>: form, place, time, possession and information.</p>']
        ],
        vocab: [['Opportunity cost', 'The value of the next-best alternative you give up.'], ['Equilibrium price', 'The price where quantity supplied equals quantity demanded.'], ['Oligopoly', 'A market controlled by a few large firms.'], ['Inflation', 'A general rise in prices over time.'], ['Utility', 'The usefulness or satisfaction a product provides.']],
        formulas: [['Price elasticity of demand', '% change in quantity demanded ÷ % change in price', '−20% ÷ 10% = −2 (elastic, since the size is greater than 1)'], ['Unemployment rate', 'Unemployed ÷ Labor force × 100', '2,000 ÷ 50,000 × 100 = 4%']],
        notes: ['Tie economics to the case: rising costs, a recession, a new competitor or a shortage all change what the business should do.'],
        cheat: ['Scarcity forces choices; opportunity cost = next-best option', 'Demand up = price up; supply up = price down', 'Perfect, monopolistic, oligopoly, monopoly', 'Business cycle: expansion, peak, contraction, trough', 'Utilities: form, place, time, possession, information']
      },
      flashcards: [
        ['Opportunity cost', 'The value of the next-best alternative given up when making a choice.'],
        ['Equilibrium price', 'The price where the amount buyers want equals the amount sellers offer.'],
        ['Substitute vs. complement', 'Substitutes replace each other (coffee, tea); complements are used together (printer, ink).'],
        ['Business cycle', 'Expansion, peak, contraction and trough in a country\'s economic activity.']
      ],
      questions: [
        ['Scarcity means that:', ['There is no money in the economy', 'Wants are unlimited but resources are limited', 'Everything is free', 'Only luxury goods exist'], 1, 'Because of scarcity, people and businesses must make choices.'],
        ['You skip a $60 shift at work to attend a concert. The $60 you gave up is your:', ['Fixed cost', 'Sunk cost', 'Opportunity cost', 'Markup'], 2, 'Opportunity cost is the value of the next-best alternative given up.'],
        ['In a market economy, prices are mainly determined by:', ['The government alone', 'Supply and demand', 'Tradition', 'Random chance'], 1, 'Buyers and sellers interacting set prices.'],
        ['Demand for a toy rises sharply while supply stays the same. The price will most likely:', ['Rise', 'Fall', 'Stay exactly the same', 'Drop to zero'], 0, 'More buyers competing for the same supply pushes prices up.'],
        ['Many new companies begin making phone cases, increasing supply while demand stays the same. Prices will most likely:', ['Be frozen by law', 'Rise', 'Double', 'Fall'], 3, 'More supply means sellers compete by lowering prices.'],
        ['The equilibrium price is the price at which:', ['Supply is zero', 'Quantity supplied equals quantity demanded', 'Demand is zero', 'The government sets a limit'], 1, 'At equilibrium there is no shortage or surplus.'],
        ['A shortage occurs when:', ['Quantity demanded is greater than quantity supplied at the current price', 'Supply is greater than demand', 'Prices are above equilibrium', 'A product is in the decline stage'], 0, 'Shortages often lead to higher prices.'],
        ['A market with one seller and no close substitutes is a:', ['Perfectly competitive market', 'Oligopoly', 'Monopoly', 'Monopolistic competition'], 2, 'A monopoly faces no direct competitors.'],
        ['An industry dominated by a few large companies, like commercial airlines, is a(n):', ['Traditional economy', 'Monopoly', 'Perfect competition', 'Oligopoly'], 3, 'In an oligopoly each firm watches the others closely.'],
        ['Many small restaurants that each serve slightly different food are an example of:', ['A command economy', 'A monopoly', 'An oligopoly', 'Monopolistic competition'], 3, 'Many sellers with differentiated products.'],
        ['Gross domestic product (GDP) measures:', ['The national debt', 'The total value of final goods and services produced in a country in a year', 'The population', 'Stock market prices'], 1, 'GDP is a key measure of economic health.'],
        ['Inflation is:', ['A rise in employment only', 'A general fall in prices', 'A general rise in prices over time', 'An increase in exports'], 2, 'Inflation reduces what each dollar can buy.'],
        ['During a recession, consumers usually:', ['Cut back spending, especially on luxuries', 'Spend more on luxury goods', 'Ignore prices', 'Save nothing'], 0, 'Marketers often stress value during recessions.'],
        ['The phases of the business cycle are:', ['Plan, do, check and act', 'Introduction, growth, maturity and decline', 'Expansion, peak, contraction and trough', 'Attention, interest, desire and action'], 2, 'The product life cycle and AIDA are different models.'],
        ['A store raises a price by 10% and the quantity sold falls by 20%. Demand for this product is:', ['Elastic', 'Inelastic', 'Unit elastic', 'Perfectly inelastic'], 0, 'Quantity changed by more than price (20% vs. 10%), so demand is elastic.'],
        ['Printers and ink cartridges are:', ['Substitute goods', 'Complementary goods', 'Inferior goods', 'Public goods'], 1, 'Complements are used together.'],
        ['When the price of coffee rises, demand for tea may increase because tea is a:', ['Monopoly', 'Complement', 'Necessity', 'Substitute'], 3, 'Shoppers switch to a substitute when one product gets more expensive.'],
        ['Productivity is:', ['Total sales revenue', 'The amount of output produced per unit of input, such as per worker-hour', 'The number of employees', 'Total hours worked'], 1, 'Higher productivity lowers costs per unit.'],
        ['When the Federal Reserve raises interest rates, it generally:', ['Lowers all prices overnight', 'Makes borrowing cheaper', 'Makes borrowing more expensive and slows spending', 'Gives money away'], 2, 'Higher rates cool demand and help fight inflation.'],
        ['In economics, utility refers to:', ['A warehouse', 'A monthly electric bill', 'A sales tax', 'The usefulness or satisfaction a customer gets from a product'], 3, 'Marketing adds utility by making products more useful to customers.'],
        ['A grocery store that stocks frozen meals near busy neighborhoods so shoppers can grab them nearby adds:', ['Place utility', 'Form utility', 'Possession utility', 'Information utility'], 0, 'Place utility means having the product where customers want it.'],
        ['A town has a labor force of 50,000 people and 2,000 are unemployed. What is the unemployment rate?', ['2%', '4%', '40%', '25%'], 1, '2,000 ÷ 50,000 = 0.04, or 4%.'],
        ['Offering a payment plan so customers can take the product home now adds:', ['Time utility', 'Form utility', 'Place utility', 'Possession utility'], 3, 'Possession utility makes it easier to own the product.']
      ]
    },
    mk_ei: {
      name: 'Emotional Intelligence', look: 'insurance',
      guide: {
        icon: '🧠',
        intro: 'Understanding and managing emotions, yours and other people\'s. It is one of the most heavily tested areas on DECA exams.',
        sections: [
          ['Know and manage yourself', '<p><strong>Self-awareness</strong> is knowing your strengths, weaknesses and emotional triggers. <strong>Self-management</strong> is controlling impulses, staying calm under pressure and adapting to change. A <strong>growth mindset</strong> treats setbacks as chances to learn. Taking responsibility for mistakes shows <strong>accountability</strong>.</p>'],
          ['Understand others', '<p><strong>Empathy</strong> means understanding how someone else feels. <strong>Active listening</strong> means focusing on the speaker, paraphrasing and asking clarifying questions. <strong>Cultural awareness</strong> helps you work respectfully with diverse coworkers and customers.</p>'],
          ['Work through conflict', '<ul><li><strong>Collaborating:</strong> find a solution that fully satisfies both sides.</li><li><strong>Compromising:</strong> each side gives up something.</li><li><strong>Accommodating:</strong> give in to keep the peace.</li><li><strong>Competing:</strong> push for your own way.</li><li><strong>Avoiding:</strong> sidestep the issue.</li></ul><p>Give feedback that is specific, about behavior and respectful; receive feedback by listening instead of getting defensive.</p>'],
          ['Lead with integrity', '<p><strong>Integrity</strong> means being honest and acting on strong values even when no one is watching. Good leaders build trust, lead by example, include quiet team members, communicate <strong>assertively</strong> (clearly and respectfully) and adjust their style to the situation.</p>']
        ],
        vocab: [['Emotional intelligence', 'The ability to recognize and manage your own emotions and understand others\'.'], ['Empathy', 'Understanding and sharing another person\'s feelings.'], ['Active listening', 'Fully focusing on a speaker, paraphrasing and asking questions.'], ['Assertive communication', 'Expressing needs clearly and respectfully, without aggression.'], ['Integrity', 'Honesty and strong moral principles.']],
        formulas: [],
        notes: ['Many exam questions ask for the "most appropriate" response. Pick the calm, respectful, honest option that solves the problem privately and fairly.'],
        cheat: ['Self-awareness → self-management → empathy → relationship skills', 'Active listening: focus, paraphrase, ask', 'Collaborate = win-win; compromise = each gives some', 'Feedback: specific, about behavior, respectful', 'Integrity = right thing even when no one is watching']
      },
      flashcards: [
        ['Self-management', 'Controlling impulses and emotions, staying calm under pressure and adapting to change.'],
        ['Collaborating conflict style', 'Working together to find a solution that fully meets both sides\' needs.'],
        ['Growth mindset', 'Believing abilities can grow through effort, practice and feedback.'],
        ['Assertive communication', 'Stating your needs and opinions clearly and respectfully.']
      ],
      questions: [
        ['Emotional intelligence is the ability to:', ['Solve math problems mentally', 'Memorize facts quickly', 'Recognize and manage your own emotions and understand others\' emotions', 'Avoid having feelings'], 2, 'It combines self-awareness, self-management, empathy and relationship skills.'],
        ['Self-awareness means:', ['Knowing your own strengths, weaknesses and emotional triggers', 'Ignoring feedback from others', 'Focusing only on other people', 'Thinking only about yourself'], 0, 'Self-awareness is the foundation of emotional intelligence.'],
        ['Empathy is:', ['Feeling sorry for yourself', 'Understanding and sharing another person\'s feelings', 'Agreeing with everyone', 'Avoiding difficult people'], 1, 'Empathy helps you respond to what others actually need.'],
        ['A coworker takes credit for your idea during a meeting. The most emotionally intelligent response is to:', ['Quit the project', 'Confront them loudly in the meeting', 'Complain about them on social media', 'Talk with the coworker calmly and privately afterward'], 3, 'A private, calm conversation solves the problem without public conflict.'],
        ['Active listening includes:', ['Checking your phone', 'Planning your reply while they talk', 'Paraphrasing what the speaker said and asking clarifying questions', 'Interrupting with your own story'], 2, 'Paraphrasing shows you understood.'],
        ['Self-management means:', ['Controlling impulses and staying calm under pressure', 'Managing other people\'s schedules', 'Always working alone', 'Hiding every feeling forever'], 0, 'Managing emotions leads to better decisions.'],
        ['A growth mindset is the belief that:', ['Failure is permanent', 'Talent is fixed at birth', 'Abilities can improve through effort and learning', 'Feedback is a personal attack'], 2, 'People with a growth mindset treat setbacks as learning.'],
        ['Constructive feedback should be:', ['Personal and harsh', 'Specific, focused on behavior and delivered respectfully', 'Vague so no one is offended', 'Given in public to make an example'], 1, 'Specific, respectful feedback is easier to act on.'],
        ['Your manager points out errors in your report. The most professional reaction is to:', ['Ignore the comments', 'Get defensive', 'Argue every point', 'Listen, ask questions and plan how to improve'], 3, 'Treat criticism as information that helps you grow.'],
        ['Which conflict style seeks a solution that fully satisfies both sides?', ['Collaborating', 'Avoiding', 'Competing', 'Accommodating'], 0, 'Collaboration aims for a win-win outcome.'],
        ['Giving in to the other person just to keep the peace is the conflict style called:', ['Competing', 'Collaborating', 'Accommodating', 'Compromising'], 2, 'Accommodating puts the other side\'s wishes first.'],
        ['Two teammates each give up part of what they wanted to reach an agreement. This is:', ['Avoiding', 'Compromising', 'Competing', 'Collaborating'], 1, 'In a compromise, each side gives something up.'],
        ['Ethical behavior at work means:', ['Acting honestly and fairly even when no one is watching', 'Doing whatever increases sales', 'Following only written rules', 'Keeping mistakes hidden'], 0, 'Ethics goes beyond what rules require.'],
        ['Integrity means:', ['Having many skills', 'Working very fast', 'Being popular', 'Being honest and having strong moral principles'], 3, 'People trust coworkers with integrity.'],
        ['A team member rarely speaks in meetings. A good leader would:', ['Remove them from the team', 'Ignore them', 'Criticize them in front of the team', 'Invite their ideas directly and respectfully'], 3, 'Inclusive leaders draw out every voice.'],
        ['Which is a healthy way to manage work stress?', ['Skipping every break', 'Prioritizing tasks, taking short breaks and getting enough sleep', 'Putting off all tasks', 'Working all night every night'], 1, 'Planning and rest keep performance steady.'],
        ['Positive influence over coworkers comes mainly from:', ['Spreading gossip', 'Making threats', 'Building trust, showing respect and leading by example', 'Reminding people of your title'], 2, 'People follow leaders they trust.'],
        ['Assertive communication means:', ['Stating your needs clearly and respectfully', 'Being aggressive to win', 'Staying silent', 'Agreeing with everything'], 0, 'Assertiveness balances honesty and respect.'],
        ['Cultural awareness helps businesspeople by:', ['Ignoring differences', 'Relying on stereotypes', 'Avoiding misunderstandings and building respect with diverse people', 'Using only one language with everyone'], 2, 'Respect for differences improves teamwork and service.'],
        ['Respecting others\' privacy at work includes:', ['Not sharing personal information about coworkers or customers', 'Reading a coworker\'s messages', 'Posting customer details online', 'Gossiping about a coworker\'s health'], 0, 'Privacy builds trust and is often required by law.'],
        ['A leader who adjusts their style based on the team and the situation is using:', ['Micromanagement', 'Only autocratic leadership', 'Hands-off neglect', 'Situational leadership'], 3, 'Different situations call for different approaches.'],
        ['After losing a big sale, which response shows a positive attitude?', ['Blaming the customer', 'Reflecting on what to improve and trying again', 'Giving up on sales', 'Complaining to coworkers all day'], 1, 'Learning from setbacks builds resilience.'],
        ['Openly admitting a mistake you made and fixing it shows:', ['Poor judgment', 'Weakness', 'Accountability', 'Disloyalty'], 2, 'Owning mistakes builds trust.']
      ]
    },

    mk_fin: {
      name: 'Financial Analysis', look: 'credit',
      guide: {
        icon: '💵',
        intro: 'The money side of marketing: profit, costs, financial statements, budgets, credit and return on investment.',
        sections: [
          ['Profit basics', '<p><strong>Gross profit</strong> = sales − cost of goods sold. <strong>Net profit</strong> = gross profit − operating expenses. <strong>Net profit margin</strong> shows how many cents of each sales dollar become profit.</p>'],
          ['Financial statements', '<p>The <strong>income statement</strong> shows revenue, expenses and profit over a period. The <strong>balance sheet</strong> shows assets, liabilities and owner\'s equity on a date, based on the equation <strong>assets = liabilities + owner\'s equity</strong>. The <strong>cash flow statement</strong> tracks money moving in and out.</p>'],
          ['Costs and break-even', '<p><strong>Fixed costs</strong> (rent, insurance) stay the same as sales change; <strong>variable costs</strong> (materials, commissions) rise with each unit. <strong>Contribution margin</strong> = price − variable cost per unit. <strong>Break-even units</strong> = fixed costs ÷ contribution margin.</p>'],
          ['Budgets, credit and ROI', '<p>Budgets plan and control spending; <strong>variance analysis</strong> compares budget with actual results. <strong>Accounts receivable</strong> is money customers owe the business; <strong>accounts payable</strong> is money it owes suppliers. Offering credit can raise sales but risks bad debts. <strong>ROI</strong> shows whether marketing spending pays off.</p>']
        ],
        vocab: [['Gross profit', 'Sales minus cost of goods sold.'], ['Net profit', 'Gross profit minus operating expenses.'], ['Contribution margin', 'Selling price minus variable cost per unit.'], ['Accounts receivable', 'Money customers owe the business.'], ['Cash flow', 'The movement of money into and out of a business.']],
        formulas: [['Net profit', 'Sales − Cost of goods sold − Operating expenses', '$80,000 − $50,000 − $18,000 = $12,000'], ['Net profit margin', 'Net profit ÷ Sales × 100', '$12,000 ÷ $80,000 × 100 = 15%'], ['Break-even units', 'Fixed costs ÷ (Price − Variable cost)', '$30,000 ÷ ($25 − $10) = 2,000 units'], ['Marketing ROI', '(Gain − Cost) ÷ Cost × 100', '($8,000 − $5,000) ÷ $5,000 × 100 = 60%']],
        notes: ['Back up any recommendation with a quick number: cost, expected return or break-even point. Judges notice.'],
        cheat: ['Gross profit = sales − COGS; net = gross − expenses', 'Assets = liabilities + owner\'s equity', 'Fixed costs stay flat; variable costs rise per unit', 'Break-even = fixed ÷ (price − variable)', 'Receivable = owed to you; payable = you owe']
      },
      flashcards: [
        ['Income statement vs. balance sheet', 'The income statement shows profit over a period; the balance sheet shows assets, liabilities and equity on a date.'],
        ['Contribution margin', 'Price minus variable cost per unit; the amount each sale adds toward fixed costs and profit.'],
        ['Accounts receivable vs. payable', 'Receivable is money customers owe you; payable is money you owe suppliers.'],
        ['Variance analysis', 'Comparing budgeted amounts with actual results to find and explain differences.']
      ],
      questions: [
        ['Sales minus cost of goods sold equals:', ['Gross profit', 'Net profit', 'Total assets', 'Owner\'s equity'], 0, 'Gross profit is what remains before operating expenses.'],
        ['Gross profit minus operating expenses equals:', ['Markup', 'Revenue', 'Sales', 'Net profit (before taxes)'], 3, 'Net profit is the bottom line.'],
        ['A shop has sales of $80,000, cost of goods sold of $50,000 and operating expenses of $18,000. What is its net profit?', ['$30,000', '$12,000', '$62,000', '$48,000'], 1, '$80,000 − $50,000 − $18,000 = $12,000.'],
        ['A business earns $12,000 net profit on $80,000 in sales. What is its net profit margin?', ['15%', '12%', '66.7%', '8%'], 0, '$12,000 ÷ $80,000 = 0.15, or 15%.'],
        ['An income statement shows:', ['Employee pay rates', 'What a company owns and owes on one date', 'Only the cash in the bank', 'Revenue, expenses and profit over a period of time'], 3, 'It answers "Did we make money this period?"'],
        ['A balance sheet shows:', ['Advertising results', 'Sales for a full year', 'Assets, liabilities and owner\'s equity at a point in time', 'Customer ratings'], 2, 'It is a snapshot of financial position.'],
        ['The basic accounting equation is:', ['Assets = Revenue − Expenses', 'Assets = Liabilities + Owner\'s equity', 'Profit = Assets + Liabilities', 'Equity = Sales × Price'], 1, 'Everything a business owns is financed by debt or owner investment.'],
        ['A budget helps a marketing department:', ['Plan and control spending to meet goals', 'Avoid tracking money', 'Spend without limits', 'Set competitors\' prices'], 0, 'Budgets turn goals into spending plans.'],
        ['Fixed costs are costs that:', ['Change with every unit sold', 'Stay the same regardless of sales volume, like rent', 'Are only taxes', 'Never have to be paid'], 1, 'Rent is owed whether you sell one item or a thousand.'],
        ['Variable costs:', ['Are always rent', 'Never change', 'Change with the number of units produced or sold', 'Are only executive salaries'], 2, 'Materials and commissions are typical variable costs.'],
        ['Cash flow refers to:', ['The value of inventory', 'Total yearly profit', 'Only credit card sales', 'Money moving into and out of a business'], 3, 'A business needs cash on hand to pay bills.'],
        ['A business can show a profit but still run short of cash if:', ['Customers pay slowly while its bills are due now', 'All sales are paid in cash immediately', 'It has no expenses', 'It owns its building outright'], 0, 'Profit on paper is not the same as cash in the bank.'],
        ['Accounts receivable is:', ['Cash in the register', 'Money the business owes suppliers', 'Money customers owe the business', 'The owner\'s investment'], 2, 'It comes from selling on credit.'],
        ['Accounts payable is:', ['Inventory on hand', 'Money customers owe the business', 'Profit for the year', 'Money the business owes its suppliers'], 3, 'Payables are short-term liabilities.'],
        ['A product sells for $25 and has a variable cost of $10 per unit. What is its contribution margin per unit?', ['$35', '$15', '$2.50', '$10'], 1, '$25 − $10 = $15.'],
        ['Fixed costs are $30,000, price is $25 and variable cost is $10 per unit. How many units must be sold to break even?', ['1,200 units', '2,000 units', '3,000 units', '857 units'], 1, '$30,000 ÷ ($25 − $10) = 2,000 units.'],
        ['Selling to customers on credit can raise sales but adds the risk of:', ['Free advertising', 'Higher sales tax rates', 'Lower inventory', 'Bad debts from customers who never pay'], 3, 'Credit policies should check customers\' ability to pay.'],
        ['A $5,000 promotion produced $8,000 in added gross profit. What is the return on investment?', ['60%', '160%', '37.5%', '3%'], 0, '($8,000 − $5,000) ÷ $5,000 = 0.60, or 60%.'],
        ['Variance analysis means:', ['Counting employees', 'Changing prices at random', 'Comparing budgeted amounts with actual results', 'Hiring outside auditors only'], 2, 'Big variances signal something to investigate.'],
        ['Which is a fixed cost for a retail store?', ['Sales commissions', 'The cost of each item sold', 'Monthly rent', 'Shipping cost per order'], 2, 'Rent does not change with sales volume.'],
        ['Financial statements matter to marketers because they:', ['Measure brand voice', 'Replace the need for research', 'Choose ad colors', 'Show whether marketing efforts are paying off in sales and profit'], 3, 'Marketing decisions must make financial sense.']
      ]
    },

    mk_ops: {
      name: 'Operations', look: 'saving',
      guide: {
        icon: '⚙️',
        intro: 'The daily work that keeps a business running: inventory, purchasing, quality, safety and efficiency.',
        sections: [
          ['What operations covers', '<p>Operations are the ongoing activities that keep a business working: buying supplies, managing inventory, keeping the building and equipment in shape, protecting people and property, and following <strong>standard operating procedures</strong> so tasks are done the same way every time.</p>'],
          ['Inventory and purchasing', '<p>Too little inventory causes <strong>stockouts</strong>; too much ties up cash and adds storage, insurance and spoilage costs. <strong>Safety stock</strong> is a cushion against surprises. A <strong>reorder point</strong> tells you when to order. <strong>Perpetual</strong> systems update records with every sale, while a <strong>physical inventory</strong> is an actual count. Buyers compare suppliers on quality, price, reliability and service.</p>'],
          ['Quality, safety and security', '<p><strong>Quality control</strong> checks that products and services meet standards, and <strong>continuous improvement</strong> makes small gains over time. <strong>OSHA</strong> sets U.S. workplace safety rules. Security procedures, like cash counts and limited key access, prevent theft. A <strong>business continuity plan</strong> keeps the business running during emergencies.</p>'],
          ['Efficiency and cost control', '<p>Technology, scheduled maintenance and smart scheduling raise efficiency. <strong>Expense control</strong> finds and cuts waste. Energy-saving and waste-reduction efforts can lower costs and support sustainability.</p>']
        ],
        vocab: [['Safety stock', 'Extra inventory kept to avoid running out.'], ['Reorder point', 'The inventory level that signals it is time to reorder.'], ['Standard operating procedure', 'Written steps for doing a routine task.'], ['Quality control', 'Checking that products or services meet standards.'], ['OSHA', 'The U.S. agency that sets and enforces workplace safety standards.']],
        formulas: [['Reorder point', 'Daily usage × Lead time (days) + Safety stock', '20 × 5 + 40 = 140 units'], ['Inventory turnover (at cost)', 'Cost of goods sold ÷ Average inventory at cost', '$240,000 ÷ $60,000 = 4 times']],
        notes: ['Operations ideas win points when they save money or time without hurting the customer experience.'],
        cheat: ['Too little stock = stockouts; too much = tied-up cash', 'Reorder point = daily use × lead time + safety stock', 'Perpetual = always updated; physical = actual count', 'OSHA = workplace safety', 'Continuous improvement = small, steady gains']
      },
      flashcards: [
        ['Reorder point', 'Daily usage × lead time + safety stock: when inventory hits this level, place an order.'],
        ['Perpetual vs. physical inventory', 'Perpetual updates records with each sale; physical is an actual hand count.'],
        ['Continuous improvement', 'Making small, ongoing improvements to processes, products and service.'],
        ['Business continuity plan', 'A plan for keeping operations running during emergencies or outages.']
      ],
      questions: [
        ['Business operations are:', ['Only the advertising', 'The ongoing day-to-day activities that keep a business running', 'Only hiring', 'Only selling'], 1, 'Operations support every other function.'],
        ['A store sells 20 units a day, deliveries take 5 days and it keeps 40 units of safety stock. What is its reorder point?', ['140 units', '100 units', '60 units', '25 units'], 0, '20 × 5 + 40 = 140 units.'],
        ['Safety stock is:', ['Stolen goods', 'Damaged goods', 'Extra inventory kept to prevent stockouts', 'Products on clearance'], 2, 'It cushions against late deliveries or demand spikes.'],
        ['A stockout happens when:', ['Sales are slow', 'Inventory is too high', 'Prices drop', 'A product a customer wants is not available'], 3, 'Stockouts lose sales and frustrate customers.'],
        ['Carrying too much inventory is costly because it:', ['Ties up cash and adds storage, insurance and spoilage costs', 'Raises sales automatically', 'Is free to store', 'Reduces shrink'], 0, 'Money in excess stock can\'t be used elsewhere.'],
        ['Purchasing (procurement) involves:', ['Selling products to customers', 'Selecting suppliers and buying the goods and services a business needs', 'Creating ads', 'Hiring employees'], 1, 'Good purchasing balances cost, quality and timing.'],
        ['When choosing a supplier, a business should compare:', ['Only which supplier is oldest', 'Only the supplier\'s logo', 'Only where the supplier\'s CEO lives', 'Quality, price, reliability and service'], 3, 'The cheapest supplier is not always the best value.'],
        ['Quality control means:', ['Checking products or services to make sure they meet standards', 'Lowering prices', 'Advertising high quality', 'Ignoring small defects'], 0, 'Catching problems early protects customers and the brand.'],
        ['Continuous improvement means:', ['Making one huge change every ten years', 'Changing nothing', 'Making small, ongoing improvements to processes', 'Cutting staff'], 2, 'Small gains add up over time.'],
        ['A standard operating procedure (SOP) is:', ['A sales pitch', 'Written step-by-step instructions for a routine task', 'A marketing slogan', 'A pricing law'], 1, 'SOPs keep tasks consistent and train new staff.'],
        ['Workplace safety rules mainly:', ['Are optional suggestions', 'Slow work down for no reason', 'Raise prices', 'Protect employees and customers from injury'], 3, 'Safety also prevents costly accidents and lawsuits.'],
        ['OSHA is the U.S. agency that:', ['Sets and enforces workplace safety standards', 'Regulates advertising claims', 'Prints money', 'Collects sales tax'], 0, 'OSHA stands for the Occupational Safety and Health Administration.'],
        ['Counting cash drawers at each shift change and limiting key access mainly help prevent:', ['Customer visits', 'Sales', 'Theft and losses', 'Promotions'], 2, 'Security procedures protect company assets.'],
        ['Cost of goods sold is $240,000 and average inventory at cost is $60,000. What is inventory turnover?', ['0.25 times', '4 times', '6 times', '180 times'], 1, '$240,000 ÷ $60,000 = 4.'],
        ['A perpetual inventory system:', ['Counts inventory only once a year', 'Updates inventory records continuously with each sale or delivery', 'Never tracks stock', 'Relies on guesses'], 1, 'Point-of-sale scanning keeps records current.'],
        ['A physical inventory is:', ['A customer receipt', 'A computer estimate only', 'A sales forecast', 'An actual count of the items on hand'], 3, 'Physical counts check whether records are accurate.'],
        ['Servicing equipment on a regular schedule helps a business:', ['Avoid costly breakdowns and downtime', 'Cause more breakdowns', 'Raise taxes', 'Lower quality'], 0, 'Preventive maintenance is cheaper than emergency repairs.'],
        ['Adding self-checkout and online appointment booking mainly improves:', ['Paperwork volume', 'Only shrink', 'Efficiency and customer convenience', 'Product ingredients'], 2, 'Technology can speed up service.'],
        ['Energy-saving and waste-reduction practices can:', ['Cut operating costs and support sustainability', 'Always raise costs', 'Damage the brand', 'Break the law'], 0, 'Lower utility bills go straight to profit.'],
        ['Expense control in operations means:', ['Throwing away receipts', 'Spending more each month', 'Monitoring spending and cutting unnecessary costs', 'Ignoring the budget'], 2, 'Controlling expenses protects thin margins.'],
        ['A business continuity plan prepares a company to:', ['Advertise more', 'Close permanently', 'Cancel its insurance', 'Keep operating during emergencies like storms or system outages'], 3, 'Planning ahead limits lost sales and data.']
      ]
    },

    mk_comm: {
      name: 'Communication & Professional Development', look: 'income',
      guide: {
        icon: '🗣️',
        intro: 'Clear speaking and writing, strong presentations and growing a career in marketing.',
        sections: [
          ['The communication process', '<p>A <strong>sender</strong> encodes a <strong>message</strong>, sends it through a <strong>channel</strong>, and a <strong>receiver</strong> decodes it and gives <strong>feedback</strong>. <strong>Barriers</strong> such as noise, jargon, distractions and assumptions block understanding. <strong>Nonverbal</strong> cues like eye contact, posture and tone carry meaning too.</p>'],
          ['Writing at work', '<p>Business emails need a clear subject line, a polite greeting, short paragraphs and a clear request. <strong>Memos</strong> share short internal updates; <strong>reports</strong> present findings and recommendations. Write for your audience: choose words, tone and detail that fit the reader.</p>'],
          ['Presenting to a judge', '<p>Greet the judge, state your purpose, organize points logically, use the judge\'s name, make eye contact, explain terms simply and close with a summary and a question check. Visual aids should support the message, not replace you.</p>'],
          ['Professional development', '<p>Marketing careers include research analyst, brand manager, social media specialist, sales representative, buyer and event planner. Build skills through school, certifications and work experience; <strong>network</strong> to build relationships; manage time by prioritizing; and set specific, time-bound career goals. In interviews, answer with the <strong>situation, action and result</strong>.</p>']
        ],
        vocab: [['Communication barrier', 'Anything that blocks understanding, like noise or jargon.'], ['Nonverbal communication', 'Messages sent through body language, facial expressions and tone.'], ['Memo', 'A short written message used inside an organization.'], ['Networking', 'Building professional relationships that lead to opportunities.'], ['Jargon', 'Specialized terms that outsiders may not understand.']],
        formulas: [],
        notes: ['Role-plays are scored on communication too: greet, organize, explain clearly, check for questions and thank the judge.'],
        cheat: ['Sender → message → channel → receiver → feedback', 'Barriers: noise, jargon, distractions', 'Email: subject, greeting, concise body, clear ask', 'Present: purpose, organized points, eye contact, summary', 'Interview answers: situation, action, result']
      },
      flashcards: [
        ['Communication process', 'Sender, message, channel, receiver and feedback.'],
        ['Nonverbal communication', 'Body language, eye contact, facial expressions and tone of voice.'],
        ['Networking', 'Building professional relationships that can lead to jobs, clients and advice.'],
        ['Situation-action-result answer', 'An interview answer that explains the situation, what you did and the outcome.']
      ],
      questions: [
        ['The steps of the communication process include:', ['Product, price, place and promotion', 'Sender, message, channel, receiver and feedback', 'Attention, interest, desire and action', 'Plan, budget, launch and review'], 1, 'Feedback confirms the message was understood.'],
        ['Which is a barrier to communication?', ['Asking for feedback', 'Clear, simple language', 'Steady eye contact', 'Background noise and unfamiliar jargon'], 3, 'Barriers block or distort the message.'],
        ['Using technical jargon with a customer who doesn\'t know the terms mainly causes:', ['Confusion and misunderstanding', 'Faster sales', 'Greater trust', 'Shorter conversations'], 0, 'Explain ideas in words the listener understands.'],
        ['A professional business email should have:', ['Slang and lots of emojis', 'All capital letters for emphasis', 'A clear subject line, a polite greeting and concise content', 'No subject line'], 2, 'Clear, polite emails get faster, better responses.'],
        ['Nonverbal communication includes:', ['Emails', 'Body language, facial expressions and eye contact', 'Written reports', 'Phone numbers'], 1, 'Nonverbal cues can support or contradict your words.'],
        ['When presenting to a judge, it is best to:', ['Speak as fast as possible', 'Read every word from your notes', 'Turn away while talking', 'Make eye contact, speak clearly and organize points logically'], 3, 'Confident, organized delivery is easier to follow.'],
        ['The purpose of a persuasive message is to:', ['Entertain only', 'Share data with no point of view', 'Convince the audience to accept an idea or take action', 'Confuse the reader'], 2, 'Persuasion uses benefits and evidence to move people.'],
        ['A memo is used mainly for:', ['Advertising to customers', 'Short written communication within a company', 'Legal contracts', 'Product labels'], 1, 'Memos share internal updates and instructions.'],
        ['Following directions correctly at work starts with:', ['Listening carefully and asking questions about anything unclear', 'Guessing what is wanted', 'Skipping the details', 'Doing it your own way'], 0, 'Clarifying up front prevents mistakes.'],
        ['A résumé should:', ['List every detail of your life', 'Clearly highlight relevant skills, experience and accomplishments', 'Use bright colors and slang', 'Run ten pages'], 1, 'Employers skim résumés quickly.'],
        ['Networking means:', ['Avoiding new people', 'Fixing computer networks', 'Building professional relationships that can lead to opportunities', 'Posting random content online'], 2, 'Many jobs and clients come through connections.'],
        ['A marketing professional who studies data to understand customers and markets is a:', ['Marketing research analyst', 'Pharmacist', 'Electrician', 'Airline pilot'], 0, 'Research analysts turn data into insights.'],
        ['Ongoing training and certifications matter in marketing because:', ['They lower pay', 'They completely replace work experience', 'They are never useful', 'Tools, platforms and trends change quickly'], 3, 'Lifelong learning keeps marketers current.'],
        ['In a job interview, a strong answer to "Tell me about a challenge you faced" should:', ['Describe the situation, what you did and the result', 'Blame other people', 'Avoid answering', 'Talk about unrelated hobbies'], 0, 'Specific stories show your skills in action.'],
        ['Time management improves most when you:', ['Skip planning', 'Try to do everything at once', 'Wait until the last minute', 'Prioritize tasks by importance and deadline'], 3, 'Priorities keep important work from slipping.'],
        ['Good meeting etiquette includes:', ['Interrupting often', 'Scrolling on your phone', 'Arriving on time, staying focused and letting others finish speaking', 'Arriving late'], 2, 'Respectful behavior builds a professional reputation.'],
        ['A formal business report usually includes:', ['Only pictures', 'An introduction, findings and recommendations', 'Opinions with no evidence', 'Jokes and slang'], 1, 'Reports help decision makers act on information.'],
        ['Employees\' public social media posts can affect their company because they:', ['Are illegal', 'Never matter', 'Are always private', 'Can reflect on the company\'s reputation'], 3, 'Many companies have social media policies.'],
        ['Writing for your audience means:', ['Writing the same way for everyone', 'Using the longest words possible', 'Choosing words, tone and detail that fit the readers', 'Ignoring who will read it'], 2, 'A message for customers reads differently from one for managers.'],
        ['"Become a marketing coordinator within two years of graduating" is an example of:', ['A specific, time-bound career goal', 'A daily to-do item', 'A hobby', 'A job description'], 0, 'Specific goals with deadlines are easier to plan for.'],
        ['Visual aids in a presentation should:', ['Contain paragraphs of tiny text', 'Support the message and be easy to read', 'Distract the audience', 'Replace speaking entirely'], 1, 'Simple visuals reinforce key points.']
      ]
    },

    mk_law: {
      name: 'Business Law & Marketing Ethics', look: 'taxes',
      guide: {
        icon: '⚖️',
        intro: 'The legal and ethical rules every marketer must follow: consumer protection, contracts, intellectual property and privacy.',
        sections: [
          ['Consumer protection', '<p>The <strong>Federal Trade Commission (FTC)</strong> fights deceptive and unfair practices, including false ads, fake "original" prices and undisclosed paid endorsements. The <strong>CAN-SPAM Act</strong> covers commercial email, <strong>COPPA</strong> protects the online privacy of children under 13, and the <strong>cooling-off rule</strong> lets buyers cancel certain door-to-door sales within three days.</p>'],
          ['Contracts and warranties', '<p>A valid contract needs an <strong>offer</strong>, <strong>acceptance</strong>, <strong>consideration</strong> (something of value exchanged), <strong>competent parties</strong> and a <strong>legal purpose</strong>. An <strong>implied warranty of merchantability</strong> means a product should work for its ordinary use. <strong>Product liability</strong> holds makers and sellers responsible for harm caused by defective products.</p>'],
          ['Intellectual property', '<ul><li><strong>Trademark:</strong> brand names, logos, slogans.</li><li><strong>Patent:</strong> inventions, for a limited time.</li><li><strong>Copyright:</strong> original creative works like music, writing and images.</li><li><strong>Trade secret:</strong> confidential information like a recipe.</li></ul>'],
          ['Ethics in marketing', '<p>Ethical marketers make honest, provable claims, disclose fees, avoid <strong>greenwashing</strong>, protect customer data and respect competitors. Business ownership also matters legally: a <strong>sole proprietor</strong> has unlimited personal liability, while corporate stockholders have <strong>limited liability</strong>.</p>']
        ],
        vocab: [['Consideration', 'Something of value each party gives in a contract.'], ['Trademark', 'Legal protection for brand names, logos and slogans.'], ['Product liability', 'Legal responsibility for harm caused by defective products.'], ['Greenwashing', 'Misleading claims that a product is environmentally friendly.'], ['Limited liability', 'Owners can lose only what they invested, not personal assets.']],
        formulas: [],
        notes: ['If a case involves a claim, a contest, customer data or a competitor\'s brand, mention the legal and ethical issue and how to handle it properly.'],
        cheat: ['FTC = deceptive ads; CAN-SPAM = email; COPPA = kids under 13', 'Contract: offer, acceptance, consideration, competent parties, legal purpose', 'Trademark = brand; patent = invention; copyright = creative work', 'Claims must be truthful and provable', 'Sole proprietor = unlimited liability']
      },
      flashcards: [
        ['Elements of a contract', 'Offer, acceptance, consideration, competent parties and a legal purpose.'],
        ['Trademark vs. patent vs. copyright', 'Trademark protects brand identity; patent protects inventions; copyright protects creative works.'],
        ['COPPA', 'A U.S. law limiting how websites and apps collect personal information from children under 13.'],
        ['Greenwashing', 'Making misleading environmental claims about a product or company.']
      ],
      questions: [
        ['A trademark protects:', ['Secret recipes', 'New inventions', 'Books and songs', 'Brand names, logos and slogans'], 3, 'Trademarks protect the identity of a brand.'],
        ['A patent protects:', ['An invention for a limited period of time', 'A company logo', 'A song', 'An advertising slogan'], 0, 'Patents give inventors exclusive rights for a set time.'],
        ['Copyright protects:', ['Brand names', 'Inventions', 'Original creative works like writing, music and images', 'Store locations'], 2, 'Using copyrighted work usually requires permission.'],
        ['A legally binding contract requires:', ['Only a handshake', 'Offer, acceptance, consideration, competent parties and a legal purpose', 'A signature in red ink', 'A lawyer in the room'], 1, 'Missing any element can make a contract unenforceable.'],
        ['In a contract, consideration is:', ['Being polite to the other party', 'Something of value exchanged by each party', 'Only a written signature', 'Time spent thinking about the deal'], 1, 'Money, goods, services or a promise can be consideration.'],
        ['The Federal Trade Commission (FTC) is mainly responsible for:', ['Protecting consumers from unfair and deceptive business practices', 'Printing money', 'Workplace safety', 'Collecting income tax'], 0, 'The FTC enforces truth-in-advertising rules.'],
        ['The CAN-SPAM Act regulates:', ['Patents', 'Food labels', 'Workplace safety', 'Commercial email messages'], 3, 'Marketing emails must include an easy way to unsubscribe.'],
        ['A customer can cancel certain door-to-door sales within three days under the:', ['Puffery rule', 'Patent rule', 'Cooling-off rule', 'Bait-and-switch rule'], 2, 'It protects buyers from high-pressure sales at home.'],
        ['Product liability means:', ['A special tax on products', 'Customers pay for every defect', 'Products can never be returned', 'Makers and sellers can be held responsible for harm caused by defective products'], 3, 'Safety testing and clear warnings reduce liability risk.'],
        ['An implied warranty of merchantability means:', ['A product will last forever', 'A product should work for its ordinary purpose', 'The seller must give a written guarantee', 'The product has no warranty at all'], 1, 'It applies even without a written warranty.'],
        ['Collecting personal information online from children under 13 is regulated by:', ['The Federal Reserve', 'OSHA', 'COPPA', 'The SEC'], 2, 'COPPA requires parental consent in many cases.'],
        ['Using a popular song in a commercial without permission violates:', ['Copyright law', 'Zoning law', 'Labor law', 'Tax law'], 0, 'Music must be licensed for commercial use.'],
        ['Greenwashing is:', ['A recycling program', 'Washing products with green soap', 'Making misleading claims that a product is environmentally friendly', 'Painting stores green'], 2, 'Environmental claims must be specific and true.'],
        ['An ethical marketer would:', ['Copy a competitor\'s logo', 'Hide important fees in tiny print', 'Exaggerate product test results', 'Make honest claims that can be backed up with evidence'], 3, 'Honesty builds long-term trust and avoids legal trouble.'],
        ['A trade secret is:', ['A public patent', 'Confidential business information, like a recipe, that gives a competitive edge', 'A copyrighted song', 'A registered trademark'], 1, 'Trade secrets are protected by keeping them confidential.'],
        ['Which is a deceptive pricing practice?', ['Advertising a fake "original price" to make a sale look bigger', 'Pricing an item at $9.99', 'Offering a bundle discount', 'Giving volume discounts'], 0, 'Reference prices must be real prices the item actually sold for.'],
        ['A sole proprietorship is a business that is:', ['Owned by two or more partners', 'Owned by many stockholders', 'Owned by one person who has unlimited personal liability', 'Always a nonprofit'], 2, 'The owner\'s personal assets can be used to pay business debts.'],
        ['Stockholders in a corporation generally have:', ['Personal responsibility for all company debts', 'Unlimited liability', 'No ownership rights', 'Limited liability'], 3, 'They can lose only the money they invested.'],
        ['Truth-in-lending rules require lenders to:', ['Hide interest rates', 'Clearly disclose credit terms, such as the annual percentage rate', 'Lend to everyone who applies', 'Set retail prices'], 1, 'Disclosure helps consumers compare credit offers.'],
        ['An ad that compares your product with a named competitor is legal when:', ['The claims are truthful and can be proven', 'You use their logo without permission', 'You exaggerate their flaws', 'You give no source for your claims'], 0, 'Comparative advertising is allowed if it is accurate.']
      ]
    }
  },
  questions: {
    mkt: [
      ['A snow-shovel maker focuses its marketing on customers in cold northern states. This is segmenting by:', ['Demographics', 'Psychographics', 'Behavior', 'Geography'], 3, 'Geographic segmentation groups customers by where they live, including climate.'],
      ['In marketing, an exchange happens when:', ['A customer gives something of value, usually money, to get something they want', 'Two countries trade goods', 'A customer returns a product', 'A traveler changes currency'], 0, 'Exchange is the core idea of marketing: both sides get value.'],
      ['A company\'s mission statement guides marketing by:', ['Setting each day\'s prices', 'Stating its purpose and values so decisions stay consistent', 'Listing every product it sells', 'Naming its competitors'], 1, 'Marketing choices should support the mission.'],
      ['Which is an example of secondary data for a coffee shop?', ['A taste test it runs this week', 'A survey of its own customers', 'A published industry report on coffee spending', 'Timing its own drive-through line'], 2, 'Secondary data was already collected by someone else for another purpose.'],
      ['A brand sold 4,500 units in a market where 30,000 units were sold in total. What is its market share by units?', ['45%', '6.7%', '15%', '30%'], 2, '4,500 ÷ 30,000 = 0.15, or 15%.'],
      ['Wants differ from needs because wants are:', ['Required by law', 'Things required to survive', 'Always cheaper than needs', 'Desires for specific products beyond basic necessities'], 3, 'Food is a need; a particular brand of pizza is a want.'],
      ['Marketing creates value mainly by:', ['Raising taxes', 'Helping the right products reach the right customers at the right time and price', 'Making products harder to find', 'Growing raw materials'], 1, 'Marketing connects products with the people who need them.'],
      ['A company that believes customers mainly want products that are affordable and easy to find follows the:', ['Production concept', 'Marketing concept', 'Societal marketing concept', 'Selling concept'], 0, 'The production concept focuses on efficient, low-cost production and wide availability.'],
      ['The societal marketing concept adds which idea to the marketing concept?', ['Ignoring customer needs', 'Selling as hard as possible', 'Considering the long-term well-being of society and the environment', 'Producing only the cheapest goods'], 2, 'It balances customer wants, company profit and society\'s interests.']
    ],
    product: [
      ['Product depth refers to:', ['How deep the store shelves are', 'The number of different product lines', 'The size of the package', 'The number of versions offered within one product line'], 3, 'A soda line with ten flavors and sizes has more depth than one with two.'],
      ['Product mix width refers to:', ['The number of different product lines a company offers', 'The number of flavors in one line', 'The width of the packaging', 'The number of stores selling the product'], 0, 'A company selling snacks, drinks and cereal has three lines.'],
      ['The stage of new product development where ideas are evaluated and weak ones dropped is:', ['Commercialization', 'Screening', 'Test marketing', 'Idea generation'], 1, 'Screening saves money by stopping poor ideas early.'],
      ['Commercialization is the stage when:', ['Ideas are first brainstormed', 'The product is launched fully into the market', 'A prototype is sketched', 'Costs are estimated for the first time'], 1, 'It is the final step of new product development.'],
      ['A sports drink brand uses its well-known name to launch protein bars. This is a:', ['Brand extension', 'Line extension', 'Private label', 'Planned obsolescence'], 0, 'A brand extension moves the name into a new product category.'],
      ['Co-branding means:', ['A brand changes its logo', 'A store sells its own label', 'Two brands partner on a single product', 'Two competitors fix prices'], 2, 'Each brand borrows strength from the other.'],
      ['A car ad stresses that the model is "the safest in its class." The product is positioned by:', ['Its distribution channel', 'Price alone', 'Its competitor\'s name', 'A specific attribute or benefit'], 3, 'Attribute positioning highlights one standout feature.'],
      ['A company voluntarily recalls a toy with a choking hazard. This mainly protects:', ['Packaging costs', 'Short-term sales', 'Competitors\' market share', 'Consumer safety and the company\'s long-term reputation'], 3, 'Acting quickly on safety builds trust.']
    ],
    price: [
      ['Price lining means:', ['Changing prices every hour', 'Lining up to pay', 'Offering products at a few set price points, like good, better and best', 'Matching every competitor exactly'], 2, 'Set price points make choosing easier for shoppers.'],
      ['Everyday low pricing (EDLP) means:', ['Pricing high, then running weekly sales', 'Keeping prices consistently low instead of running frequent sales', 'Raising prices on weekends', 'Pricing below cost every day'], 1, 'EDLP builds trust that prices are always fair.'],
      ['A supplier offers "2/10, net 30." This is a:', ['Cash discount for paying early', 'Trade discount for intermediaries', 'Seasonal discount', 'Quantity discount'], 0, 'The buyer gets 2% off by paying within 10 days; otherwise the full amount is due in 30.'],
      ['Under terms of 2/10, net 30, a buyer pays a $1,000 invoice in 7 days. How much does it pay?', ['$980', '$1,000', '$800', '$970'], 0, '$1,000 × 2% = $20 off, so $980.'],
      ['Geographic pricing takes into account:', ['The product\'s color', 'The customer\'s age', 'The time of day', 'Shipping costs to customers in different locations'], 3, 'Distant buyers may pay more for freight.'],
      ['An item costs $36 and sells for $60. What is the markup on retail (selling price)?', ['24%', '66.7%', '40%', '60%'], 2, '($60 − $36) ÷ $60 = 0.40, or 40%.'],
      ['A 24-ounce jar of salsa costs $3.60. What is the unit price?', ['$0.24 per ounce', '$0.15 per ounce', '$1.50 per ounce', '$6.67 per ounce'], 1, '$3.60 ÷ 24 = $0.15 per ounce.'],
      ['A ski shop offers lower prices on skis during the summer. This is a:', ['Trade discount', 'Cash discount', 'Seasonal discount', 'Loss leader'], 2, 'Seasonal discounts encourage buying in slow periods.']
    ],
    promo: [
      ['A push promotional strategy focuses on:', ['Promoting a product to wholesalers and retailers so they push it to consumers', 'Advertising directly to consumers so they ask stores for it', 'Raising the price', 'Avoiding all promotion'], 0, 'Trade incentives and sales calls push products through the channel.'],
      ['A pull promotional strategy focuses on:', ['Selling only through agents', 'Offering trade discounts to wholesalers only', 'Cutting the ad budget', 'Promoting directly to consumers so they ask retailers for the product'], 3, 'Consumer demand pulls the product through the channel.'],
      ['Institutional advertising promotes:', ['One product\'s price', 'The company\'s image or values rather than a specific product', 'A coupon', 'A competitor'], 1, 'It builds goodwill for the whole organization.'],
      ['Paying to have a product appear in a movie, show or online video is:', ['Personal selling', 'Public relations', 'Product placement', 'Couponing'], 2, 'Placement shows the product in a natural setting.'],
      ['When a manufacturer and a retailer share the cost of an ad featuring both, it is called:', ['Institutional advertising', 'Cooperative advertising', 'Comparative advertising', 'Publicity'], 1, 'Co-op ads stretch both partners\' budgets.'],
      ['An ad campaign cost $450 and earned 1,500 clicks. What is the cost per click?', ['$1.50', '$3.33', '$0.03', '$0.30'], 3, '$450 ÷ 1,500 = $0.30 per click.'],
      ['The headline of a print ad mainly serves to:', ['Grab attention and draw the reader into the ad', 'List legal disclaimers', 'Show the company address', 'Give the full product history'], 0, 'If the headline fails, readers skip the rest.'],
      ['A promotional message aimed at reminding loyal customers about a familiar product is called:', ['Reminder advertising', 'Informative advertising', 'Pioneering advertising', 'Comparative advertising'], 0, 'Mature products use reminder ads to stay top of mind.']
    ],
    sell: [
      ['In consultative selling, the salesperson:', ['Reads a memorized script to everyone', 'Acts as an advisor who helps solve the customer\'s problem', 'Pushes the most expensive item', 'Avoids asking questions'], 1, 'It builds long-term trust by focusing on needs.'],
      ['"Would you like it in black or silver?" is an example of a(n):', ['Objection', 'Merchandise approach', 'Alternative-choice close', 'Feature statement'], 2, 'It offers two options, both of which mean buying.'],
      ['Telling a customer that only two units remain at the sale price, when it is true, is a:', ['Feature-benefit statement', 'Service approach', 'Trial approach', 'Standing-room-only close'], 3, 'It encourages a decision now; it is only ethical when the claim is true.'],
      ['Starting a conversation by commenting on the product a customer is looking at is the:', ['Assumptive close', 'Service approach', 'Greeting approach', 'Merchandise approach'], 3, 'It connects right away to the customer\'s interest.'],
      ['The main weakness of the service approach ("May I help you?") is that:', ['It takes too long', 'It is illegal', 'Customers can easily answer "No, just looking"', 'It closes the sale too fast'], 2, 'Open, product-focused openers start better conversations.'],
      ['Rapport in selling means:', ['A friendly, trusting connection with the customer', 'A sales report', 'A price discount', 'A type of close'], 0, 'Customers buy more readily from people they trust.'],
      ['A sales quota is best described as:', ['A legal limit on prices', 'A sales goal set for a salesperson or team for a period', 'A customer complaint', 'A delivery schedule'], 1, 'Quotas help measure performance.'],
      ['Before meeting customers, a salesperson should prepare by:', ['Lowering the price in advance', 'Memorizing jokes', 'Learning product details and researching the customer\'s needs', 'Avoiding product training'], 2, 'Preparation builds confidence and credibility.']
    ]
  },
  flashcards: [
    ['Push vs. pull strategy', 'Push promotes to channel members; pull promotes to consumers so they ask for the product.', 'promo'],
    ['Cooperative advertising', 'A manufacturer and retailer share the cost of ads featuring both.', 'promo'],
    ['Brand extension', 'Using an existing brand name on a product in a new category.', 'product'],
    ['Screening (new products)', 'The step where new product ideas are evaluated and weak ones are dropped.', 'product'],
    ['Cash discount (2/10, net 30)', 'Take 2% off if paid within 10 days; otherwise the full amount is due in 30 days.', 'price'],
    ['Everyday low pricing', 'Keeping prices consistently low rather than relying on frequent sales.', 'price'],
    ['Alternative-choice close', 'Closing by offering two options, either of which means buying.', 'sell'],
    ['Consultative selling', 'Selling as an advisor who uncovers needs and solves problems.', 'sell'],
    ['Societal marketing concept', 'Satisfying customers at a profit while protecting society\'s long-term well-being.', 'mkt']
  ],
  blueprint: { mkt: 6, product: 6, price: 5, promo: 7, sell: 6, mk_chan: 4, mk_mim: 6, mk_plan: 3, mk_cust: 7, mk_econ: 12, mk_ei: 14, mk_fin: 9, mk_ops: 6, mk_comm: 8, mk_law: 1 }
});


/* Event-specific content. Event blueprints follow the Marketing cluster exam pattern: promotion, selling,
   product/service management and marketing-information management carry the most items. */
(function () {
  function bp(topic) {
    var b = { mk_mim: 10, promo: 11, sell: 9, product: 9, mkt: 4, price: 5, mk_chan: 5, mk_plan: 5, mk_cust: 4, mk_econ: 6, mk_ei: 7, mk_fin: 4, mk_ops: 4, mk_comm: 6, mk_law: 1 };
    b[topic] = 10;
    return b;
  }

  PFL_PLUS('aam', {
    questions: { apparel: [
      ['Ready-to-wear clothing is:', ['Only sold at fashion shows', 'Custom-made for one client', 'Secondhand clothing', 'Made in standard sizes for sale to the mass market'], 3, 'Ready-to-wear is produced in standard sizes and sold off the rack.'],
      ['Haute couture refers to:', ['Mass-produced basics', 'Exclusive, custom-made high fashion', 'Discount fashion', 'Athletic uniforms'], 1, 'Couture pieces are handmade to a client\'s measurements.'],
      ['The trickle-down theory says new styles:', ['Start with high-income or high-status buyers and spread to the mass market', 'Start on the street and move up to designers', 'Appear in all groups at the same time', 'Only come from sports teams'], 0, 'Styles move down from elite consumers to everyone else.'],
      ['A style that starts with young people on the street and is later adopted by luxury designers follows the:', ['Product life cycle', 'Trickle-down theory', 'Trickle-up theory', 'Wheel of retailing'], 2, 'Trickle-up (bottom-up) styles rise from street culture.'],
      ['A jacket costs the store $24 and is priced at $60. What is the markup on retail?', ['60%', '150%', '40%', '36%'], 0, '($60 − $24) ÷ $60 = 0.60, or 60%.'],
      ['A department sold 300 units of a sweater for $9,000. What is the average unit retail?', ['$3', '$27', '$300', '$30'], 3, '$9,000 ÷ 300 = $30 per unit.'],
      ['A size run is:', ['A fitness event', 'The range of sizes ordered for a single style', 'A markdown schedule', 'A clearance rack'], 1, 'Buyers plan how many of each size to order based on past sales.'],
      ['U.S. clothing labels must generally show:', ['Fiber content, country of origin and care instructions', 'The store\'s profit margin', 'The designer\'s phone number', 'The wholesale price'], 0, 'Labeling rules help shoppers know what they are buying and how to care for it.'],
      ['A capsule collection is:', ['A vitamin product line', 'A store\'s entire inventory', 'A small, focused set of coordinating pieces released together', 'A clearance sale'], 2, 'Capsules create urgency and easy outfit building.'],
      ['Apparel buyers visit market weeks and showrooms mainly to:', ['Sell clothing to consumers', 'View and order upcoming wholesale collections', 'Hire sales associates', 'Return damaged goods'], 1, 'Markets connect retail buyers with brands and manufacturers.'],
      ['A common way to reduce theft from fitting rooms is to:', ['Lock every rack', 'Close all fitting rooms permanently', 'Remove all mirrors', 'Limit and count the items each shopper takes in'], 3, 'Item limits and counts deter theft without hurting most shoppers.'],
      ['"Ship-from-store" in apparel retail means:', ['Online orders are filled using inventory from nearby stores', 'Stores close their online shop', 'Shoppers mail items back to the factory', 'Only warehouses ship orders'], 0, 'It uses store stock to speed delivery and reduce markdowns.'],
      ['Belts, scarves and jewelry are valuable to apparel stores because they usually:', ['Sell only during one month', 'Take up the most floor space', 'Never need displays', 'Earn higher margins and encourage add-on sales'], 3, 'Accessories complete outfits and raise the average sale.']
    ] },
    flashcards: [['Trickle-down vs. trickle-up', 'Trickle-down styles spread from elite buyers to the masses; trickle-up styles rise from street culture to designers.', 'apparel'], ['Average unit retail', 'Total sales dollars ÷ units sold for a style or department.', 'apparel']],
    scenarios: [
      ['aam-p1', 'The Resale Corner', 'Intermediate', 'A merchandising consultant for an independent apparel retailer.', 'Ms. Ibarra, 46, owner of a two-store teen clothing shop.',
        'Ms. Ibarra\'s customers are ages 14 to 24. Sales of new clothing are flat, and her customers talk constantly about resale apps. She is considering a "resale corner" that buys gently used items from customers for store credit and resells them. She worries it will cheapen her brand and take sales from new merchandise.',
        ['Explain why resale appeals to her target market.', 'Recommend how a resale section should be priced, stocked and displayed.', 'Address her concern about cannibalizing new merchandise.', 'Explain how to measure whether the resale corner succeeds.'],
        [['Won\'t used clothes make my store look cheap?', 'Curate carefully: accept only quality, on-trend items, display them neatly with clear signs and keep the section small at first.'], ['How do I price resale items?', 'Price below comparable new items, with set price tiers by brand and condition to keep it simple.'], ['Will people stop buying new clothes?', 'Store credit brings sellers back, and many will spend it plus cash on new items.'], ['How do I promote it?', 'Social media posts of new arrivals, trade-in events and messaging about sustainability and value.'], ['How do I know it\'s working?', 'Track resale sales, credit redemption, new customer counts and total sales per visit.']],
        'Every kid who walks into my store talks about selling clothes on resale apps. I am thinking about adding a used-clothing section, but I am worried it will hurt my brand. What do you think?', 'apparel'],
      ['aam-p2', 'Returns Are Eating Our Profit', 'Advanced', 'The e-commerce marketing manager for an apparel brand.', 'Mr. Kowalski, 58, the brand\'s chief operating officer.',
        'The brand\'s online return rate is 28%, mostly because of fit. Customers often order the same item in two sizes and return one. Each return costs about $11 to process, and many returned items must be marked down. Mr. Kowalski wants to start charging for all returns, but the marketing team fears losing customers to competitors with free returns.',
        ['Identify the causes and costs of the high return rate.', 'Recommend ways to reduce fit-related returns.', 'Evaluate the idea of charging for returns.', 'Explain how to measure improvement.'],
        [['Why not just charge for every return?', 'It may cut returns but can drive away customers; consider free returns for store drop-off or exchanges and a small fee for mailed refunds.'], ['How do we fix the fit problem?', 'Detailed size charts, fit reviews, model measurements, fit quizzes and videos showing the item on different body types.'], ['What about people who order two sizes?', 'Fit tools and "most customers chose their usual size" notes give confidence to order one.'], ['Can our stores help?', 'In-store returns bring shoppers in, cost less to process and often lead to new purchases.'], ['How will we track progress?', 'Return rate by product, reasons for return, cost per return and repeat purchase rate.']],
        'Almost three out of every ten online orders come back to us, and every return costs money. I want to charge customers for all returns. Marketing says that\'s a mistake. Convince me either way.', 'apparel']
    ],
    blueprint: bp('apparel')
  });

  PFL_PLUS('asm', {
    questions: { auto: [
      ['A repair order documents:', ['The dealership\'s monthly rent', 'Only the customer\'s phone number', 'The customer\'s concerns, the approved work, and the parts and labor charges', 'New car inventory'], 2, 'Repair orders create a clear record of what the customer authorized.'],
      ['Flat-rate labor pricing means customers are charged:', ['Only for parts', 'A set number of labor hours per job from a guide, regardless of actual time', 'By the minute the technician works', 'Nothing for labor'], 1, 'Flat-rate pricing gives customers a predictable price.'],
      ['A shop charges $120 per labor hour. A job books 2.5 hours plus $85 in parts. What is the total before tax?', ['$385', '$300', '$205', '$420'], 0, '$120 × 2.5 = $300; $300 + $85 = $385.'],
      ['Aftermarket parts are:', ['Parts made by the original manufacturer', 'Replacement parts made by companies other than the vehicle\'s original manufacturer', 'Stolen parts', 'Parts sold only at auctions'], 1, 'They can cost less, but quality varies by maker.'],
      ['A certified pre-owned vehicle is:', ['A car sold without any inspection', 'A brand-new car', 'A used vehicle that passed an inspection and comes with a manufacturer-backed warranty', 'A leased car that cannot be sold'], 2, 'Certification reduces the buyer\'s risk.'],
      ['State lemon laws protect buyers of:', ['Car insurance policies', 'Used cars sold "as is"', 'Bicycles', 'New vehicles with serious defects that repeated repairs fail to fix'], 3, 'Lemon laws can require a replacement or refund.'],
      ['Recommending an extra service in the service lane is ethical when:', ['The customer won\'t notice', 'It raises the bill the most', 'It genuinely benefits the customer and is explained honestly', 'It is required to meet a quota'], 2, 'Honest recommendations build long-term trust.'],
      ['Automaker customer satisfaction surveys sent after a visit mainly measure:', ['How satisfied customers were with the sales or service experience', 'Fuel economy', 'Tire pressure', 'Insurance rates'], 0, 'Dealers use these scores to improve and are often rewarded for high ones.'],
      ['At a dealership, "fixed operations" refers to:', ['New and used vehicle sales', 'The service and parts departments', 'The finance office', 'The car wash only'], 1, 'Fixed operations bring steady revenue even when car sales slow.'],
      ['At a dealership, "variable operations" refers to:', ['Building maintenance', 'The service department', 'The parts counter', 'New and used vehicle sales'], 3, 'Vehicle sales rise and fall with the economy.'],
      ['Auto detailing services focus on:', ['Deep cleaning and restoring a vehicle\'s appearance', 'Engine rebuilding', 'Vehicle financing', 'Insurance claims'], 0, 'Detailing can be a profitable add-on service.'],
      ['A trade-in allowance is:', ['A government rebate', 'A loan from a bank', 'The value a dealer gives for a customer\'s old vehicle toward a new purchase', 'A parts discount'], 2, 'Trade-ins lower the amount the buyer needs to pay or finance.'],
      ['Fleet sales are:', ['Used car auctions only', 'Sales of boats', 'One-car sales to teens', 'Sales of multiple vehicles to businesses or government agencies'], 3, 'Fleet buyers expect volume pricing and reliable service.']
    ] },
    flashcards: [['Fixed vs. variable operations', 'Fixed = service and parts (steady revenue); variable = vehicle sales (rise and fall with the economy).', 'auto'], ['Flat-rate labor', 'Charging a set number of guide hours per repair regardless of actual time spent.', 'auto']],
    scenarios: [
      ['asm-p1', 'Selling the Maintenance Plan', 'Intermediate', 'A finance and insurance (F&I) manager at a car dealership.', 'Mr. and Mrs. Patel, a couple in their 30s buying their first new SUV.',
        'The Patels are buying a $38,000 SUV. You offer a prepaid maintenance plan: $1,150 for three years of scheduled oil changes, tire rotations and inspections. Bought separately, those services would cost about $1,450. Mrs. Patel likes the savings; Mr. Patel thinks add-ons are "how dealers make their money" and wants to keep the payment low.',
        ['Determine the customers\' driving habits and needs.', 'Explain the plan\'s benefits and value honestly.', 'Respond to the concern about add-ons and the monthly payment.', 'Close or accept their decision professionally.'],
        [['Isn\'t this just a way to make more money off us?', 'Acknowledge the concern, then show the math: about $300 in savings plus convenience and protected resale value.'], ['How much will it add to our monthly payment?', 'Show the exact amount if financed, and the option to pay separately.'], ['What if we move away?', 'Explain the plan\'s transfer and refund rules clearly.'], ['Can we just pay as we go?', 'Yes. Respect their choice and remind them the service department will send reminders either way.'], ['What does it actually cover?', 'List the included services and anything not covered, like brakes or tires.']],
        'We are excited about the SUV, but I have heard that dealers make all their money on extras. Why would we want your maintenance plan?', 'auto'],
      ['asm-p2', 'The One-Star Review', 'Advanced', 'The marketing manager for a three-location tire and brake shop chain.', 'Ms. Bauer, 55, the chain\'s owner.',
        'A customer posted a one-star review claiming a technician pushed $600 of brake work she did not need. The post has been shared hundreds of times in a local community group. The shop\'s records show the pads were worn to 2 millimeters, but the advisor never showed her the parts or explained the measurements. Ms. Bauer wants to post the records to prove the customer wrong.',
        ['Explain how online reviews affect an auto service business.', 'Recommend how to respond publicly and privately.', 'Identify the process problem that caused the complaint.', 'Recommend steps to rebuild trust in the community.'],
        [['Shouldn\'t I just post her records and prove she\'s wrong?', 'Posting private records looks defensive and breaks trust. Respond politely and offer to talk directly.'], ['What should our public reply say?', 'Thank her, apologize for the poor explanation, and invite her to call the manager to review the work together.'], ['But the work really was needed. Why apologize?', 'You can apologize for the experience without admitting the repair was wrong.'], ['How do we stop this from happening again?', 'Show customers old parts and measurements, use photos and written estimates, and separate urgent from optional work.'], ['How do we win back the community?', 'Free brake inspections, transparent pricing, more reviews from happy customers and local involvement.']],
        'A customer is telling the whole town on social media that we ripped her off on brakes. I have proof the work was needed. I want to post it and shut this down. Good idea?', 'auto']
    ],
    blueprint: bp('auto')
  });

  PFL_PLUS('bsm', {
    questions: { bizsvc: [
      ['Value-based pricing for a service sets the price mainly according to:', ['Only the provider\'s costs', 'The value or results the client receives', 'The lowest competitor\'s price', 'The number of employees'], 1, 'If a service saves a client $50,000, a higher fee can be justified.'],
      ['A scope of work defines:', ['Exactly what tasks and deliverables a service project includes', 'The provider\'s office hours', 'Employee pay rates', 'The client\'s logo'], 0, 'A clear scope prevents disagreements later.'],
      ['Scope creep happens when:', ['A project finishes early', 'A client keeps adding work beyond the agreed project without changing price or deadline', 'A provider lowers prices', 'A contract is renewed'], 1, 'Change orders protect providers from unpaid extra work.'],
      ['Qualifying a business lead means checking whether the prospect has:', ['Many social media followers', 'A nice website', 'A real need, budget, authority to buy and a timeline', 'A large office'], 2, 'Qualifying keeps salespeople focused on likely buyers.'],
      ['A sales pipeline shows:', ['Shipping routes', 'Office plumbing', 'Product ingredients', 'Where each potential deal stands in the sales process'], 3, 'Pipelines help forecast revenue.'],
      ['A software company has 80 clients paying $250 a month. What is its monthly recurring revenue?', ['$2,500', '$3,330', '$20,000', '$200,000'], 2, '80 × $250 = $20,000 per month.'],
      ['A firm spent $12,000 on sales and marketing and won 30 new clients. What is its customer acquisition cost?', ['$400', '$360', '$36', '$4,000'], 0, '$12,000 ÷ 30 = $400 per client.'],
      ['Upselling an existing client to a higher service tier is often easier than winning a new client because:', ['New clients cost nothing to win', 'Existing clients never compare options', 'It is required by contract', 'Trust and a working relationship already exist'], 3, 'Proven results make the next sale easier.'],
      ['B2B service firms publish white papers mainly to:', ['Announce employee birthdays', 'Explain a business problem and solution in depth to show expertise', 'List prices only', 'Replace contracts'], 1, 'White papers build credibility with careful buyers.'],
      ['Derived demand means demand for a business service:', ['Is set by the government', 'Never changes', 'Comes only from consumers', 'Depends on demand for the products its clients sell'], 3, 'If restaurants get busier, demand for their cleaning and supply services rises.'],
      ['"Net 30" on an invoice means:', ['The full amount is due within 30 days', 'A 30% discount applies', 'The client pays in 30 installments', 'Payment is due in 30 hours'], 0, 'Net terms state when payment is due.'],
      ['A non-disclosure agreement protects:', ['A company\'s logo', 'Confidential information shared between businesses', 'Employee vacation time', 'Public advertising'], 1, 'NDAs are common before sharing client data or plans.'],
      ['Key account management focuses on:', ['Serving only new clients', 'Managing office keys', 'Giving the largest, most valuable clients dedicated attention', 'Cutting service for big clients'], 2, 'Losing a key account can hurt revenue badly.']
    ] },
    flashcards: [['Customer acquisition cost', 'Sales and marketing spending ÷ new clients won.', 'bizsvc'], ['Scope creep', 'Extra work added to a project beyond what was agreed, often without added pay.', 'bizsvc']],
    scenarios: [
      ['bsm-p1', 'Pricing the Design Studio', 'Beginner', 'A small business advisor.', 'Mr. Lindqvist, 33, who runs a two-person web design studio.',
        'Mr. Lindqvist charges $45 an hour for website work. Clients often question his hours, projects run long because clients keep adding requests, and income swings wildly from month to month. Two clients have asked whether he offers ongoing website updates.',
        ['Compare hourly, project and retainer pricing.', 'Recommend a pricing approach for his business.', 'Explain how a scope of work prevents scope creep.', 'Explain how recurring services can steady his income.'],
        [['Why do clients complain about my hours?', 'Hourly billing makes the final cost uncertain. Project pricing gives clients a clear total.'], ['How do I price a whole project?', 'Estimate hours, add a buffer, and consider the value to the client; put it in a written proposal.'], ['How do I stop endless changes?', 'A written scope of work with a set number of revision rounds and change orders for extras.'], ['What would a retainer look like?', 'A monthly fee for a set amount of updates, security checks and support.'], ['How do I know which pricing works best?', 'Track profit per project, client satisfaction and how steady monthly income becomes.']],
        'I charge by the hour, but clients argue about my time and my income is all over the place. Should I change how I price my work?', 'bizsvc'],
      ['bsm-p2', 'The Payroll Software Pitch', 'Advanced', 'An account executive for a payroll and HR software company.', 'Ms. Nakamura, 49, chief financial officer of a 300-employee manufacturing company.',
        'Ms. Nakamura\'s company processes payroll with spreadsheets and an outdated program. Errors caused two late paychecks this year. Your software costs $9 per employee per month, plus a $4,000 setup fee. The HR director supports switching, but the IT manager worries about data security and Ms. Nakamura must approve the budget.',
        ['Identify the needs of each member of the buying center.', 'Explain the value and return on investment of the software.', 'Respond to security and cost concerns.', 'Propose clear next steps to close the sale.'],
        [['What will this cost us per year?', '$9 × 300 × 12 = $32,400 a year, plus the $4,000 setup fee in year one.'], ['How does that pay for itself?', 'Fewer errors, hours saved on manual work, avoided penalties and better employee morale.'], ['My IT manager is worried about security. Is he right to be?', 'Address it directly: encryption, access controls, security certifications and a meeting with your security team.'], ['What if the switch disrupts payroll?', 'A guided implementation plan, a test run alongside the old system, and training.'], ['Why should I decide now?', 'Propose a pilot or a start date before the next quarter, without pressure tactics.']],
        'My HR director wants your software and my IT manager is nervous about it. I am the one who signs the check. Tell me why this is worth it.', 'bizsvc']
    ],
    blueprint: bp('bizsvc')
  });

  PFL_PLUS('fms', {
    questions: { grocery: [
      ['Category management in a grocery store means:', ['Pricing every item the same', 'Cleaning one aisle at a time', 'Hiring a manager for each employee', 'Managing a group of related products, like cereal, as one business unit'], 3, 'Category managers decide assortment, pricing, shelf space and promotions.'],
      ['Same-store sales compare:', ['Online sales with in-store sales', 'One chain\'s sales with a competitor\'s', 'Sales at stores open at least a year with their own sales a year earlier', 'Sales of the same product in different sizes'], 2, 'It shows growth without counting new store openings.'],
      ['Same-store sales were $4.0 million last year and $4.2 million this year. What is the growth?', ['20%', '5%', '4.2%', '2%'], 1, '($4.2M − $4.0M) ÷ $4.0M = 0.05, or 5%.'],
      ['Foodservice distributors mainly supply:', ['Restaurants, schools, hospitals and other places that prepare meals', 'Only home shoppers', 'Clothing stores', 'Car dealerships'], 0, 'Foodservice is a separate channel from retail grocery.'],
      ['A "sell-by" date mainly tells:', ['The price of the item', 'The customer the exact day food becomes unsafe', 'The farmer when to plant', 'The store how long to display the product for sale'], 3, 'Sell-by dates help stores rotate stock; many foods stay good after them.'],
      ['Shelf facings refer to:', ['The number of units of a product visible at the front of a shelf', 'The direction a store faces', 'Store employees at the front', 'Price tags on the back wall'], 0, 'More facings usually mean more visibility and sales.'],
      ['A trade promotion is:', ['A coupon mailed to shoppers', 'An incentive a manufacturer offers retailers, like a discount for featuring its product', 'A store\'s grand opening', 'A job fair'], 1, 'Trade promotions push products through the channel.'],
      ['Use of the "organic" label on U.S. foods is regulated by the:', ['SEC', 'OSHA', 'USDA', 'Federal Reserve'], 2, 'The U.S. Department of Agriculture sets organic standards.'],
      ['The cold chain refers to:', ['Frozen food coupons', 'A chain of ice cream shops', 'Keeping perishable foods at controlled temperatures from producer to store', 'Winter store hours'], 2, 'A break in the cold chain can spoil food and cause safety problems.'],
      ['A store sold 1,800 items in 150 transactions. What is the average number of items per basket?', ['1.2', '12', '120', '8.3'], 1, '1,800 ÷ 150 = 12 items.'],
      ['Convenience stores can charge higher prices mainly because customers value:', ['Membership fees', 'The largest selection', 'Bulk sizes', 'Location, speed and long hours'], 3, 'Shoppers pay extra to save time.'],
      ['A grocery chain creates a premium tier of its store brand mainly to:', ['Compete with national brands on quality, not just price', 'Raise slotting fees', 'Increase shrink', 'Avoid labeling rules'], 0, 'Premium private labels build loyalty and earn strong margins.'],
      ['Placing salsa and tortilla chips on a display together is an example of:', ['Category shrink', 'Price fixing', 'A trade promotion', 'Cross-merchandising complementary products'], 3, 'Related items displayed together raise basket size.']
    ] },
    flashcards: [['Category management', 'Running a group of related products as one business unit with its own goals for sales and profit.', 'grocery'], ['Cold chain', 'Temperature-controlled handling of perishable food from producer to shelf.', 'grocery']],
    scenarios: [
      ['fms-p1', 'Launching the Store Brand', 'Intermediate', 'A private label marketing manager for a regional grocery chain.', 'Mr. Okafor, 59, the chain\'s vice president of merchandising.',
        'The 30-store chain wants to launch its own store-brand line of 50 products, from pasta to cleaning supplies. Store brands would cost shoppers about 20% less than national brands while earning the chain higher margins. Mr. Okafor worries shoppers will see them as low quality and that national brand suppliers will be unhappy.',
        ['Explain the benefits of private label products for the chain and its shoppers.', 'Recommend positioning, packaging and pricing for the line.', 'Recommend in-store and digital promotion for the launch.', 'Explain how to measure success.'],
        [['Won\'t shoppers think store brands are cheap?', 'Use quality guarantees, attractive packaging and taste tests to build confidence.'], ['How should we price them?', 'Noticeably below national brands, often 15% to 25% less, while keeping strong margins.'], ['Where should they go on the shelf?', 'Right next to the national brand so shoppers can compare price and value.'], ['How do we get people to try them?', 'Sampling, introductory coupons, loyalty app offers and a satisfaction guarantee.'], ['How will we know it worked?', 'Track private label share of category sales, repeat purchases and gross margin.']],
        'We want to launch our own store brand, but I worry shoppers will think it is low quality. How do we make this work?', 'grocery'],
      ['fms-p2', 'Dinner Solutions at the Deli', 'Beginner', 'A deli and prepared foods manager at a neighborhood supermarket.', 'Ms. Romano, 52, the store manager.',
        'Many shoppers stop at the store between 5 and 6 p.m. on the way home from work, but the deli sells mostly sliced meat. Nearby restaurants and meal-kit delivery services are winning the dinner business. Ms. Romano wants ideas to sell more ready-to-eat and ready-to-cook meals.',
        ['Identify the needs of the after-work shopper.', 'Recommend prepared food products and pricing.', 'Recommend displays and promotions that drive dinner sales.', 'Explain how to control food waste and measure success.'],
        [['What do these shoppers want?', 'Fast, affordable, tasty meals with little cleanup, ready by 5 p.m.'], ['What should we sell?', 'Rotisserie chicken, family meal bundles, heat-and-eat entrees and side dishes.'], ['How do we price it?', 'Family bundles priced below restaurant takeout, with clear per-serving prices.'], ['Where should it go?', 'Near the entrance with a "dinner tonight" display and related items like salad and bread nearby.'], ['What about food we don\'t sell?', 'Forecast by day, cook in batches, mark down late in the evening and donate where allowed.']],
        'Shoppers pour in after work, but they skip the deli and grab takeout instead. How do we get them to buy dinner here?', 'grocery']
    ],
    blueprint: bp('grocery')
  });

  PFL_PLUS('mcs', {
    questions: { mcomm: [
      ['A content calendar is used to:', ['Plan what content will be posted, where and when', 'Track employee vacations', 'Count inventory', 'Schedule store deliveries'], 0, 'Planning ahead keeps messages consistent and timely.'],
      ['A post received 1,200 likes, comments and shares from 40,000 impressions. What is the engagement rate?', ['0.3%', '33%', '3%', '1.2%'], 2, '1,200 ÷ 40,000 = 0.03, or 3%.'],
      ['A campaign spent $2,400 and won 60 new customers. What is the cost per acquisition?', ['$24', '$40', '$60', '$144'], 1, '$2,400 ÷ 60 = $40 per customer.'],
      ['A brand spent $3,000 on ads that produced $12,000 in revenue. What is its return on ad spend?', ['1 to 4', '4 to 1', '3 to 1', '9 to 1'], 1, '$12,000 ÷ $3,000 = 4, so $4 in revenue for every $1 spent.'],
      ['A brand style guide sets rules for:', ['Store hours', 'Employee dress code only', 'Logo use, colors, fonts and brand voice', 'Product ingredients'], 2, 'Style guides keep every message looking and sounding consistent.'],
      ['Search engine optimization (SEO) aims to:', ['Improve a website\'s ranking in unpaid search results', 'Buy paid search ads', 'Send mass emails', 'Print brochures'], 0, 'SEO uses relevant content, keywords and site quality.'],
      ['Copywriting is:', ['Designing logos', 'Registering a copyright', 'Photocopying documents', 'Writing the persuasive words used in ads and marketing materials'], 3, 'Copywriters craft headlines, scripts and calls to action.'],
      ['A TV schedule reaches 40% of the target audience an average of 3 times. How many gross rating points (GRPs) does it deliver?', ['43', '120', '13.3', '37'], 1, 'GRPs = reach × frequency = 40 × 3 = 120.'],
      ['A storyboard is used to:', ['Write the media plan', 'Store finished ads', 'Track ad spending', 'Sketch the scenes of a video ad before it is produced'], 3, 'Storyboards help teams agree on the idea before spending on production.'],
      ['A customer persona is:', ['A celebrity spokesperson', 'A real customer\'s private data', 'A fictional profile that represents a key target customer', 'A company\'s mission'], 2, 'Personas help teams write messages for real needs.'],
      ['Native advertising is:', ['Paid content that matches the look of the platform where it appears and is labeled as sponsored', 'Advertising only in a company\'s home town', 'Free news coverage', 'A billboard'], 0, 'It must be clearly disclosed as paid.'],
      ['Attribution in digital marketing means:', ['Deciding which ads or channels deserve credit for a sale', 'Giving credit to a photographer', 'Assigning employees to accounts', 'Labeling product ingredients'], 0, 'Attribution helps marketers spend where results come from.'],
      ['A media buyer\'s main job is to:', ['Write ad scripts', 'Purchase ad space and time at the best price for the target audience', 'Design product packaging', 'Answer customer service calls'], 1, 'Media buyers negotiate placements that fit the media plan.']
    ] },
    flashcards: [['Gross rating points', 'Reach (as a percent of the audience) × average frequency.', 'mcomm'], ['Return on ad spend (ROAS)', 'Revenue from ads ÷ ad cost, often shown as a ratio like 4 to 1.', 'mcomm']],
    scenarios: [
      ['mcs-p1', 'Getting Teens to the Science Center', 'Intermediate', 'A marketing communications specialist at an agency.', 'Dr. Haddad, 57, executive director of a regional science center.',
        'The science center draws families with young children, but visits from teens ages 13 to 18 are low. The center is opening a new hands-on robotics and game-design lab and has a $20,000 budget for a three-month campaign. Its current ads use cartoon characters and the slogan "Fun for the whole family."',
        ['Write a campaign objective and key message for teens.', 'Recommend channels and a mix of paid, owned and earned media.', 'Explain how to keep the brand consistent while speaking to a new audience.', 'Explain how to measure results.'],
        [['Why doesn\'t our current advertising work for teens?', 'Cartoon, family-focused messages signal "for little kids." Teens need a message about creating, competing and showing off skills.'], ['What should the message be?', 'Something like "Build it. Code it. Own it." tied to the robotics and game-design lab.'], ['Where should we spend the money?', 'Short-form video ads, local creators, school partnerships, and a teen game-design challenge.'], ['How do we get free publicity?', 'A launch competition with local media coverage and student showcases.'], ['How will we know it worked?', 'Teen ticket sales, promo code use, social engagement and event sign-ups.']],
        'Families love us, but teenagers never come. We have a new robotics lab and twenty thousand dollars. How do we get teens through the door?', 'mcomm'],
      ['mcs-p2', 'The Creator Contract', 'Advanced', 'The social media manager for a skincare brand.', 'Ms. Delgado, 44, the brand\'s chief marketing officer.',
        'The brand plans to spend $60,000 on creator partnerships. One option is a single creator with 2 million followers for $50,000. Another is 25 smaller creators with 20,000 to 80,000 followers each, for $60,000 in total. Ms. Delgado also wants posts to look "natural," without mentioning that they are paid.',
        ['Compare large and smaller creators for reach, engagement and trust.', 'Recommend a creator strategy within budget.', 'Explain disclosure requirements and why they matter.', 'Explain how to track results.'],
        [['Isn\'t one huge creator better?', 'Big reach, but smaller creators often have higher engagement and more trusted, targeted audiences.'], ['Do we really have to say the posts are paid?', 'Yes. Advertising rules require clear disclosure, and hiding it risks fines and lost trust.'], ['How do we keep the content authentic?', 'Let creators use the product and speak in their own voice, within brand guidelines.'], ['How do we choose creators?', 'Audience fit, engagement rate, past brand work and values that match ours.'], ['How do we measure success?', 'Unique discount codes, tracked links, engagement rate, cost per acquisition and sales lift.']],
        'I have sixty thousand dollars for influencers. Do I go with one big star or a bunch of smaller creators? And I really don\'t want the posts to look like ads.', 'mcomm']
    ],
    blueprint: bp('mcomm')
  });

  PFL_PLUS('rms', {
    questions: { retail: [
      ['A buyer has $50,000 in planned purchases for the month and has already ordered $32,000. What is the open-to-buy?', ['$32,000', '$82,000', '$18,000', '$50,000'], 2, '$50,000 − $32,000 = $18,000 left to spend.'],
      ['Gross margin return on inventory investment (GMROI) measures:', ['Customer satisfaction', 'Total store sales', 'Employee productivity', 'Gross margin earned for each dollar invested in inventory'], 3, 'GMROI shows how profitable inventory is.'],
      ['A department earns $90,000 in gross margin with an average inventory at cost of $30,000. What is its GMROI?', ['3.0', '0.33', '60.0', '1.2'], 0, '$90,000 ÷ $30,000 = 3.0, or $3 of gross margin per $1 of inventory.'],
      ['A 4,000-square-foot store sells $1.2 million a year. What are its sales per square foot?', ['$480', '$3,000', '$30', '$300'], 3, '$1,200,000 ÷ 4,000 = $300.'],
      ['A grid store layout uses:', ['Curved, irregular fixtures', 'Long, parallel aisles, as in most grocery and drug stores', 'One central loop only', 'No fixtures at all'], 1, 'Grids are efficient for shoppers who know what they need.'],
      ['A free-form store layout:', ['Places all goods in a warehouse', 'Uses only parallel aisles', 'Arranges fixtures in an irregular, flowing pattern, common in boutiques', 'Has no checkout'], 2, 'Free-form layouts encourage browsing.'],
      ['A store had 2,000 visitors and 500 transactions in a day. What is its conversion rate?', ['40%', '4%', '25%', '2.5%'], 2, '500 ÷ 2,000 = 0.25, or 25%.'],
      ['Retail buyers often negotiate with vendors about:', ['Cost, payment terms, delivery dates and markdown support', 'The vendor\'s holiday party', 'The store\'s parking lot', 'Employee uniforms only'], 0, 'Good terms protect the retailer\'s margin.'],
      ['A $80 item is marked down to $60. What is the markdown percentage based on the original price?', ['33%', '25%', '20%', '75%'], 1, '$20 ÷ $80 = 0.25, or 25%.'],
      ['Electronic article surveillance (EAS) tags:', ['Replace barcodes completely', 'Show the item\'s price', 'Track employee hours', 'Set off an alarm if merchandise leaves the store without being deactivated'], 3, 'EAS tags deter shoplifting.'],
      ['A planogram reset means:', ['Restarting the cash register', 'Rearranging shelves to match a new planogram', 'Changing store hours', 'Repainting the store'], 1, 'Resets update assortments for seasons or new products.'],
      ['Shrinkage caused by pricing mistakes and receiving errors is called:', ['Vendor fraud', 'Shoplifting', 'Administrative (paperwork) error', 'Employee theft'], 2, 'Accurate records and training reduce paperwork shrink.'],
      ['Placing high-margin impulse items at the end of aisles uses which retail tool?', ['Open-to-buy', 'Planogram resets', 'Cycle counts', 'End-cap displays'], 3, 'End caps get heavy traffic and attention.']
    ] },
    flashcards: [['GMROI', 'Gross margin ÷ average inventory at cost: margin earned per dollar of inventory.', 'retail'], ['Sales per square foot', 'Annual sales ÷ selling space; shows how productive store space is.', 'retail']],
    scenarios: [
      ['rms-p1', 'Over Budget on Inventory', 'Advanced', 'A senior buyer for a home goods retailer.', 'Mr. Castellano, 54, the general merchandise manager.',
        'An assistant buyer committed $140,000 for fall when the plan allowed $110,000, leaving a negative open-to-buy. Sales are running 8% below plan, so stock is piling up, and holiday merchandise arrives in six weeks. Two vendors have offered to take back some unshipped orders if the retailer acts this week.',
        ['Explain open-to-buy and why going over it is a problem.', 'Recommend steps to bring inventory back in line.', 'Explain how markdowns and vendor negotiations fit in.', 'Recommend controls to prevent this in the future.'],
        [['How bad is this?', 'The department is $30,000 over plan while sales lag, which ties up cash and space and leads to heavy markdowns.'], ['What should we do first?', 'Cancel or delay unshipped orders with the vendors who offered, starting with the slowest categories.'], ['Should we mark things down now?', 'Take early, targeted markdowns on slow sellers; early markdowns usually cost less than late ones.'], ['Can we negotiate with other vendors?', 'Ask for return privileges, markdown money or later delivery dates.'], ['How do we keep this from happening again?', 'Weekly open-to-buy reviews, approval limits for buyers and planning tied to current sales trends.']],
        'We are thirty thousand dollars over our fall plan and sales are below forecast. Holiday goods land in six weeks. What do we do?', 'retail'],
      ['rms-p2', 'Should We Add Self-Checkout?', 'Beginner', 'An operations and merchandising associate at a variety store.', 'Ms. Whitfield, 61, the store owner.',
        'Lines at Ms. Whitfield\'s three registers get long on weekends, and some shoppers leave without buying. She is considering four self-checkout stations. She worries that self-checkout will increase theft and make the store feel less friendly to her many older, loyal customers.',
        ['Explain how checkout speed affects sales and satisfaction.', 'Weigh the benefits and risks of self-checkout.', 'Recommend ways to limit theft and keep service personal.', 'Explain how to measure results.'],
        [['Will self-checkout really help?', 'It can shorten lines at busy times and let staff help customers on the floor.'], ['Won\'t people steal more?', 'Some risk exists. Use an attendant, scale checks, cameras and clear signs.'], ['What about my older customers?', 'Keep staffed registers open and have an attendant ready to help anyone who wants it.'], ['Is there a cheaper option?', 'Schedule more cashiers during peak hours or add a mobile checkout device first.'], ['How will I know if it\'s working?', 'Track wait times, walkouts, shrink rate and customer feedback before and after.']],
        'Weekend lines are so long that people walk out. I am thinking about self-checkout, but I worry about theft and losing that friendly feel. What do you think?', 'retail']
    ],
    blueprint: bp('retail')
  });

  PFL_PLUS('sem', {
    questions: { sports: [
      ['Sponsorship activation means:', ['Extra marketing a sponsor does to bring the sponsorship to life, like booths or contests', 'Signing the sponsorship contract', 'Ending a sponsorship', 'Printing tickets'], 0, 'Activation turns a logo on a sign into real fan engagement.'],
      ['An event sold $54,000 in concessions to 6,000 fans. What is the per-capita spending?', ['$90', '$9', '$0.11', '$6'], 1, '$54,000 ÷ 6,000 = $9 per fan.'],
      ['Gate receipts are:', ['Stadium construction costs', 'Parking tickets', 'Receipts from the team store only', 'Revenue from ticket sales for an event'], 3, 'Gate receipts are a core revenue source for many teams.'],
      ['A "bandwagon fan" is someone who:', ['Supports a team mainly when it is winning', 'Has followed the team for decades', 'Works for the team', 'Never watches games'], 0, 'Marketing to casual fans differs from marketing to die-hard fans.'],
      ['Image transfer in sponsorship means:', ['Selling photos of players', 'Moving a logo from one jersey to another', 'Positive feelings about an event or team carry over to the sponsor\'s brand', 'Changing a team\'s colors'], 2, 'That is why sponsors choose properties that match their image.'],
      ['In a licensing deal, a royalty is:', ['A media rights payment', 'A fee paid to players', 'A ticket discount', 'A percentage of sales paid to the property owner for using its logo'], 3, 'Licensees pay royalties to the team, league or artist.'],
      ['A licensee sells $200,000 in team hats and owes a 12% royalty. How much does it pay the team?', ['$12,000', '$24,000', '$2,400', '$176,000'], 1, '$200,000 × 0.12 = $24,000.'],
      ['Category exclusivity in a sponsorship means:', ['The event has only one sponsor', 'The sponsor can sell only one product', 'Only one sponsor from each product category is allowed', 'Fans must buy one category of ticket'], 2, 'Exclusivity keeps competitors from sharing the spotlight.'],
      ['A team\'s own video channel and app are examples of:', ['Owned media', 'Earned media', 'Paid media', 'Licensed media'], 0, 'The team controls these channels.'],
      ['A team had 5,000 season ticket holders and 4,600 renewed. What is the renewal rate?', ['46%', '8%', '92%', '109%'], 2, '4,600 ÷ 5,000 = 0.92, or 92%.'],
      ['Tiered ticket pricing means:', ['Charging different prices based on seat location and view', 'Charging every seat the same', 'Giving all tickets away', 'Selling tickets only at the gate'], 0, 'Better seats cost more.'],
      ['An outdoor concert promoter writes a plan for storms and power outages. This is a:', ['Sponsorship package', 'Contingency (risk management) plan', 'Licensing agreement', 'Media buy'], 1, 'Planning for problems protects fans, revenue and reputation.'],
      ['Hospitality packages with private seating and catering mainly target:', ['Visiting players', 'Students on a tight budget', 'Referees', 'Businesses entertaining clients and employees'], 3, 'Corporate buyers use events to build relationships.']
    ] },
    flashcards: [['Sponsorship activation', 'Marketing a sponsor does to bring its sponsorship to life, like booths, contests and social campaigns.', 'sports'], ['Royalty', 'A percentage of licensed product sales paid to the owner of the logo or name.', 'sports']],
    scenarios: [
      ['sem-p1', 'Esports Night at the Arena', 'Intermediate', 'The event marketing manager for a 9,000-seat city arena.', 'Mr. Brennan, 50, the arena\'s general manager.',
        'The arena hosts hockey, concerts and family shows, but it sits empty about 120 nights a year. A regional esports league wants to hold a two-day tournament there. Mr. Brennan has never marketed an esports event and wonders whether people will really pay to watch others play video games in person.',
        ['Explain the esports audience and why live events appeal to them.', 'Recommend ticket pricing and packages.', 'Recommend promotion and sponsorship ideas.', 'Explain how to measure success.'],
        [['Will people really pay to watch video games?', 'Yes. Fans enjoy the crowd energy, meeting players and big-screen action, much like traditional sports.'], ['How should we price tickets?', 'Tiered pricing, two-day passes, student discounts and premium meet-and-greet packages.'], ['How do we reach these fans?', 'Streaming platforms, gaming communities, creators and school esports clubs.'], ['Who would sponsor this?', 'Gaming hardware, energy drinks, internet providers and local tech schools, with category exclusivity.'], ['How do we know it worked?', 'Attendance, per-capita spending, stream viewership, sponsor results and survey feedback.']],
        'An esports league wants to rent the arena for a weekend. I have no idea how to market this. Will anyone actually show up?', 'sports'],
      ['sem-p2', 'Season Ticket Renewals Are Slipping', 'Advanced', 'The ticket sales director for a minor league hockey team.', 'Ms. Yilmaz, 47, the team president.',
        'Season ticket renewals fell from 88% to 71% over two seasons. Exit surveys say holders felt "like just a number," could not use all of their games, and saw single-game tickets sold cheaper online. The team has 3,200 season ticket holders paying an average of $600 each.',
        ['Calculate the revenue impact of the renewal drop.', 'Identify reasons holders are leaving.', 'Recommend a retention and renewal plan.', 'Explain how to measure progress.'],
        [['How much is this costing us?', 'Going from 88% to 71% renewal on 3,200 holders loses about 544 more accounts, roughly $326,000 a year at $600 each.'], ['Why are people leaving?', 'Poor personal service, unused games and cheaper single-game prices that reduce the value of a season ticket.'], ['How do we make holders feel valued?', 'A dedicated account rep, member events, early access and exclusive perks.'], ['What about unused games?', 'Ticket exchange or flex plans that let holders swap or resell games easily.'], ['How do we protect season ticket value?', 'Guarantee holders the lowest price for their seats and avoid deep discounts on comparable single seats.']],
        'Our season ticket renewals keep dropping and holders say they feel like just a number. What is your plan to turn this around?', 'sports']
    ],
    blueprint: bp('sports')
  });
})();
