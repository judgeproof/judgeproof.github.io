/* Principles of Business Management and Administration. All content is original. */
window.PFL_EVENTS = window.PFL_EVENTS || {};
PFL_EVENTS.pbm = {
  id: 'pbm', code: 'PBM', name: 'Principles of Business Management', area: 'Business management topics',
  blurb: 'Practice Principles of Business Management role-plays like the real event, then lock in the concepts.',
  exam: 'a Principles business administration exam',
  look: { law: 'taxes', comm: 'budgeting', econ: 'investing', mgmt: 'income', ops: 'saving' },
  topics: { law: 'Business Law & Ethics', comm: 'Communication & Customer Relations', econ: 'Economics', mgmt: 'Management & Human Resources', ops: 'Operations' },

  guides: {
    law: {
      icon: '⚖️',
      intro: 'The rules businesses must follow, the promises they make in contracts, and how to make the right call when no rule tells you what to do.',
      sections: [
        { h: 'Contracts', body: '<p>A contract is a legally binding agreement. It needs an <strong>offer</strong>, <strong>acceptance</strong>, <strong>consideration</strong> (something of value traded), <strong>capacity</strong> (adults of sound mind) and a <strong>legal purpose</strong>. Breaking one is a <em>breach of contract</em>.</p>' },
        { h: 'Business ownership', body: '<ul><li><strong>Sole proprietorship:</strong> one owner, easy to start, unlimited personal liability.</li><li><strong>Partnership:</strong> two or more owners share profits and liability.</li><li><strong>Corporation:</strong> a separate legal entity; owners (shareholders) have limited liability.</li><li><strong>LLC:</strong> limited liability with simpler taxes and paperwork.</li></ul>' },
        { h: 'Ethics', body: '<p>Ethics are moral standards for right and wrong. A quick test: Is it legal? Is it fair to everyone involved? Would you be comfortable if it were on the news? A <strong>code of conduct</strong> puts a company\'s expectations in writing.</p>' }
      ],
      vocab: [['Liability', 'Legal responsibility for debts or harm.'], ['Breach of contract', 'Failing to do what a contract requires.'], ['Intellectual property', 'Creations of the mind protected by patents, trademarks and copyrights.'], ['Conflict of interest', 'When personal interests could affect a work decision.']],
      formulas: [],
      notes: ['In a role-play, name the ethical issue out loud, then explain who is affected and what you would do.'],
      cheat: ['Contract = offer + acceptance + consideration + capacity + legal purpose', 'Sole proprietor and general partners have unlimited liability; corporations and LLCs limit it', 'Patent protects inventions, trademark protects brands, copyright protects creative work', 'Ethics test: legal, fair, and OK on the news']
    },
    comm: {
      icon: '💬',
      intro: 'How businesses talk to customers and coworkers, and how to handle complaints so people come back.',
      sections: [
        { h: 'Communication basics', body: '<p>Communication has a <strong>sender</strong>, a <strong>message</strong>, a <strong>channel</strong> (email, phone, in person) and a <strong>receiver</strong> who gives <strong>feedback</strong>. Noise, jargon and distractions are <em>barriers</em>. Active listening means paying full attention, asking questions and repeating back what you heard.</p>' },
        { h: 'Handling complaints', body: '<ol><li>Listen without interrupting.</li><li>Apologize and show empathy.</li><li>Restate the problem to confirm it.</li><li>Offer a solution or choices.</li><li>Follow up to make sure it worked.</li></ol><p>A customer whose problem is solved well often becomes more loyal than before.</p>' },
        { h: 'Customer relationships', body: '<p>Keeping a customer usually costs less than finding a new one. Businesses build loyalty with great service, loyalty programs and <strong>customer relationship management (CRM)</strong> systems that track each customer\'s history.</p>' }
      ],
      vocab: [['Active listening', 'Fully focusing on, understanding and responding to a speaker.'], ['Empathy', 'Understanding and sharing how someone else feels.'], ['CRM', 'Customer relationship management: tools and strategies to track and improve customer relationships.'], ['Nonverbal communication', 'Messages sent through body language, tone and facial expressions.']],
      formulas: [{ name: 'Customer retention rate', eq: '(Customers at end − New customers) ÷ Customers at start × 100', ex: '(220 − 40) ÷ 200 × 100 = 90%' }],
      notes: ['Judges often play an upset customer. Stay calm, use their name, and give them a choice of solutions.'],
      cheat: ['Sender → message → channel → receiver → feedback', 'Complaint steps: listen, apologize, restate, solve, follow up', 'Keeping customers is cheaper than finding new ones', 'Use active listening and positive language']
    },
    econ: {
      icon: '📈',
      intro: 'How people and businesses make choices with limited resources, and how prices are set.',
      sections: [
        { h: 'Scarcity and choices', body: '<p>Resources are limited but wants are not, so every choice has an <strong>opportunity cost</strong>: the value of the next best option you gave up. The four <strong>factors of production</strong> are land, labor, capital and entrepreneurship.</p>' },
        { h: 'Supply and demand', body: '<p>When price rises, people buy less (<strong>law of demand</strong>) and sellers offer more (<strong>law of supply</strong>). The price where they meet is the <strong>equilibrium price</strong>. A shortage pushes prices up; a surplus pushes them down.</p>' },
        { h: 'The big picture', body: '<p><strong>GDP</strong> (gross domestic product) measures the market value of all final goods and services produced within a country in a year. <strong>Inflation</strong> is rising prices over time. The <strong>business cycle</strong> moves through expansion, peak, contraction (recession) and trough. In a free market, competition keeps prices fair and pushes quality up.</p>' }
      ],
      vocab: [['Opportunity cost', 'The value of the next best choice you give up.'], ['Equilibrium', 'The price where quantity supplied equals quantity demanded.'], ['Monopoly', 'A market with only one seller.'], ['Inflation', 'A general rise in prices over time.']],
      formulas: [{ name: 'Percent price change (how inflation is measured)', eq: '(New price − Old price) ÷ Old price × 100', ex: '($2.10 − $2.00) ÷ $2.00 × 100 = 5%' }],
      notes: ['Use supply and demand to explain any price change in a role-play: what shifted, and which way?'],
      cheat: ['Factors of production: land, labor, capital, entrepreneurship', 'Higher price → lower demand, higher supply', 'Shortage → price rises; surplus → price falls', 'Business cycle: expansion, peak, contraction, trough']
    },
    mgmt: {
      icon: '👥',
      intro: 'What managers do, how they lead people, and how businesses hire, train and keep good employees.',
      sections: [
        { h: 'Functions of management', body: '<p>Managers <strong>plan</strong> (set goals), <strong>organize</strong> (arrange people and resources), <strong>lead</strong> (direct and motivate) and <strong>control</strong> (measure results and fix problems). Goals work best when they are SMART: specific, measurable, achievable, relevant and time-bound.</p>' },
        { h: 'Leadership styles', body: '<ul><li><strong>Autocratic:</strong> the leader decides alone. Fast, good in emergencies.</li><li><strong>Democratic:</strong> the team gives input. Builds buy-in.</li><li><strong>Laissez-faire:</strong> the team decides. Works with experienced staff.</li></ul>' },
        { h: 'Human resources', body: '<p>HR handles recruiting, hiring, training, pay and benefits, performance reviews and following labor laws. Low <strong>turnover</strong> saves money because replacing an employee is expensive.</p>' }
      ],
      vocab: [['Delegation', 'Giving a task and the authority to do it to someone else.'], ['Turnover', 'The rate at which employees leave and must be replaced.'], ['Performance review', 'A regular evaluation of how well an employee is doing.'], ['Span of control', 'The number of employees one manager supervises.']],
      formulas: [{ name: 'Employee turnover rate', eq: 'Employees who left ÷ Average number of employees × 100', ex: '6 ÷ 40 × 100 = 15%' }],
      notes: ['When a judge plays an employee, pair a clear expectation with support and a follow-up date.'],
      cheat: ['Management functions: plan, organize, lead, control', 'SMART goals: specific, measurable, achievable, relevant, time-bound', 'Autocratic, democratic, laissez-faire leadership', 'Lower turnover saves hiring and training costs']
    },
    ops: {
      icon: '⚙️',
      intro: 'How a business actually makes its product or delivers its service, on time, at good quality and without waste.',
      sections: [
        { h: 'Operations basics', body: '<p>Operations turns inputs (materials, labor, equipment) into outputs (goods and services). Managers watch <strong>quality</strong>, <strong>cost</strong>, <strong>speed</strong> and <strong>safety</strong>.</p>' },
        { h: 'Inventory', body: '<p>Too much inventory ties up cash and risks waste; too little causes stockouts and lost sales. <strong>Just-in-time</strong> inventory orders supplies only as needed. Regular counts and tracking software keep records accurate.</p>' },
        { h: 'Quality and improvement', body: '<p><strong>Quality control</strong> checks finished work; <strong>quality assurance</strong> builds quality into the process. Continuous improvement means making many small fixes over time. A <strong>budget</strong> sets spending limits so operations stay profitable.</p>' }
      ],
      vocab: [['Just-in-time (JIT)', 'Ordering inventory only as it is needed to cut storage costs.'], ['Quality control', 'Inspecting products to catch defects.'], ['Productivity', 'Output produced per unit of input, such as per worker hour.'], ['Supply chain', 'Every step that gets a product from raw materials to the customer.']],
      formulas: [{ name: 'Productivity', eq: 'Units produced ÷ Labor hours', ex: '480 units ÷ 60 hours = 8 units per hour' }, { name: 'Break-even point (units)', eq: 'Fixed costs ÷ (Price − Variable cost per unit)', ex: '$12,000 ÷ ($25 − $10) = 800 units' }],
      notes: ['Back operations ideas with a number: time saved, cost cut, or defects reduced.'],
      cheat: ['Inputs → process → outputs', 'Too much inventory wastes cash; too little loses sales', 'Quality control inspects; quality assurance prevents', 'Break-even = fixed costs ÷ (price − variable cost)']
    }
  },

  flashcards: [
    { id: 'pbm1', topic: 'law', term: 'Contract', def: 'A legally binding agreement that needs an offer, acceptance, consideration, capacity and a legal purpose.' },
    { id: 'pbm2', topic: 'law', term: 'Limited liability', def: 'Owners can lose only what they invested, not their personal assets. Corporations and LLCs offer it.' },
    { id: 'pbm3', topic: 'law', term: 'Trademark', def: 'Legal protection for a brand name, logo or slogan that identifies a company.' },
    { id: 'pbm4', topic: 'law', term: 'Business ethics', def: 'Moral standards that guide how a business treats customers, employees and the community.' },
    { id: 'pbm5', topic: 'law', term: 'Sole proprietorship', def: 'A business owned by one person, who keeps all profits and is personally responsible for all debts.' },
    { id: 'pbm6', topic: 'comm', term: 'Active listening', def: 'Giving full attention, asking questions and restating what you heard to show you understand.' },
    { id: 'pbm7', topic: 'comm', term: 'Communication barrier', def: 'Anything that blocks a message, like noise, jargon, distractions or assumptions.' },
    { id: 'pbm8', topic: 'comm', term: 'Customer loyalty', def: 'When customers keep coming back by choice, often because of great service or value.' },
    { id: 'pbm9', topic: 'comm', term: 'Handling a complaint', def: 'Listen, apologize, restate the problem, offer a solution and follow up.' },
    { id: 'pbm10', topic: 'comm', term: 'Nonverbal communication', def: 'Body language, eye contact, posture and tone that send a message without words.' },
    { id: 'pbm11', topic: 'econ', term: 'Opportunity cost', def: 'The value of the next best alternative you give up when you make a choice.' },
    { id: 'pbm12', topic: 'econ', term: 'Law of demand', def: 'As price goes up, the quantity people want to buy goes down, and the reverse.' },
    { id: 'pbm13', topic: 'econ', term: 'Equilibrium price', def: 'The price where the amount supplied equals the amount demanded.' },
    { id: 'pbm14', topic: 'econ', term: 'Factors of production', def: 'Land, labor, capital and entrepreneurship: the resources used to make goods and services.' },
    { id: 'pbm15', topic: 'econ', term: 'Recession', def: 'A period when the economy shrinks, often with rising unemployment and falling sales.' },
    { id: 'pbm16', topic: 'mgmt', term: 'Functions of management', def: 'Planning, organizing, leading and controlling.' },
    { id: 'pbm17', topic: 'mgmt', term: 'SMART goal', def: 'A goal that is specific, measurable, achievable, relevant and time-bound.' },
    { id: 'pbm18', topic: 'mgmt', term: 'Democratic leadership', def: 'A style where the leader asks the team for input before deciding.' },
    { id: 'pbm19', topic: 'mgmt', term: 'Employee turnover', def: 'How often employees leave and must be replaced. High turnover raises hiring and training costs.' },
    { id: 'pbm20', topic: 'mgmt', term: 'Delegation', def: 'Assigning a task, plus the authority to complete it, to another person.' },
    { id: 'pbm21', topic: 'ops', term: 'Just-in-time inventory', def: 'Receiving supplies only as they are needed, which lowers storage costs but raises stockout risk.' },
    { id: 'pbm22', topic: 'ops', term: 'Quality control', def: 'Checking products or services to find and fix defects.' },
    { id: 'pbm23', topic: 'ops', term: 'Productivity', def: 'How much output is produced per unit of input, such as units per worker hour.' },
    { id: 'pbm24', topic: 'ops', term: 'Break-even point', def: 'The sales level where total revenue equals total costs, so there is no profit or loss.' },
    { id: 'pbm25', topic: 'ops', term: 'Supply chain', def: 'The network of suppliers, makers, shippers and sellers that gets a product to customers.' }
  ],

  quizzes: {
    law: [
      { q: 'Which is NOT required for a valid contract?', o: ['Offer and acceptance', 'Consideration', 'A notary\'s signature', 'Legal purpose'], a: 2, x: 'Most contracts do not need a notary. They need offer, acceptance, consideration, capacity and a legal purpose.' },
      { q: 'An owner wants to protect personal savings from business debts. The best choice is:', o: ['Sole proprietorship', 'General partnership', 'LLC', 'No registration at all'], a: 2, x: 'An LLC gives limited liability, so personal assets are usually protected from business debts.' },
      { q: 'A company\'s logo and slogan are protected by a:', o: ['Patent', 'Trademark', 'Copyright', 'Contract'], a: 1, x: 'Trademarks protect brand identifiers. Patents protect inventions and copyrights protect creative works.' },
      { q: 'A buyer chooses a supplier owned by his cousin even though it costs more. This is a:', o: ['Conflict of interest', 'Breach of contract', 'Monopoly', 'Trademark violation'], a: 0, x: 'Personal ties influenced a business decision. He should disclose it and let someone else decide.' },
      { q: 'Consideration in a contract means:', o: ['Being polite', 'Something of value exchanged by each side', 'Thinking it over for 3 days', 'A written signature'], a: 1, x: 'Each party gives something of value, like money, goods or a service.' },
      { q: 'Which question is part of a simple ethics test?', o: ['Will it make the most money?', 'Would I be comfortable if this were public?', 'Will anyone find out?', 'Is my competitor doing it?'], a: 1, x: 'If you would be embarrassed for others to see it, it is probably not the right choice.' }
    ],
    comm: [
      { q: 'The first step in handling an angry customer is to:', o: ['Explain the store policy', 'Listen without interrupting', 'Offer a refund right away', 'Call a manager'], a: 1, x: 'Customers need to feel heard first. Then apologize, restate the problem and solve it.' },
      { q: 'Repeating back what a customer said to confirm it is part of:', o: ['Active listening', 'Upselling', 'Jargon', 'Delegation'], a: 0, x: 'Restating shows you understood and catches misunderstandings early.' },
      { q: 'Which is a communication barrier?', o: ['Clear language', 'Eye contact', 'Technical jargon the listener doesn\'t know', 'Asking questions'], a: 2, x: 'Jargon confuses people who don\'t know the terms. Use plain words.' },
      { q: 'A CRM system helps a business:', o: ['Track customer history and preferences', 'File taxes', 'Build products', 'Hire employees'], a: 0, x: 'Customer relationship management tools store contacts, purchases and service history.' },
      { q: 'Why do businesses focus on keeping current customers?', o: ['It is required by law', 'It usually costs less than finding new ones', 'New customers never buy', 'It raises taxes'], a: 1, x: 'Loyal customers buy more over time and tell friends, and keeping them costs less.' },
      { q: 'A business started the year with 200 customers, gained 40 new ones, and ended with 220. Its retention rate is:', o: ['80%', '90%', '110%', '20%'], a: 1, x: '(220 − 40) ÷ 200 = 0.90, so 90% of the original customers stayed.' }
    ],
    econ: [
      { q: 'You turn down a free concert ticket so you can work a shift that pays $60. Your opportunity cost of working is:', o: ['$60', 'The concert', '$20', 'Nothing'], a: 1, x: 'Opportunity cost is the next best option you gave up, which is the concert.' },
      { q: 'If the price of a product rises, the law of demand says:', o: ['People will buy more', 'People will buy less', 'Supply will fall', 'Nothing changes'], a: 1, x: 'Higher prices usually mean lower quantity demanded.' },
      { q: 'A shortage of a popular toy usually causes its price to:', o: ['Fall', 'Stay the same', 'Rise', 'Become zero'], a: 2, x: 'When demand is greater than supply, sellers can charge more.' },
      { q: 'Which is a factor of production?', o: ['Profit', 'Labor', 'Taxes', 'Inflation'], a: 1, x: 'The four factors are land, labor, capital and entrepreneurship.' },
      { q: 'A period of shrinking economic activity and rising unemployment is a:', o: ['Recession', 'Expansion', 'Peak', 'Monopoly'], a: 0, x: 'A recession is the contraction phase of the business cycle.' },
      { q: 'A loaf of bread goes from $2.00 to $2.10. The price increase is:', o: ['10%', '2%', '5%', '0.1%'], a: 2, x: '$0.10 ÷ $2.00 = 0.05, or 5%.' }
    ],
    mgmt: [
      { q: 'Setting goals and deciding how to reach them is which management function?', o: ['Planning', 'Organizing', 'Leading', 'Controlling'], a: 0, x: 'Planning comes first: set goals, then choose the steps to reach them.' },
      { q: 'Comparing actual sales to the sales goal is part of:', o: ['Leading', 'Controlling', 'Organizing', 'Recruiting'], a: 1, x: 'Controlling means measuring results and fixing what is off track.' },
      { q: 'Which goal is SMART?', o: ['Sell more', 'Be the best store', 'Raise weekly sales by 10% by June 30', 'Work harder'], a: 2, x: 'It is specific, measurable and has a deadline.' },
      { q: 'During a fire alarm, which leadership style fits best?', o: ['Laissez-faire', 'Democratic', 'Autocratic', 'No leader'], a: 2, x: 'Emergencies need fast, clear direction from one person.' },
      { q: 'A store with 40 employees had 6 leave this year. Its turnover rate is:', o: ['6%', '15%', '24%', '40%'], a: 1, x: '6 ÷ 40 = 0.15, or 15%.' },
      { q: 'Giving a capable employee a task and the authority to finish it is:', o: ['Micromanaging', 'Delegation', 'Termination', 'Recruiting'], a: 1, x: 'Delegation frees up the manager and develops the employee.' }
    ],
    ops: [
      { q: 'Just-in-time inventory mainly helps a business:', o: ['Store more products', 'Lower storage costs and waste', 'Avoid all suppliers', 'Raise prices'], a: 1, x: 'Ordering only what is needed cuts storage costs, but a supplier delay can cause stockouts.' },
      { q: 'A factory makes 480 units in 60 labor hours. Its productivity is:', o: ['8 units per hour', '48 units per hour', '60 units per hour', '0.125 units per hour'], a: 0, x: '480 ÷ 60 = 8 units per labor hour.' },
      { q: 'Fixed costs are $12,000, price is $25 and variable cost is $10 per unit. The break-even point is:', o: ['480 units', '800 units', '1,200 units', '343 units'], a: 1, x: '$12,000 ÷ ($25 − $10) = 800 units.' },
      { q: 'Inspecting finished products for defects is called:', o: ['Quality control', 'Marketing research', 'Recruiting', 'Delegation'], a: 0, x: 'Quality control catches problems before products reach customers.' },
      { q: 'Holding too much inventory is a problem because it:', o: ['Increases sales', 'Ties up cash and can spoil or go out of style', 'Is illegal', 'Lowers rent'], a: 1, x: 'Extra stock costs money to store and may never sell.' },
      { q: 'The supply chain includes:', o: ['Only the cashier', 'Every step from raw materials to the customer', 'Only advertising', 'Only the factory'], a: 1, x: 'Suppliers, manufacturers, distributors and retailers are all part of it.' }
    ]
  },

  scenarios: [
    {
      id: 'pbm-complaint', title: 'The Late Order', topic: 'comm', level: 'Beginner',
      you: 'An assistant manager at a party supply store.',
      judge: 'Ms. Rivera, a regular customer whose order arrived late.',
      situation: 'Ms. Rivera ordered decorations for her daughter\'s graduation party, paid $180 for rush delivery, and the order arrived a day after the party. She is upset and says she will post a bad review and shop elsewhere. Store policy allows refunds on shipping fees and store credit up to $50 without a manager.',
      goals: ['Use active listening and empathy to calm the customer.', 'Explain what went wrong honestly without blaming others.', 'Offer a fair solution using what store policy allows.', 'Explain how the store will prevent this and keep her as a customer.'],
      followUps: [
        { q: 'Why should I ever order from you again?', tip: 'Own the mistake, describe the fix (like confirming rush orders by phone), and offer something that shows you value her.' },
        { q: 'Can you just refund everything?', tip: 'Explain what you can do now (shipping refund plus credit), and offer to ask the manager about more.' },
        { q: 'What will you do so this doesn\'t happen to others?', tip: 'Name a process change: tracking rush orders, a check before shipping, or alerts when an order is delayed.' },
        { q: 'Do you even care about one customer?', tip: 'Yes. Loyal customers are worth far more than one order, and they tell friends.' },
        { q: 'Should I still post my review?', tip: 'Respect her choice. Thank her for the feedback and invite her to share how you fixed it.' }
      ]
    },
    {
      id: 'pbm-turnover', title: 'Why Do They Keep Quitting?', topic: 'mgmt', level: 'Intermediate',
      you: 'A human resources consultant.',
      judge: 'Mr. Thompson, owner of a busy sandwich shop with 20 employees.',
      situation: 'Eight employees quit in the last six months. Each new hire costs about $1,500 to recruit and train. Exit comments mention unpredictable schedules, no training, and a shift lead who yells. Mr. Thompson thinks "young workers just don\'t want to work" and plans to raise pay by $0.50 an hour.',
      goals: ['Calculate the turnover rate and its cost to the business.', 'Explain the likely causes using the exit comments.', 'Recommend HR actions such as training, scheduling and leadership changes.', 'Explain how to measure whether the changes work.'],
      followUps: [
        { q: 'Isn\'t a raise enough?', tip: 'Pay helps, but the exit comments point to scheduling, training and management. Fix those too.' },
        { q: 'How much is this really costing me?', tip: '8 × $1,500 = $12,000 in six months, plus slower service and lost sales.' },
        { q: 'What do I do about the shift lead?', tip: 'Give clear expectations, coaching on leadership, and a follow-up review. Document it.' },
        { q: 'How do I know if it is working?', tip: 'Track turnover monthly, run short staff surveys, and watch customer reviews.' },
        { q: 'Which leadership style should I use?', tip: 'More democratic: ask staff for input on schedules and problems to build buy-in.' }
      ]
    },
    {
      id: 'pbm-ethics', title: 'The Supplier Gift', topic: 'law', level: 'Intermediate',
      you: 'A purchasing manager at a regional grocery chain.',
      judge: 'Ms. Patel, the company\'s operations director.',
      situation: 'A produce supplier who wants a bigger contract offered your team free concert tickets worth $600. The supplier\'s prices are 4% higher than a competitor, but their delivery is more reliable. One buyer has already accepted tickets. Ms. Patel wants your recommendation on the gift and on which supplier to choose.',
      goals: ['Identify the ethical issue and conflict of interest.', 'Explain why a written code of conduct and gift policy matter.', 'Compare the suppliers using cost, quality and reliability.', 'Recommend actions for the gift, the buyer and the contract decision.'],
      followUps: [
        { q: 'It\'s just tickets. Is it really a big deal?', tip: 'Gifts can bias decisions and hurt trust with other suppliers. Perception matters as much as intent.' },
        { q: 'What do we do about the buyer who took them?', tip: 'Have them disclose and return the tickets, and remove them from this decision. Coach rather than punish if there is no policy yet.' },
        { q: 'Is the more expensive supplier worth it?', tip: 'Compare the 4% higher cost against the cost of spoiled produce and empty shelves from late deliveries.' },
        { q: 'Is accepting gifts illegal?', tip: 'Not always, but it can break company policy and, in some cases, bribery laws. Ethics goes beyond the law.' },
        { q: 'How do we prevent this in the future?', tip: 'Write a clear gift policy with a dollar limit, train staff, and require disclosure.' }
      ]
    },
    {
      id: 'pbm-inventory', title: 'Too Much on the Shelves', topic: 'ops', level: 'Advanced',
      you: 'An operations consultant.',
      judge: 'Mr. Kim, owner of a sporting goods store.',
      situation: 'Mr. Kim has $85,000 of inventory in his back room, including last year\'s styles that are not selling. At the same time, popular items like running shoes keep running out. His cash is tight and he needs money for a new storefront sign. He orders everything once a season based on gut feeling.',
      goals: ['Explain the costs of holding too much and too little inventory.', 'Recommend an inventory system such as tracking software or just-in-time ordering.', 'Suggest ways to turn slow-moving stock into cash.', 'Explain how better inventory control improves cash flow and profit.'],
      followUps: [
        { q: 'Why is extra inventory a problem if I will sell it eventually?', tip: 'It ties up cash, takes space, and loses value as styles change.' },
        { q: 'What do I do with last year\'s stock?', tip: 'Markdowns, bundles, clearance events or selling online to free up cash.' },
        { q: 'How do I stop running out of running shoes?', tip: 'Track sales data, set reorder points and order more often in smaller amounts.' },
        { q: 'Is just-in-time risky?', tip: 'Yes, a late supplier can cause stockouts. Keep a small safety stock of best sellers.' },
        { q: 'What should I look at each week?', tip: 'Best and worst sellers, stock levels against reorder points, and cash on hand.' }
      ]
    }
  ],
  openers: {
    'pbm-complaint': 'I have been coming here for years, and I paid extra for rush delivery. The decorations showed up the day AFTER my daughter\'s party. I am honestly thinking about writing a review and never coming back.',
    'pbm-turnover': 'Thanks for coming in. I have lost eight people in six months. Honestly, I think young people just don\'t want to work anymore. I am planning to give everyone fifty cents more an hour. That should fix it, right?',
    'pbm-ethics': 'I heard about the concert tickets from our produce supplier. I need your recommendation on the gift and on which supplier gets the contract. What are you thinking?',
    'pbm-inventory': 'My back room is packed, but I keep running out of the stuff people actually want. And I need cash for a new sign. What am I doing wrong?'
  }
};
