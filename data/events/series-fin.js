/* Individual series: Accounting Applications, Business Finance, Human Resources Management,
   Entrepreneurship. All content is original. Formats are explained in series-helper.js. */
PFL_SERIES({
  id: 'act', code: 'ACT', name: 'Accounting Applications', base: 'pfn', cluster: 'Finance',
  topic: 'actx', topicName: 'Accounting Procedures', look: 'taxes',
  guide: {
    icon: '🧾',
    intro: 'The everyday mechanics of accounting: debits and credits, adjusting entries, depreciation, payroll and keeping the books accurate.',
    sections: [
      ['Debits and credits', '<p>Every transaction affects at least two accounts. <strong>Debits</strong> increase assets and expenses. <strong>Credits</strong> increase liabilities, owner\'s equity and revenue. Total debits must always equal total credits.</p>'],
      ['The accounting cycle', '<ol><li>Record transactions in the <strong>journal</strong>.</li><li>Post to the <strong>ledger</strong>.</li><li>Prepare a <strong>trial balance</strong>.</li><li>Make <strong>adjusting entries</strong> (like depreciation or accrued wages).</li><li>Prepare financial statements.</li><li>Make <strong>closing entries</strong> to reset revenue and expense accounts.</li></ol>'],
      ['Cash vs. accrual', '<p><strong>Cash basis</strong> records revenue and expenses when cash changes hands. <strong>Accrual basis</strong> records revenue when earned and expenses when incurred, which gives a truer picture and is required for most larger businesses.</p>'],
      ['Controls', '<p>A <strong>bank reconciliation</strong> matches the bank statement to the books, adjusting for outstanding checks and deposits in transit. A <strong>petty cash</strong> fund covers small purchases with receipts. Separating duties helps prevent fraud.</p>']
    ],
    vocab: [['Trial balance', 'A list of all ledger accounts that checks total debits equal total credits.'], ['Adjusting entry', 'An end-of-period entry that updates accounts, like recording depreciation.'], ['Accrued expense', 'An expense incurred but not yet paid, like wages owed.'], ['Salvage value', 'What an asset is expected to be worth at the end of its useful life.']],
    formulas: [['Straight-line depreciation', '(Cost − Salvage value) ÷ Useful life', '($26,000 − $2,000) ÷ 4 years = $6,000 a year'], ['Employer FICA', 'Gross wages × 7.65%', '$40,000 × 0.0765 = $3,060']],
    notes: ['In accounting role-plays, walk through the actual entry: which accounts, debit or credit, and why.'],
    cheat: ['Debits: assets and expenses up', 'Credits: liabilities, equity and revenue up', 'Journal → ledger → trial balance → adjust → statements → close', 'Straight-line = (cost − salvage) ÷ life']
  },
  flashcards: [
    ['Debit and credit rules', 'Debits increase assets and expenses. Credits increase liabilities, equity and revenue.'],
    ['Trial balance', 'A report listing every account balance to confirm debits equal credits.'],
    ['Accrual basis', 'Revenue is recorded when earned and expenses when incurred, not when cash moves.'],
    ['Bank reconciliation', 'Matching the bank statement to company records, adjusting for outstanding checks and deposits in transit.'],
    ['Closing entries', 'End-of-period entries that move revenue, expense and draw balances into owner\'s equity.'],
    ['Straight-line depreciation', '(Cost − salvage value) ÷ useful life. The same expense every year.']
  ],
  questions: [
    ['Which entry increases an asset account?', ['A debit', 'A credit', 'A closing entry', 'No entry'], 0, 'Assets increase with debits.'],
    ['Revenue accounts normally have a:', ['Debit balance', 'Credit balance', 'Zero balance', 'Negative balance'], 1, 'Revenue increases with credits.'],
    ['A business buys supplies for $500 cash. The entry is:', ['Debit Supplies, credit Cash', 'Debit Cash, credit Supplies', 'Debit Revenue, credit Cash', 'Debit Supplies, credit Revenue'], 0, 'One asset goes up (supplies) and another goes down (cash).'],
    ['A trial balance mainly checks that:', ['The business made a profit', 'Total debits equal total credits', 'Taxes are paid', 'Inventory is counted'], 1, 'It catches many recording errors, but not all.'],
    ['A truck costs $26,000, has a $2,000 salvage value and a 4-year life. Yearly straight-line depreciation is:', ['$6,500', '$6,000', '$7,000', '$24,000'], 1, '($26,000 − $2,000) ÷ 4 = $6,000.'],
    ['Wages earned in December but paid in January are recorded in December as:', ['Accrued expenses', 'Prepaid expenses', 'Revenue', 'Owner draws'], 0, 'Accrual accounting records the expense when it is incurred.'],
    ['Checks written but not yet cleared by the bank are:', ['Deposits in transit', 'Outstanding checks', 'Bank fees', 'Accounts receivable'], 1, 'They are subtracted from the bank balance in a reconciliation.'],
    ['Which accounts are closed at the end of a period?', ['Assets', 'Liabilities', 'Revenue and expenses', 'Equipment'], 2, 'Temporary accounts reset to zero for the new period.'],
    ['Which inventory method assumes the oldest items are sold first?', ['LIFO', 'FIFO', 'Weighted average', 'Specific identification'], 1, 'First in, first out.'],
    ['Besides matching employee FICA, employers usually pay:', ['Federal and state unemployment taxes', 'Employee income tax', 'Sales tax on wages', 'Property tax on wages'], 0, 'FUTA and SUTA fund unemployment benefits.'],
    ['A petty cash fund is used for:', ['Large equipment purchases', 'Small everyday expenses', 'Paying loans', 'Investing'], 1, 'Receipts replace the cash spent so the fund can be refilled.'],
    ['An allowance for doubtful accounts estimates:', ['Receivables that may never be collected', 'Future sales', 'Unpaid taxes', 'Inventory theft'], 0, 'It keeps receivables from being overstated.'],
    ['The book where journal entries are sorted by account is the:', ['Ledger', 'Invoice', 'Receipt book', 'Budget'], 0, 'Entries are posted from the journal to the ledger.'],
    ['Under the cash basis, revenue is recorded when:', ['A contract is signed', 'Cash is received', 'An invoice is printed', 'The year ends'], 1, 'Cash basis follows the money.'],
    ['Paying $1,200 for a year of insurance in advance is first recorded as:', ['An expense', 'A prepaid asset', 'Revenue', 'A liability'], 1, 'It becomes an expense month by month.'],
    ['Which is a source document?', ['A sales invoice', 'A trial balance', 'A ledger', 'An income statement'], 0, 'Source documents prove a transaction happened.'],
    ['Separating who records cash from who handles it is an example of:', ['An internal control', 'An adjusting entry', 'Depreciation', 'A closing entry'], 0, 'Separation of duties makes fraud harder.'],
    ['Owner\'s equity increases when a business:', ['Earns net income', 'Pays a loan', 'Buys equipment with cash', 'Pays an owner draw'], 0, 'Profit belongs to the owner.'],
    ['An aging schedule of accounts receivable shows:', ['How long customer balances have been unpaid', 'Employee ages', 'Asset useful lives', 'Tax deadlines'], 0, 'Older balances are less likely to be collected.'],
    ['A $3,000 error on one side of the books would most likely be caught by a:', ['Trial balance', 'Sales forecast', 'Marketing plan', 'Budget meeting'], 0, 'Debits and credits would not match.']
  ],
  scenarios: [
    ['act-cleanup', 'The Messy Books', 'Intermediate', 'An accountant at a small accounting firm.', 'Mr. Barnes, 55, owner of a landscaping company.',
      'Mr. Barnes keeps receipts in a shoebox and uses his personal account for some business bills. He uses cash basis, but his company now has $40,000 in unpaid customer invoices and a bank wants accrual-based statements for a loan. His books have not been reconciled with the bank in a year.',
      ['Explain the difference between cash and accrual accounting and why the bank wants accrual.', 'Explain the importance of separating business and personal accounts.', 'Explain how a bank reconciliation works and why it matters.', 'Recommend a clear plan to organize his records.'],
      [['Why does the bank care how I keep my books?', 'Accrual statements show money owed to and by the business, which shows the true financial picture.'], ['What is wrong with using my personal account?', 'It mixes records, makes taxes harder and can weaken liability protection.'], ['How do I reconcile a year of statements?', 'Match each month\'s deposits and checks to the books, list outstanding items, then fix errors.'], ['Do I need software?', 'Accounting software makes recording, invoicing and reconciliation much easier.'], ['How do I collect those unpaid invoices?', 'Send reminders, set clear payment terms and track receivables with an aging schedule.']],
      'I have been running my business out of a shoebox for years, and it worked fine. Now the bank wants something called accrual statements before they give me a loan. Where do I even begin?'],
    ['act-depreciation', 'The New Equipment', 'Beginner', 'A staff accountant.', 'Ms. Fischer, owner of a print shop.',
      'Ms. Fischer bought a $36,000 printer expected to last 6 years with a $6,000 salvage value. She wants to record the whole $36,000 as an expense this year because "that is when I paid for it," which would turn a profitable year into a loss.',
      ['Explain what depreciation is and why it is used.', 'Calculate yearly straight-line depreciation.', 'Explain how depreciation affects the income statement and balance sheet.', 'Explain the matching principle.'],
      [['Why can\'t I just expense it all now?', 'The printer helps earn revenue for 6 years, so its cost is spread over those years.'], ['How much is the yearly expense?', '($36,000 − $6,000) ÷ 6 = $5,000 a year.'], ['Where does the printer show up?', 'On the balance sheet as an asset, reduced each year by accumulated depreciation.'], ['What is salvage value?', 'What the printer should be worth at the end of its life.'], ['Are there other depreciation methods?', 'Yes, accelerated methods expense more early, but straight-line is simplest.']],
      'I just paid thirty-six thousand dollars for a new printer. I want to write it all off this year since that is when I paid. My bookkeeper says I can\'t. Who is right?'],
    ['act-payroll', 'First Payroll', 'Advanced', 'A payroll accountant.', 'Mr. Choi, 42, who just hired his first three employees.',
      'Mr. Choi opened a bakery and hired three employees at $16 an hour. He plans to pay them cash and not withhold anything because it is simpler. He does not know about employer payroll taxes or the records he must keep.',
      ['Explain employee withholdings and employer payroll taxes.', 'Explain the records and forms required for payroll.', 'Explain the risks of paying employees in cash without withholding.', 'Recommend a simple, legal payroll system.'],
      [['Why can\'t I just pay cash?', 'Employers must withhold taxes and report wages. Skipping it brings penalties and back taxes.'], ['What do I owe as the employer?', 'Matching FICA (7.65% of wages) plus federal and state unemployment taxes.'], ['What forms do new hires fill out?', 'A W-4 for withholding and an I-9 to verify they can work in the U.S.'], ['What records do I keep?', 'Hours, pay rates, gross pay, withholdings and payments for each pay period.'], ['Is there an easier way?', 'Payroll software or a payroll service calculates, files and pays taxes for you.']],
      'I just hired three people for my bakery. I was going to pay them cash every Friday and keep it simple. My friend says that could get me in trouble. What do I need to know?']
  ]
});

PFL_SERIES({
  id: 'bfs', code: 'BFS', name: 'Business Finance', base: 'pfn', cluster: 'Finance',
  topic: 'corpfin', topicName: 'Financial Planning & Decisions', look: 'saving',
  guide: {
    icon: '💹',
    intro: 'How businesses decide where to put money: the time value of money, comparing investments, and managing credit and working capital.',
    sections: [
      ['Time value of money', '<p>A dollar today is worth more than a dollar later, because today\'s dollar can be invested. <strong>Future value</strong> grows today\'s money forward; <strong>present value</strong> discounts future money back to today.</p>'],
      ['Comparing investments', '<ul><li><strong>Payback period:</strong> how long until cash inflows repay the cost. Shorter is less risky.</li><li><strong>Net present value (NPV):</strong> present value of future cash flows minus the cost. Positive NPV means the project should add value.</li><li><strong>ROI:</strong> gain compared with cost.</li></ul>'],
      ['Managing working capital', '<p>Businesses manage cash by setting credit policies for customers, collecting receivables quickly, controlling inventory and negotiating payment terms. Options like <strong>factoring</strong> (selling receivables) and <strong>leasing</strong> equipment can free up cash.</p>']
    ],
    vocab: [['Present value', 'What a future amount of money is worth today.'], ['Payback period', 'The time it takes for an investment\'s cash inflows to repay its cost.'], ['Factoring', 'Selling accounts receivable to a company for immediate cash at a discount.'], ['Cost of capital', 'The return a company must earn to satisfy lenders and owners.']],
    formulas: [['Payback period', 'Initial cost ÷ Yearly cash inflow', '$50,000 ÷ $12,500 = 4 years'], ['Future value (one year)', 'Present value × (1 + rate)', '$10,000 × 1.06 = $10,600']],
    notes: ['When comparing options in a role-play, use at least one number: payback, ROI or total cost.'],
    cheat: ['A dollar today is worth more than a dollar later', 'Positive NPV = accept', 'Payback = cost ÷ yearly inflow', 'Factoring and leasing free up cash']
  },
  flashcards: [
    ['Time value of money', 'Money today is worth more than the same amount later because it can earn a return.'],
    ['Net present value (NPV)', 'Present value of future cash flows minus the cost. Positive NPV suggests the investment adds value.'],
    ['Payback period', 'Cost ÷ yearly cash inflow. How long until an investment pays for itself.'],
    ['Factoring', 'Selling receivables at a discount to get cash right away.'],
    ['Lease vs. buy', 'Leasing has lower upfront cost and flexibility; buying builds ownership and may cost less long term.'],
    ['Credit policy', 'A business\'s rules for which customers get credit, how much and on what terms.']
  ],
  questions: [
    ['Why is a dollar today worth more than a dollar next year?', ['Prices always fall', 'It can be invested to earn a return', 'Banks require it', 'It is not'], 1, 'This is the time value of money.'],
    ['$10,000 invested at 6% for one year grows to:', ['$10,060', '$10,600', '$16,000', '$11,600'], 1, '$10,000 × 1.06 = $10,600.'],
    ['A $50,000 machine saves $12,500 a year. The payback period is:', ['2 years', '4 years', '5 years', '6.25 years'], 1, '$50,000 ÷ $12,500 = 4 years.'],
    ['A project with a positive net present value should generally be:', ['Rejected', 'Accepted', 'Delayed forever', 'Ignored'], 1, 'It is expected to earn more than the cost of capital.'],
    ['Which shortens the time it takes to collect cash from customers?', ['Offering a small discount for early payment', 'Extending terms to 90 days', 'Not sending invoices', 'Removing late fees'], 0, 'Terms like 2/10, net 30 reward fast payment.'],
    ['Credit terms of "2/10, net 30" mean:', ['2% discount if paid in 10 days; full amount due in 30', '10% discount in 2 days', '30% due in 10 days', 'No discount'], 0, 'Customers save 2% by paying early.'],
    ['Selling accounts receivable for immediate cash is called:', ['Leasing', 'Factoring', 'Depreciation', 'Hedging'], 1, 'A factor pays less than face value in exchange for quick cash.'],
    ['Leasing equipment is often better than buying when:', ['Technology changes fast', 'The business has lots of extra cash', 'Equipment lasts 30 years', 'The business wants to own it'], 0, 'Leasing makes upgrading easier.'],
    ['The cost of capital is:', ['The price of a building', 'The return a company must earn for lenders and investors', 'A tax', 'Employee wages'], 1, 'Projects must beat it to add value.'],
    ['Retained earnings are:', ['Profits kept in the business instead of paid as dividends', 'Bank loans', 'Customer deposits', 'Payroll taxes'], 0, 'They can fund growth without borrowing.'],
    ['A cash budget shows:', ['Expected cash inflows and outflows by period', 'Only last year\'s sales', 'Stock prices', 'Employee schedules'], 0, 'It warns of future cash shortages.'],
    ['Which is the riskiest way for a business to cover a short cash gap?', ['A bank line of credit', 'A merchant cash advance with very high fees', 'Collecting receivables faster', 'Using cash reserves'], 1, 'High-cost advances can trap businesses in debt.'],
    ['A company issuing bonds is raising money through:', ['Equity', 'Debt', 'Grants', 'Sales'], 1, 'Bonds are loans that must be repaid with interest.'],
    ['Financial leverage means:', ['Using borrowed money to try to increase returns', 'Paying all debts', 'Holding only cash', 'Lowering prices'], 0, 'Leverage magnifies gains and losses.'],
    ['Which is a capital budgeting decision?', ['Whether to buy a new factory', 'What to have for lunch', 'Which pen to buy', 'Daily cash count'], 0, 'Capital budgeting covers large, long-term investments.'],
    ['A business wants to protect against a supplier raising prices. One tool is:', ['A long-term fixed-price contract', 'Ignoring prices', 'Raising wages', 'Lowering inventory to zero'], 0, 'Locking prices reduces risk.'],
    ['Two projects cost the same. Project A pays back in 2 years and B in 5. Based on payback alone:', ['A is less risky', 'B is less risky', 'They are equal', 'Neither pays back'], 0, 'Faster payback means less time at risk.'],
    ['Pro forma financial statements are:', ['Projected future statements', 'Last year\'s tax return', 'Bank statements', 'Payroll records'], 0, 'They show what results may look like under a plan.'],
    ['A line of credit is best used for:', ['Short-term, changing cash needs', 'Buying a building', 'Paying dividends forever', 'Long-term expansion only'], 0, 'Borrow and repay as needed.'],
    ['Which action increases a company\'s working capital?', ['Refinancing a short-term loan into a long-term loan', 'Taking on short-term debt to pay dividends', 'Buying inventory on 30-day credit', 'Using cash to pay suppliers early'], 0, 'Moving debt from current to long-term lowers current liabilities, so working capital rises. Collecting receivables or paying bills only swaps one current item for another.']
  ],
  scenarios: [
    ['bfs-machine', 'Buy, Lease or Wait?', 'Intermediate', 'A financial analyst at a manufacturing company.', 'Mr. Reid, 53, the company\'s operations vice president.',
      'A new machine costs $120,000 and would save $30,000 a year in labor for 6 years. A lease option costs $2,400 a month for 5 years. The company has $150,000 in cash but expects a slow quarter. Mr. Reid wants a recommendation.',
      ['Calculate the payback period for buying.', 'Compare the total cost of leasing with buying.', 'Explain how each choice affects cash flow and risk.', 'Recommend an option with clear reasoning.'],
      [['How long until the machine pays for itself?', '$120,000 ÷ $30,000 = 4 years.'], ['How much would leasing cost in total?', '$2,400 × 60 months = $144,000, more than buying, but with less cash up front.'], ['What if the slow quarter is worse than expected?', 'Buying uses most of the cash reserve; leasing keeps cash available.'], ['What about the time value of money?', 'Future savings are worth less today, so compare options using present value.'], ['What would you do?', 'Make a clear choice using payback, total cost and cash needs, and explain the tradeoff.']],
      'We need a decision on the new machine. Buying is a hundred twenty thousand, or we can lease it monthly. We have the cash, but next quarter looks slow. What do you recommend?'],
    ['bfs-credit', 'Customers Who Pay Late', 'Beginner', 'A credit manager.', 'Ms. Nakamura, owner of an office furniture supplier.',
      'Ms. Nakamura sells to businesses with "pay whenever" terms. Customers now owe her $85,000, some for more than 90 days, and she is borrowing to pay her suppliers. She worries that stricter terms will drive customers away.',
      ['Explain what a credit policy is and why it matters.', 'Recommend clear credit terms, including an early-payment discount.', 'Explain how to handle overdue accounts.', 'Explain how better collections improve cash flow.'],
      [['Won\'t stricter terms scare customers away?', 'Clear terms are normal in business. Good customers respect them, and discounts reward fast payment.'], ['What terms should I use?', 'Something like 2/10, net 30, with late fees spelled out.'], ['What do I do about the 90-day accounts?', 'Contact them, set up payment plans, pause new credit and use collections as a last step.'], ['How do I decide who gets credit?', 'Check credit history and references and set credit limits.'], ['How much could this help?', 'Collecting even half the $85,000 could end her need to borrow.']],
      'My customers owe me eighty-five thousand dollars and I am borrowing money to pay my own suppliers. But if I get tough on payment, I am afraid they will buy somewhere else. What should I do?'],
    ['bfs-expand', 'The Second Location', 'Advanced', 'A business finance consultant.', 'Mr. and Mrs. Patel, both 50, owners of a profitable pharmacy.',
      'The Patels want to open a second pharmacy for $400,000. They have $150,000 saved and expect the new store to bring in $80,000 a year in cash after costs. A bank offered a loan at 8% for 10 years. They are unsure whether the investment is worth it.',
      ['Explain how to evaluate the investment using payback and the time value of money.', 'Explain the risks of financing with debt.', 'Explain pro forma statements and a cash budget for the new store.', 'Recommend whether and how to move forward.'],
      [['How long until the store pays back?', '$400,000 ÷ $80,000 = 5 years, before considering loan interest.'], ['Is the loan risky?', 'Payments are due even if the store is slow. Compare payments to expected cash flow and keep a reserve.'], ['Should we use all our savings?', 'Keep an emergency reserve; consider a smaller loan with some savings.'], ['What is a pro forma statement?', 'A projected income statement and balance sheet for the new store.'], ['What could make this fail?', 'Weak location, competition or slow ramp-up. Research the market first.']],
      'Our pharmacy is doing great and we want to open a second one. It will cost about four hundred thousand dollars. We have some savings, and the bank offered a loan. How do we know if it is worth it?']
  ]
});

PFL_SERIES({
  id: 'hrm', code: 'HRM', name: 'Human Resources Management', base: 'pbm', cluster: 'Business Management & Administration',
  topic: 'hrx', topicName: 'Employment Law & Compensation', look: 'credit',
  guide: {
    icon: '🗂️',
    intro: 'The laws that protect workers, how employees are paid and rewarded, and how HR handles reviews, discipline and leaving the company.',
    sections: [
      ['Key employment laws', '<ul><li><strong>Fair Labor Standards Act (FLSA):</strong> minimum wage, overtime (1.5 times pay over 40 hours a week for non-exempt workers) and child labor rules.</li><li><strong>Title VII of the Civil Rights Act:</strong> bans discrimination based on race, color, religion, sex and national origin.</li><li><strong>Americans with Disabilities Act (ADA):</strong> requires reasonable accommodations.</li><li><strong>Family and Medical Leave Act (FMLA):</strong> up to 12 weeks of unpaid, job-protected leave for eligible employees.</li><li><strong>OSHA:</strong> workplace safety standards.</li></ul>'],
      ['Compensation', '<p>Total compensation includes <strong>base pay</strong> (wages or salary), <strong>incentives</strong> (bonuses, commissions) and <strong>benefits</strong> (health insurance, retirement, paid time off). <strong>Exempt</strong> employees are salaried and not owed overtime; <strong>non-exempt</strong> employees are.</p>'],
      ['Performance and discipline', '<p>Reviews should be regular, fair and based on clear goals. <strong>360-degree feedback</strong> gathers input from managers, peers and others. <strong>Progressive discipline</strong> moves from a verbal warning to a written warning to suspension to termination, with documentation at each step.</p>']
    ],
    vocab: [['Exempt vs. non-exempt', 'Exempt employees are not owed overtime; non-exempt employees are.'], ['Reasonable accommodation', 'A change that helps a qualified person with a disability do the job.'], ['At-will employment', 'Either side can end employment at any time for any legal reason.'], ['Form I-9', 'A form that verifies an employee is allowed to work in the U.S.']],
    formulas: [['Overtime pay', 'Hourly rate × 1.5 × overtime hours', '$18 × 1.5 × 6 = $162']],
    notes: ['When a case involves firing or discipline, mention documentation, fairness and following the law.'],
    cheat: ['FLSA: minimum wage, overtime over 40 hours, child labor', 'Title VII, ADA, FMLA, OSHA', 'Total comp = base pay + incentives + benefits', 'Progressive discipline: verbal, written, suspension, termination']
  },
  flashcards: [
    ['FLSA', 'Fair Labor Standards Act: sets minimum wage, overtime and child labor rules.'],
    ['FMLA', 'Family and Medical Leave Act: up to 12 weeks of unpaid, job-protected leave for eligible workers.'],
    ['ADA', 'Americans with Disabilities Act: bans disability discrimination and requires reasonable accommodations.'],
    ['Progressive discipline', 'Verbal warning, written warning, suspension, then termination, documented at each step.'],
    ['Total compensation', 'Base pay plus incentives plus benefits.'],
    ['360-degree feedback', 'Performance input gathered from managers, peers, direct reports and sometimes customers.']
  ],
  questions: [
    ['Under the FLSA, non-exempt employees must be paid overtime for hours over:', ['35 a week', '40 a week', '45 a week', '50 a week'], 1, 'Overtime is at least 1.5 times regular pay.'],
    ['An $18-an-hour employee works 46 hours in a week. Overtime pay for the extra hours is:', ['$108', '$162', '$216', '$27'], 1, '6 hours × $27 = $162.'],
    ['FMLA allows eligible employees up to how much job-protected leave per year?', ['2 weeks paid', '12 weeks unpaid', '6 months paid', '1 year unpaid'], 1, 'FMLA leave is unpaid but protects the job.'],
    ['Which law requires reasonable accommodations for qualified workers with disabilities?', ['ADA', 'FLSA', 'OSHA', 'FMLA'], 0, 'The Americans with Disabilities Act.'],
    ['Title VII bans employment discrimination based on:', ['Job performance', 'Race, color, religion, sex and national origin', 'Education level', 'Work experience'], 1, 'These are protected classes.'],
    ['Which agency enforces workplace safety standards?', ['OSHA', 'EEOC', 'IRS', 'SEC'], 0, 'The Occupational Safety and Health Administration.'],
    ['The EEOC handles complaints about:', ['Workplace discrimination', 'Stock fraud', 'Food safety', 'Taxes'], 0, 'The Equal Employment Opportunity Commission enforces anti-discrimination laws.'],
    ['Form I-9 verifies that a new hire:', ['Has good credit', 'Is authorized to work in the U.S.', 'Has a degree', 'Has insurance'], 1, 'Employers must complete it for every new hire.'],
    ['A salaried manager who is not owed overtime is:', ['Non-exempt', 'Exempt', 'A contractor', 'Part-time'], 1, 'Exempt status depends on job duties and salary level.'],
    ['Which is an example of an incentive?', ['A sales commission', 'Base salary', 'Health insurance', 'Paid holidays'], 0, 'Incentives reward performance.'],
    ['Progressive discipline usually starts with a:', ['Termination', 'Verbal warning', 'Suspension', 'Demotion'], 1, 'Each step gives the employee a chance to improve.'],
    ['Why should managers document performance problems?', ['To embarrass employees', 'To show fair, consistent treatment and protect the company legally', 'It is optional busywork', 'To lower pay'], 1, 'Records support fair decisions.'],
    ['An exit interview is used to:', ['Hire a replacement', 'Learn why employees are leaving', 'Fire employees', 'Set salaries'], 1, 'Feedback helps reduce future turnover.'],
    ['Succession planning means:', ['Preparing employees to fill key roles in the future', 'Firing older workers', 'Planning a party', 'Outsourcing HR'], 0, 'It keeps leadership strong when people leave.'],
    ['A job analysis identifies:', ['The tasks, skills and qualifications a job requires', 'Company profits', 'Customer complaints', 'Tax rates'], 0, 'It is the basis for job descriptions and pay.'],
    ['Asking a job applicant about their religion in an interview is:', ['Required', 'Generally illegal or inappropriate', 'A good icebreaker', 'Part of a background check'], 1, 'Questions should focus on job-related qualifications.'],
    ['At-will employment means:', ['Employees can never be fired', 'Either side can end employment for any legal reason', 'Contracts last 5 years', 'Unions set all pay'], 1, 'It still cannot be for an illegal reason like discrimination.'],
    ['Pay equity means:', ['Everyone earns the same', 'Equal pay for equal work regardless of sex or other protected traits', 'Only executives get raises', 'Pay is secret'], 1, 'The Equal Pay Act addresses sex-based pay gaps.'],
    ['Which benefit is required by law for most employers?', ['Gym membership', 'Workers\' compensation', 'Stock options', 'Free lunch'], 1, 'Workers\' comp covers on-the-job injuries.'],
    ['Onboarding mainly helps new employees:', ['Learn the job and culture so they succeed and stay', 'Leave faster', 'Avoid training', 'Earn less'], 0, 'Strong onboarding lowers early turnover.']
  ],
  scenarios: [
    ['hrm-overtime', 'The Overtime Shortcut', 'Intermediate', 'An HR manager at a distribution warehouse.', 'Mr. Fowler, 57, the warehouse general manager.',
      'To cut costs, Mr. Fowler wants to give hourly workers "comp time" off later instead of paying overtime when they work over 40 hours. He also wants to call some hourly supervisors "salaried" so they are not owed overtime, even though their duties have not changed.',
      ['Explain FLSA overtime rules for non-exempt employees.', 'Explain the difference between exempt and non-exempt status.', 'Explain the legal and morale risks of his plan.', 'Recommend legal ways to control overtime costs.'],
      [['Can\'t we just give them time off instead?', 'For most private employers, non-exempt workers must be paid overtime for hours over 40 in a week.'], ['Why can\'t I make the supervisors salaried?', 'Exempt status depends on job duties and salary level, not just the title or pay method.'], ['What happens if we get caught?', 'Back pay, penalties, possible lawsuits and damaged trust.'], ['How else can we cut overtime?', 'Better scheduling, part-time or seasonal hires, cross-training and tracking hours closely.'], ['How do I explain this to the staff?', 'Be honest about cost goals and show how the new schedule is fair.']],
      'Overtime is killing our budget. I want to give people time off later instead of overtime pay, and make a few supervisors salaried. That is legal, right?'],
    ['hrm-accommodation', 'The Accommodation Request', 'Advanced', 'An HR specialist at an insurance company.', 'Ms. Garrett, 48, a department manager.',
      'One of Ms. Garrett\'s best employees has a back condition and asked for a standing desk and the option to work from home two days a week. Ms. Garrett worries this will be "unfair to everyone else" and wants to deny it.',
      ['Explain the ADA and reasonable accommodation.', 'Explain the interactive process for reviewing a request.', 'Explain the legal and business risks of denying it without review.', 'Recommend how to handle the request and communicate with the team.'],
      [['Isn\'t it unfair to give one person special treatment?', 'Accommodations help a qualified person do the job; they are about equal access, not favoritism.'], ['Do we have to say yes to everything?', 'No. The company must consider it and can choose an effective alternative unless it causes undue hardship.'], ['What is the interactive process?', 'A good-faith conversation with the employee to find an accommodation that works.'], ['What do I tell the rest of the team?', 'Medical information stays private. Focus on results, not details.'], ['What if the work-from-home days don\'t work out?', 'Set clear expectations and review together after a trial period.']],
      'One of my best people asked for a standing desk and two work-from-home days for a back problem. If I say yes, everyone will want it. I am planning to say no. Is that OK?'],
    ['hrm-review', 'Fixing Performance Reviews', 'Beginner', 'An HR consultant.', 'Mr. Sutton, owner of a 30-person marketing agency.',
      'Mr. Sutton gives reviews once a year, with no written goals, and employees say ratings depend on who the boss likes. Two strong employees recently quit, saying they never knew how to get a raise.',
      ['Explain the purpose of performance reviews.', 'Recommend a fair review system with clear goals.', 'Explain how reviews connect to pay and development.', 'Explain how to train managers to give useful feedback.'],
      [['Why do reviews matter so much?', 'They tell employees where they stand, guide growth and support fair pay decisions.'], ['How often should we do them?', 'A formal review yearly or twice a year, plus regular check-ins.'], ['How do we make it fair?', 'SMART goals, consistent rating criteria and input from more than one source.'], ['Should raises be tied to reviews?', 'Yes, with a clear path so employees know what it takes.'], ['How do I get managers to give good feedback?', 'Train them to be specific, balanced and focused on behavior and results.']],
      'I just lost two great employees who said they never knew how to get a raise. We do reviews once a year. What are we doing wrong?']
  ]
});

PFL_SERIES({
  id: 'ent', code: 'ENT', name: 'Entrepreneurship', base: 'pbm', cluster: 'Entrepreneurship',
  topic: 'entx', topicName: 'Starting a Venture', look: 'investing',
  guide: {
    icon: '🚀',
    intro: 'Spotting opportunities, testing ideas, planning a business and finding the money to start it.',
    sections: [
      ['From idea to opportunity', '<p>A good business idea solves a real problem for enough customers who will pay. Entrepreneurs test ideas with a <strong>feasibility study</strong> and market research, then build a <strong>minimum viable product (MVP)</strong> to learn from real customers before spending a lot.</p>'],
      ['The business plan', '<p>A business plan usually includes an <strong>executive summary</strong> (written last, read first), company description, market analysis, competition, marketing plan, operations, management team and financial projections. It guides the owner and convinces lenders and investors.</p>'],
      ['Funding a startup', '<ul><li><strong>Bootstrapping:</strong> using personal savings and early revenue.</li><li><strong>Friends and family:</strong> fast but can strain relationships.</li><li><strong>Bank and SBA-backed loans:</strong> must be repaid.</li><li><strong>Angel investors:</strong> individuals who invest early for ownership.</li><li><strong>Venture capital:</strong> firms investing large amounts in high-growth companies.</li><li><strong>Crowdfunding:</strong> many small contributions online.</li></ul>'],
      ['Risk and reward', '<p>Entrepreneurs take on financial, personal and market risk in exchange for independence and possible profit. Running out of cash is one of the most common reasons startups fail.</p>']
    ],
    vocab: [['Feasibility study', 'An analysis of whether a business idea can work.'], ['Minimum viable product (MVP)', 'The simplest version of a product that lets you test it with real customers.'], ['Value proposition', 'A clear statement of why customers should choose your product.'], ['Angel investor', 'A wealthy individual who invests in early-stage businesses for ownership.']],
    formulas: [['Startup break-even (months)', 'Startup costs ÷ Monthly profit', '$24,000 ÷ $2,000 = 12 months']],
    notes: ['Judges love a clear value proposition: who the customer is, what problem you solve and why you are better.'],
    cheat: ['Idea → feasibility → MVP → business plan → launch', 'Executive summary: written last, read first', 'Bootstrapping, loans, angels, VC, crowdfunding', 'Cash flow problems sink many startups']
  },
  flashcards: [
    ['Entrepreneur', 'A person who starts and runs a business, taking on risk for possible reward.'],
    ['Business plan', 'A written plan describing the business, market, operations, team and finances.'],
    ['Bootstrapping', 'Funding a business with personal savings and early revenue instead of outside money.'],
    ['Venture capital', 'Large investments from firms in high-growth companies, in exchange for ownership.'],
    ['Minimum viable product', 'A basic version of a product used to test the idea with real customers.'],
    ['Value proposition', 'Why a customer should choose your product over the alternatives.']
  ],
  questions: [
    ['Which part of a business plan is usually written last?', ['Executive summary', 'Market analysis', 'Financial projections', 'Operations plan'], 0, 'It summarizes the whole plan, so it comes last but sits first.'],
    ['Funding a startup with personal savings and early sales is:', ['Venture capital', 'Bootstrapping', 'An IPO', 'Factoring'], 1, 'Bootstrapping keeps full ownership.'],
    ['An angel investor is:', ['A bank', 'An individual who invests early in exchange for ownership', 'A government grant', 'A customer'], 1, 'Angels often also give advice.'],
    ['Raising many small contributions online is:', ['Crowdfunding', 'Leasing', 'Franchising', 'Factoring'], 0, 'Platforms let supporters back a project.'],
    ['A minimum viable product helps an entrepreneur:', ['Test an idea with real customers before investing heavily', 'Avoid all customers', 'Raise prices', 'File taxes'], 0, 'Early feedback shows what to fix.'],
    ['The SBA mainly helps small businesses by:', ['Guaranteeing loans and offering resources', 'Owning them', 'Setting prices', 'Writing their ads'], 0, 'SBA guarantees make banks more willing to lend.'],
    ['A feasibility study answers:', ['Can this business idea actually work?', 'Who won the game?', 'What is the tax rate?', 'Which logo is prettiest?'], 0, 'It checks market, costs and practicality.'],
    ['A common reason new businesses fail is:', ['Too much cash', 'Running out of cash', 'Too many customers', 'Low competition'], 1, 'Poor cash flow management sinks many startups.'],
    ['Changing a business model after learning what customers really want is called a:', ['Pivot', 'Merger', 'Dividend', 'Recall'], 0, 'Pivots use feedback to find a better path.'],
    ['A value proposition explains:', ['Why customers should choose your product', 'The company\'s tax bill', 'Employee pay', 'Store hours'], 0, 'It is the core of your pitch.'],
    ['Which is an advantage of buying a franchise?', ['Total creative freedom', 'A proven brand and system', 'No fees', 'No rules'], 1, 'Franchisees trade some freedom for a tested model.'],
    ['An elevator pitch is:', ['A short, persuasive summary of your business', 'A 50-page report', 'A tax form', 'An ad budget'], 0, 'It should take about 30 to 60 seconds.'],
    ['Startup costs are $24,000 and monthly profit is $2,000. Costs are recovered in:', ['6 months', '12 months', '24 months', '2 months'], 1, '$24,000 ÷ $2,000 = 12 months.'],
    ['Before opening, most businesses must get:', ['Licenses and permits', 'A stock listing', 'A patent', 'A celebrity endorsement'], 0, 'Requirements depend on the city, state and industry.'],
    ['A competitive advantage is:', ['Something that makes a business better than rivals in customers\' eyes', 'A lower tax rate', 'A large office', 'More employees'], 0, 'It might be price, quality, service or uniqueness.'],
    ['Venture capitalists usually invest in businesses that:', ['Have high growth potential', 'Never plan to grow', 'Are hobbies', 'Are closing'], 0, 'They seek large returns to offset high risk.'],
    ['Which trait helps entrepreneurs most?', ['Avoiding all risk', 'Persistence and adaptability', 'Ignoring customers', 'Working alone always'], 1, 'Most businesses face setbacks before succeeding.'],
    ['A startup\'s new logo can be protected as intellectual property with a:', ['Trademark', 'Patent', 'Lease', 'Warranty'], 0, 'Trademarks protect brand identity.'],
    ['Market research for a startup should first identify:', ['Target customers and their needs', 'The office color', 'Employee birthdays', 'Stock prices'], 0, 'Knowing customers shapes everything else.'],
    ['Giving up ownership to an investor means the entrepreneur:', ['Keeps all profits', 'Shares future profits and some control', 'Owes monthly loan payments', 'Pays no taxes'], 1, 'Equity investors become part owners.']
  ],
  scenarios: [
    ['ent-pitch', 'The Pitch Meeting', 'Advanced', 'An entrepreneur seeking funding for a meal-kit app for college students.', 'Ms. Hartley, 54, an angel investor.',
      'You need $75,000 to build your app and launch on three campuses. You have 400 students on a waitlist and a basic MVP that 60 students tested. Ms. Hartley wants to hear your value proposition, market, revenue plan and how her money will be used.',
      ['Present a clear value proposition and target market.', 'Explain your revenue model and key numbers.', 'Explain how the $75,000 will be used and what milestones it reaches.', 'Respond to risks and explain what the investor gets in return.'],
      [['Why would students pay for this instead of eating at the dining hall?', 'Name the problem you solve, like cheap, healthy meals that fit their schedule, and show your test results.'], ['How will you make money?', 'Explain pricing per kit or subscription, costs per kit and profit per order.'], ['What will you do with my money?', 'Break it into app development, marketing, inventory and a cash reserve, tied to milestones.'], ['What happens if a big company copies you?', 'Point to your focus on students, campus partnerships and speed.'], ['What do I get?', 'Explain the ownership share and how she could earn a return.']],
      'Thanks for coming in. I have about ten minutes. Tell me why I should invest seventy-five thousand dollars in your company.'],
    ['ent-plan', 'The Dream Food Truck', 'Beginner', 'A small business counselor at a community center.', 'Mr. Reyes, 45, a cook who wants to start a taco truck.',
      'Mr. Reyes has $20,000 saved and wants to quit his job next month to launch a taco truck. He has not written a business plan, researched permits or estimated costs. He believes "great food sells itself."',
      ['Explain why a business plan matters and what it should include.', 'Explain the importance of researching costs, permits and the market.', 'Recommend funding options for his situation.', 'Give a realistic step-by-step plan to launch.'],
      [['Do I really need a written plan?', 'It forces him to think through costs and customers, and lenders will ask for one.'], ['What costs am I missing?', 'The truck, equipment, permits, insurance, commissary kitchen, supplies and marketing.'], ['Is $20,000 enough?', 'It may not cover everything. Consider a used truck, an SBA-backed loan or starting at events.'], ['Should I quit my job now?', 'Keep income until the plan, permits and funding are set. Test at weekend events first.'], ['How do I find customers?', 'Social media, local events, offices and breweries, and a loyalty card.']],
      'I have been cooking for twenty years and everyone loves my tacos. I am quitting my job next month to start a taco truck. What else do I need to know?'],
    ['ent-growth', 'Ready to Grow?', 'Intermediate', 'A business advisor.', 'Ms. Kim, 38, owner of a successful candle business she runs from home.',
      'Ms. Kim sells $8,000 of candles a month online. A national store chain offered to carry her candles, which would require producing 5,000 candles a month, ten times her current output. She would need equipment, workspace and staff.',
      ['Explain the opportunities and risks of rapid growth.', 'Explain funding options for expansion.', 'Explain what operational changes she would need.', 'Recommend a plan that protects her business.'],
      [['Should I say yes right away?', 'It is a big opportunity but needs careful cost and capacity planning first.'], ['How do I pay for all this?', 'Options include a bank or SBA loan, an investor, or negotiating a smaller first order.'], ['What happens if I can\'t keep up?', 'Late or poor-quality orders could end the deal and hurt her brand.'], ['Will selling in stores hurt my online sales?', 'It may grow brand awareness, but store pricing and margins will differ.'], ['What should I do first?', 'Calculate costs and profit per candle at the store\'s price and plan production capacity.']],
      'A huge store chain wants to sell my candles! But they want ten times what I make now. I make everything in my kitchen. Should I go for it?']
  ]
});
