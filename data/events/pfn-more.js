/* PFN expansion. Appended so earlier question numbers stay the same. All original.
   Question format: [question, [4 options], correct index, explanation]. */
(function () {
  var E = PFL_EVENTS.pfn;
  var Q = {
    acct: [
      ['Which is an asset?', ['A bank loan', 'Office equipment', 'Unpaid wages', 'Accounts payable'], 1, 'Equipment is something the business owns.'],
      ['Which is a liability?', ['Cash', 'Inventory', 'A loan the business owes', 'Accounts receivable'], 2, 'Liabilities are debts the business owes.'],
      ['The balance sheet shows a company\'s financial position:', ['Over a full year', 'On one specific date', 'Only for taxes', 'For the next 5 years'], 1, 'It is a snapshot at a moment in time.'],
      ['Cash flow from selling equipment appears in which section of the cash flow statement?', ['Operating', 'Investing', 'Financing', 'Payroll'], 1, 'Buying or selling long-term assets is an investing activity.'],
      ['Borrowing money from a bank appears in which cash flow section?', ['Operating', 'Investing', 'Financing', 'Inventory'], 2, 'Loans, stock sales and dividend payments are financing activities.'],
      ['Cost of goods sold (COGS) is:', ['Rent and utilities', 'The direct cost of the products a business sold', 'Owner\'s salary', 'Advertising'], 1, 'COGS includes materials and labor used to make sold products.'],
      ['Revenue is $100,000 and COGS is $60,000. Gross profit is:', ['$40,000', '$160,000', '$60,000', '$100,000'], 0, 'Gross profit = revenue − COGS = $40,000.'],
      ['A journal in accounting is:', ['A diary of feelings', 'The first record of each transaction', 'A tax form', 'A sales brochure'], 1, 'Transactions are recorded in the journal, then posted to the ledger.'],
      ['Payroll records include:', ['Employee pay, hours and withholdings', 'Customer complaints', 'Inventory counts', 'Ad budgets'], 0, 'Payroll tracks what employees earned and what was withheld.'],
      ['An audit is:', ['A sales event', 'An independent check of financial records', 'A loan', 'A type of insurance'], 1, 'Audits confirm that records are accurate.'],
      ['Which accounting principle says to record expenses in the same period as the revenue they helped earn?', ['Matching principle', 'Going concern', 'Cost principle', 'Full disclosure'], 0, 'Matching shows true profit for each period.'],
      ['Prepaid rent for next year is recorded as:', ['An expense right away', 'An asset until it is used', 'Revenue', 'A liability'], 1, 'It becomes an expense as each month passes.'],
      ['A business owner takes $2,000 from the business for personal use. This is a(n):', ['Revenue', 'Expense', 'Owner withdrawal (draw)', 'Asset purchase'], 2, 'Draws reduce owner\'s equity.'],
      ['Why should businesses keep personal and business accounts separate?', ['It is more fun', 'It keeps records accurate and helps protect the owner from personal liability', 'Banks require it for all people', 'It avoids all taxes'], 1, 'Separate accounts make bookkeeping and taxes clearer and support the legal separation between owner and business.']
    ],
    fa: [
      ['A current ratio of 0.8 suggests a business:', ['Can easily pay short-term bills', 'May struggle to pay short-term bills', 'Has no debt', 'Is very profitable'], 1, 'Current liabilities are larger than current assets.'],
      ['Which ratio shows how much a company relies on borrowed money?', ['Current ratio', 'Debt-to-equity ratio', 'Profit margin', 'Inventory turnover'], 1, 'Debt-to-equity compares debt to the owners\' investment.'],
      ['Total debt is $50,000 and equity is $100,000. The debt-to-equity ratio is:', ['2.0', '0.5', '1.5', '5.0'], 1, '$50,000 ÷ $100,000 = 0.5.'],
      ['A sales forecast is:', ['A record of past taxes', 'A prediction of future sales', 'A list of employees', 'A bank statement'], 1, 'Forecasts guide budgets and inventory.'],
      ['Gross profit is $40,000 on $100,000 in sales. The gross margin is:', ['40%', '60%', '4%', '140%'], 0, '$40,000 ÷ $100,000 = 40%.'],
      ['Which action improves cash flow?', ['Paying suppliers early without a discount', 'Offering customers a discount to pay early', 'Buying extra inventory', 'Extending customer payment terms to 90 days'], 1, 'Faster customer payments bring cash in sooner.'],
      ['Inventory turnover measures:', ['How fast a business sells and replaces inventory', 'Employee turnover', 'Stock prices', 'Tax rates'], 0, 'Higher turnover usually means less money tied up in stock.'],
      ['Cost of goods sold is $120,000 and average inventory is $30,000. Inventory turnover is:', ['4 times', '0.25 times', '90 times', '150 times'], 0, '$120,000 ÷ $30,000 = 4 times per year.'],
      ['A capital budget is used to plan:', ['Daily coffee purchases', 'Large long-term purchases like buildings and equipment', 'Employee birthdays', 'Weekly payroll only'], 1, 'Capital budgeting compares big investments.'],
      ['Fixed costs are $30,000, price is $50 and variable cost is $30. Break-even in units is:', ['600', '1,500', '1,000', '3,000'], 1, '$30,000 ÷ ($50 − $30) = 1,500 units.'],
      ['Comparing this year\'s results to last year\'s is called:', ['Trend (horizontal) analysis', 'Auditing', 'Underwriting', 'Recruiting'], 0, 'Trend analysis shows growth or decline over time.'],
      ['Earnings per share (EPS) is:', ['Net income ÷ shares outstanding', 'Revenue ÷ employees', 'Dividends ÷ price', 'Assets ÷ liabilities'], 0, 'EPS shows how much profit belongs to each share.'],
      ['A company earned $500,000 with 250,000 shares outstanding. EPS is:', ['$0.50', '$2', '$5', '$250'], 1, '$500,000 ÷ 250,000 = $2 per share.'],
      ['Which is a fixed cost?', ['Packaging per product', 'Monthly insurance premium', 'Shipping per order', 'Sales commission'], 1, 'Insurance stays the same regardless of sales.']
    ],
    bank: [
      ['The FDIC insures:', ['Stock investments', 'Deposits at member banks up to set limits', 'Car loans', 'Credit card rewards'], 1, 'Deposit insurance protects savers if a bank fails.'],
      ['A certificate of deposit (CD) pays a higher rate because:', ['Money is locked in for a set term', 'It is not insured', 'It can be spent with a debit card', 'It has no interest'], 0, 'Savers accept less access for a better rate.'],
      ['Which is an example of a secured loan?', ['Credit card', 'Personal loan with no collateral', 'Auto loan', 'Payday loan'], 2, 'The car secures the loan.'],
      ['A credit report shows:', ['Your salary', 'Your borrowing and payment history', 'Your savings balance', 'Your tax refund'], 1, 'Lenders use it to judge character.'],
      ['The prime rate is:', ['The rate banks charge their most creditworthy customers', 'The tax rate', 'The inflation rate', 'A stock index'], 0, 'Many loan rates are based on the prime rate.'],
      ['Which institution is owned by its members?', ['Commercial bank', 'Credit union', 'Investment bank', 'Payday lender'], 1, 'Credit union members are also owners.'],
      ['Monetary policy is controlled by:', ['Congress', 'The Federal Reserve', 'The SEC', 'State governments'], 1, 'The Fed manages money supply and interest rates.'],
      ['Higher interest rates generally cause businesses to:', ['Borrow more', 'Borrow less', 'Hire more', 'Raise dividends'], 1, 'Borrowing costs more, so businesses often delay expansion.'],
      ['An APR includes:', ['Only the interest rate', 'Interest plus certain fees, as a yearly rate', 'Only fees', 'The loan amount'], 1, 'APR shows the true yearly cost of borrowing.'],
      ['A business wants to buy a $200,000 building. The best fit is usually a:', ['Credit card', 'Commercial mortgage or term loan', 'Payday loan', 'Line of credit for daily expenses'], 1, 'Long-term assets fit long-term financing.'],
      ['Overdraft protection means:', ['The bank covers payments when the account runs short, often for a fee', 'You can never overspend', 'Free money', 'A higher interest rate on savings'], 0, 'It avoids declined payments but can be costly.'],
      ['Electronic funds transfer (EFT) is:', ['Moving money electronically between accounts', 'Mailing a check', 'Cash only', 'A type of stock'], 0, 'Direct deposit and online bill pay are examples.'],
      ['A loan officer reviews a business\'s cash flow to check:', ['Character', 'Capacity', 'Collateral', 'Conditions'], 1, 'Cash flow shows ability to repay.'],
      ['Why might a lender charge a higher rate to a riskier borrower?', ['To reward them', 'To make up for a greater chance of default', 'Because it is required by law', 'Rates are always the same'], 1, 'Higher risk usually means higher interest.']
    ],
    inv: [
      ['A mutual fund is:', ['A single company\'s stock', 'A pool of money from many investors invested in many securities', 'A savings account', 'A loan'], 1, 'Mutual funds offer easy diversification.'],
      ['An index fund aims to:', ['Beat the market by picking stocks', 'Match the performance of a market index', 'Only buy bonds', 'Avoid all risk'], 1, 'Index funds track an index and usually have low fees.'],
      ['Capital gain is:', ['Profit from selling an investment for more than you paid', 'A dividend payment', 'A loan payment', 'A tax deduction'], 0, 'Buy at $40, sell at $55: $15 capital gain.'],
      ['Which investment is generally the least risky?', ['Individual tech stock', 'Cryptocurrency', 'U.S. Treasury bond', 'Startup company stock'], 2, 'Treasuries are backed by the U.S. government.'],
      ['A bond\'s maturity date is when:', ['Interest starts', 'The principal is repaid', 'The bond is issued', 'Dividends are paid'], 1, 'At maturity, the issuer repays the face value.'],
      ['When interest rates rise, the price of existing bonds usually:', ['Rises', 'Falls', 'Stays the same', 'Doubles'], 1, 'New bonds pay more, so older lower-rate bonds lose value.'],
      ['A bull market means prices are generally:', ['Falling', 'Rising', 'Frozen', 'Illegal'], 1, 'Bull = rising; bear = falling.'],
      ['Liquidity of an investment means:', ['How risky it is', 'How quickly it can be turned into cash', 'Its interest rate', 'Its tax rate'], 1, 'Cash and savings are highly liquid; real estate is not.'],
      ['Preferred stockholders usually:', ['Have voting control', 'Get dividends before common stockholders', 'Never receive dividends', 'Own bonds'], 1, 'Preferred stock has priority on dividends.'],
      ['Venture capital is:', ['A savings account', 'Money invested in young, high-growth companies for ownership', 'A government grant', 'A type of bond'], 1, 'Venture capitalists take big risks for possible big returns.'],
      ['A stock exchange is:', ['A bank', 'A marketplace where securities are bought and sold', 'An insurance company', 'A government agency'], 1, 'The NYSE and Nasdaq are stock exchanges.'],
      ['Compound interest means:', ['Interest only on the original amount', 'Earning interest on both principal and past interest', 'No interest', 'A penalty'], 1, 'Compounding helps money grow faster over time.'],
      ['An investor with a short time horizon should usually:', ['Take more risk', 'Take less risk', 'Buy only startups', 'Avoid all savings'], 1, 'Money needed soon should be safer.'],
      ['Which raises money for a company without adding debt?', ['Issuing bonds', 'Taking a bank loan', 'Selling new shares of stock', 'Using a credit card'], 2, 'Selling stock is equity financing.']
    ],
    risk: [
      ['Workers\' compensation insurance pays for:', ['Customer injuries', 'Employee injuries on the job', 'Stolen inventory', 'Lost profits'], 1, 'It covers medical bills and lost wages for injured workers.'],
      ['Liability insurance protects a business when:', ['It is sued for injuring someone or damaging property', 'Prices rise', 'An employee quits', 'Sales drop'], 0, 'It pays legal defense and damages.'],
      ['Choosing not to sell a risky product line is which risk method?', ['Avoid', 'Transfer', 'Retain', 'Reduce'], 0, 'Avoiding means not taking the risk at all.'],
      ['A business sets aside money each year to cover small losses itself. This is:', ['Risk avoidance', 'Risk retention', 'Risk transfer', 'Insider trading'], 1, 'It keeps the risk and plans for it.'],
      ['Which is a pure risk?', ['Investing in stock', 'A fire destroying a warehouse', 'Launching a new product', 'Gambling'], 1, 'Pure risk can only cause a loss, never a gain, so it is insurable.'],
      ['Which is a speculative risk?', ['A flood', 'A stock investment', 'A car accident', 'An employee injury'], 1, 'Speculative risk can bring a gain or a loss.'],
      ['Identity theft protection for customers is part of managing:', ['Data security risk', 'Inventory risk', 'Interest rate risk', 'Weather risk'], 0, 'Businesses must guard customer information.'],
      ['The Sarbanes-Oxley Act was passed mainly to:', ['Lower taxes', 'Improve the accuracy of public company financial reporting', 'Regulate food safety', 'Set minimum wage'], 1, 'It followed major accounting scandals.'],
      ['Embezzlement is:', ['Legal borrowing', 'Stealing money entrusted to you by an employer', 'A type of bond', 'An insurance claim'], 1, 'It is a form of fraud by insiders.'],
      ['Requiring two people to approve large payments is an example of:', ['An internal control', 'Insider trading', 'A dividend', 'Speculation'], 0, 'Separating duties makes fraud harder.'],
      ['A financial advisor must tell clients about fees because of:', ['Disclosure and ethical standards', 'Tax law only', 'Marketing rules', 'Weather'], 0, 'Clients deserve to know what they pay.'],
      ['Diversifying suppliers reduces the risk of:', ['Supply disruptions', 'Higher taxes', 'Employee turnover', 'Inflation'], 0, 'If one supplier fails, others can fill orders.'],
      ['A deductible on a business insurance policy is:', ['The amount the business pays before insurance pays', 'The yearly premium', 'The maximum coverage', 'A tax refund'], 0, 'Higher deductibles usually mean lower premiums.'],
      ['Keeping client information confidential is an example of:', ['Ethical behavior in finance', 'Insider trading', 'Market manipulation', 'Speculation'], 0, 'Privacy builds trust and is often legally required.']
    ]
  };
  var F = [
    ['acct', 'Cost of goods sold (COGS)', 'The direct cost of the products a business sold, like materials and production labor.'],
    ['acct', 'Matching principle', 'Record expenses in the same period as the revenue they helped earn.'],
    ['fa', 'Debt-to-equity ratio', 'Total debt ÷ owner\'s equity. Shows how much a business relies on borrowing.'],
    ['fa', 'Inventory turnover', 'Cost of goods sold ÷ average inventory. How many times inventory sells in a period.'],
    ['bank', 'FDIC', 'Federal agency that insures deposits at member banks up to set limits.'],
    ['bank', 'Secured vs. unsecured loan', 'A secured loan is backed by collateral. An unsecured loan is not, so it usually costs more.'],
    ['inv', 'Mutual fund', 'A pool of investors\' money invested in many securities and run by a professional manager.'],
    ['inv', 'Bull vs. bear market', 'A bull market has rising prices; a bear market has falling prices.'],
    ['risk', 'Pure vs. speculative risk', 'Pure risk can only cause loss and is insurable. Speculative risk can cause gain or loss.'],
    ['risk', 'Internal controls', 'Policies like separating duties that protect assets and prevent fraud.']
  ];
  var S = [
    {
      id: 'pfn-budget', title: 'The Over-Budget Gym', topic: 'fa', level: 'Beginner',
      you: 'A financial analyst at an accounting firm.',
      judge: 'Mr. Lewis, 50, owner of a fitness center.',
      situation: 'Mr. Lewis budgeted $18,000 a month for expenses but spent $22,500 last month. Utilities ran $1,500 over, payroll ran $2,000 over because of overtime, and he bought $1,000 of unplanned equipment. Membership revenue was right on target at $24,000.',
      goals: ['Explain what a budget is and why it matters.', 'Calculate the total variance and identify the biggest causes.', 'Recommend ways to bring spending back on budget.', 'Explain how to monitor the budget going forward.'],
      followUps: [
        { q: 'How far off am I?', tip: '$22,500 − $18,000 = $4,500 over budget, which cut profit from $6,000 to $1,500.' },
        { q: 'Why is overtime such a big deal?', tip: 'Overtime pays time-and-a-half. Better scheduling or a part-time hire may cost less.' },
        { q: 'Should I stop buying equipment?', tip: 'Plan big purchases in a capital budget and save for them instead of buying on impulse.' },
        { q: 'Can I lower utility costs?', tip: 'LED lighting, smart thermostats and checking equipment schedules.' },
        { q: 'How often should I check the budget?', tip: 'Monthly at least, comparing actual results to the plan and adjusting quickly.' }
      ]
    },
    {
      id: 'pfn-financing', title: 'Loan or Investor?', topic: 'inv', level: 'Advanced',
      you: 'A financial advisor for small businesses.',
      judge: 'Ms. Ortiz, 39, founder of a growing organic dog treat company.',
      situation: 'Ms. Ortiz needs $150,000 to buy equipment and supply a national pet store chain. A bank offered a 5-year loan at 9%. An investor offered $150,000 for 30% ownership of her company. Her company earns $60,000 profit a year and is growing fast.',
      goals: ['Compare debt financing and equity financing.', 'Explain the costs and risks of each option.', 'Explain how each choice affects control of the company.', 'Recommend an option with clear reasoning.'],
      followUps: [
        { q: 'Isn\'t the investor money free since I don\'t repay it?', tip: 'She gives up 30% of all future profits and some control, which could cost far more as the company grows.' },
        { q: 'Can I afford the loan payments?', tip: 'Compare yearly payments (roughly $37,000 to $38,000) to her $60,000 profit and growth plans.' },
        { q: 'What does the investor bring besides money?', tip: 'Possibly experience and connections. Ask what role they want.' },
        { q: 'What if the big order falls through?', tip: 'Loan payments are still due; investor money doesn\'t have to be repaid. Weigh that risk.' },
        { q: 'Is there a middle option?', tip: 'A smaller loan plus a smaller investment, or SBA-backed financing.' }
      ]
    }
  ];
  var O = {
    'pfn-budget': 'My membership money is exactly where I wanted it, but somehow I spent way more than I planned last month. Can you help me figure out what happened?',
    'pfn-financing': 'A big pet store chain wants my dog treats! I need a hundred fifty thousand dollars. The bank offered a loan, and an investor offered the cash for thirty percent of my company. Which should I take?'
  };
  Object.keys(Q).forEach(function (k) { Q[k].forEach(function (r) { E.quizzes[k].push({ q: r[0], o: r[1], a: r[2], x: r[3] }); }); });
  F.forEach(function (f, i) { E.flashcards.push({ id: E.id + 'm' + (i + 1), topic: f[0], term: f[1], def: f[2] }); });
  Array.prototype.push.apply(E.scenarios, S);
  Object.keys(O).forEach(function (k) { E.openers[k] = O[k]; });
})();
