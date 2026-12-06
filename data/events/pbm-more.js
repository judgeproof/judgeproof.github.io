/* PBM expansion: more questions, flashcards and role-plays. Appended so earlier
   question numbers (used by Mistake review) stay the same. All original.
   Question format here: [question, [4 options], correct index, explanation]. */
(function () {
  var E = PFL_EVENTS.pbm;
  var Q = {
    law: [
      ['A 16-year-old signs a contract to buy a car. The contract is usually:', ['Fully binding on both sides', 'Voidable by the minor', 'Illegal for the seller', 'Binding only on the minor'], 1, 'Minors lack full capacity, so the minor can usually cancel the contract, while the adult seller is still bound. Contracts for necessities are an exception.'],
      ['Which business form is owned by shareholders and is a separate legal entity?', ['Sole proprietorship', 'General partnership', 'Corporation', 'Franchise agreement'], 2, 'A corporation exists apart from its owners, which limits their liability.'],
      ['A new invention can be protected from copying for a set number of years with a:', ['Trademark', 'Copyright', 'Patent', 'License plate'], 2, 'Patents protect inventions and processes.'],
      ['A song, book or video is protected by:', ['Copyright', 'Patent', 'Trademark', 'Warranty'], 0, 'Copyright protects original creative works.'],
      ['A store promises a toaster will work for one year or it will be replaced. This is a:', ['Lease', 'Warranty', 'Lien', 'Patent'], 1, 'A warranty is a promise about a product\'s quality or performance.'],
      ['Which law area protects buyers from unsafe products and false advertising?', ['Consumer protection law', 'Property law', 'Tax law', 'Patent law'], 0, 'Consumer protection laws cover product safety, honest ads and fair practices.'],
      ['Hiring decisions based on race, religion or sex violate:', ['Antitrust law', 'Equal employment opportunity laws', 'Contract law', 'Zoning laws'], 1, 'Federal law bans employment discrimination based on protected traits.'],
      ['A company that buys out all competitors to control prices may break:', ['Antitrust laws', 'Copyright laws', 'Privacy laws', 'Labor laws'], 0, 'Antitrust laws protect competition and limit monopolies.'],
      ['Social responsibility means a business:', ['Only maximizes profit', 'Considers its impact on society and the environment', 'Avoids paying taxes', 'Ignores customers'], 1, 'Responsible businesses think about workers, communities and the planet, not just profit.'],
      ['A franchise is when:', ['A business pays to use another company\'s brand and system', 'Two companies merge', 'A company goes public', 'An owner retires'], 0, 'Franchisees pay fees to run a location using the franchisor\'s brand and methods.'],
      ['In a general partnership, each partner is usually:', ['Not responsible for any debts', 'Personally responsible for business debts', 'Only responsible for taxes', 'An employee'], 1, 'General partners share unlimited liability.'],
      ['An employee posts customer credit card numbers online. The company failed to protect:', ['Trademarks', 'Customer privacy and data', 'Patents', 'Inventory'], 1, 'Businesses must protect customers\' personal and financial information.'],
      ['Which is the best first step when facing an ethical dilemma at work?', ['Do what is fastest', 'Identify the issue and who is affected', 'Ask a competitor', 'Ignore it'], 1, 'Understanding the issue and the people affected comes before choosing an action.'],
      ['A written statement of a company\'s values and expected behavior is a:', ['Balance sheet', 'Code of ethics', 'Patent', 'Sales forecast'], 1, 'A code of ethics guides employees when making decisions.']
    ],
    comm: [
      ['Which is an example of nonverbal communication?', ['An email', 'Crossed arms', 'A phone call', 'A memo'], 1, 'Body language like crossed arms sends a message without words.'],
      ['The best channel for delivering bad news to an employee is usually:', ['A group text', 'A private, face-to-face conversation', 'A sticky note', 'Social media'], 1, 'Sensitive news deserves privacy and a chance to talk.'],
      ['Feedback in communication is:', ['The receiver\'s response to the message', 'Background noise', 'The channel used', 'A sales pitch'], 0, 'Feedback shows whether the message was understood.'],
      ['A business email should usually:', ['Use slang and emojis', 'Have a clear subject line and get to the point', 'Be written in all capital letters', 'Skip a greeting'], 1, 'Professional emails are clear, concise and polite.'],
      ['Emotional intelligence includes:', ['Ignoring feelings', 'Understanding and managing your emotions and others\'', 'Only technical skill', 'Speaking loudly'], 1, 'Self-awareness, self-control, empathy and social skills make up emotional intelligence.'],
      ['A customer is upset that a product is out of stock. The best response is:', ['"Not my problem."', 'Apologize and offer to order it, suggest a similar item or call when it arrives', 'Point to the door', 'Blame the supplier loudly'], 1, 'Offer options that solve the customer\'s need.'],
      ['Which phrase uses positive language?', ['"We can\'t do that."', '"Here is what I can do for you."', '"That\'s against policy."', '"You should have read the sign."'], 1, 'Focus on what you can do instead of what you can\'t.'],
      ['Before giving a presentation, the most important thing to know is:', ['The color of the slides', 'Your audience and purpose', 'The room temperature', 'How long others spoke'], 1, 'Tailor the message to who is listening and why.'],
      ['Customer service mainly affects:', ['Only the cashier', 'Customer satisfaction and repeat business', 'Tax rates', 'Product patents'], 1, 'Good service keeps customers coming back.'],
      ['Which is a barrier to effective listening?', ['Making eye contact', 'Planning your reply while the other person talks', 'Asking clarifying questions', 'Taking notes'], 1, 'Focusing on your own response means you miss what is being said.'],
      ['A team keeps misunderstanding project instructions. The manager should:', ['Shout louder', 'Put instructions in writing and check for understanding', 'Stop giving instructions', 'Fire the team'], 1, 'Written steps and checking back cut down on confusion.'],
      ['Telling a customer about a delay before they ask is an example of:', ['Proactive communication', 'Passive communication', 'Jargon', 'An objection'], 0, 'Sharing news early builds trust.'],
      ['Which is a professional way to handle a disagreement with a coworker?', ['Complain to customers', 'Talk privately, listen and look for a solution together', 'Ignore them', 'Post about it online'], 1, 'Calm, private conversations resolve most conflicts.'],
      ['A customer who complains and gets a great fix often becomes:', ['Less loyal', 'More loyal', 'A competitor', 'An employee'], 1, 'Good service recovery can increase loyalty.']
    ],
    econ: [
      ['In a market economy, what to produce is mostly decided by:', ['The government', 'Consumers and businesses', 'Tradition', 'Random chance'], 1, 'Supply, demand and competition guide market economies.'],
      ['Which economic system mixes private business with some government control?', ['Pure market', 'Command', 'Mixed economy', 'Traditional'], 2, 'The U.S. is a mixed economy.'],
      ['GDP measures:', ['A country\'s total population', 'The value of all final goods and services produced within a country', 'Government debt', 'Stock prices'], 1, 'Gross domestic product tracks economic output.'],
      ['If many new coffee shops open in a town, competition will most likely:', ['Raise prices and lower quality', 'Lower prices or improve quality', 'Have no effect', 'Eliminate demand'], 1, 'Competition pushes businesses to offer better value.'],
      ['A market with only a few large sellers, like airlines, is an:', ['Oligopoly', 'Monopoly', 'Pure competition', 'Traditional economy'], 0, 'An oligopoly has a small number of big competitors.'],
      ['When the Federal Reserve raises interest rates, borrowing usually:', ['Gets cheaper', 'Gets more expensive', 'Stays the same', 'Stops completely'], 1, 'Higher rates make loans cost more, which can slow spending and inflation.'],
      ['A surplus happens when:', ['Demand is greater than supply', 'Supply is greater than demand at the current price', 'Prices are too low', 'There is a shortage'], 1, 'Too much product at the current price usually leads to markdowns.'],
      ['Which is an example of capital as a factor of production?', ['A delivery truck', 'A worker', 'A forest', 'An idea'], 0, 'Capital means tools, machines and buildings used to produce goods.'],
      ['Profit is:', ['Total revenue minus total costs', 'All money a business receives', 'Taxes paid', 'Employee wages'], 0, 'Profit is what is left after all costs are paid.'],
      ['Specialization means:', ['Doing every task yourself', 'Focusing on what you do best', 'Avoiding trade', 'Lowering quality'], 1, 'Specializing raises efficiency and encourages trade.'],
      ['Unemployment usually rises during which phase of the business cycle?', ['Expansion', 'Peak', 'Contraction', 'Recovery'], 2, 'Businesses cut back when the economy shrinks.'],
      ['A product\'s demand increases when:', ['Its price rises', 'It becomes more popular', 'A cheaper substitute appears', 'Incomes fall for a luxury item'], 1, 'Changes in tastes, income and related products shift demand.'],
      ['Imports are:', ['Goods sold to other countries', 'Goods bought from other countries', 'Taxes on income', 'Domestic sales'], 1, 'Imports come in; exports go out.'],
      ['A tax on imported goods is a:', ['Tariff', 'Subsidy', 'Dividend', 'Rebate'], 0, 'Tariffs make imports more expensive.']
    ],
    mgmt: [
      ['Arranging people, jobs and resources to reach a goal is which management function?', ['Planning', 'Organizing', 'Controlling', 'Selling'], 1, 'Organizing turns plans into structured work.'],
      ['Motivating employees and communicating a vision is part of:', ['Leading', 'Controlling', 'Budgeting', 'Organizing'], 0, 'Leading focuses on people and direction.'],
      ['An organizational chart shows:', ['Sales by month', 'Who reports to whom', 'Product prices', 'Customer complaints'], 1, 'It maps the structure and chain of command.'],
      ['Which is a good way to recruit a wide pool of applicants?', ['Only ask friends', 'Post the job on several job boards and the company website', 'Hire the first person who calls', 'Avoid writing a job description'], 1, 'Wide recruiting brings in more qualified candidates.'],
      ['A job description lists:', ['The company\'s profits', 'Duties, skills and qualifications for a job', 'Customer names', 'Tax rates'], 1, 'It tells applicants and managers what the job requires.'],
      ['New employee orientation helps mainly to:', ['Fire workers faster', 'Introduce company policies, culture and coworkers', 'Raise prices', 'Reduce wages'], 1, 'Good orientation helps new hires succeed and stay.'],
      ['Which is an example of a non-monetary motivator?', ['A raise', 'A bonus', 'Public recognition for great work', 'Overtime pay'], 2, 'Recognition, growth and flexible schedules also motivate people.'],
      ['Laissez-faire leadership works best with:', ['Brand-new employees', 'Experienced, self-motivated teams', 'Emergencies', 'Large untrained groups'], 1, 'Hands-off leadership fits skilled teams who need little direction.'],
      ['Time management helps managers mainly by:', ['Doing everything at once', 'Prioritizing important tasks first', 'Avoiding deadlines', 'Working only on easy tasks'], 1, 'Prioritizing keeps the most important work on track.'],
      ['An employee keeps arriving late. The manager should first:', ['Fire them immediately', 'Talk privately, find the cause and set clear expectations', 'Ignore it', 'Announce it to the team'], 1, 'Address the issue directly and fairly, and document it.'],
      ['Cross-training employees helps a business by:', ['Making jobs boring', 'Letting staff cover different roles when needed', 'Raising turnover', 'Lowering safety'], 1, 'Flexible staff keep operations running during absences.'],
      ['Which is a benefit of teamwork?', ['Fewer ideas', 'Combining different skills to solve problems', 'Slower decisions always', 'Less communication'], 1, 'Teams bring together different strengths.'],
      ['Workplace diversity can help a business by:', ['Limiting ideas', 'Bringing in different perspectives and understanding more customers', 'Lowering creativity', 'Reducing sales'], 1, 'Diverse teams often solve problems more creatively.'],
      ['A manager who checks every small step of an employee\'s work is:', ['Delegating', 'Micromanaging', 'Empowering', 'Recruiting'], 1, 'Micromanaging can lower morale and slow work down.']
    ],
    ops: [
      ['A reorder point tells a manager:', ['When to restock an item', 'When to fire a supplier', 'When to raise prices', 'When to close'], 0, 'When stock drops to the reorder point, it is time to order more.'],
      ['Which is a fixed cost for a business?', ['Raw materials', 'Monthly rent', 'Shipping per order', 'Sales commissions'], 1, 'Fixed costs stay the same no matter how much you sell.'],
      ['Which is a variable cost?', ['Rent', 'Insurance premium', 'Ingredients for each product made', 'Manager salary'], 2, 'Variable costs rise and fall with production.'],
      ['Shrinkage in a store refers to:', ['Inventory lost to theft, damage or errors', 'Smaller products', 'Lower prices', 'Fewer employees'], 0, 'Shrinkage is the gap between recorded and actual inventory.'],
      ['Outsourcing means:', ['Hiring another company to do a task', 'Closing a business', 'Selling stock', 'Training employees'], 0, 'Businesses outsource tasks like payroll or shipping to specialists.'],
      ['Workplace safety programs mainly help to:', ['Reduce injuries and related costs', 'Raise prices', 'Increase paperwork only', 'Lower quality'], 0, 'Fewer injuries protect workers and save money.'],
      ['A business compares several suppliers\' price, quality and reliability. This is part of:', ['Purchasing', 'Advertising', 'Recruiting', 'Accounting'], 0, 'Smart purchasing balances cost with quality and dependability.'],
      ['Which tool helps schedule project tasks over time?', ['Gantt chart', 'Income statement', 'Organizational chart', 'Brand logo'], 0, 'A Gantt chart shows tasks, deadlines and progress.'],
      ['Information management includes:', ['Storing, protecting and using business data', 'Only answering phones', 'Hiring workers', 'Cleaning the store'], 0, 'Good data helps businesses make decisions and protect privacy.'],
      ['Backing up company files regularly protects against:', ['Data loss from crashes or attacks', 'Higher sales', 'Employee turnover', 'Inflation'], 0, 'Backups let a business recover lost information.'],
      ['Which is an example of technology improving operations?', ['Handwritten inventory lists', 'Barcode scanners that update inventory automatically', 'Guessing order amounts', 'Paper-only receipts'], 1, 'Scanners cut errors and save time.'],
      ['Total costs are $50,000 and revenue is $65,000. Profit is:', ['$15,000', '$115,000', '$50,000', '−$15,000'], 0, '$65,000 − $50,000 = $15,000.'],
      ['A budget mainly helps a business:', ['Plan and control spending', 'Avoid all costs', 'Hire faster', 'Advertise more'], 0, 'Budgets set spending limits and goals.'],
      ['A business wants fewer defects. A quality assurance approach would:', ['Only inspect at the end', 'Improve the process so defects don\'t happen', 'Ignore customer complaints', 'Cut training'], 1, 'Quality assurance builds quality into each step.']
    ]
  };
  var F = [
    ['law', 'Patent', 'Protects an invention so others can\'t make or sell it without permission for a set time.'],
    ['law', 'Antitrust laws', 'Laws that protect competition by limiting monopolies and unfair practices.'],
    ['comm', 'Emotional intelligence', 'Understanding and managing your own emotions and responding well to others\'.'],
    ['comm', 'Positive language', 'Focusing on what you can do for someone instead of what you can\'t.'],
    ['econ', 'Mixed economy', 'An economy that combines free markets with some government involvement.'],
    ['econ', 'Tariff', 'A tax on imported goods.'],
    ['mgmt', 'Organizational chart', 'A diagram showing a company\'s structure and who reports to whom.'],
    ['mgmt', 'Job description', 'A summary of a job\'s duties, skills and qualifications.'],
    ['ops', 'Fixed vs. variable costs', 'Fixed costs stay the same, like rent. Variable costs change with output, like materials.'],
    ['ops', 'Shrinkage', 'Inventory lost to theft, damage or recording errors.']
  ];
  var S = [
    {
      id: 'pbm-newmanager', title: 'The New Shift Manager', topic: 'mgmt', level: 'Beginner',
      you: 'An experienced store manager mentoring a new manager.',
      judge: 'Kevin, a 24-year-old who was just promoted to shift manager at a grocery store.',
      situation: 'Kevin was promoted over coworkers who are now his friends and employees. Two of them ignore his instructions, and he has been doing their tasks himself to avoid conflict. He is exhausted and asks for advice.',
      goals: ['Explain the four functions of management and how they apply to Kevin.', 'Explain delegation and why Kevin should not do everyone\'s work.', 'Recommend a leadership style for his situation.', 'Give steps for setting expectations with former coworkers.'],
      followUps: [
        { q: 'How do I give orders to people who were my friends?', tip: 'Be fair and consistent, explain the change openly, and focus on the work, not personal feelings.' },
        { q: 'Isn\'t it easier to just do it myself?', tip: 'Short term maybe, but it burns him out and keeps the team from growing. Delegate with clear expectations.' },
        { q: 'What if they still ignore me?', tip: 'Talk privately, restate expectations, document it, and involve the store manager if needed.' },
        { q: 'What kind of leader should I be?', tip: 'Mostly democratic: ask for input and build buy-in, but be firm on important rules.' },
        { q: 'How will I know I\'m doing well?', tip: 'Track whether tasks get done on time, team morale and feedback from the store manager.' }
      ]
    },
    {
      id: 'pbm-pricechange', title: 'The Price Increase', topic: 'econ', level: 'Advanced',
      you: 'A business consultant.',
      judge: 'Mrs. Morgan, 59, owner of a local bakery.',
      situation: 'Flour, butter and egg prices rose 25% this year. Mrs. Morgan\'s profit fell from $3,000 to $900 a month. A national chain nearby sells similar bread for less. She is afraid that raising prices will drive away loyal customers.',
      goals: ['Explain how supply and demand affected her ingredient costs.', 'Explain how competition affects her pricing choices.', 'Recommend a pricing approach and other ways to protect profit.', 'Explain how to communicate a price change to customers.'],
      followUps: [
        { q: 'Why did my costs jump so much?', tip: 'Lower supply or higher demand for ingredients raised prices across the market.' },
        { q: 'Won\'t my customers leave if I raise prices?', tip: 'Some might, but loyal customers often accept small, explained increases for quality they value.' },
        { q: 'How can I compete with the chain?', tip: 'Focus on freshness, local ingredients, personal service and specialty items the chain doesn\'t offer.' },
        { q: 'Are there ways to save money besides raising prices?', tip: 'Cut waste, compare suppliers, buy in bulk, and adjust the menu toward higher-profit items.' },
        { q: 'How do I tell customers about the change?', tip: 'Be honest with a short sign or note explaining rising costs, and thank them for their support.' }
      ]
    }
  ];
  var O = {
    'pbm-newmanager': 'Hey, thanks for meeting. I just got promoted, but my old coworkers won\'t listen to me, so I end up doing their work too. I am exhausted. What am I doing wrong?',
    'pbm-pricechange': 'My ingredient costs went up a lot this year and I am barely making a profit. But if I raise prices, I am scared people will go to the big chain store. What should I do?'
  };
  Object.keys(Q).forEach(function (k) { Q[k].forEach(function (r) { E.quizzes[k].push({ q: r[0], o: r[1], a: r[2], x: r[3] }); }); });
  F.forEach(function (f, i) { E.flashcards.push({ id: E.id + 'm' + (i + 1), topic: f[0], term: f[1], def: f[2] }); });
  Array.prototype.push.apply(E.scenarios, S);
  Object.keys(O).forEach(function (k) { E.openers[k] = O[k]; });
})();
