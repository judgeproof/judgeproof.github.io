/* Principles of Finance. All content is original. */
window.PFL_EVENTS = window.PFL_EVENTS || {};
PFL_EVENTS.pfn = {
  id: 'pfn', code: 'PFN', name: 'Principles of Finance', area: 'Finance topics',
  blurb: 'Practice Principles of Finance role-plays like the real event, then lock in the concepts.',
  exam: 'a Principles business administration exam',
  look: { acct: 'taxes', fa: 'income', bank: 'credit', inv: 'investing', risk: 'insurance' },
  topics: { acct: 'Accounting', fa: 'Financial Analysis', bank: 'Banking & Credit', inv: 'Investments & Securities', risk: 'Risk Management & Ethics' },

  guides: {
    acct: {
      icon: '📒',
      intro: 'How businesses record money coming in and going out, and the three statements that tell their financial story.',
      sections: [
        { h: 'The accounting equation', body: '<p><strong>Assets = Liabilities + Owner\'s equity.</strong> Assets are what the business owns, liabilities are what it owes, and equity is the owner\'s share. Every transaction keeps both sides balanced, which is the idea behind <em>double-entry</em> accounting.</p>' },
        { h: 'Three financial statements', body: '<ul><li><strong>Income statement:</strong> revenue minus expenses equals net income (profit or loss) over a period.</li><li><strong>Balance sheet:</strong> assets, liabilities and equity at one moment in time.</li><li><strong>Cash flow statement:</strong> cash coming in and going out from operations, investing and financing.</li></ul>' },
        { h: 'Why it matters', body: '<p>Owners, lenders, investors and the government all rely on accurate records. Accountants follow <strong>GAAP</strong> (generally accepted accounting principles) so statements are consistent and comparable.</p>' }
      ],
      vocab: [['Asset', 'Something a business owns that has value, like cash, inventory or equipment.'], ['Liability', 'Money a business owes, like loans or unpaid bills.'], ['Accounts receivable', 'Money customers owe the business.'], ['Accounts payable', 'Money the business owes its suppliers.']],
      formulas: [{ name: 'Accounting equation', eq: 'Assets = Liabilities + Owner\'s equity', ex: '$90,000 = $35,000 + $55,000' }, { name: 'Net income', eq: 'Revenue − Expenses', ex: '$250,000 − $210,000 = $40,000' }],
      notes: ['Profit is not the same as cash. A business can show a profit and still run out of cash if customers pay late.'],
      cheat: ['Assets = Liabilities + Equity', 'Income statement = performance over time; balance sheet = snapshot', 'Cash flow statement: operating, investing, financing', 'Receivable = owed to you; payable = you owe']
    },
    fa: {
      icon: '🧮',
      intro: 'Using ratios and budgets to judge how healthy a business is and where it is heading.',
      sections: [
        { h: 'Key ratios', body: '<ul><li><strong>Current ratio</strong> (current assets ÷ current liabilities) shows if a business can pay short-term bills. Above 1 is a good sign.</li><li><strong>Profit margin</strong> (net income ÷ revenue) shows how much of each sales dollar is profit.</li><li><strong>Debt-to-equity</strong> shows how much the business relies on borrowing.</li></ul>' },
        { h: 'Budgets and forecasts', body: '<p>A <strong>budget</strong> is a plan for income and spending. A <strong>forecast</strong> predicts future sales or costs. Comparing actual results to the budget (<em>variance analysis</em>) shows where to adjust.</p>' },
        { h: 'Cash flow', body: '<p>Cash flow is the timing of money in and out. Businesses manage it by collecting from customers quickly, negotiating payment terms with suppliers and keeping a cash reserve.</p>' }
      ],
      vocab: [['Liquidity', 'How easily assets can be turned into cash to pay bills.'], ['Gross profit', 'Revenue minus the cost of goods sold.'], ['Variance', 'The difference between budgeted and actual amounts.'], ['Working capital', 'Current assets minus current liabilities.']],
      formulas: [{ name: 'Current ratio', eq: 'Current assets ÷ Current liabilities', ex: '$60,000 ÷ $40,000 = 1.5' }, { name: 'Net profit margin', eq: 'Net income ÷ Revenue × 100', ex: '$40,000 ÷ $250,000 × 100 = 16%' }, { name: 'Return on investment', eq: '(Gain − Cost) ÷ Cost × 100', ex: '($13,000 − $10,000) ÷ $10,000 × 100 = 30%' }],
      notes: ['In role-plays, compute one ratio from the case and explain what it means in plain words.'],
      cheat: ['Current ratio above 1 = can cover short-term bills', 'Profit margin = net income ÷ revenue', 'Working capital = current assets − current liabilities', 'Compare actual vs budget to find variances']
    },
    bank: {
      icon: '🏦',
      intro: 'What banks and other financial institutions do, how businesses borrow, and how lenders decide who gets credit.',
      sections: [
        { h: 'Financial institutions', body: '<ul><li><strong>Commercial banks:</strong> accounts and loans for people and businesses.</li><li><strong>Credit unions:</strong> member-owned and nonprofit, often lower fees.</li><li><strong>Investment banks:</strong> help companies raise money by issuing stocks and bonds.</li></ul><p>The <strong>Federal Reserve</strong> is the central bank. It influences interest rates and the money supply. The <strong>FDIC</strong> insures deposits at member banks up to set limits.</p>' },
        { h: 'The five Cs of credit', body: '<p>Lenders judge borrowers on <strong>character</strong> (credit history), <strong>capacity</strong> (ability to repay), <strong>capital</strong> (money invested), <strong>collateral</strong> (assets pledged) and <strong>conditions</strong> (economy and loan purpose).</p>' },
        { h: 'Business borrowing', body: '<p>A <strong>line of credit</strong> lets a business borrow as needed up to a limit, good for short-term cash gaps. A <strong>term loan</strong> is a set amount repaid over time, good for equipment or expansion.</p>' }
      ],
      vocab: [['Collateral', 'An asset pledged to a lender that can be taken if the loan is not repaid.'], ['Interest rate', 'The cost of borrowing money, shown as a percentage.'], ['Line of credit', 'A flexible loan you can draw from up to a limit.'], ['Federal Reserve', 'The central bank of the United States, which guides monetary policy.']],
      formulas: [{ name: 'Simple interest', eq: 'Principal × Rate × Time', ex: '$20,000 × 0.07 × 3 = $4,200' }],
      notes: ['When a judge asks for a loan, walk through the five Cs using their case details.'],
      cheat: ['Five Cs: character, capacity, capital, collateral, conditions', 'Credit unions are member-owned; banks are for-profit', 'Line of credit for short-term needs; term loan for big purchases', 'The Fed influences interest rates']
    },
    inv: {
      icon: '📊',
      intro: 'How businesses raise money and how investors decide where to put theirs.',
      sections: [
        { h: 'Stocks and bonds', body: '<p>A <strong>stock</strong> is a share of ownership in a company. Stockholders can earn <strong>dividends</strong> and gains if the price rises. A <strong>bond</strong> is a loan to a company or government that pays interest and returns the principal at maturity.</p>' },
        { h: 'Risk and return', body: '<p>Higher potential returns come with higher risk. <strong>Diversification</strong> (spreading money across many investments) lowers risk. Mutual funds and index funds make diversifying easy.</p>' },
        { h: 'Raising capital', body: '<p>Businesses raise money through <strong>debt</strong> (loans and bonds, which must be repaid with interest) or <strong>equity</strong> (selling ownership, which gives up some control). An <strong>IPO</strong> is when a company first sells stock to the public.</p>' }
      ],
      vocab: [['Dividend', 'Part of company profits paid to shareholders.'], ['Diversification', 'Spreading investments to reduce risk.'], ['IPO', 'Initial public offering: a company\'s first sale of stock to the public.'], ['Securities', 'Tradable financial assets like stocks and bonds.']],
      formulas: [{ name: 'Dividend yield', eq: 'Annual dividend per share ÷ Price per share × 100', ex: '$2 ÷ $50 × 100 = 4%' }],
      notes: ['Match the investment to the client\'s goal and timeline before talking about returns.'],
      cheat: ['Stock = ownership; bond = loan', 'More return = more risk', 'Diversify to reduce risk', 'Debt must be repaid; equity gives up ownership']
    },
    risk: {
      icon: '🛡️',
      intro: 'How businesses protect themselves from losses, and the ethics and laws that keep finance honest.',
      sections: [
        { h: 'Managing risk', body: '<p>The four ways to handle risk: <strong>avoid</strong> it, <strong>reduce</strong> it, <strong>transfer</strong> it (usually through insurance) or <strong>retain</strong> it (accept and budget for it). Business insurance includes property, liability, workers\' compensation and business interruption coverage.</p>' },
        { h: 'Ethics in finance', body: '<p>Financial professionals must be honest about fees and risks, keep client information private, and avoid conflicts of interest. <strong>Insider trading</strong> (trading on secret company information) is illegal.</p>' },
        { h: 'Regulators', body: '<p>The <strong>SEC</strong> regulates securities markets and protects investors. The <strong>Sarbanes-Oxley Act</strong> requires public companies to have accurate financial reporting and internal controls.</p>' }
      ],
      vocab: [['Risk transfer', 'Shifting the cost of a possible loss to someone else, usually an insurer.'], ['Insider trading', 'Illegally trading securities using private company information.'], ['Fiduciary', 'Someone legally required to act in a client\'s best interest.'], ['Internal controls', 'Rules and checks that protect a company\'s assets and records.']],
      formulas: [],
      notes: ['If a role-play has an ethical twist, name the issue, explain the risk to the client and company, and recommend the honest choice.'],
      cheat: ['Avoid, reduce, transfer, retain', 'Insurance transfers risk', 'Insider trading is illegal', 'The SEC protects investors']
    }
  },

  flashcards: [
    { id: 'pfn1', topic: 'acct', term: 'Accounting equation', def: 'Assets = Liabilities + Owner\'s equity. Both sides must always balance.' },
    { id: 'pfn2', topic: 'acct', term: 'Income statement', def: 'Shows revenue, expenses and net income over a period of time.' },
    { id: 'pfn3', topic: 'acct', term: 'Balance sheet', def: 'A snapshot of assets, liabilities and equity on a specific date.' },
    { id: 'pfn4', topic: 'acct', term: 'Accounts receivable', def: 'Money customers owe the business for goods or services already delivered.' },
    { id: 'pfn5', topic: 'acct', term: 'Depreciation', def: 'Spreading the cost of a long-lasting asset, like equipment, over its useful life.' },
    { id: 'pfn6', topic: 'fa', term: 'Current ratio', def: 'Current assets ÷ current liabilities. Shows if a business can pay its short-term bills.' },
    { id: 'pfn7', topic: 'fa', term: 'Profit margin', def: 'Net income ÷ revenue. The share of each sales dollar kept as profit.' },
    { id: 'pfn8', topic: 'fa', term: 'Cash flow', def: 'The movement of money into and out of a business over time.' },
    { id: 'pfn9', topic: 'fa', term: 'Budget variance', def: 'The difference between what was planned and what actually happened.' },
    { id: 'pfn10', topic: 'fa', term: 'Return on investment (ROI)', def: '(Gain − Cost) ÷ Cost. Shows how much an investment earned compared with what it cost.' },
    { id: 'pfn11', topic: 'bank', term: 'Five Cs of credit', def: 'Character, capacity, capital, collateral and conditions: what lenders review before lending.' },
    { id: 'pfn12', topic: 'bank', term: 'Credit union', def: 'A member-owned, nonprofit financial institution that often has lower fees.' },
    { id: 'pfn13', topic: 'bank', term: 'Federal Reserve', def: 'The U.S. central bank. It sets monetary policy and influences interest rates.' },
    { id: 'pfn14', topic: 'bank', term: 'Collateral', def: 'An asset pledged to secure a loan, which the lender can take if payments stop.' },
    { id: 'pfn15', topic: 'bank', term: 'Line of credit', def: 'A flexible loan a business can borrow from as needed, up to a set limit.' },
    { id: 'pfn16', topic: 'inv', term: 'Stock', def: 'A share of ownership in a company.' },
    { id: 'pfn17', topic: 'inv', term: 'Bond', def: 'A loan to a company or government that pays interest and returns principal at maturity.' },
    { id: 'pfn18', topic: 'inv', term: 'Diversification', def: 'Spreading money across different investments to reduce risk.' },
    { id: 'pfn19', topic: 'inv', term: 'Debt vs. equity financing', def: 'Debt is borrowed money that must be repaid. Equity is money raised by selling ownership.' },
    { id: 'pfn20', topic: 'inv', term: 'Dividend', def: 'A portion of company profits paid to shareholders.' },
    { id: 'pfn21', topic: 'risk', term: 'Risk management methods', def: 'Avoid, reduce, transfer or retain risk.' },
    { id: 'pfn22', topic: 'risk', term: 'Insider trading', def: 'Buying or selling securities using important private information. It is illegal.' },
    { id: 'pfn23', topic: 'risk', term: 'SEC', def: 'Securities and Exchange Commission: the federal agency that regulates securities markets.' },
    { id: 'pfn24', topic: 'risk', term: 'Fiduciary duty', def: 'A legal duty to act in a client\'s best interest.' },
    { id: 'pfn25', topic: 'risk', term: 'Business interruption insurance', def: 'Replaces lost income if a covered event, like a fire, forces a business to close temporarily.' }
  ],

  quizzes: {
    acct: [
      { q: 'A business has $90,000 in assets and $35,000 in liabilities. Owner\'s equity is:', o: ['$125,000', '$55,000', '$35,000', '$90,000'], a: 1, x: 'Equity = Assets − Liabilities = $90,000 − $35,000 = $55,000.' },
      { q: 'Which statement shows a company\'s profit or loss over a period?', o: ['Balance sheet', 'Income statement', 'Bank statement', 'Tax return'], a: 1, x: 'The income statement shows revenue minus expenses for a period.' },
      { q: 'Money customers owe a business is recorded as:', o: ['Accounts payable', 'Accounts receivable', 'Owner\'s equity', 'Revenue expense'], a: 1, x: 'Receivables are assets: money coming to the business.' },
      { q: 'Revenue is $250,000 and expenses are $210,000. Net income is:', o: ['$460,000', '$40,000', '$210,000', '−$40,000'], a: 1, x: '$250,000 − $210,000 = $40,000.' },
      { q: 'Spreading the cost of a delivery van over 5 years is called:', o: ['Appreciation', 'Depreciation', 'Inflation', 'Amortized interest'], a: 1, x: 'Depreciation matches the cost of an asset to the years it is used.' },
      { q: 'GAAP exists so that financial statements are:', o: ['Secret', 'Consistent and comparable', 'Always profitable', 'Tax-free'], a: 1, x: 'Shared rules let lenders and investors compare companies fairly.' }
    ],
    fa: [
      { q: 'Current assets are $60,000 and current liabilities are $40,000. The current ratio is:', o: ['0.67', '1.5', '2.0', '$20,000'], a: 1, x: '$60,000 ÷ $40,000 = 1.5, so the business can cover short-term bills.' },
      { q: 'Net income is $40,000 on $250,000 of revenue. The net profit margin is:', o: ['6.25%', '16%', '25%', '40%'], a: 1, x: '$40,000 ÷ $250,000 = 0.16, or 16%.' },
      { q: 'A $10,000 investment grows to $13,000. The ROI is:', o: ['13%', '30%', '3%', '130%'], a: 1, x: '($13,000 − $10,000) ÷ $10,000 = 30%.' },
      { q: 'A profitable business runs out of cash. The most likely cause is:', o: ['Customers paying slowly', 'Too much profit', 'Low taxes', 'High stock prices'], a: 0, x: 'Profit is not cash. Slow-paying customers can leave a business unable to pay its bills.' },
      { q: 'Working capital equals:', o: ['Total assets − total liabilities', 'Current assets − current liabilities', 'Revenue − expenses', 'Cash + inventory'], a: 1, x: 'It measures the money available for day-to-day operations.' },
      { q: 'The marketing budget was $8,000 but actual spending was $9,200. The variance is:', o: ['$1,200 over budget', '$1,200 under budget', '$17,200', 'None'], a: 0, x: '$9,200 − $8,000 = $1,200 more than planned, an unfavorable variance.' }
    ],
    bank: [
      { q: 'Which of the five Cs of credit looks at a borrower\'s ability to repay from income?', o: ['Character', 'Capacity', 'Collateral', 'Conditions'], a: 1, x: 'Capacity compares income and cash flow to debt payments.' },
      { q: 'A credit union differs from a commercial bank because it is:', o: ['Owned by its members', 'Owned by the government', 'Not allowed to make loans', 'Uninsured'], a: 0, x: 'Credit unions are member-owned nonprofits, which often means lower fees.' },
      { q: 'A business needs to cover cash gaps during its slow season. The best fit is usually a:', o: ['30-year mortgage', 'Line of credit', 'IPO', 'Bond issue'], a: 1, x: 'A line of credit lets it borrow only what it needs, when it needs it.' },
      { q: 'The simple interest on a $20,000 loan at 7% for 3 years is:', o: ['$1,400', '$4,200', '$6,000', '$21,400'], a: 1, x: '$20,000 × 0.07 × 3 = $4,200.' },
      { q: 'Which organization serves as the central bank of the United States?', o: ['The FDIC', 'The SEC', 'The Federal Reserve', 'The IRS'], a: 2, x: 'The Fed manages monetary policy and influences interest rates.' },
      { q: 'Equipment pledged to secure a loan is called:', o: ['Capital', 'Collateral', 'Equity', 'A dividend'], a: 1, x: 'The lender can take collateral if the borrower stops paying.' }
    ],
    inv: [
      { q: 'Buying a share of stock makes you:', o: ['A lender to the company', 'A part owner of the company', 'An employee', 'A creditor'], a: 1, x: 'Stockholders own part of the company. Bondholders are lenders.' },
      { q: 'A bond pays its holder:', o: ['Ownership rights', 'Interest, plus the principal back at maturity', 'Nothing until the company is sold', 'A share of every sale'], a: 1, x: 'A bond is a loan, so the investor earns interest.' },
      { q: 'Spreading money across many different investments is called:', o: ['Leverage', 'Diversification', 'Liquidity', 'Speculation'], a: 1, x: 'Diversification reduces the damage any one bad investment can do.' },
      { q: 'A company sells ownership shares to raise money. This is:', o: ['Debt financing', 'Equity financing', 'A line of credit', 'A loan'], a: 1, x: 'Equity financing raises money without repayment, but owners give up some control.' },
      { q: 'A stock pays a $2 annual dividend and costs $50. Its dividend yield is:', o: ['2%', '4%', '25%', '$52'], a: 1, x: '$2 ÷ $50 = 0.04, or 4%.' },
      { q: 'An IPO is when a company:', o: ['Pays off its debt', 'Sells stock to the public for the first time', 'Goes bankrupt', 'Pays a dividend'], a: 1, x: 'An initial public offering turns a private company into a public one.' }
    ],
    risk: [
      { q: 'Buying insurance is an example of which risk method?', o: ['Avoid', 'Reduce', 'Transfer', 'Retain'], a: 2, x: 'Insurance transfers the cost of a possible loss to the insurer.' },
      { q: 'Installing security cameras to lower theft is an example of:', o: ['Avoiding risk', 'Reducing risk', 'Transferring risk', 'Retaining risk'], a: 1, x: 'The risk still exists, but it is less likely or less severe.' },
      { q: 'An employee buys company stock after learning secret news about a merger. This is:', o: ['Diversification', 'Insider trading', 'A dividend', 'Legal research'], a: 1, x: 'Trading on material private information is illegal.' },
      { q: 'Which agency regulates the stock market and protects investors?', o: ['The SEC', 'The FDIC', 'The IRS', 'The Federal Reserve'], a: 0, x: 'The Securities and Exchange Commission oversees securities markets.' },
      { q: 'A financial advisor with a fiduciary duty must:', o: ['Sell the products with the highest commission', 'Act in the client\'s best interest', 'Guarantee returns', 'Keep fees secret'], a: 1, x: 'Fiduciaries put the client first, including being open about fees.' },
      { q: 'A bakery closes for 3 weeks after a kitchen fire. Which insurance replaces lost income?', o: ['Liability', 'Workers\' compensation', 'Business interruption', 'Life'], a: 2, x: 'Business interruption coverage replaces income while the business is closed for a covered loss.' }
    ]
  },

  scenarios: [
    {
      id: 'pfn-loan', title: 'The Food Truck Loan', topic: 'bank', level: 'Intermediate',
      you: 'A small business loan officer at a community bank.',
      judge: 'Mr. Alvarez, a 45-year-old chef who wants to start a food truck.',
      situation: 'Mr. Alvarez wants a $60,000 loan for a food truck and equipment. He has $15,000 saved to invest, a credit score of 690, and 12 years of restaurant experience. He has no business plan yet and thinks "the bank should trust my cooking." His current job pays $52,000 a year.',
      goals: ['Explain the five Cs of credit using his situation.', 'Explain what documents and a business plan should include.', 'Compare a term loan and a line of credit for his needs.', 'Give clear next steps to make his application stronger.'],
      followUps: [
        { q: 'Why does my credit score matter if my food is great?', tip: 'Character and capacity show the bank he is likely to repay. Great food helps the plan, but lenders need numbers.' },
        { q: 'Can I use the truck as collateral?', tip: 'Often yes. The truck and equipment can secure the loan, which may lower the rate.' },
        { q: 'What goes in a business plan?', tip: 'Concept, market research, competition, pricing, startup costs, sales forecast, cash flow and how the loan will be repaid.' },
        { q: 'Why should I put in my own $15,000?', tip: 'Capital shows commitment and lowers the bank\'s risk.' },
        { q: 'Should I quit my job right away?', tip: 'Keeping income during startup strengthens capacity and lowers personal risk.' }
      ]
    },
    {
      id: 'pfn-cashflow', title: 'Profitable but Broke', topic: 'fa', level: 'Advanced',
      you: 'A financial consultant.',
      judge: 'Ms. Okoye, owner of a commercial cleaning company.',
      situation: 'Ms. Okoye\'s income statement shows $48,000 profit last year, but she struggles to make payroll every month. Her clients pay 60 days after each job, while she pays employees every two weeks. Her current assets are $30,000 and current liabilities are $36,000. She is thinking about taking out a high-interest cash advance.',
      goals: ['Explain the difference between profit and cash flow.', 'Calculate and explain her current ratio.', 'Recommend ways to speed up cash coming in and manage cash going out.', 'Compare a cash advance with safer financing options.'],
      followUps: [
        { q: 'How can I be profitable and still broke?', tip: 'Profit is earned on paper when jobs are done; cash arrives 60 days later. Timing is the problem.' },
        { q: 'What does my current ratio tell you?', tip: '$30,000 ÷ $36,000 is about 0.83, below 1, so she cannot cover short-term bills with short-term assets.' },
        { q: 'How do I get clients to pay faster?', tip: 'Shorter terms like net 30, early-payment discounts, deposits, and online invoicing with reminders.' },
        { q: 'Is the cash advance a bad idea?', tip: 'Very high costs can trap her in debt. A bank line of credit is usually cheaper for timing gaps.' },
        { q: 'What should I track every week?', tip: 'A cash flow forecast: expected money in and out for the next few months.' }
      ]
    },
    {
      id: 'pfn-invest', title: 'Growing the Company Savings', topic: 'inv', level: 'Intermediate',
      you: 'A financial advisor at an investment firm.',
      judge: 'Mr. Chen, 58, owner of a print shop who has $200,000 in extra business cash.',
      situation: 'Mr. Chen keeps $200,000 in a business checking account earning nothing. He may need $50,000 next year for new equipment and wants to retire in 7 years. A friend told him to put it all into one tech stock that "can\'t lose."',
      goals: ['Explain the difference between stocks and bonds.', 'Explain risk and return and why one stock is risky.', 'Recommend how to split the money based on when he will need it.', 'Explain diversification and the role of an advisor\'s fiduciary duty.'],
      followUps: [
        { q: 'Why not put everything in the tech stock?', tip: 'One stock can drop sharply. Diversifying protects money he needs soon and for retirement.' },
        { q: 'Where should the $50,000 for equipment go?', tip: 'Somewhere safe and easy to access, like a high-yield savings account, money market or short-term CDs.' },
        { q: 'What about bonds?', tip: 'Bonds pay interest and are usually less risky than stocks, which suits a 7-year timeline.' },
        { q: 'How do I know you\'re not just selling me products?', tip: 'Explain fiduciary duty and be open about fees.' },
        { q: 'How often should we check on this?', tip: 'Review at least once a year and when his plans change.' }
      ]
    },
    {
      id: 'pfn-ethics', title: 'Hold the Numbers', topic: 'risk', level: 'Advanced',
      you: 'A junior accountant at a manufacturing company.',
      judge: 'Ms. Grant, the company\'s chief financial officer.',
      situation: 'The quarter ends tomorrow. Sales are $80,000 short of the target that triggers bonuses. A manager asked you to record $80,000 of orders that customers plan to place next month as sales this quarter. A bank is reviewing the company\'s statements for a new loan. Ms. Grant asks what you think should happen.',
      goals: ['Explain why recording future orders now is wrong under accounting principles.', 'Explain the legal and ethical risks for the company and employees.', 'Explain how accurate statements affect lenders and investors.', 'Recommend an honest way to handle the missed target and the manager\'s request.'],
      followUps: [
        { q: 'Everyone does this a little. Is it really a problem?', tip: 'Yes. Revenue is recorded when it is earned. Misstating it misleads the bank and can be fraud.' },
        { q: 'What happens if the bank finds out?', tip: 'The loan could be denied or recalled, the company could face legal action, and trust would be damaged.' },
        { q: 'How should we explain missing the target?', tip: 'Report the true numbers with the reasons and a plan, like strong orders coming next quarter.' },
        { q: 'What should I do about the manager?', tip: 'Decline politely, document the request and report it through the proper channel.' },
        { q: 'How do we stop this pressure in the future?', tip: 'Internal controls, ethics training and bonuses that do not reward cutting corners.' }
      ]
    }
  ],
  openers: {
    'pfn-loan': 'Hi, thanks for meeting me. I have been a chef for twelve years and I want my own food truck. I need about sixty thousand dollars. My food speaks for itself, so I am hoping the bank will trust me. What do you need from me?',
    'pfn-cashflow': 'My accountant says I made forty-eight thousand dollars last year, but every other Friday I am scrambling to make payroll. I am thinking about one of those quick cash advances. What is going on?',
    'pfn-invest': 'I have about two hundred thousand dollars sitting in the business account doing nothing. My buddy says to put it all in one tech stock. I might need some for new equipment next year. What do you think?',
    'pfn-ethics': 'I heard about the request to count next month\'s orders this quarter. We are short of the bonus target and the bank is looking at our books. What do you think we should do?'
  }
};
