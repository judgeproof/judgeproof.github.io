/* Flashcards. To add one, copy a line and give it a unique id.
   topic must match a key in PFL_TOPICS. All definitions are original. */
window.PFL_TOPICS = {
  income: 'Earning Income',
  budgeting: 'Spending & Budgeting',
  saving: 'Saving',
  investing: 'Investing',
  credit: 'Credit & Debt',
  insurance: 'Risk & Insurance',
  taxes: 'Taxes'
};

window.PFL_FLASHCARDS = [
  // Earning income
  { id: 'inc1', topic: 'income', term: 'Gross pay', def: 'Everything you earned in a pay period before anything is taken out. If you work 20 hours at $15, your gross pay is $300.' },
  { id: 'inc2', topic: 'income', term: 'Net pay', def: 'What actually lands in your account after taxes and other deductions. Often called take-home pay.' },
  { id: 'inc3', topic: 'income', term: 'Pay stub', def: 'The record that comes with each paycheck showing hours, gross pay, every deduction, and net pay, plus year-to-date totals.' },
  { id: 'inc4', topic: 'income', term: 'Salary vs. hourly wage', def: 'A salary is a fixed yearly amount split into paychecks. An hourly wage pays for each hour worked, and usually includes overtime pay above 40 hours a week.' },
  { id: 'inc5', topic: 'income', term: 'Employee benefits', def: 'Value you get from a job beyond your paycheck: health insurance, retirement matching, paid time off, tuition help. Compare these, not just pay, when weighing offers.' },
  { id: 'inc6', topic: 'income', term: 'Human capital', def: 'The skills, education and experience that make your work valuable. Investing in it (training, certifications) tends to raise lifetime earnings.' },
  { id: 'inc7', topic: 'income', term: 'Passive income', def: 'Money that keeps coming in without trading hours for it each time, such as interest, dividends or rent from a property.' },
  { id: 'inc8', topic: 'income', term: 'Gig / self-employment income', def: 'Pay from freelance or app-based work. No taxes are withheld, so the worker must set money aside and may owe self-employment tax.' },
  { id: 'inc9', topic: 'income', term: 'Form W-4', def: 'The form a new employee fills out so the employer knows how much federal income tax to hold back from each paycheck.' },

  // Spending & budgeting
  { id: 'bud1', topic: 'budgeting', term: 'Budget', def: 'A plan that assigns your expected income to spending, saving and debt payments before the month starts, so your money has a job.' },
  { id: 'bud2', topic: 'budgeting', term: '50/30/20 guideline', def: 'A simple starting split for after-tax income: about 50% needs, 30% wants, 20% savings and extra debt payments. Adjust to your situation.' },
  { id: 'bud3', topic: 'budgeting', term: 'Fixed vs. variable expenses', def: 'Fixed expenses stay the same each month (rent, a phone plan). Variable expenses change (groceries, gas, entertainment) and are easier to cut.' },
  { id: 'bud4', topic: 'budgeting', term: 'Needs vs. wants', def: 'Needs keep you safe, healthy and able to work (housing, basic food, transportation). Wants make life nicer but you could live without them.' },
  { id: 'bud5', topic: 'budgeting', term: 'Opportunity cost', def: 'The value of the next-best option you give up when you choose something. Spending $60 on a game means not having that $60 for savings.' },
  { id: 'bud6', topic: 'budgeting', term: 'Zero-based budget', def: 'A budget where income minus all planned spending and saving equals zero. Every dollar is assigned somewhere, including savings.' },
  { id: 'bud7', topic: 'budgeting', term: 'Comparison shopping', def: 'Checking price, quality, unit price and reviews across sellers before buying, especially for larger purchases.' },
  { id: 'bud8', topic: 'budgeting', term: 'Impulse purchase', def: 'An unplanned buy driven by emotion or marketing. A 24-hour waiting rule helps cut these down.' },
  { id: 'bud9', topic: 'budgeting', term: 'Cash flow', def: 'The money moving in and out over a period. Positive cash flow means more came in than went out.' },

  // Saving
  { id: 'sav1', topic: 'saving', term: 'Emergency fund', def: 'Cash set aside for surprises like job loss or car repairs. A common target is 3 to 6 months of essential expenses, kept easy to reach.' },
  { id: 'sav2', topic: 'saving', term: 'Pay yourself first', def: 'Moving money into savings as soon as you get paid, before spending on anything else. Automating it makes it stick.' },
  { id: 'sav3', topic: 'saving', term: 'Compound interest', def: 'Earning interest on your original deposit and on interest already earned. Over time, growth speeds up, so starting early matters a lot.' },
  { id: 'sav4', topic: 'saving', term: 'APY (annual percentage yield)', def: 'The yearly return on a savings account including the effect of compounding. Use APY to compare accounts fairly.' },
  { id: 'sav5', topic: 'saving', term: 'High-yield savings account', def: 'A savings account, often at an online bank, that pays a noticeably higher rate than a typical branch savings account while staying insured.' },
  { id: 'sav6', topic: 'saving', term: 'Certificate of deposit (CD)', def: 'A deposit you agree to leave alone for a set term in exchange for a fixed rate. Pulling money out early usually costs a penalty.' },
  { id: 'sav7', topic: 'saving', term: 'FDIC / NCUA insurance', def: 'Federal protection for deposits at insured banks (FDIC) and credit unions (NCUA), currently up to $250,000 per depositor, per institution, per ownership category. Check current limits.' },
  { id: 'sav8', topic: 'saving', term: 'Liquidity', def: 'How quickly something can turn into cash without losing value. A savings account is very liquid; a house is not.' },
  { id: 'sav9', topic: 'saving', term: 'Inflation', def: 'The general rise in prices over time, which shrinks what each dollar can buy. Savings earning less than inflation lose purchasing power.' },

  // Investing
  { id: 'inv1', topic: 'investing', term: 'Stock', def: 'A small ownership share in a company. Value can rise or fall with the company and the market; some stocks pay dividends.' },
  { id: 'inv2', topic: 'investing', term: 'Bond', def: 'A loan you make to a government or company. They pay you interest and return the amount you lent at the end of the term. Usually less risky than stocks.' },
  { id: 'inv3', topic: 'investing', term: 'Mutual fund vs. ETF', def: 'Both pool money from many investors to buy a basket of investments. ETFs trade throughout the day like stocks; mutual funds price once a day.' },
  { id: 'inv4', topic: 'investing', term: 'Index fund', def: 'A fund that simply tracks a market index (like a broad stock index) instead of picking winners. Usually low cost and widely diversified.' },
  { id: 'inv5', topic: 'investing', term: 'Diversification', def: 'Spreading money across many investments so one bad performer cannot sink your whole portfolio.' },
  { id: 'inv6', topic: 'investing', term: 'Risk–return trade-off', def: 'Investments with higher possible returns usually come with bigger swings and more chance of loss.' },
  { id: 'inv7', topic: 'investing', term: '401(k) employer match', def: 'When an employer adds money to your workplace retirement plan based on what you contribute. Not contributing enough to get the full match leaves free money behind.' },
  { id: 'inv8', topic: 'investing', term: 'Roth vs. traditional', def: 'Traditional accounts give a tax break now and are taxed when withdrawn. Roth accounts use after-tax money now, and qualified withdrawals later are tax-free.' },
  { id: 'inv9', topic: 'investing', term: 'Rule of 72', def: 'A quick estimate of doubling time: divide 72 by the yearly return. At 8%, money roughly doubles in 9 years.' },

  // Credit & debt
  { id: 'cre1', topic: 'credit', term: 'Credit score', def: 'A three-digit number (commonly 300 to 850) that predicts how likely you are to repay debt. It affects loan approval and interest rates.' },
  { id: 'cre2', topic: 'credit', term: 'Credit report', def: 'A record of your borrowing history kept by the major credit bureaus. You can check yours for free and dispute mistakes.' },
  { id: 'cre3', topic: 'credit', term: 'Credit utilization', def: 'How much of your available revolving credit you are using. $300 owed on a $1,000 limit is 30%. Lower is better for your score.' },
  { id: 'cre4', topic: 'credit', term: 'APR', def: 'Annual percentage rate: the yearly cost of borrowing, including interest and certain fees. Lower APR means cheaper borrowing.' },
  { id: 'cre5', topic: 'credit', term: 'Minimum payment', def: 'The smallest amount a card issuer accepts each month. Paying only this keeps you in debt much longer and costs far more interest.' },
  { id: 'cre6', topic: 'credit', term: 'Secured vs. unsecured debt', def: 'Secured debt is backed by collateral the lender can take (a car loan). Unsecured debt has no collateral (most credit cards), so rates are often higher.' },
  { id: 'cre7', topic: 'credit', term: 'Debt avalanche vs. snowball', def: 'Avalanche pays extra on the highest-interest debt first (saves the most money). Snowball pays the smallest balance first (quick wins for motivation).' },
  { id: 'cre8', topic: 'credit', term: 'Debt-to-income ratio', def: 'Monthly debt payments divided by gross monthly income. Lenders use it to judge if you can afford more debt.' },
  { id: 'cre9', topic: 'credit', term: 'Grace period', def: 'The time between the end of a card billing cycle and the due date. Paying the full statement balance in this window avoids interest on purchases.' },

  // Risk & insurance
  { id: 'ins1', topic: 'insurance', term: 'Premium', def: 'The regular price you pay to keep an insurance policy active, whether or not you file a claim.' },
  { id: 'ins2', topic: 'insurance', term: 'Deductible', def: 'What you pay out of pocket on a claim before insurance starts paying. A higher deductible usually means a lower premium.' },
  { id: 'ins3', topic: 'insurance', term: 'Copay & coinsurance', def: 'A copay is a flat fee for a service (like $25 per visit). Coinsurance is a percentage you share after the deductible (like 20%).' },
  { id: 'ins4', topic: 'insurance', term: 'Out-of-pocket maximum', def: 'The most you would pay for covered health care in a plan year. After you hit it, the plan covers covered costs fully.' },
  { id: 'ins5', topic: 'insurance', term: 'Liability coverage', def: 'Pays for damage or injuries you cause to other people or their property. Most states require a minimum amount for drivers.' },
  { id: 'ins6', topic: 'insurance', term: 'Renters insurance', def: 'Covers a tenant\'s belongings and personal liability. The landlord\'s policy covers the building, not your stuff. Usually inexpensive.' },
  { id: 'ins7', topic: 'insurance', term: 'Term vs. whole life insurance', def: 'Term covers a set number of years and is cheaper. Whole life lasts for life and builds cash value but costs much more.' },
  { id: 'ins8', topic: 'insurance', term: 'Risk management strategies', def: 'Four ways to handle risk: avoid it, reduce it, keep (retain) it, or transfer it to someone else, usually an insurer.' },
  { id: 'ins9', topic: 'insurance', term: 'Identity theft protection', def: 'Habits and tools that guard personal data: strong unique passwords, two-factor login, credit freezes, and checking statements for strange charges.' },

  // Taxes
  { id: 'tax1', topic: 'taxes', term: 'Progressive tax', def: 'A system where higher slices of income are taxed at higher rates. U.S. federal income tax works this way through brackets.' },
  { id: 'tax2', topic: 'taxes', term: 'Marginal vs. effective rate', def: 'Marginal rate is the rate on your last dollar earned. Effective rate is total tax divided by total income, which is usually lower than the marginal rate in a bracket system.' },
  { id: 'tax3', topic: 'taxes', term: 'FICA', def: 'Payroll taxes that fund Social Security and Medicare, taken from most paychecks. Employers pay a matching share.' },
  { id: 'tax4', topic: 'taxes', term: 'Form W-2', def: 'The yearly summary an employer sends showing your wages and taxes withheld. You use it to file your return.' },
  { id: 'tax5', topic: 'taxes', term: 'Form 1099', def: 'Reports income that is not regular wages, such as freelance pay or bank interest. Usually nothing was withheld.' },
  { id: 'tax6', topic: 'taxes', term: 'Deduction vs. credit', def: 'A deduction lowers the income that gets taxed. A credit lowers the tax bill itself, dollar for dollar, so a credit is usually worth more.' },
  { id: 'tax7', topic: 'taxes', term: 'Standard deduction', def: 'A fixed amount most filers can subtract from income without listing expenses. The amount is adjusted most years, so check current figures.' },
  { id: 'tax8', topic: 'taxes', term: 'Tax refund', def: 'Money returned when more tax was withheld during the year than you actually owed. It is your own money coming back, not a bonus.' },
  { id: 'tax9', topic: 'taxes', term: 'Sales vs. property tax', def: 'Sales tax is added at checkout and set by states and localities. Property tax is a yearly tax on the value of real estate and funds local services like schools.' }
];
