/* Team Decision Making events: a team of two gets a case study, 30 minutes to prepare
   and up to 15 minutes to present to a judge playing an executive. All content is original. */
(function () {
  function T(o) { o.team = true; o.group = 'Team decision making'; o.prepMin = 30; o.presentMin = 15; PFL_SERIES(o); }
  var YOU = 'You and your partner are ';

  T({
    id: 'bltdm', code: 'BLTDM', name: 'Business Law & Ethics Team Decision Making', base: 'pbm', cluster: 'Business Management & Administration',
    topic: 'bizlaw', topicName: 'Business Law in Practice', look: 'taxes',
    guide: {
      icon: '⚖️',
      intro: 'Applying business law and ethics to real decisions: contracts, liability, employment, privacy and doing the right thing.',
      sections: [
        ['Torts and liability', '<p>A <strong>tort</strong> is a wrong that causes harm, like <strong>negligence</strong> (failing to use reasonable care). Businesses can be liable for injuries on their property or caused by their products (<strong>product liability</strong>) and for employees\' actions on the job.</p>'],
        ['Contracts in business', '<p>Written contracts reduce disputes. When one side breaches, remedies include <strong>damages</strong> (money), <strong>specific performance</strong> (doing what was promised) or canceling the contract. Many disputes are settled through <strong>mediation</strong> or <strong>arbitration</strong> instead of court.</p>'],
        ['Privacy and data', '<p>Businesses that collect customer data must protect it, tell customers how it is used and follow privacy laws. Data breaches can bring fines, lawsuits and lost trust.</p>'],
        ['Making ethical decisions', '<p>A strong team answer names the legal issue and the ethical issue, lists who is affected (stakeholders), compares options and recommends the one that is legal, fair and sustainable for the business.</p>']
      ],
      vocab: [['Negligence', 'Failing to use reasonable care, causing harm to someone.'], ['Product liability', 'A business\'s legal responsibility for harm caused by its products.'], ['Arbitration', 'Settling a dispute with a neutral decision-maker instead of a court.'], ['Stakeholder', 'Anyone affected by a business decision: owners, employees, customers, community.']],
      formulas: [],
      notes: ['Split the case: one partner covers the legal side, the other the ethical and business side, then present one recommendation together.'],
      cheat: ['Tort = civil wrong; negligence = lack of reasonable care', 'Breach remedies: damages, specific performance, cancel', 'Mediation and arbitration avoid court', 'Name the legal issue, the ethical issue and the stakeholders']
    },
    flashcards: [
      ['Tort', 'A civil wrong that harms someone, such as negligence or defamation.'],
      ['Negligence', 'Failing to act with reasonable care, leading to harm.'],
      ['Product liability', 'Responsibility of makers and sellers for injuries caused by defective products.'],
      ['Mediation vs. arbitration', 'A mediator helps sides agree; an arbitrator makes a decision for them.'],
      ['Data privacy', 'Protecting customer information and using it only as customers were told.']
    ],
    questions: [
      ['A store leaves a spill on the floor for hours and a customer is hurt. The store may be liable for:', ['Negligence', 'Breach of contract', 'Copyright infringement', 'Insider trading'], 0, 'It failed to use reasonable care.'],
      ['A company sells a toy that breaks and injures a child. This is an issue of:', ['Antitrust', 'Product liability', 'Trademark law', 'Zoning'], 1, 'Makers and sellers can be responsible for defective products.'],
      ['A court orders a seller to deliver the unique painting it promised. This remedy is:', ['Compensatory damages', 'Arbitration', 'Specific performance', 'Rescission'], 2, 'It requires doing what the contract promised.'],
      ['In arbitration, the decision is made by:', ['The jury', 'The customer', 'The company CEO', 'A neutral arbitrator'], 3, 'Arbitration is a private alternative to court.'],
      ['A mediator\'s role is to:', ['Help both sides reach their own agreement', 'Issue a binding ruling', 'Represent one side', 'Enforce a law'], 0, 'Mediators guide; they don\'t decide.'],
      ['False statements that damage a business\'s reputation are:', ['Defamation', 'Negligence', 'Consideration', 'Arbitration'], 0, 'Spoken is slander; written is libel.'],
      ['An employer can be responsible for an employee\'s actions when they:', ['Happen on vacation', 'Happen while doing their job', 'Happen before hiring', 'Never'], 1, 'This is called vicarious liability.'],
      ['A company collects customer emails and sells them without telling customers. This mainly raises:', ['Patent issues', 'Tax issues', 'Privacy and ethics concerns', 'Zoning issues'], 2, 'Customers expect honesty about how data is used.'],
      ['A stakeholder is:', ['Only the owner', 'Only stockholders', 'A competitor only', 'Anyone affected by a business decision'], 3, 'Employees, customers and communities are stakeholders too.'],
      ['Which is an example of a whistleblower?', ['An employee who reports the company\'s illegal dumping to regulators', 'An employee who complains about the cafeteria menu', 'A manager who gives a worker a poor review', 'A customer who leaves a bad online review'], 0, 'A whistleblower reports illegal or unsafe practices inside an organization; many laws protect them from retaliation.'],
      ['A noncompete agreement limits an employee from:', ['Taking vacation', 'Working for a competitor for a period after leaving', 'Getting a raise', 'Joining a union'], 1, 'Rules on noncompetes vary by state.'],
      ['A business misstates a product\'s ingredients on its label. This violates:', ['Copyright law', 'Contract capacity rules', 'Consumer protection and labeling laws', 'Antitrust law'], 2, 'Labels must be truthful.'],
      ['A liability waiver is used to:', ['Raise prices', 'Hire workers', 'Patent ideas', 'Have customers accept certain risks before an activity'], 3, 'Waivers are common at gyms and trampoline parks.'],
      ['Which is the strongest reason to follow ethics beyond what the law requires?', ['Trust and long-term reputation', 'It is always cheaper short term', 'Competitors require it', 'It avoids all lawsuits'], 0, 'Reputation is hard to rebuild once lost.'],
      ['A company finds a safety defect in a product already sold. The best action is usually to:', ['Hide it', 'Issue a recall and inform customers', 'Raise the price', 'Wait for complaints'], 1, 'Recalls protect customers and limit liability.']
    ],
    scenarios: [
      ['bltdm-recall', 'The Faulty Charger', 'Advanced', YOU + 'legal and compliance advisors for an electronics company.', 'Ms. Carver, 56, the company\'s chief executive officer.',
        'The company sold 80,000 phone chargers. Engineers found a defect that caused 12 chargers to overheat; two caused minor burns. A recall would cost about $2 million. Some executives want to quietly fix future chargers and say nothing about the ones already sold.',
        ['Explain the company\'s possible product liability.', 'Explain the ethical issues and the stakeholders affected.', 'Compare a recall with staying quiet, including costs and risks.', 'Recommend a plan for the recall and communication.'],
        [['Isn\'t $2 million too expensive?', 'Compare it with lawsuits, fines, injuries and lost trust if the defect becomes public.'], ['Who is affected by this decision?', 'Customers, employees, retailers, shareholders and the brand\'s reputation.'], ['How should we tell customers?', 'A clear public notice, direct emails, and an easy way to get a free replacement.'], ['Can we limit legal risk?', 'Act quickly, cooperate with regulators and document every step.'], ['How do we prevent this next time?', 'Stronger testing, quality checks and a way for employees to report concerns.']],
        'Our engineers say twelve chargers overheated and two people were burned. A recall costs two million dollars. Some of my team want to fix it quietly going forward. What do you two recommend?'],
      ['bltdm-data', 'The Customer Data Deal', 'Intermediate', YOU + 'consultants advising a fitness app company.', 'Mr. Lowry, 49, the company\'s founder.',
        'A marketing company offered $400,000 a year to buy the app\'s user data, including workout habits and locations. The app\'s privacy policy is vague. The company needs money to grow, and Mr. Lowry says users "agreed to the terms anyway."',
        ['Explain the legal risks of selling user data.', 'Explain the ethical issues and how users might react.', 'Explain what a clear, honest privacy policy should include.', 'Recommend a decision and other ways to raise money.'],
        [['Users accepted our terms. Isn\'t that enough?', 'Vague terms may not meet privacy laws, and users expect honesty about their data.'], ['What could go wrong?', 'Fines, lawsuits, bad press and users deleting the app.'], ['Is location data especially risky?', 'Yes, it can reveal where people live and go, which raises safety concerns.'], ['Is there an ethical way to use data?', 'Clear opt-in consent, anonymized data and letting users choose.'], ['How else can we raise money?', 'Premium subscriptions, partnerships and investors.']],
        'A company wants to pay us four hundred thousand dollars a year for our users\' data. Our users agreed to our terms, so I think it\'s fine. Convince me otherwise, or tell me to do it.']
    ]
  });

  T({
    id: 'btdm', code: 'BTDM', name: 'Buying & Merchandising Team Decision Making', base: 'pmk', cluster: 'Marketing',
    topic: 'buying', topicName: 'Buying & Merchandise Planning', look: 'saving',
    guide: {
      icon: '🛍️',
      intro: 'How retail buyers choose what to sell, how much to buy, who to buy from and how to make it profitable.',
      sections: [
        ['The buyer\'s job', '<p>Buyers decide what merchandise a store carries. They study sales data, trends and customers, then choose vendors, negotiate prices and terms, and plan quantities within a budget.</p>'],
        ['Planning purchases', '<p><strong>Open-to-buy</strong> is the money left to spend in a period. Buyers plan an <strong>assortment</strong> balancing best sellers, new items and seasonal goods, and watch <strong>sell-through</strong> to reorder winners and mark down losers.</p>'],
        ['Working with vendors', '<p>Buyers negotiate cost, payment terms, shipping, minimum orders and return policies. Strong vendor relationships can bring exclusives and better terms.</p>']
      ],
      vocab: [['Vendor', 'A supplier that sells merchandise to a retailer.'], ['Initial markup', 'The first markup placed on merchandise when it is priced.'], ['Minimum order quantity', 'The smallest order a vendor will accept.'], ['Exclusive', 'A product only one retailer is allowed to sell.']],
      formulas: [['Open-to-buy', 'Planned purchases − Merchandise already on order', '$80,000 − $55,000 = $25,000'], ['Markup on retail', '(Retail − Cost) ÷ Retail × 100', '($50 − $30) ÷ $50 × 100 = 40%']],
      notes: ['Back every buying choice with data: sales history, sell-through, margin and the target customer.'],
      cheat: ['Buyers: data, trends, vendors, quantities, budget', 'Open-to-buy = planned purchases − on order', 'Reorder winners, mark down losers', 'Negotiate cost, terms, shipping and returns']
    },
    flashcards: [
      ['Retail buyer', 'The person who selects and purchases the merchandise a store sells.'],
      ['Vendor negotiation', 'Bargaining with suppliers over cost, terms, shipping and returns.'],
      ['Open-to-buy', 'Planned purchases minus merchandise already on order.'],
      ['Markup on retail', '(Retail price − cost) ÷ retail price.'],
      ['Assortment planning', 'Choosing the mix of products, styles, sizes and colors to carry.']
    ],
    questions: [
      ['Planned purchases are $80,000 and $55,000 is already on order. Open-to-buy is:', ['$135,000', '$55,000', '$25,000', '$80,000'], 2, '$80,000 − $55,000 = $25,000.'],
      ['An item costs $30 and retails for $50. Markup on retail is:', ['67%', '20%', '60%', '40%'], 3, '$20 ÷ $50 = 40%.'],
      ['A buyer should reorder an item mainly when it has:', ['High sell-through', 'Low sell-through', 'No sales', 'Many returns'], 0, 'Strong sellers deserve more stock.'],
      ['A vendor\'s minimum order quantity means:', ['The largest amount allowed', 'The smallest amount you must buy', 'The retail price', 'The return policy'], 1, 'Small stores may struggle to meet high minimums.'],
      ['Which is a good reason to choose a vendor with a higher cost?', ['A nicer logo', 'Longer emails', 'Better quality, reliability and return terms', 'No reason ever'], 2, 'Total value beats lowest price.'],
      ['Exclusive merchandise helps a retailer by:', ['Lowering prices to zero', 'Increasing competition', 'Removing branding', 'Giving shoppers a reason to buy only there'], 3, 'Exclusives build differentiation.'],
      ['Trade shows help buyers:', ['See new products and meet vendors', 'File taxes', 'Hire cashiers', 'Count inventory'], 0, 'Buyers discover trends and negotiate deals.'],
      ['Sales history helps a buyer mainly to:', ['Design logos', 'Forecast how much to buy', 'Set store hours', 'Write job ads'], 1, 'Past sales guide future orders.'],
      ['Buying too much of a trendy item risks:', ['Higher sales forever', 'Lower costs', 'Markdowns and lost margin when the trend fades', 'More exclusives'], 2, 'Trends can end quickly.'],
      ['Dating terms like "net 60" mean the retailer:', ['Gets a 60% discount', 'Returns goods in 60 hours', 'Must sell in 60 days', 'Pays the vendor within 60 days'], 3, 'Longer terms help retailers\' cash flow.'],
      ['A buyer compares two vendors\' costs, quality, delivery time and terms. This is:', ['Vendor evaluation', 'Visual merchandising', 'Payroll', 'Advertising'], 0, 'Choosing the right supplier matters.'],
      ['A store\'s private label line is planned by:', ['Customers only', 'Buyers working with manufacturers', 'The government', 'Cashiers'], 1, 'Private labels need product development and buying.'],
      ['Initial markup must be high enough to cover:', ['Only rent', 'Only taxes', 'Costs, markdowns, shrinkage and profit', 'Nothing'], 2, 'Buyers plan for future price reductions.'],
      ['Consignment means:', ['The retailer buys everything up front', 'Items are free', 'Vendors own the store', 'The retailer pays the vendor only for items that sell'], 3, 'It lowers the retailer\'s risk.'],
      ['A buyer\'s best source for what customers want is often:', ['Sales data and customer feedback', 'A guess', 'Competitors\' employees', 'Old catalogs only'], 0, 'Data and feedback reduce risk.']
    ],
    scenarios: [
      ['btdm-holiday', 'Holiday Buying Plan', 'Intermediate', YOU + 'assistant buyers for a regional department store.', 'Ms. Ibarra, 52, the store\'s general merchandise manager.',
        'You have $120,000 of open-to-buy for holiday toys and games. Last year, licensed movie toys sold out by early December, while $30,000 of board games were marked down 50% in January. Two vendors offer different deals: one has lower costs but requires large minimum orders; the other costs 8% more but allows reorders and returns.',
        ['Analyze last year\'s results and what they mean for this year.', 'Recommend how to divide the open-to-buy.', 'Compare the two vendors and recommend one or both.', 'Explain how you will track sales and adjust during the season.'],
        [['How much should go to licensed toys?', 'More than last year, since they sold out, with reorders planned.'], ['Why not just pick the cheaper vendor?', 'Big minimums risk leftovers. Flexibility and returns can be worth the 8%.'], ['What do we do about board games?', 'Buy fewer, focus on proven sellers and bundle them.'], ['How will we know if plans are working?', 'Track weekly sell-through and reorder or mark down quickly.'], ['What if a hot toy appears mid-season?', 'Keep part of the budget open for fast reorders.']],
        'We have one hundred twenty thousand dollars for holiday toys. Last year we sold out of some things and got stuck with others. What is your buying plan?'],
      ['btdm-vendor', 'The Vendor Negotiation', 'Advanced', YOU + 'buyers for a home goods store chain.', 'Mr. Kessler, 58, sales director for a cookware manufacturer.',
        'The chain wants to carry Mr. Kessler\'s cookware line in 25 stores. His offer: $45 cost per set, 500-set minimum per order, net 30 terms and no returns. Similar sets retail for $89. Your chain wants a lower cost, a smaller first order, longer terms (net 60) and some returns.',
        ['Calculate markup at his proposed cost.', 'Explain what terms matter to the chain and why.', 'Negotiate a deal that works for both sides.', 'Explain what the chain can offer the vendor in return.'],
        [['Why should I lower my price?', 'Offer volume over time, prime displays and promotion in 25 stores.'], ['What markup would you get at $45?', '($89 − $45) ÷ $89 is about 49% on retail.'], ['Why do you need returns?', 'A new line is a risk; returns or markdown money share that risk.'], ['What if I can\'t do net 60?', 'Trade for something else, like a lower minimum or a small discount.'], ['What do I get from this deal?', 'Exposure, a long-term partner and possible future orders.']],
        'My cookware is a great line and I have offered you a fair deal. What exactly do you want to change, and why should I agree?']
    ]
  });

  T({
    id: 'etdm', code: 'ETDM', name: 'Entrepreneurship Team Decision Making', base: 'pbm', cluster: 'Entrepreneurship',
    topic: 'entgrowth', topicName: 'Growing a Small Business', look: 'investing',
    guide: {
      icon: '🌱',
      intro: 'The decisions business owners face as they grow: expanding, hiring, financing and staying competitive.',
      sections: [
        ['Ways to grow', '<p>Businesses grow by selling more to current customers, reaching new markets, adding products, opening new locations, franchising or selling online. Each path needs money, people and planning.</p>'],
        ['Growing pains', '<p>Growth can strain cash flow, quality and the owner\'s time. Successful owners <strong>delegate</strong>, build systems and hire carefully before growth overwhelms them.</p>'],
        ['Exit strategies', '<p>Owners eventually plan how to leave: selling the business, passing it to family or employees, or merging. Planning early raises the business\'s value.</p>']
      ],
      vocab: [['Scalability', 'A business\'s ability to grow without costs rising as fast as sales.'], ['Expansion', 'Growing a business through new locations, products or markets.'], ['Exit strategy', 'An owner\'s plan to leave or sell the business.'], ['Market penetration', 'Selling more of current products to current markets.']],
      formulas: [['Growth rate', '(This year − Last year) ÷ Last year × 100', '($230,000 − $200,000) ÷ $200,000 × 100 = 15%']],
      notes: ['Show the judge you weighed risk: what could go wrong with growth and how you would handle it.'],
      cheat: ['Grow: more customers, new markets, products, locations, online', 'Growth strains cash and quality', 'Delegate and build systems', 'Plan an exit strategy early']
    },
    flashcards: [
      ['Scalability', 'The ability to grow sales without costs rising as fast.'],
      ['Market penetration', 'Selling more of existing products to existing customers.'],
      ['Diversification (business)', 'Adding new products or markets to reduce dependence on one.'],
      ['Exit strategy', 'How an owner plans to leave the business, like selling it.'],
      ['Growth rate', '(This period − last period) ÷ last period.']
    ],
    questions: [
      ['Sales grew from $200,000 to $230,000. The growth rate is:', ['30%', '15%', '13%', '115%'], 1, '$30,000 ÷ $200,000 = 15%.'],
      ['A bakery starts selling to new customers in a nearby city. This is:', ['Market penetration', 'Product development', 'Market development', 'Liquidation'], 2, 'Existing products, new market.'],
      ['A business is scalable when:', ['Costs grow faster than sales', 'It cannot grow', 'It has one customer', 'Sales can grow much faster than costs'], 3, 'Software is often highly scalable.'],
      ['A common danger of growing too fast is:', ['Running out of cash', 'Too much profit', 'Too few customers', 'Low demand'], 0, 'Growth requires money before it pays back.'],
      ['Franchising a business lets the owner grow by:', ['Closing stores', 'Using franchisees\' money and effort', 'Avoiding all rules', 'Lowering quality'], 1, 'Franchisees pay fees and fund their own locations, so the brand grows with less of the owner\'s money.'],
      ['An owner who tries to do every task alone as the business grows will likely:', ['Grow faster', 'Lower costs forever', 'Become a bottleneck and burn out', 'Improve quality automatically'], 2, 'Delegating is essential.'],
      ['Adding a coffee bar to a bookstore is an example of:', ['Market penetration', 'Liquidation', 'Downsizing', 'Adding a new product line'], 3, 'It adds a new product line and revenue source (product development or related diversification), not more of the same books.'],
      ['An exit strategy is:', ['An owner\'s plan to leave or sell the business', 'A fire escape', 'A marketing slogan', 'A loan type'], 0, 'Planning early protects value.'],
      ['Before opening a second location, an owner should first:', ['Sign a lease immediately', 'Research the market and project costs and sales', 'Hire 50 people', 'Stop marketing'], 1, 'Research reduces risk.'],
      ['Which is an advantage of selling online for a small store?', ['No shipping costs ever', 'No competition', 'Reaching customers beyond the local area', 'No need for marketing'], 2, 'E-commerce widens the market.'],
      ['A business that relies on one customer for 70% of sales faces:', ['No risk', 'Guaranteed growth', 'Lower costs', 'High risk if that customer leaves'], 3, 'Diversifying customers reduces risk.'],
      ['Standard operating procedures help a growing business by:', ['Keeping quality consistent as more people do the work', 'Slowing everything down', 'Raising costs only', 'Removing training'], 0, 'Systems make growth manageable.'],
      ['Selling a business to employees over time is one type of:', ['Recall', 'Exit strategy', 'Tariff', 'Promotion'], 1, 'Employee buyouts keep the business local.'],
      ['Competitive analysis helps an entrepreneur:', ['Copy competitors exactly', 'Avoid customers', 'Find ways to stand out from rivals', 'Raise taxes'], 2, 'Know competitors\' strengths and weaknesses.'],
      ['A business owner\'s best first source of growth ideas is often:', ['Guesswork', 'Lowering prices only', 'Ignoring trends', 'Current customers\' feedback'], 3, 'Customers tell you what they want next.']
    ],
    scenarios: [
      ['etdm-second', 'The Second Shop', 'Intermediate', YOU + 'consultants for a small business development center.', 'Mrs. Duarte, 54, owner of a popular ice cream shop.',
        'Mrs. Duarte\'s shop earns $95,000 profit a year with long lines in summer and slow winters. She is considering a second shop across town ($180,000), a food truck ($70,000), or selling pints in local grocery stores. She works 70 hours a week and has no manager.',
        ['Compare the three growth options.', 'Explain the risks of each, including seasonality and her time.', 'Explain what she must put in place before growing.', 'Recommend one option with a plan.'],
        [['Which option is least risky?', 'Grocery pints or the truck cost less and help with slow seasons; the shop costs most.'], ['How do I handle winter?', 'Grocery pints, catering, seasonal flavors and events.'], ['How can I run two locations when I already work 70 hours?', 'Hire and train a manager and create written procedures first.'], ['How do I pay for this?', 'Savings, an SBA-backed loan, or starting small and reinvesting profits.'], ['What should I do first?', 'Hire a manager, test the market with one option and measure results.']],
        'My ice cream shop has lines out the door in summer. I want to grow, but I can\'t decide between a second shop, a food truck or selling in grocery stores. And honestly, I am already exhausted. What should I do?'],
      ['etdm-competitor', 'The Big Box Store Arrives', 'Advanced', YOU + 'business advisors.', 'Mr. Okonkwo, 61, owner of a local hardware store for 25 years.',
        'A national home improvement chain is opening two miles away with lower prices and a huge selection. Mr. Okonkwo\'s store has loyal customers, knowledgeable staff and offers key cutting, tool repair and delivery. He fears he will be forced to close.',
        ['Analyze his strengths and the threats from the chain.', 'Recommend ways to compete without matching all prices.', 'Explain marketing that highlights his advantages.', 'Recommend a long-term plan, including an exit strategy.'],
        [['How can I compete with their prices?', 'Don\'t compete on price alone. Compete on service, expertise, convenience and community.'], ['What makes my store special?', 'Expert advice, repairs, delivery, quick in-and-out trips and local roots.'], ['Should I add new services?', 'Yes, like contractor accounts, workshops or rentals.'], ['How do I market this?', 'Local social media, community events and "shop local" messaging.'], ['What if it doesn\'t work?', 'Plan options early, like selling to employees or a buyer.']],
        'A giant home improvement store is opening two miles from me. I have been here twenty-five years. Am I finished, or is there a way to survive?']
    ]
  });

  T({
    id: 'ftdm', code: 'FTDM', name: 'Financial Services Team Decision Making', base: 'pfn', cluster: 'Finance',
    topic: 'finsvc', topicName: 'Financial Services', look: 'credit',
    guide: {
      icon: '🏦',
      intro: 'How banks, credit unions and financial firms serve customers: accounts, lending, advising, technology and trust.',
      sections: [
        ['Products and services', '<p>Financial institutions offer checking and savings accounts, loans, credit cards, investment and retirement services, insurance and financial advice. Fees and interest are their main sources of revenue.</p>'],
        ['Serving customers', '<p>Customers choose financial firms based on trust, fees, convenience and service. Mobile banking, online tools and personal relationships all matter. <strong>Financial literacy</strong> programs build trust and future customers.</p>'],
        ['Regulation and risk', '<p>Financial services are heavily regulated to protect customers. Firms must manage credit risk, prevent fraud, protect data and follow lending and privacy laws.</p>']
      ],
      vocab: [['Fintech', 'Financial technology, like mobile payment and online lending apps.'], ['Net interest margin', 'The difference between interest earned on loans and paid on deposits.'], ['Cross-selling', 'Offering existing customers additional financial products.'], ['Financial literacy', 'The knowledge and skills to manage money well.']],
      formulas: [['Interest spread', 'Loan rate − Deposit rate', '7.5% − 2.0% = 5.5 percentage points']],
      notes: ['Financial services judges want customer trust and compliance in every recommendation.'],
      cheat: ['Revenue from interest and fees', 'Customers want trust, low fees, convenience', 'Fintech competes on speed and ease', 'Regulation protects customers']
    },
    flashcards: [
      ['Fintech', 'Technology companies offering financial services like payments and lending.'],
      ['Interest spread', 'The difference between loan interest and deposit interest.'],
      ['Cross-selling', 'Offering more products to current customers, like a credit card to a checking customer.'],
      ['Customer acquisition cost', 'What it costs to win a new customer.'],
      ['Compliance', 'Following the laws and regulations that apply to a business.']
    ],
    questions: [
      ['Banks earn much of their money from:', ['The spread between loan and deposit interest', 'Selling groceries', 'Ticket sales', 'Tariffs'], 0, 'They lend at higher rates than they pay depositors.'],
      ['A bank pays 2% on savings and charges 7.5% on loans. The spread is:', ['9.5 points', '5.5 points', '3.75 points', '2 points'], 1, '7.5 − 2.0 = 5.5.'],
      ['Fintech companies compete with banks mainly through:', ['More branches', 'Higher fees always', 'Speed, convenience and technology', 'Paper forms'], 2, 'Apps make services fast and easy.'],
      ['Offering a car loan to a checking customer is:', ['Insider trading', 'Underwriting', 'Factoring', 'Cross-selling'], 3, 'It deepens the relationship.'],
      ['Why do banks run financial literacy workshops?', ['To build trust and future customers', 'Because it is illegal not to', 'To raise fees', 'To avoid customers'], 0, 'Educated customers make better financial choices.'],
      ['Compliance in financial services means:', ['Advertising heavily', 'Following laws and regulations', 'Lowering rates', 'Hiring tellers'], 1, 'Violations bring fines and lost trust.'],
      ['Which helps a bank prevent fraud?', ['Ignoring alerts', 'Sharing passwords', 'Monitoring unusual account activity', 'Removing ID checks'], 2, 'Fraud detection protects customers.'],
      ['Customer acquisition cost is:', ['A loan fee', 'A tax', 'An ATM fee', 'What it costs to win a new customer'], 3, 'Firms compare it with the customer\'s long-term value.'],
      ['Which group is often underserved by traditional banks?', ['People without bank accounts (unbanked)', 'Large corporations', 'Bank employees', 'Investors'], 0, 'Low-fee accounts can bring them in.'],
      ['Overdraft fees are controversial because they:', ['Help customers save', 'Often hit customers with the least money', 'Are always illegal', 'Lower bank revenue'], 1, 'Many banks have reduced them.'],
      ['A robo-advisor is:', ['A bank robot greeter', 'A loan officer', 'An automated online investment service', 'An ATM'], 2, 'It builds portfolios with algorithms at low cost.'],
      ['Know your customer (KYC) rules require banks to:', ['Know their hobbies', 'Share data publicly', 'Avoid new customers', 'Verify customers\' identities'], 3, 'KYC helps prevent fraud and money laundering.'],
      ['A credit union might attract members by offering:', ['Lower fees and better rates', 'Higher fees', 'Fewer services', 'No insurance'], 0, 'Member ownership lets them return value.'],
      ['Why do banks care about customer retention?', ['They never use products', 'Long-term customers use more products over time', 'It is required', 'It lowers deposits'], 1, 'Keeping customers is cheaper than replacing them.'],
      ['Which is a risk of lending to borrowers with weak credit?', ['Guaranteed repayment', 'No interest earned', 'Higher chance of default', 'Lower fees'], 2, 'Lenders price and limit risk.']
    ],
    scenarios: [
      ['ftdm-young', 'Winning Young Customers', 'Intermediate', YOU + 'marketing managers at a community bank.', 'Ms. Patterson, 59, the bank\'s president.',
        'The average customer at the bank is 58 years old. Young adults use fintech apps for payments and budgeting. The bank\'s mobile app has poor reviews, and it charges a $12 monthly fee on checking accounts under $1,500.',
        ['Explain why young customers matter to the bank\'s future.', 'Analyze why young adults choose fintech apps.', 'Recommend product, fee and technology changes.', 'Recommend a promotion plan and how to measure results.'],
        [['Why focus on young people who have little money?', 'They will need car loans, mortgages and retirement accounts over decades.'], ['Should we drop the monthly fee?', 'Offer a no-fee account for students and young adults to compete.'], ['Can we compete with fintech apps?', 'Improve the app and add what banks do best: personal help and loans.'], ['How do we reach them?', 'Social media, school partnerships and financial literacy events.'], ['How will we know it worked?', 'New accounts under 30, app ratings and products per customer.']],
        'Our customers are getting older and young people use apps instead of banks. What should we do to win the next generation?'],
      ['ftdm-fees', 'The Overdraft Problem', 'Advanced', YOU + 'consultants for a regional bank.', 'Mr. Langston, 55, the bank\'s chief financial officer.',
        'Overdraft fees bring the bank $3 million a year, but customer complaints are rising, some customers are paying hundreds of dollars a month, and competitors have dropped overdraft fees entirely. Regulators are paying closer attention.',
        ['Explain the ethical and reputation issues with overdraft fees.', 'Analyze the financial impact of reducing or ending them.', 'Recommend alternatives that protect customers and revenue.', 'Explain how to communicate the change.'],
        [['We would lose $3 million. How is that smart?', 'Weigh it against customers leaving, regulatory risk and reputation.'], ['Who is hurt most by overdraft fees?', 'Customers living paycheck to paycheck.'], ['What could replace the revenue?', 'Growing loans, new low-cost services and keeping more customers.'], ['What alternatives exist?', 'A grace period, low-balance alerts, small overdraft buffers and linked savings.'], ['How do we tell customers?', 'Announce it as a customer-friendly change and promote it.']],
        'Overdraft fees bring in three million dollars a year. But complaints are up and competitors are dropping them. What do you recommend?']
    ]
  });

  T({
    id: 'htdm', code: 'HTDM', name: 'Hospitality Services Team Decision Making', base: 'pht', cluster: 'Hospitality & Tourism',
    topic: 'hospsvc', topicName: 'Hospitality Services', look: 'income',
    guide: {
      icon: '🛎️',
      intro: 'Managing hotels, resorts and venues as a whole business: guest experience, staffing, technology and revenue.',
      sections: [
        ['The guest journey', '<p>The guest experience starts with searching and booking, continues through arrival, the stay and departure, and ends with reviews and return visits. Every stage is a chance to impress or disappoint.</p>'],
        ['Technology in hospitality', '<p>Mobile check-in, digital keys, chat apps and guest data help hotels personalize stays and save labor. Technology should make service faster without losing the human touch.</p>'],
        ['Sustainability', '<p>Guests increasingly value eco-friendly practices like reducing water use, cutting plastic and sourcing local food. Many green steps also lower costs.</p>']
      ],
      vocab: [['Guest journey', 'Every step of a guest\'s experience, from booking to reviews.'], ['Personalization', 'Tailoring service to each guest\'s preferences.'], ['Green practices', 'Steps that reduce a business\'s environmental impact.'], ['Labor shortage', 'Not enough workers to fill open jobs.']],
      formulas: [['Guest satisfaction score', 'Satisfied responses ÷ Total responses × 100', '340 ÷ 400 × 100 = 85%']],
      notes: ['Team tip: map your ideas to the guest journey so the judge sees a complete plan.'],
      cheat: ['Guest journey: book, arrive, stay, depart, review', 'Tech should speed service, not replace warmth', 'Green practices attract guests and cut costs', 'Fix labor shortages with pay, training, culture']
    },
    flashcards: [
      ['Guest journey', 'The full guest experience from booking to post-stay review.'],
      ['Personalization', 'Using guest preferences to tailor their stay.'],
      ['Digital key', 'A phone-based room key that lets guests skip the front desk.'],
      ['Green hotel practices', 'Actions like linen reuse and less plastic that cut environmental impact.'],
      ['Employee retention', 'Keeping good staff through pay, training, scheduling and culture.']
    ],
    questions: [
      ['The guest journey begins when a guest:', ['Checks in', 'Eats breakfast', 'Checks out', 'Starts searching or booking'], 3, 'First impressions start online.'],
      ['Mobile check-in mainly helps guests by:', ['Skipping lines at the front desk', 'Raising prices', 'Removing rooms', 'Hiding fees'], 0, 'It saves time on arrival.'],
      ['400 guests responded to a survey and 340 were satisfied. The satisfaction rate is:', ['75%', '85%', '340%', '60%'], 1, '340 ÷ 400 = 85%.'],
      ['A linen reuse program is an example of:', ['Overbooking', 'Upselling', 'A green practice', 'A franchise fee'], 2, 'It saves water, energy and labor.'],
      ['Personalization in hotels uses:', ['Random guesses', 'Competitor data only', 'No data', 'Guest preferences and history'], 3, 'Remembering preferences builds loyalty.'],
      ['A key challenge in hospitality hiring is:', ['Labor shortages and high turnover', 'Too many applicants always', 'No need for staff', 'Low guest demand forever'], 0, 'Retention strategies matter.'],
      ['Which helps keep hospitality employees?', ['Unpredictable shifts', 'Fair pay, flexible schedules and training', 'No recognition', 'Less communication'], 1, 'Good culture lowers turnover.'],
      ['Technology in hotels should mainly:', ['Replace all staff', 'Confuse guests', 'Make service faster while keeping a human touch', 'Raise fees'], 2, 'Balance tech and warmth.'],
      ['A post-stay email asking for a review helps a hotel:', ['Lower occupancy', 'Hide problems', 'Raise taxes', 'Gather feedback and boost online ratings'], 3, 'Reviews influence future bookings.'],
      ['Local partnerships, like discounts at nearby restaurants, mainly:', ['Add value for guests and support the community', 'Lower guest satisfaction', 'Increase costs only', 'Remove amenities'], 0, 'Guests enjoy local experiences.'],
      ['Which is a sign of excellent service?', ['Waiting for complaints', 'Anticipating a guest\'s needs before they ask', 'Rushing guests', 'Avoiding eye contact'], 1, 'Anticipation creates memorable stays.'],
      ['Guests with disabilities must be offered:', ['Higher rates', 'Fewer services', 'Accessible rooms and facilities', 'Separate entrances only'], 2, 'Accessibility is required and good service.'],
      ['A hotel replacing small shampoo bottles with refillable dispensers is mainly:', ['Raising prices', 'Lowering quality', 'Breaking rules', 'Reducing plastic waste and cost'], 3, 'Many guests appreciate the change.'],
      ['Cross-training hotel staff helps during:', ['Busy periods and staff shortages', 'Only holidays', 'Never', 'Construction only'], 0, 'Flexible staff keep service smooth.'],
      ['Which metric best shows whether guests would return?', ['Number of parking spaces', 'Repeat guest rate', 'Lobby size', 'Wi-Fi speed alone'], 1, 'Loyalty shows true satisfaction.']
    ],
    scenarios: [
      ['htdm-tech', 'The Tech Upgrade', 'Intermediate', YOU + 'operations consultants for a hotel group.', 'Mr. Navarro, 57, owner of a 150-room independent hotel.',
        'Guests complain about long check-in lines and slow responses to requests. The front desk is often short-staffed. A tech company offers mobile check-in, digital keys and a guest messaging app for $40,000 plus $1,000 a month. Mr. Navarro worries technology will make the hotel feel cold.',
        ['Analyze the guest journey problems.', 'Explain the benefits and risks of the technology.', 'Explain how to keep a personal touch.', 'Recommend a decision and rollout plan.'],
        [['Will guests even use this?', 'Many travelers prefer mobile check-in; keep the desk for those who don\'t.'], ['Is it worth $40,000?', 'Compare the cost to labor savings, better reviews and repeat stays.'], ['Won\'t it feel impersonal?', 'Free staff from paperwork so they can greet guests and solve problems.'], ['How do we roll it out?', 'Train staff, test with some guests, then expand.'], ['How do we know it worked?', 'Check-in times, response times, reviews and app usage.']],
        'Guests are complaining about lines and slow service, and I can\'t find enough front desk staff. A tech company wants to sell me mobile check-in. But I don\'t want my hotel to feel like a robot runs it. What do you think?'],
      ['htdm-green', 'Going Green', 'Advanced', YOU + 'sustainability consultants.', 'Ms. Whitfield, 62, general manager of a mountain resort.',
        'The resort\'s energy and water bills rose 20% this year. A survey shows 60% of guests prefer eco-friendly hotels, and a competitor recently earned a green certification. Ms. Whitfield has a $75,000 budget for improvements.',
        ['Explain why sustainability matters to guests and the business.', 'Recommend green changes within the budget.', 'Explain how to market the changes honestly.', 'Explain how to measure savings and guest response.'],
        [['Will this really save money?', 'LED lighting, smart thermostats and low-flow fixtures often pay back quickly.'], ['What do guests actually want?', 'Less plastic, local food, recycling and easy ways to participate.'], ['How do we avoid greenwashing?', 'Only claim what you do, share real numbers and seek certification.'], ['Should we get certified like our competitor?', 'Certification gives credibility and marketing value.'], ['How do we measure results?', 'Track utility bills, guest surveys and bookings from eco-minded travelers.']],
        'Our utility bills went up twenty percent, and our competitor just got a green certification. I have seventy-five thousand dollars to spend. Where should we start?']
    ]
  });

  T({
    id: 'mtdm', code: 'MTDM', name: 'Marketing Management Team Decision Making', base: 'pmk', cluster: 'Marketing',
    topic: 'mktmgmt', topicName: 'Marketing Strategy', look: 'credit',
    guide: {
      icon: '🧭',
      intro: 'Making big marketing decisions: choosing markets, building brands, launching products and measuring results.',
      sections: [
        ['Marketing strategy', '<p>A marketing strategy chooses a <strong>target market</strong> and a <strong>positioning</strong>, then designs the marketing mix to fit. A <strong>marketing plan</strong> spells out goals, tactics, budget, timeline and how results will be measured.</p>'],
        ['Growth strategies', '<p>Companies grow by selling more to current markets (penetration), entering new markets (market development), creating new products (product development) or both (diversification).</p>'],
        ['Measuring marketing', '<p>Key measures include market share, sales growth, customer acquisition cost, customer lifetime value and return on marketing investment. Good marketers adjust plans based on data.</p>']
      ],
      vocab: [['Marketing plan', 'A written plan of marketing goals, strategies, tactics, budget and measures.'], ['Customer lifetime value', 'The total profit a customer brings over the whole relationship.'], ['Rebranding', 'Changing a brand\'s name, look or image.'], ['Competitive advantage', 'What makes a company better than rivals for its target customers.']],
      formulas: [['Customer acquisition cost', 'Marketing spending ÷ New customers', '$20,000 ÷ 400 = $50 per customer']],
      notes: ['A strong team answer states the target market, positioning, mix, budget and how success is measured.'],
      cheat: ['Strategy: target market + positioning + mix', 'Plan: goals, tactics, budget, timeline, metrics', 'Growth: penetration, market development, product development, diversification', 'CAC = spending ÷ new customers']
    },
    flashcards: [
      ['Marketing plan', 'A roadmap with goals, strategies, tactics, budget and metrics.'],
      ['Customer lifetime value', 'The total value a customer brings over time.'],
      ['Customer acquisition cost', 'Marketing spending divided by new customers gained.'],
      ['Rebranding', 'Updating a brand\'s name, logo or image to change how people see it.'],
      ['Product development strategy', 'Growing by creating new products for current customers.']
    ],
    questions: [
      ['A company spends $20,000 on marketing and gains 400 new customers. Customer acquisition cost is:', ['$20', '$500', '$50', '$80'], 2, '$20,000 ÷ 400 = $50.'],
      ['Selling a new product to existing customers is:', ['Market penetration', 'Market development', 'Liquidation', 'Product development'], 3, 'New product, current market.'],
      ['Customer lifetime value helps marketers decide:', ['How much to spend to win and keep customers', 'Employee pay', 'Office rent', 'Tax rates'], 0, 'You can spend more to win valuable customers.'],
      ['Rebranding is most likely needed when:', ['Sales are at record highs', 'A brand\'s image is outdated or damaged', 'Nothing changes', 'Customers love it'], 1, 'Rebranding refreshes how people see a company.'],
      ['A marketing plan should include:', ['Only a logo', 'Only prices', 'Goals, tactics, budget and metrics', 'Employee birthdays'], 2, 'A plan is useless without measures.'],
      ['Market share falls while total market sales grow. This means:', ['The company is winning', 'The market is shrinking', 'Nothing', 'Competitors are growing faster'], 3, 'The company is losing its share.'],
      ['Which is the best way to choose between two ad ideas?', ['Test both and compare results', 'Pick the boss\'s favorite', 'Flip a coin', 'Use neither'], 0, 'Testing uses data.'],
      ['A competitive advantage must be:', ['Valued by customers and hard for rivals to copy', 'Secret from customers', 'Cheap to copy', 'Unrelated to customers'], 0, 'Lasting advantages are hard to match.'],
      ['Entering international markets is an example of:', ['Market penetration', 'Market development', 'Downsizing', 'Product recall'], 1, 'Existing products, new markets.'],
      ['Return on marketing investment compares:', ['Sales to rent', 'Ads to employees', 'Profit from marketing to its cost', 'Prices to taxes'], 2, 'It shows if marketing pays off.'],
      ['A brand loses younger customers. A good first step is:', ['Ignore it', 'Raise prices', 'Stop marketing', 'Research what younger customers want'], 3, 'Research reveals the reasons.'],
      ['Repositioning a product means:', ['Changing how customers see it compared with competitors', 'Moving it to another shelf only', 'Discontinuing it', 'Lowering quality'], 0, 'It targets a new image or market.'],
      ['A SWOT analysis is typically done:', ['After the product is discontinued', 'Before setting marketing strategy', 'Never', 'Only by accountants'], 1, 'It informs strategy.'],
      ['A loyalty program increases:', ['Customer acquisition cost only', 'Shrinkage', 'Repeat purchases and customer lifetime value', 'Turnover'], 2, 'Rewarding loyalty keeps customers.'],
      ['Marketing budgets are best tied to:', ['Last year\'s number with no thought', 'Random amounts', 'The CEO\'s mood', 'Specific goals and expected results'], 3, 'Objective-based budgeting works best.']
    ],
    scenarios: [
      ['mtdm-launch', 'The New Energy Drink', 'Advanced', YOU + 'marketing managers at a beverage company.', 'Mr. Stanton, 54, the company\'s vice president of marketing.',
        'The company is launching a low-sugar energy drink. The market is crowded with big brands that spend heavily on ads. Your budget is $500,000 for the first six months. Research shows interest from college students and fitness-focused young adults.',
        ['Identify the target market and positioning.', 'Recommend the marketing mix for the launch.', 'Recommend how to divide the budget across channels.', 'Explain the goals and how success will be measured.'],
        [['How can we compete with huge brands?', 'Focus on a clear niche and position, like healthy energy for active students.'], ['Where should the money go?', 'Sampling on campuses and gyms, social media, influencers and retail promotions.'], ['How should we price it?', 'Near competitors, with launch promotions to encourage trial.'], ['Where should we sell it first?', 'Campus stores, gyms and convenience stores near colleges.'], ['What does success look like?', 'Trial rate, repeat purchases, retail distribution and social engagement.']],
        'We are launching a low-sugar energy drink into a very crowded market, and we have half a million dollars. What is your launch strategy?'],
      ['mtdm-rebrand', 'The Tired Brand', 'Intermediate', YOU + 'brand consultants.', 'Ms. Albright, 60, president of a 40-year-old family restaurant chain.',
        'The chain has 18 restaurants. Sales have dropped 4% a year as customers age, and younger diners say the brand feels "old-fashioned." The menu, logo and restaurants haven\'t changed in 15 years.',
        ['Analyze why the brand is losing customers.', 'Explain the pros and risks of rebranding.', 'Recommend changes to the brand, menu and experience.', 'Recommend how to launch the new brand and measure results.'],
        [['Will a rebrand alienate our loyal customers?', 'Keep beloved favorites and involve loyal customers in the changes.'], ['What should change first?', 'Research first, then refresh the logo, menu, interiors and digital presence.'], ['Do we need a new name?', 'Probably not. The name has 40 years of recognition.'], ['How do we tell people?', 'A relaunch campaign with social media, local events and a grand reopening.'], ['How will we know it worked?', 'Sales trends, new customers under 35 and brand perception surveys.']],
        'Our restaurants have been around forty years, but sales keep slipping and young people think we\'re old-fashioned. Do we need a rebrand?']
    ]
  });

  T({
    id: 'stdm', code: 'STDM', name: 'Sports & Entertainment Marketing Team Decision Making', base: 'pmk', cluster: 'Marketing',
    topic: 'sportsmgmt', topicName: 'Sports & Event Strategy', look: 'insurance',
    guide: {
      icon: '🎟️',
      intro: 'Big decisions for teams, leagues, venues and entertainment brands: growing fans, revenue and partnerships.',
      sections: [
        ['Building the fan base', '<p>Fans range from casual to die-hard. Organizations grow fan bases with affordable entry points (family nights, streaming), community events, digital content and great game-day experiences.</p>'],
        ['Revenue strategy', '<p>Teams balance ticket, media, sponsorship, merchandise and concession revenue. New revenue comes from premium experiences, streaming, esports, events at the venue when the team is away, and international fans.</p>'],
        ['Partnerships', '<p>Strong partnerships match a sponsor\'s goals with the organization\'s audience and include clear deliverables and measurement. Community partnerships build goodwill.</p>']
      ],
      vocab: [['Casual fan', 'A fan who follows a team lightly and attends occasionally.'], ['Venue utilization', 'How often a venue is used for events.'], ['Activation', 'How a sponsor brings its sponsorship to life for fans.'], ['Streaming rights', 'The right to show events on online platforms.']],
      formulas: [['Venue utilization', 'Event days ÷ Available days × 100', '146 ÷ 365 × 100 = 40%']],
      notes: ['Show both sides of every partnership: what the team gets and what the sponsor gets.'],
      cheat: ['Grow casual fans into die-hards', 'Revenue: tickets, media, sponsors, merch, concessions', 'Fill the venue on non-game days', 'Sponsorship = fit + activation + measurement']
    },
    flashcards: [
      ['Sponsorship activation', 'How a sponsor engages fans, like an interactive booth or contest.'],
      ['Venue utilization', 'Event days ÷ available days.'],
      ['Fan development', 'Turning casual fans into loyal, engaged fans.'],
      ['Streaming rights', 'The right to show games or events online, usually sold to a platform for a fee.'],
      ['Premium experience', 'High-priced extras like suites, field access or VIP packages.']
    ],
    questions: [
      ['An arena hosts events on 146 of 365 days. Venue utilization is:', ['40%', '60%', '146%', '25%'], 0, '146 ÷ 365 = 40%.'],
      ['A sponsor running an interactive game booth at a stadium is an example of:', ['Licensing', 'Activation', 'Naming rights', 'Media rights'], 1, 'Activation brings sponsorship to life.'],
      ['Which best turns casual fans into loyal fans?', ['Raising all prices', 'Fewer events', 'Engaging content and memorable experiences', 'Ignoring social media'], 2, 'Connection builds loyalty.'],
      ['Concerts at a stadium during the off-season mainly increase:', ['Player salaries', 'Ticket taxes only', 'Team losses', 'Venue revenue and utilization'], 3, 'Empty venues earn nothing.'],
      ['Streaming games online helps teams reach:', ['Younger and out-of-market fans', 'Only season ticket holders', 'No one', 'Only referees'], 0, 'Streaming widens the audience.'],
      ['VIP field-access packages are an example of:', ['Discount tickets', 'Premium experiences', 'Public relations', 'Licensing'], 1, 'High-value fans pay for exclusive access.'],
      ['A sponsorship should include clear:', ['Secrets', 'Random benefits', 'Deliverables and measurement', 'No contract'], 2, 'Both sides need to know the value.'],
      ['Community programs, like youth clinics, mainly build:', ['Ticket taxes', 'Lower attendance', 'Player injuries', 'Goodwill and future fans'], 3, 'Kids who attend become lifelong fans.'],
      ['Esports organizations earn money from:', ['Sponsorships, streaming, merchandise and events', 'Only ticket sales', 'Tariffs', 'Bank loans only'], 0, 'Revenue looks similar to traditional sports.'],
      ['A team with high ticket prices and falling attendance might try:', ['Raising prices more', 'Dynamic pricing and family packages', 'Fewer games', 'Closing concessions'], 1, 'Price flexibility fills seats.'],
      ['Fan surveys help teams:', ['Raise taxes', 'Pick players', 'Understand what fans want and improve experiences', 'Avoid fans'], 2, 'Data guides decisions.'],
      ['International fan growth often relies on:', ['Local radio only', 'Fewer games', 'Higher prices only', 'Digital content, streaming and global events'], 3, 'Fans abroad follow online.'],
      ['A good sponsor fit for a youth soccer league might be:', ['A family restaurant or sporting goods store', 'A casino', 'A luxury yacht maker', 'A tobacco company'], 0, 'Match the audience and values.'],
      ['Merchandise sales can be boosted by:', ['Hiding the store', 'Limited editions and player-themed items', 'Raising prices only', 'Fewer designs'], 1, 'Scarcity and stars drive buying.'],
      ['Which measures sponsorship value?', ['The color of signs only', 'Stadium age', 'Fan reach, engagement and sales lift', 'Player height'], 2, 'Sponsors want measurable results.']
    ],
    scenarios: [
      ['stdm-arena', 'Filling the Arena', 'Advanced', YOU + 'business strategists for a city-owned arena.', 'Mr. Harmon, 59, the arena\'s general manager.',
        'The 15,000-seat arena hosts a minor league hockey team 36 nights a year and only 40 other events. It sits empty about 290 days a year and loses money. The city wants a plan to increase events and revenue within two years.',
        ['Calculate current venue utilization.', 'Identify new types of events and revenue sources.', 'Recommend partnerships and marketing to attract events.', 'Explain how to measure progress for the city.'],
        [['How bad is our utilization?', 'About 76 event days of 365, roughly 21%.'], ['What events could we add?', 'Concerts, esports, graduations, conventions, community festivals and ice shows.'], ['How do we attract promoters?', 'Competitive rental terms, marketing support and strong local partnerships.'], ['Could we earn money on empty days?', 'Rent space for meetings, film shoots, trade shows and youth sports.'], ['How will we show progress?', 'Event days, attendance, revenue and economic impact reports.']],
        'This arena sits empty most of the year and the city is losing money. They want a plan in two years. What would you do?'],
      ['stdm-sponsor', 'The Sponsor Is Walking Away', 'Intermediate', YOU + 'partnership managers for a college athletics department.', 'Ms. Yates, 50, marketing director for a regional car dealership group.',
        'Ms. Yates\'s company has sponsored the college\'s football team for five years for $200,000 a year. She wants to cancel, saying she can\'t prove the sponsorship sells cars. The athletics department wants to keep the partnership.',
        ['Understand and respond to her concerns.', 'Explain the value the sponsorship provides.', 'Propose new activations and measurement.', 'Negotiate a renewal.'],
        [['How do I know this sells cars?', 'Add tracking: test-drive offers at games, special codes and surveys.'], ['What new ideas do you have?', 'Display cars at games, a halftime contest, player safe-driving campaign and social content.'], ['Is $200,000 still worth it?', 'Offer a package tied to measurable results, or a performance-based structure.'], ['What do my competitors do?', 'Show how other sponsors measure success.'], ['What if I still want out?', 'Offer a smaller trial package and keep the relationship.']],
        'We have spent a million dollars on your football sponsorship over five years, and I can\'t prove it has sold a single car. Give me a reason to renew.']
    ]
  });

  T({
    id: 'ttdm', code: 'TTDM', name: 'Travel & Tourism Team Decision Making', base: 'pht', cluster: 'Hospitality & Tourism',
    topic: 'tourism', topicName: 'Tourism Strategy', look: 'investing',
    guide: {
      icon: '🗺️',
      intro: 'Growing tourism for destinations, tour companies and attractions, while protecting the places people visit.',
      sections: [
        ['Destination strategy', '<p>Destinations attract visitors by identifying their strengths (nature, history, events, food), choosing target travelers and partnering with hotels, attractions and restaurants on packages and promotions.</p>'],
        ['Managing seasonality', '<p>Many destinations are crowded in peak season and empty off-season. Festivals, events, discounts and new attractions spread visitors across the year.</p>'],
        ['Responsible tourism', '<p>Too many visitors can damage environments and frustrate residents. Destinations manage crowds with reservations, fees, visitor education and support for local businesses.</p>']
      ],
      vocab: [['Destination marketing', 'Promoting a place to attract visitors.'], ['Off-season', 'The time of year with the fewest visitors.'], ['Economic impact', 'The money and jobs tourism brings to an area.'], ['Carrying capacity', 'The number of visitors a place can handle without damage.']],
      formulas: [['Visitor spending impact', 'Visitors × Average spending per visitor', '50,000 × $240 = $12 million']],
      notes: ['Mention both the economic benefits of tourism and how to protect the community.'],
      cheat: ['Know the destination\'s strengths and target travelers', 'Events and deals fight seasonality', 'Partnerships create packages', 'Protect the place: manage crowds, support locals']
    },
    flashcards: [
      ['Destination marketing', 'Promoting a city or region to attract visitors.'],
      ['Carrying capacity', 'How many visitors a place can handle without harm.'],
      ['Economic impact of tourism', 'Visitor spending that supports jobs, businesses and taxes.'],
      ['Off-season strategy', 'Events, deals and attractions that bring visitors during slow months.'],
      ['Responsible tourism', 'Travel that respects the environment, culture and local residents.']
    ],
    questions: [
      ['50,000 visitors spend an average of $240 each. Total visitor spending is:', ['$1.2 million', '$120 million', '$240,000', '$12 million'], 3, '50,000 × $240 = $12,000,000.'],
      ['A beach town hosts a fall food festival mainly to:', ['Attract visitors in the off-season', 'Reduce tourism', 'Close businesses', 'Raise winter prices'], 0, 'Events spread demand across the year.'],
      ['Carrying capacity refers to:', ['Bus size', 'How many visitors a place can handle without damage', 'Hotel luggage limits', 'Airline seats'], 1, 'Overcrowding harms places and experiences.'],
      ['A timed-entry reservation system at a national park helps:', ['Raise ticket taxes', 'Close the park', 'Manage crowds and protect the park', 'Reduce staff'], 2, 'It spreads visitors through the day.'],
      ['Tourism packages combining hotels and attractions are created through:', ['Price fixing', 'Lawsuits', 'Tariffs', 'Partnerships'], 3, 'Partners share customers and promotion.'],
      ['A destination\'s target travelers should be chosen based on:', ['What the destination offers and who wants it', 'Random choice', 'Only the richest travelers', 'Competitor slogans'], 0, 'Match strengths to interests.'],
      ['Residents frustrated by crowds is a sign of:', ['Underbooking', 'Overtourism', 'Seasonality', 'Low demand'], 1, 'Communities need a voice in tourism plans.'],
      ['Which brings the most economic benefit to local residents?', ['Visitors staying only on cruise ships', 'Day trips with no spending', 'Visitors spending at locally owned businesses', 'Online-only bookings to foreign firms'], 2, 'Local spending stays in the community.'],
      ['Social media influencers can help destinations by:', ['Lowering safety', 'Closing attractions', 'Raising taxes', 'Showing travel experiences to large audiences'], 3, 'Inspiring content drives visits.'],
      ['A historic town wants more young travelers. A good tactic is:', ['Photo-worthy spots, events and social media campaigns', 'Removing Wi-Fi', 'Raising entry fees only', 'Fewer events'], 0, 'Shareable experiences attract younger visitors.'],
      ['Visitor surveys help destinations:', ['Raise taxes', 'Learn what visitors liked and want improved', 'Avoid visitors', 'Set flight prices'], 1, 'Feedback guides planning.'],
      ['Tourism taxes on hotel stays are often used to:', ['Pay airlines', 'Close parks', 'Fund destination marketing and local services', 'Lower wages'], 2, 'Visitors help pay for what they use.'],
      ['Accessible tourism means:', ['Only cheap trips', 'Closing attractions', 'Online booking only', 'Making travel easier for people with disabilities'], 3, 'It opens travel to more people.'],
      ['A tour company\'s competitive advantage might be:', ['Expert local guides and unique experiences', 'The longest bus ride', 'Highest prices only', 'No reviews'], 0, 'Unique experiences stand out.'],
      ['Shoulder-season discounts mainly aim to:', ['Reduce visitors', 'Increase visitors between peak and off-peak times', 'Raise peak prices', 'Close hotels'], 1, 'They fill the gaps around peak season.']
    ],
    scenarios: [
      ['ttdm-offseason', 'The Empty Winter', 'Intermediate', YOU + 'destination marketing consultants.', 'Mr. Bowman, 63, director of a lakeside town\'s visitors bureau.',
        'The town gets 80% of its visitors from June to August. In winter, hotels sit 25% full and many shops close, hurting local workers. The town has a frozen lake, hiking trails, historic buildings and a few cozy restaurants.',
        ['Explain the impact of seasonality on the town.', 'Identify winter attractions and target travelers.', 'Recommend events, packages and partnerships.', 'Recommend promotion and how to measure success.'],
        [['Who would visit a lake town in winter?', 'Couples, families on holiday breaks, outdoor lovers and remote workers.'], ['What events could we create?', 'An ice festival, holiday market, winter trail races and food weekends.'], ['How do we get businesses to stay open?', 'Coordinated events and packages so businesses see steady customers.'], ['How should we promote it?', 'Social media, influencers, travel sites and nearby cities within driving distance.'], ['How will we measure success?', 'Winter occupancy, visitor spending and how many businesses stay open.']],
        'Our town is packed in summer and a ghost town in winter. Shops close and people lose work. How do we bring visitors in the cold months?'],
      ['ttdm-overtourism', 'Too Many Visitors', 'Advanced', YOU + 'tourism planners.', 'Ms. Reyes-Kim, 55, mayor of a small coastal village.',
        'A viral video made the village\'s cliffside trail famous. Daily visitors jumped from 500 to 4,000. Parking is overflowing, trails are eroding, trash is piling up and residents are angry, but local shops are earning record sales.',
        ['Explain the benefits and problems of the visitor surge.', 'Explain carrying capacity and responsible tourism.', 'Recommend ways to manage crowds and protect the trail.', 'Recommend how to keep economic benefits while protecting residents.'],
        [['Shouldn\'t we just enjoy the money?', 'Without limits, damage and angry residents will hurt tourism long term.'], ['How do we limit crowds fairly?', 'Timed reservations, parking fees and shuttle buses.'], ['How do we pay for fixes?', 'Use parking or visitor fees for trail repair and cleanup.'], ['How do we keep residents on board?', 'Involve them in decisions, give resident parking and share benefits.'], ['How do we spread visitors out?', 'Promote other attractions and off-peak times.']],
        'A video went viral and now thousands of people show up every day. Our shops love it, but residents are furious and the trail is being destroyed. What do we do?']
    ]
  });
})();
