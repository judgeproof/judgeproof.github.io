/* Practice role-plays. All scenarios, characters and goals are original.
   Each needs: id, title, topic (PFL_TOPICS key), level, you, judge, situation,
   goals (4 items), followUps (5 items: q = question, tip = what a strong answer covers). */
window.PFL_SCENARIOS = [
  {
    id: 'first-paycheck',
    title: 'The Shrinking Paycheck',
    topic: 'income',
    level: 'Beginner',
    you: 'A peer mentor in your school\'s financial literacy club.',
    judge: 'Jordan, a 16-year-old who just got their first part-time job at a movie theater.',
    situation: 'Jordan worked 48 hours over two weeks at $14 an hour and expected a check for $672. The deposit was about $560, and Jordan thinks the theater made a mistake. Jordan also isn\'t sure what the W-4 they signed on day one actually did, and wants to know whether picking up a weekend delivery gig would be "easier money."',
    goals: [
      'Explain the difference between gross pay and net pay using Jordan\'s actual numbers.',
      'Walk through the common deductions on a pay stub (federal and state income tax, Social Security, Medicare) and why they exist.',
      'Describe what the W-4 does and how it affects withholding and a possible refund.',
      'Compare W-2 job income with gig income, including setting aside money for taxes.'
    ],
    followUps: [
      { q: 'So was the theater wrong or not?', tip: 'Show the math: $672 gross minus roughly $112 in withholding is about $560. It looks normal, but tell Jordan how to check each line on the stub.' },
      { q: 'Will I get any of that money back?', tip: 'Possibly. If too much was withheld for the year, a refund comes after filing. Low earners often get most income tax back, but not FICA.' },
      { q: 'Why do I pay Social Security if I\'m only 16?', tip: 'Payroll taxes fund current retirees and build your own work-credit record for future benefits.' },
      { q: 'How much of my delivery money should I save for taxes?', tip: 'Give a safe rule of thumb (for example 20 to 30%) and explain that no one withholds it for them. Rates change, so check current figures.' },
      { q: 'What should I do with my first paycheck?', tip: 'Pay yourself first: start a small emergency fund, set a simple budget, and maybe open a savings account.' }
    ]
  },
  {
    id: 'job-offers',
    title: 'Two Offers, One Choice',
    topic: 'income',
    level: 'Intermediate',
    you: 'A career and finance coach at a community college.',
    judge: 'Priya, a recent graduate deciding between two entry-level job offers.',
    situation: 'Offer A pays $52,000 a year with health insurance where the employer covers most of the premium, a 4% 401(k) match, and 15 days of paid time off. Offer B pays $57,000, but Priya would pay about $350 a month for health insurance, gets no retirement match, and has 10 days of PTO. Offer B is also a 45-minute commute each way, while A is 15 minutes. Priya is leaning toward B "because it pays more."',
    goals: [
      'Explain why total compensation (pay plus benefits) matters more than salary alone.',
      'Estimate the dollar value of the benefits in each offer, including the retirement match and insurance cost.',
      'Identify hidden costs such as commuting time, gas and wear on a car.',
      'Recommend a choice with clear reasoning while respecting that the final decision is Priya\'s.'
    ],
    followUps: [
      { q: 'Isn\'t $5,000 more a year a lot?', tip: 'Subtract $4,200 a year in premiums and the missed match (about $2,080 at 4% of $52k). Offer A likely comes out ahead.' },
      { q: 'What is a 401(k) match, really?', tip: 'The employer adds money when you contribute. It is part of your pay; not taking it is like turning down a raise.' },
      { q: 'Could I ask Offer B for more money?', tip: 'Yes. Explain respectful negotiation using market research and the value Priya brings, or ask for a match or benefits.' },
      { q: 'How much is my commute actually costing me?', tip: 'Estimate gas and upkeep plus an extra hour a day, roughly 250 hours a year. Time has value too.' },
      { q: 'What else should I ask before I accept?', tip: 'Growth path, raise schedule, vesting rules for the match, remote options and training budget.' }
    ]
  },
  {
    id: 'budget-roommates',
    title: 'Roommates on a Budget',
    topic: 'budgeting',
    level: 'Beginner',
    you: 'A financial counselor at a local credit union.',
    judge: 'Marcus, a 19-year-old moving into his first apartment with a roommate.',
    situation: 'Marcus takes home about $2,200 a month. His half of rent is $750, utilities and internet split comes to about $110, his car payment is $240, insurance is $130, and he spends around $400 a month eating out. He has no budget, no savings, and ran out of money before payday last month. He wants a plan he will actually follow.',
    goals: [
      'Build a simple monthly budget for Marcus using the 50/30/20 guideline as a starting point.',
      'Separate his needs from his wants and fixed costs from variable costs.',
      'Identify at least two specific places he could cut spending and how much he would save.',
      'Recommend tools and habits (tracking app, automatic savings, weekly check-in) to stick to the plan.'
    ],
    followUps: [
      { q: 'My needs are already more than 50%. Am I doing it wrong?', tip: 'No. Rent plus car costs eat a lot. 50/30/20 is a starting point; adjust and look for ways to lower big fixed costs over time.' },
      { q: 'How do I split bills fairly with my roommate?', tip: 'Write it down, use a shared app, agree on due dates, and keep utilities in one name with clear reimbursement rules.' },
      { q: 'What if I go over budget one month?', tip: 'Adjust the next month, find the category that slipped, and don\'t quit the whole plan. Budgets are flexible.' },
      { q: 'How much should I be saving each month?', tip: 'Start with any automatic amount (even $100) toward a starter emergency fund, then grow toward 3 to 6 months of expenses.' },
      { q: 'Is cooking really that much cheaper?', tip: 'Give a quick estimate: a $15 restaurant meal versus a $4 home meal, times 20 meals, is over $200 saved.' }
    ]
  },
  {
    id: 'emergency-fund',
    title: 'The Surprise Car Repair',
    topic: 'saving',
    level: 'Beginner',
    you: 'A personal banker at a community bank.',
    judge: 'Ms. Alvarez, a single parent who just got a $1,400 car repair bill.',
    situation: 'Ms. Alvarez works full-time and takes home $3,100 a month. Her essential monthly expenses are about $2,400. She has $300 in checking and nothing saved. She is about to put the repair on a store credit card with a 29.99% APR. She asks how she can avoid being in this spot again, and whether a savings account is even worth it with "such tiny interest."',
    goals: [
      'Explain what an emergency fund is and calculate a realistic target for her (3 to 6 months of essential expenses).',
      'Compare the cost of using high-interest credit for emergencies with paying from savings.',
      'Recommend a type of account for the fund, explaining liquidity, safety (FDIC insurance) and APY.',
      'Create a step-by-step plan to build the fund, including automatic transfers and a starter goal.'
    ],
    followUps: [
      { q: 'Six months is $14,400. That feels impossible.', tip: 'Break it into steps: a $1,000 starter fund first, then one month of expenses, then grow. Small automatic transfers add up.' },
      { q: 'Should I still put this repair on the card?', tip: 'Compare options: a payment plan with the shop, a lower-APR option, or paying it off fast to limit interest.' },
      { q: 'Is my money safe in a bank?', tip: 'Deposits at insured banks are covered by the FDIC up to $250,000 per depositor, per bank, per ownership category. Check current limits.' },
      { q: 'Why not just keep cash at home?', tip: 'Risk of theft or fire, no interest, and too easy to spend. An insured account is safer and still easy to reach.' },
      { q: 'Where would I even find extra money?', tip: 'Review subscriptions, put part of any tax refund or raise straight into savings, and try a round-up savings feature.' }
    ]
  },
  {
    id: 'start-investing',
    title: 'Starting Early',
    topic: 'investing',
    level: 'Intermediate',
    you: 'A financial planning intern at an investment advisory firm.',
    judge: 'Mr. Okafor, a parent who wants to understand investing before helping his 18-year-old daughter, Ada, get started.',
    situation: 'Ada has $2,000 saved from summer jobs and will earn about $4,000 a year from a part-time job during college. A friend told her to put everything into one trending tech stock. Mr. Okafor is nervous about losing money and thinks waiting until after college to invest is safer.',
    goals: [
      'Explain compound growth and why starting early matters, using a simple example or the Rule of 72.',
      'Describe the risk–return trade-off and why putting everything in a single stock is risky.',
      'Explain diversification and suggest low-cost options such as broad index funds.',
      'Explain why a Roth IRA could fit Ada\'s situation, with a note to check current contribution limits.'
    ],
    followUps: [
      { q: 'What if the market crashes right after she invests?', tip: 'Markets go up and down short term but have historically grown over long periods. Money needed soon should not be in stocks.' },
      { q: 'How is an index fund different from picking stocks?', tip: 'It holds many companies at once, costs little, and doesn\'t rely on guessing winners.' },
      { q: 'Can she get the money out of a Roth if she needs it?', tip: 'Contributions can generally be withdrawn, but earnings have rules. Keep the emergency fund separate. Check current rules.' },
      { q: 'How much should she invest versus keep in savings?', tip: 'Emergency fund first, then invest what she won\'t need for 5+ years.' },
      { q: 'What fees should we watch for?', tip: 'Expense ratios, trading fees and advisory fees. Even 1% a year adds up over decades.' }
    ]
  },
  {
    id: 'first-credit-card',
    title: 'Card Offer in the Mail',
    topic: 'credit',
    level: 'Beginner',
    you: 'A customer education specialist at a bank.',
    judge: 'Taylor, a college freshman with no credit history who received three credit card offers.',
    situation: 'Taylor got offers for (1) a student card with no annual fee and 24% APR, (2) a store card with 15% off today\'s purchase and 31% APR, and (3) a rewards card with a $95 annual fee. Taylor wants to build credit so they can rent an apartment next year, but has heard stories about friends getting buried in card debt.',
    goals: [
      'Explain what a credit score is and the main factors that affect it.',
      'Compare the three offers using APR, fees and fit for a first-time borrower.',
      'Explain credit utilization and how paying the full statement balance avoids interest.',
      'Give a clear plan for building credit responsibly in the first year.'
    ],
    followUps: [
      { q: 'Does checking my own credit hurt my score?', tip: 'No. Checking your own report is a soft inquiry. Applying for new credit can cause a small, temporary dip.' },
      { q: 'What happens if I only pay the minimum?', tip: 'Interest piles up on the rest. Give a quick example of how long a balance lasts on minimums.' },
      { q: 'Should I open all three to build credit faster?', tip: 'No. Several applications at once can lower the score and add temptation. One card, used lightly and paid in full.' },
      { q: 'What is a good utilization rate?', tip: 'Under 30% is a common guideline, and lower is better. On a $500 limit, keep balances under $150.' },
      { q: 'Is a debit card just as good for building credit?', tip: 'No. Debit uses your own money and isn\'t reported to credit bureaus. A secured card or becoming an authorized user are other options.' }
    ]
  },
  {
    id: 'debt-payoff',
    title: 'Climbing Out of Debt',
    topic: 'credit',
    level: 'Advanced',
    you: 'A nonprofit credit counselor.',
    judge: 'Chris, a 27-year-old who feels overwhelmed by debt.',
    situation: 'Chris has three debts: a credit card with a $4,200 balance at 26% APR, a store card with $800 at 30% APR, and a car loan with $9,000 at 6.5%. Minimum payments total about $520 a month. Chris can find $300 extra each month. A company online promised to "erase your debt for a small fee," and Chris is tempted.',
    goals: [
      'List and organize Chris\'s debts by balance and interest rate.',
      'Explain the debt avalanche and debt snowball methods and recommend one with reasons.',
      'Warn about debt-relief scams and explain safer alternatives such as nonprofit counseling or balance transfers.',
      'Explain how paying down card balances will affect Chris\'s credit score over time.'
    ],
    followUps: [
      { q: 'Which debt do I attack first?', tip: 'Avalanche: the 30% store card, then the 26% card. Snowball also starts with the $800 card, so here both agree at first.' },
      { q: 'Should I close the store card once it is paid off?', tip: 'Closing can raise utilization and shorten credit history. Often better to keep it open with no balance, unless it tempts spending.' },
      { q: 'What about a balance transfer card?', tip: 'Could save interest with a 0% intro rate, but there is often a transfer fee and the rate jumps after the intro period.' },
      { q: 'How do I spot a debt-relief scam?', tip: 'Upfront fees, guarantees to erase debt, pressure to stop paying creditors. Use nonprofit counselors instead.' },
      { q: 'How long until I am debt free?', tip: 'Give a rough estimate with $820 a month and explain that it gets faster as each debt is cleared.' }
    ]
  },
  {
    id: 'renters-insurance',
    title: 'Is Insurance Worth It?',
    topic: 'insurance',
    level: 'Intermediate',
    you: 'An insurance agent at a local agency.',
    judge: 'Sam, a 22-year-old who just signed a lease and bought a used car.',
    situation: 'Sam thinks insurance is a waste of money: "I\'m young and careful." Their state requires minimum auto liability coverage, and the landlord recommends renters insurance. Sam owns a laptop, gaming setup and furniture worth about $8,000. Sam wants the cheapest possible car insurance and plans to skip renters insurance entirely.',
    goals: [
      'Explain how insurance transfers risk and the four ways to manage risk.',
      'Define premium, deductible and liability, and explain how they relate to each other.',
      'Explain why state-minimum liability coverage might not be enough and what could happen if Sam causes a serious accident.',
      'Make the case for renters insurance using Sam\'s belongings and its typical cost.'
    ],
    followUps: [
      { q: 'Should I pick the highest deductible to save money?', tip: 'Only if they could pay that amount from savings tomorrow. The deductible should match the emergency fund.' },
      { q: 'Doesn\'t my landlord\'s insurance cover my stuff?', tip: 'No. The landlord\'s policy covers the building. Renters insurance covers belongings and personal liability.' },
      { q: 'How can I lower my car insurance cost?', tip: 'Shop several quotes, take good-student or safe-driver discounts, bundle policies, keep a clean record.' },
      { q: 'What is the difference between collision and comprehensive?', tip: 'Collision covers crashes; comprehensive covers theft, weather and similar events. Both may not be worth it on a very old car.' },
      { q: 'What if I never file a claim? Did I waste my money?', tip: 'You paid for protection and peace of mind, like a seatbelt you never needed.' }
    ]
  },
  {
    id: 'health-plan',
    title: 'Picking a Health Plan',
    topic: 'insurance',
    level: 'Advanced',
    you: 'A benefits specialist in a company\'s human resources department.',
    judge: 'Dana, a new employee choosing a health plan during open enrollment.',
    situation: 'Plan 1 costs $60 a month with a $500 deductible, $25 copays and a $3,000 out-of-pocket max. Plan 2 costs $15 a month with a $3,000 deductible, 20% coinsurance after that, a $6,000 out-of-pocket max, and qualifies for a Health Savings Account (HSA). Dana is healthy but has asthma and needs a monthly prescription and two specialist visits a year.',
    goals: [
      'Define premium, deductible, copay, coinsurance and out-of-pocket maximum.',
      'Compare the yearly cost of each plan in a low-use year and a worst-case year.',
      'Explain how an HSA works and its tax advantages, noting that limits change yearly.',
      'Recommend a plan for Dana with reasons based on her expected health needs.'
    ],
    followUps: [
      { q: 'What is my worst-case cost on each plan?', tip: 'Premiums for the year plus the out-of-pocket max: Plan 1 about $3,720, Plan 2 about $6,180.' },
      { q: 'What happens to HSA money I don\'t spend?', tip: 'It rolls over year to year and stays with you. It can even be invested. Check current rules.' },
      { q: 'Do my prescriptions count toward the deductible?', tip: 'It depends on the plan. Tell Dana to read the summary of benefits and check the drug list.' },
      { q: 'Can I switch plans later?', tip: 'Usually only at open enrollment or after a qualifying life event like marriage or moving.' },
      { q: 'What is in-network versus out-of-network?', tip: 'In-network providers have negotiated prices. Going out of network can cost much more or not be covered.' }
    ]
  },
  {
    id: 'tax-refund',
    title: 'Refund Season',
    topic: 'taxes',
    level: 'Intermediate',
    you: 'A volunteer at a free community tax-help site.',
    judge: 'Mrs. Chen, a parent whose 17-year-old son earned money from a summer job and from lawn mowing.',
    situation: 'Her son earned $5,800 at a grocery store (W-2) and $1,500 mowing lawns for neighbors, paid in cash. He thinks he doesn\'t need to file because he is a minor, and that the cash "doesn\'t count." Mrs. Chen also wonders whether she can still claim him as a dependent, and what he should do with the refund he might get.',
    goals: [
      'Explain the difference between W-2 wages and self-employment income, and why all income should be reported.',
      'Explain why filing may be required or worth it even for a teen, including getting withheld money back.',
      'Explain the difference between a tax deduction and a tax credit, with a simple example.',
      'Suggest smart uses for a refund and how to adjust withholding in the future.'
    ],
    followUps: [
      { q: 'Does he really have to report cash income?', tip: 'Yes. All income is taxable. Above a certain self-employment amount, filing is required. Thresholds change, so check current IRS rules.' },
      { q: 'Is a big refund a good thing?', tip: 'It means too much was withheld, like an interest-free loan to the government. Not bad, just not free money.' },
      { q: 'What records should he keep for his lawn business?', tip: 'A simple log of income and costs like gas and equipment, with receipts.' },
      { q: 'Can we file for free?', tip: 'Yes: free volunteer tax-help programs and free filing options for eligible incomes. Check current eligibility.' },
      { q: 'What should he do with the refund?', tip: 'Split it: some to savings, possibly a Roth IRA since he has earned income, and a little for fun.' }
    ]
  },
  {
    id: 'car-buy',
    title: 'New Car or Used?',
    topic: 'budgeting',
    level: 'Advanced',
    you: 'A loan officer at a credit union.',
    judge: 'Alex, a 20-year-old apprentice electrician who needs a reliable car to get to job sites.',
    situation: 'Alex takes home $2,800 a month and has $4,000 saved. A dealership offered a new $28,000 truck at 9% APR for 72 months, saying "it\'s only about $505 a month." A three-year-old used truck costs $18,000, and the credit union could finance it at 6.5% for 48 months. Alex\'s credit score is fair.',
    goals: [
      'Explain how loan term and APR affect the monthly payment and total interest paid.',
      'Explain depreciation and the risk of owing more than the vehicle is worth.',
      'Explain the full cost of ownership: insurance, fuel, maintenance and registration.',
      'Recommend a purchase and financing plan that fits Alex\'s budget, with reasons.'
    ],
    followUps: [
      { q: 'Why does a longer loan cost more if the payment is lower?', tip: 'More months of interest. The 72-month loan pays far more interest overall.' },
      { q: 'How much should I put down?', tip: 'Enough to avoid owing more than the car is worth, while keeping an emergency fund. Maybe $2,500 down.' },
      { q: 'How much car can I afford?', tip: 'A common guideline keeps all car costs around 15 to 20% of take-home pay.' },
      { q: 'Should I get pre-approved before going to the dealer?', tip: 'Yes. A pre-approval lets you compare the dealer\'s financing and negotiate on price, not monthly payment.' },
      { q: 'What should I check on a used truck?', tip: 'Vehicle history report, an independent mechanic inspection, and any remaining warranty.' }
    ]
  },
  {
    id: 'identity-theft',
    title: 'Strange Charges',
    topic: 'insurance',
    level: 'Intermediate',
    you: 'A fraud prevention specialist at a bank.',
    judge: 'Mr. Reyes, a retired teacher who found charges he didn\'t make on his account.',
    situation: 'Mr. Reyes noticed three online purchases totaling $640 on his debit card. Last week he got a text, supposedly from his bank, asking him to "verify his account" through a link, and he entered his card number and login. He uses the same password for email, banking and shopping sites. He is worried and embarrassed.',
    goals: [
      'Outline the immediate steps to take after fraud (contact the bank, lock the card, change passwords, report it).',
      'Explain how phishing scams work and how to recognize them.',
      'Explain the differences in fraud protection between debit and credit cards and why reporting quickly matters.',
      'Recommend long-term protection habits such as credit freezes, unique passwords, two-factor login and monitoring.'
    ],
    followUps: [
      { q: 'Will I get my $640 back?', tip: 'Likely, if reported fast. Debit card liability limits depend on how quickly fraud is reported, so act right away.' },
      { q: 'What is a credit freeze and does it cost money?', tip: 'It blocks new accounts opened in your name. It is free at each bureau and can be lifted when needed.' },
      { q: 'How do I remember a different password for everything?', tip: 'Use a reputable password manager and turn on two-factor login.' },
      { q: 'How can I tell a real bank text from a fake one?', tip: 'Banks don\'t ask for passwords by text. Don\'t click links; call the number on the back of your card.' },
      { q: 'Should I stop using my debit card online?', tip: 'Consider a credit card for online shopping, since it offers stronger protection and keeps thieves away from your checking account.' }
    ]
  }
];

/* What the judge says first, in character, to open each role-play (like the judge's script at the event).
   The judge then asks two of the scenario's followUps near the end, and closes. */
window.PFL_JUDGE_OPENERS = {
  'first-paycheck': 'Hey, thanks for meeting with me. So I just got my first paycheck from the movie theater, and I think they messed up. I worked 48 hours at $14 an hour, that should be $672, but only about $560 showed up. What happened to my money?',
  'job-offers': 'Hi, thanks for making time for me. I have two job offers and I have to answer by Friday. One pays $52,000 and the other pays $57,000, so I\'m pretty sure I should take the higher one. Can you help me make sure I\'m not missing anything?',
  'budget-roommates': 'Hey. So I just moved into my first apartment with a roommate, and last month I ran out of money before payday. I make about $2,200 a month after taxes, but I honestly don\'t know where it all goes. I need a plan I\'ll actually stick to.',
  'emergency-fund': 'Hello, thank you for seeing me. My car repair bill just came to $1,400 and I only have $300 in checking, so I was going to put it on my store card. I never want to be in this spot again. Is a savings account even worth it with interest that small?',
  'start-investing': 'Good afternoon. My daughter Ada has $2,000 saved and wants to start investing. A friend told her to put it all in one hot tech stock, and frankly that makes me nervous. I was thinking she should wait until after college. What would you recommend?',
  'first-credit-card': 'Hi! I got three credit card offers in the mail this week. I want to build credit so I can rent an apartment next year, but my friends have gotten buried in card debt. Which one should I pick, or should I pick one at all?',
  'debt-payoff': 'Thanks for meeting with me. I\'ll be honest, I\'m overwhelmed. I have two credit cards and a car loan, my minimum payments are about $520 a month, and I can find maybe $300 more. I saw a company online that says they can erase my debt for a small fee. Should I do that?',
  'renters-insurance': 'Hey. So I just signed a lease and bought a used car, and everyone keeps telling me to buy insurance. I\'m young and careful, so I want the cheapest car insurance I can get and I\'m skipping renters insurance. Convince me I\'m wrong.',
  'health-plan': 'Hi, I\'m new here and I have to pick a health plan by the end of the week. One is $60 a month and one is only $15, so the cheap one seems obvious. But I have asthma and a monthly prescription. Can you walk me through it?',
  'tax-refund': 'Hello, thank you for helping families like ours. My son is 17. He worked at a grocery store this summer and also mowed lawns for cash. He says minors don\'t have to file and that cash doesn\'t count. Is he right?',
  'car-buy': 'Hey, thanks. I need a reliable truck to get to job sites. The dealer offered me a brand-new truck and said it\'s only about $505 a month, which sounds doable. But there\'s also a used one for $18,000. Which way should I go?',
  'identity-theft': 'Hello. I found three charges on my debit card that I didn\'t make, $640 in total. Last week I got a text from the bank asking me to verify my account, and I entered my card number and login. I feel foolish. What do I do now?'
};
