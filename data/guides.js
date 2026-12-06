/* Study guides, one per topic key. Fields:
   intro, sections [{h, body (HTML)}], vocab [[term, meaning]], formulas [{name, eq, ex}],
   notes [string], cheat [string] (bullets for the one-page cheat sheet), calc (optional calculator id). */
window.PFL_GUIDES = {
  income: {
    icon: '💼',
    intro: 'Where money comes from, what really shows up in your account, and how to judge a job by more than its hourly rate.',
    sections: [
      { h: 'Ways people earn money', body: '<ul><li><strong>Wages and salary:</strong> pay from an employer, either per hour or a fixed yearly amount.</li><li><strong>Self-employment and gig work:</strong> you are your own boss, so no one withholds taxes for you.</li><li><strong>Investment income:</strong> interest, dividends and gains from money you have already saved.</li><li><strong>Other:</strong> rental income, royalties, and government benefits.</li></ul>' },
      { h: 'Reading a pay stub', body: '<p>Every stub follows the same story: <em>gross pay</em> at the top, a list of <em>deductions</em>, and <em>net pay</em> at the bottom. Typical deductions are federal income tax, state and local income tax (in many states), Social Security and Medicare (together called FICA), and things you chose such as health insurance or a retirement contribution.</p><p>Year-to-date (YTD) columns add up everything so far this year, which helps you check your W-2 later.</p>' },
      { h: 'Comparing job offers', body: '<p>Look at <strong>total compensation</strong>: pay plus benefits. A retirement match, cheaper health insurance and more paid time off can be worth thousands of dollars. Then subtract hidden costs like a long commute, required uniforms or unpaid training.</p>' },
      { h: 'Growing your earning power', body: '<p>Your skills are an asset. Education, certifications, apprenticeships and work experience build <strong>human capital</strong>, which tends to lead to higher pay over a career.</p>' }
    ],
    vocab: [['Gross pay', 'Earnings before anything is taken out.'], ['Net pay', 'What you actually take home.'], ['Withholding', 'Tax an employer holds back from each check and sends to the government for you.'], ['Benefits', 'Non-cash compensation such as insurance, retirement matching and PTO.'], ['Overtime', 'Extra pay (often 1.5x) for hours beyond a weekly limit, for eligible workers.'], ['Human capital', 'Your skills and knowledge that make you valuable to employers.']],
    formulas: [
      { name: 'Gross pay (hourly)', eq: 'Hourly rate x hours worked (+ overtime hours x 1.5 x rate)', ex: '$15 x 40 + 5 x $22.50 = $712.50' },
      { name: 'Net pay', eq: 'Gross pay - all deductions', ex: '$712.50 - $120 = $592.50' },
      { name: 'Annual salary to hourly', eq: 'Salary / 2,080 (40 hrs x 52 weeks)', ex: '$41,600 / 2,080 = $20 per hour' }
    ],
    notes: ['Tax withholding amounts and overtime rules depend on the year, the state and the type of job, so check current figures.'],
    cheat: ['Gross = before deductions; net = take-home', 'Stub deductions: federal, state, Social Security, Medicare, benefits', 'W-4 sets withholding; W-2 summarizes the year', 'Compare total compensation, not just pay', 'Gig income: save roughly 20-30% for taxes', 'Salary / 2,080 = hourly equivalent']
  },
  budgeting: {
    icon: '🧾',
    intro: 'A budget is just a plan for your money. Here is how to build one that actually fits real life.',
    sections: [
      { h: 'Five steps to a budget', body: '<ol><li>Find your monthly take-home pay.</li><li>Track a month of spending (bank app, notes or a spreadsheet).</li><li>Sort expenses: needs vs. wants, fixed vs. variable.</li><li>Set targets for each category, including savings.</li><li>Review weekly and adjust monthly.</li></ol>' },
      { h: 'Popular methods', body: '<ul><li><strong>50/30/20:</strong> needs, wants, savings and debt. Simple and flexible.</li><li><strong>Zero-based:</strong> give every dollar a job until nothing is left unassigned.</li><li><strong>Envelope / cash system:</strong> a set amount per category; when it is gone, you stop.</li><li><strong>Pay yourself first:</strong> automate savings, then spend the rest freely.</li></ul>' },
      { h: 'Smart spending', body: '<p>Compare unit prices, read reviews, avoid emotional shopping, wait 24 hours on non-essential buys, and think about <strong>opportunity cost</strong>: what else could this money do?</p>' },
      { h: 'Big purchases', body: '<p>For cars, phones and electronics, look at the <strong>total cost of ownership</strong>: price plus interest, insurance, maintenance and fuel or subscriptions. A low monthly payment over a long term often costs much more overall.</p>' }
    ],
    vocab: [['Budget', 'A spending and saving plan made before the money is spent.'], ['Fixed expense', 'A cost that stays the same each month.'], ['Variable expense', 'A cost that changes month to month.'], ['Opportunity cost', 'What you give up by choosing one option over another.'], ['Unit price', 'Cost per ounce, item or other unit, for comparing sizes.'], ['Cash flow', 'Money in minus money out over a period.']],
    formulas: [
      { name: '50/30/20 split', eq: 'Needs = 0.5 x take-home; Wants = 0.3 x; Savings/Debt = 0.2 x', ex: '$2,000: $1,000 / $600 / $400' },
      { name: 'Unit price', eq: 'Price / quantity', ex: '$4.50 / 18 oz = $0.25 per oz' },
      { name: 'Cash flow', eq: 'Total income - total expenses', ex: '$2,200 - $2,050 = +$150' }
    ],
    notes: ['Guidelines like 50/30/20 are starting points. High-cost areas may need a different split.'],
    cheat: ['Track, sort, set targets, review', '50/30/20 = needs / wants / savings', 'Fixed (rent) vs. variable (food, gas)', 'Opportunity cost = next-best option given up', 'Unit price = price / quantity', 'Judge big buys by total cost, not monthly payment']
  },
  saving: {
    icon: '🏦',
    intro: 'Saving gives you safety and options. Compound interest makes saved money grow on its own.',
    sections: [
      { h: 'Why save?', body: '<ul><li><strong>Emergencies:</strong> job loss, car repairs, medical bills.</li><li><strong>Short-term goals:</strong> a laptop, a trip, a car down payment.</li><li><strong>Long-term goals:</strong> college, a home, retirement (where investing usually helps more).</li></ul>' },
      { h: 'Emergency fund', body: '<p>Aim for 3 to 6 months of <em>essential</em> expenses. Start with a small goal like $500 or $1,000, then keep building. Keep it in an insured, easy-to-reach account and only use it for real emergencies.</p>' },
      { h: 'Where to keep savings', body: '<ul><li><strong>Savings account:</strong> safe and liquid, but low interest at many branches.</li><li><strong>High-yield savings:</strong> higher APY, often online, still insured.</li><li><strong>Money market account:</strong> savings with some check-writing features.</li><li><strong>Certificate of deposit (CD):</strong> fixed rate for a set term, with a penalty for early withdrawal.</li></ul>' },
      { h: 'Simple vs. compound interest', body: '<p><strong>Simple</strong> interest is earned only on the original amount. <strong>Compound</strong> interest is earned on the original amount plus past interest, so growth speeds up over time. The more often interest compounds, and the longer you wait, the bigger the effect.</p>' }
    ],
    vocab: [['Principal', 'The original amount deposited or borrowed.'], ['APY', 'Yearly return including compounding.'], ['Liquidity', 'How quickly an asset becomes cash without losing value.'], ['Inflation', 'Rising prices that reduce what money can buy.'], ['FDIC / NCUA', 'Federal insurance for deposits at banks / credit unions.'], ['CD', 'A time deposit with a fixed rate and term.']],
    formulas: [
      { name: 'Simple interest', eq: 'I = P x r x t', ex: '$1,000 x 0.05 x 3 = $150' },
      { name: 'Compound interest', eq: 'A = P x (1 + r/n)^(n x t)', ex: '$1,000 at 5% yearly for 3 years = $1,157.63' },
      { name: 'Emergency fund target', eq: 'Monthly essentials x 3 to 6', ex: '$2,000 x 3 = $6,000; x 6 = $12,000' }
    ],
    notes: ['Deposit insurance is currently up to $250,000 per depositor, per insured institution, per ownership category. Interest rates change often, so check current figures.'],
    cheat: ['Emergency fund = 3-6 months of essentials', 'Pay yourself first; automate it', 'Compare savings with APY', 'Simple: I = P x r x t', 'Compound: A = P(1 + r/n)^(nt)', 'FDIC/NCUA insured up to $250k (check current limits)', 'Savings earning less than inflation lose buying power'],
    calc: 'compound'
  },
  investing: {
    icon: '📈',
    intro: 'Investing puts money to work for long-term goals. The basics: start early, spread risk, keep costs low.',
    sections: [
      { h: 'Saving vs. investing', body: '<p>Saving is for safety and short-term needs. Investing is for goals 5 or more years away, where you can ride out ups and downs for a chance at higher growth.</p>' },
      { h: 'Main investment types', body: '<ul><li><strong>Stocks:</strong> ownership in companies. Higher growth potential, bigger swings.</li><li><strong>Bonds:</strong> loans to governments or companies. Steadier, lower expected return.</li><li><strong>Mutual funds and ETFs:</strong> baskets of many investments in one purchase.</li><li><strong>Index funds:</strong> funds that track a whole market index at low cost.</li><li><strong>Real estate:</strong> property or real estate funds.</li></ul>' },
      { h: 'Risk and diversification', body: '<p>Higher possible return usually means higher risk. <strong>Diversification</strong> (owning many different investments) lowers the chance that one bad pick ruins your plan. Your <strong>time horizon</strong> and comfort with risk should guide your mix.</p>' },
      { h: 'Retirement accounts', body: '<ul><li><strong>401(k) / 403(b):</strong> workplace plans, often with an employer match. Get the full match if you can.</li><li><strong>Traditional IRA/401(k):</strong> tax break now, taxed when withdrawn.</li><li><strong>Roth IRA/401(k):</strong> after-tax money now; qualified withdrawals are tax-free later. Often a strong fit for young earners in low tax brackets.</li></ul>' }
    ],
    vocab: [['Stock', 'A share of ownership in a company.'], ['Bond', 'A loan to an issuer that pays interest.'], ['Dividend', 'A share of company profits paid to stockholders.'], ['Diversification', 'Spreading money across many investments.'], ['Expense ratio', 'A fund\'s yearly fee as a percent of your money.'], ['Time horizon', 'How long until you need the money.']],
    formulas: [
      { name: 'Rule of 72', eq: 'Years to double = 72 / annual return (%)', ex: '72 / 8 = about 9 years' },
      { name: 'Return on investment', eq: 'ROI = (ending value - cost) / cost x 100', ex: '($1,300 - $1,000) / $1,000 = 30%' },
      { name: 'Employer match value', eq: 'Salary x match percentage (if you contribute enough)', ex: '$50,000 x 4% = $2,000 a year' }
    ],
    notes: ['Investment returns are never guaranteed. Retirement account contribution limits and rules change yearly, so check current figures.'],
    cheat: ['Saving = safety; investing = long-term growth', 'Stocks = ownership; bonds = loans', 'Index funds: diversified, low cost', 'Higher return usually means higher risk', 'Rule of 72: 72 / rate = years to double', 'Always grab the full 401(k) match', 'Roth = pay tax now, tax-free later'],
    calc: 'rule72'
  },
  credit: {
    icon: '💳',
    intro: 'Credit lets you borrow now and pay later. Used well, it builds your score; used carelessly, it gets expensive fast.',
    sections: [
      { h: 'How credit scores work', body: '<p>Common scoring models run from about 300 to 850. The main factors, roughly from most to least important:</p><ol><li><strong>Payment history:</strong> paying on time, every time.</li><li><strong>Amounts owed / utilization:</strong> how much of your limits you are using.</li><li><strong>Length of credit history.</strong></li><li><strong>Credit mix:</strong> different types of credit.</li><li><strong>New credit:</strong> recent applications.</li></ol><p>Income, age and checking your own score are <em>not</em> factors.</p>' },
      { h: 'Using a credit card well', body: '<ul><li>Pay the <strong>full statement balance</strong> by the due date to avoid interest.</li><li>Keep utilization low, ideally under 30% (lower is better).</li><li>Set up autopay for at least the minimum so you are never late.</li><li>Watch for annual fees, high APRs, and teaser rates that jump.</li></ul>' },
      { h: 'Types of debt', body: '<p><strong>Secured</strong> debt is backed by collateral (car loans, mortgages). <strong>Unsecured</strong> debt is not (most credit cards, many personal loans). <strong>Revolving</strong> credit lets you borrow again as you repay; <strong>installment</strong> loans have fixed payments over a set term.</p>' },
      { h: 'Getting out of debt', body: '<ul><li><strong>Avalanche:</strong> extra money to the highest APR first. Saves the most.</li><li><strong>Snowball:</strong> extra money to the smallest balance first. Builds momentum.</li><li>Stop adding new debt, build a small emergency fund, and consider nonprofit credit counseling.</li><li>Avoid companies charging big upfront fees with promises to erase debt.</li></ul>' }
    ],
    vocab: [['Credit score', 'A number predicting how likely you are to repay.'], ['Credit report', 'Your borrowing history held by the credit bureaus.'], ['APR', 'The yearly cost of borrowing.'], ['Utilization', 'Balances divided by credit limits.'], ['Collateral', 'Property a lender can take if you don\'t repay.'], ['Grace period', 'Time to pay a card balance before interest is charged.']],
    formulas: [
      { name: 'Credit utilization', eq: 'Total card balances / total credit limits x 100', ex: '$600 / $2,000 = 30%' },
      { name: 'Debt-to-income (DTI)', eq: 'Monthly debt payments / gross monthly income x 100', ex: '$900 / $4,000 = 22.5%' },
      { name: 'Monthly card interest (estimate)', eq: 'Balance x (APR / 12)', ex: '$2,000 x (0.24 / 12) = $40 a month' }
    ],
    notes: ['Scoring formulas vary between models. You can get free credit reports from the official annual credit report source; check current rules.'],
    cheat: ['Score range about 300-850', 'Payment history matters most', 'Utilization = balance / limit; keep under 30%', 'Pay full statement balance = no interest', 'Avalanche = highest APR; snowball = smallest balance', 'Secured has collateral; unsecured does not', 'DTI = monthly debt / gross monthly income'],
    calc: 'utilization'
  },
  insurance: {
    icon: '🛡️',
    intro: 'Insurance protects you from losses you couldn\'t afford alone. Know the terms and buy the right amount.',
    sections: [
      { h: 'Four ways to manage risk', body: '<ul><li><strong>Avoid:</strong> skip the risky activity.</li><li><strong>Reduce:</strong> lower the chance or size of loss (seatbelts, smoke alarms).</li><li><strong>Retain:</strong> accept small risks and cover them yourself (emergency fund).</li><li><strong>Transfer:</strong> pay someone else, usually an insurer, to take the risk.</li></ul>' },
      { h: 'Key insurance terms', body: '<p>You pay a <strong>premium</strong> to keep coverage. When something happens you file a <strong>claim</strong>. You pay the <strong>deductible</strong> first, then insurance pays the rest up to the policy limit. Higher deductibles mean lower premiums, but more cost when something goes wrong.</p>' },
      { h: 'Common types of coverage', body: '<ul><li><strong>Auto:</strong> liability (required in most states), collision, comprehensive, uninsured motorist.</li><li><strong>Health:</strong> premiums, deductibles, copays, coinsurance, out-of-pocket max.</li><li><strong>Renters / homeowners:</strong> belongings, the building (for owners) and liability.</li><li><strong>Life:</strong> protects people who depend on your income. Term is cheaper; whole life is permanent.</li><li><strong>Disability:</strong> replaces part of your income if you can\'t work.</li></ul>' },
      { h: 'Protecting your identity', body: '<p>Use unique passwords and a password manager, turn on two-factor login, never share codes, be suspicious of urgent texts and emails with links, check statements often, and consider a free credit freeze.</p>' }
    ],
    vocab: [['Premium', 'The regular cost of an insurance policy.'], ['Deductible', 'What you pay before insurance pays.'], ['Copay', 'A flat fee for a health service.'], ['Coinsurance', 'Your percentage share of costs after the deductible.'], ['Out-of-pocket max', 'The most you pay in a plan year for covered care.'], ['Liability', 'Legal responsibility for harm you cause others.']],
    formulas: [
      { name: 'Insurance payout', eq: 'Covered loss - deductible (up to the limit)', ex: '$4,000 - $1,000 = $3,000' },
      { name: 'Yearly health cost', eq: 'Premiums x 12 + what you pay for care (capped at the out-of-pocket max)', ex: '$50 x 12 + $800 = $1,400' },
      { name: 'Coinsurance share', eq: 'Bill after deductible x your percentage', ex: '$2,000 x 20% = $400' }
    ],
    notes: ['Required coverage amounts differ by state, and plan details differ by policy. Always read the summary of benefits.'],
    cheat: ['Avoid, reduce, retain, transfer', 'Premium = price; deductible = your share first', 'Higher deductible = lower premium', 'Copay = flat fee; coinsurance = percentage', 'Liability pays for harm to others', 'Renters insurance covers your stuff, not the building', 'Term life = cheaper, temporary']
  },
  taxes: {
    icon: '🏛️',
    intro: 'Taxes pay for public services. Understanding how they work helps you keep more of your money legally.',
    sections: [
      { h: 'Types of taxes', body: '<ul><li><strong>Income tax:</strong> federal, plus state and local in many places.</li><li><strong>Payroll (FICA):</strong> Social Security and Medicare.</li><li><strong>Sales tax:</strong> added to purchases; set by states and localities.</li><li><strong>Property tax:</strong> yearly tax on real estate, often funding schools.</li><li><strong>Excise tax:</strong> on specific goods like fuel.</li></ul>' },
      { h: 'How brackets work', body: '<p>U.S. federal income tax is <strong>progressive</strong>. Income is split into slices, and each slice is taxed at its own rate. Your <strong>marginal rate</strong> applies only to your top slice, so your <strong>effective rate</strong> (total tax / total income) is usually lower. Earning more never reduces your take-home pay because of brackets.</p>' },
      { h: 'Filing a return', body: '<ol><li>Collect forms: W-2 (wages), 1099s (other income), records of deductions and credits.</li><li>Choose the standard deduction or itemize, whichever is bigger.</li><li>Subtract deductions to get taxable income, then apply the brackets.</li><li>Subtract credits and compare to what was withheld: refund or balance due.</li></ol><p>Free volunteer tax-help programs and free filing options exist for many people.</p>' },
      { h: 'Deductions vs. credits', body: '<p>A <strong>deduction</strong> lowers taxable income, so it saves you your marginal rate times the deduction. A <strong>credit</strong> lowers the tax bill directly, dollar for dollar. Some credits are refundable, meaning they can pay you even if you owe nothing.</p>' }
    ],
    vocab: [['Progressive tax', 'Higher rates on higher income slices.'], ['Marginal rate', 'Tax rate on your last dollar of income.'], ['Effective rate', 'Total tax divided by total income.'], ['FICA', 'Payroll taxes for Social Security and Medicare.'], ['Deduction', 'Reduces taxable income.'], ['Credit', 'Reduces tax owed dollar for dollar.']],
    formulas: [
      { name: 'Taxable income', eq: 'Gross income - adjustments - deductions', ex: '$40,000 - $14,000 = $26,000 (example deduction only)' },
      { name: 'Effective tax rate', eq: 'Total tax / total income x 100', ex: '$3,000 / $40,000 = 7.5%' },
      { name: 'Value of a deduction', eq: 'Deduction x marginal rate', ex: '$1,000 x 12% = $120 saved' }
    ],
    notes: ['Tax brackets, the standard deduction, filing thresholds and FICA wage limits change most years. Check current IRS figures before using numbers in a role-play.'],
    cheat: ['Progressive: higher slices, higher rates', 'Marginal = top rate; effective = total / income', 'FICA = Social Security + Medicare', 'W-2 = wages; 1099 = other income; W-4 = withholding', 'Credit beats a deduction of the same size', 'Refund = overpaid withholding', 'Brackets and deductions change yearly: check current figures']
  }
};
