/* Quiz questions, grouped by topic key (see PFL_TOPICS).
   a = index of the correct option (0-3). x = explanation. All questions are original. */
window.PFL_QUIZZES = {
  income: [
    { q: 'Riley earns $16 an hour and works 25 hours a week. What is Riley\'s weekly gross pay?', o: ['$400', '$320', '$416', '$375'], a: 0, x: '$16 x 25 = $400. Gross pay is before any deductions.' },
    { q: 'Which item is usually NOT taken out of a regular paycheck?', o: ['Medicare tax', 'Social Security tax', 'Sales tax', 'Federal income tax'], a: 2, x: 'Sales tax is paid when you buy things, not withheld from wages.' },
    { q: 'A pay stub shows $900 gross and $735 net. What were the total deductions?', o: ['$185', '$135', '$735', '$165'], a: 3, x: '$900 minus $735 = $165 in taxes and other deductions.' },
    { q: 'What is the main purpose of Form W-4?', o: ['To report yearly wages to the IRS', 'To tell an employer how much income tax to withhold', 'To apply for unemployment', 'To report freelance income'], a: 1, x: 'The W-4 sets your withholding. The W-2 is the year-end wage summary.' },
    { q: 'Which is the best example of human capital?', o: ['A savings bond', 'A rental property', 'A car', 'An electrician certification'], a: 3, x: 'Human capital is your skills and knowledge, which raise your earning power.' },
    { q: 'Job A pays $48,000 with a 5% retirement match. Job B pays $50,000 with no match. If you contribute enough for the full match, which is worth more in a year (ignoring other benefits)?', o: ['Job A by $400', 'Job B by $2,000', 'They are equal', 'Job B by $400'], a: 0, x: 'A\'s match is 5% of $48,000 = $2,400, so A totals $50,400 vs. $50,000.' },
    { q: 'A freelancer earns $3,000 from an app-based delivery service. What is true?', o: ['No tax is owed because it is gig work', 'Taxes were already withheld', 'They should set aside money for taxes because none was withheld', 'Only state tax applies'], a: 2, x: 'Independent contractors usually have no withholding and may owe income and self-employment tax.' },
    { q: 'Which is an example of passive income?', o: ['Tips from waiting tables', 'Dividends from stocks you own', 'Overtime pay', 'A signing bonus'], a: 1, x: 'Dividends arrive without trading more hours of work.' },
    { q: 'An hourly worker under typical federal overtime rules earns $14/hour. What is the overtime rate?', o: ['$14', '$18', '$21', '$28'], a: 2, x: 'Overtime is typically 1.5 times the regular rate: $14 x 1.5 = $21. Rules vary by job and state.' },
    { q: 'Which choice usually raises lifetime earnings the most for a teen?', o: ['Buying a newer phone', 'Taking the job with the shortest shifts', 'Avoiding all part-time work', 'Gaining in-demand skills or education'], a: 3, x: 'Building human capital tends to increase pay over a whole career.' }
  ],
  budgeting: [
    { q: 'Under the 50/30/20 guideline, how much of a $2,400 take-home pay goes to savings and extra debt payments?', o: ['$480', '$240', '$720', '$1,200'], a: 0, x: '20% of $2,400 = $480.' },
    { q: 'Which is a variable expense?', o: ['Rent', 'Groceries', 'Car loan payment', 'Streaming subscription'], a: 1, x: 'Grocery spending changes month to month. The others are usually the same amount.' },
    { q: 'You choose a $200 concert ticket instead of adding $200 to savings. The $200 of savings you gave up is the:', o: ['Sunk cost', 'Opportunity cost', 'Fixed cost', 'Interest'], a: 1, x: 'Opportunity cost is the value of the next-best choice you gave up.' },
    { q: 'In a zero-based budget, income minus planned spending and saving equals:', o: ['20% of income', 'The emergency fund', 'Your net worth', 'Zero'], a: 3, x: 'Every dollar gets a job, including savings, so the leftover is zero.' },
    { q: 'An 18 oz cereal costs $4.50 and a 12 oz box costs $3.60. Which has the lower unit price?', o: ['The 18 oz box', 'The 12 oz box', 'They are the same', 'Not enough info'], a: 0, x: '18 oz: $0.25/oz. 12 oz: $0.30/oz. The bigger box is cheaper per ounce.' },
    { q: 'Which is a need for most people?', o: ['Premium streaming plan', 'Designer shoes', 'Basic transportation to work', 'Concert tickets'], a: 2, x: 'Getting to work supports earning income, so basic transportation is a need.' },
    { q: 'What is the best first step when creating a budget?', o: ['Track current income and spending', 'Cut all fun spending', 'Open a credit card', 'Buy budgeting software'], a: 0, x: 'You need to know where money actually goes before you can plan it.' },
    { q: 'Jamie\'s monthly income is $1,800 and expenses are $1,950. Jamie has:', o: ['Positive cash flow of $150', 'A balanced budget', 'Negative cash flow of $150', 'A $150 emergency fund'], a: 2, x: 'Spending is $150 more than income, so cash flow is negative.' },
    { q: 'Which habit best reduces impulse purchases?', o: ['Saving card details on every site', 'Shopping when bored', 'Following more brand accounts', 'Waiting 24 hours before non-essential buys'], a: 3, x: 'A cooling-off period lets the emotional urge pass.' },
    { q: 'A budget is most useful when it is:', o: ['Set once and never changed', 'Reviewed and adjusted regularly', 'Kept only in your head', 'Only about cutting spending'], a: 1, x: 'Life changes, so a budget should be checked and updated often.' }
  ],
  saving: [
    { q: 'Monthly essential expenses are $2,000. A 3-to-6-month emergency fund target is:', o: ['$2,000 to $4,000', '$12,000 to $24,000', '$500 to $1,000', '$6,000 to $12,000'], a: 3, x: '3 x $2,000 = $6,000 and 6 x $2,000 = $12,000.' },
    { q: 'You deposit $1,000 at 5% interest compounded yearly. About how much do you have after 2 years?', o: ['$1,102.50', '$1,100.00', '$1,050.00', '$1,200.00'], a: 0, x: 'Year 1: $1,050. Year 2: $1,050 x 1.05 = $1,102.50. The extra $2.50 is interest on interest.' },
    { q: 'Which number best compares savings accounts with different compounding schedules?', o: ['APR', 'Credit score', 'APY', 'Minimum balance'], a: 2, x: 'APY includes compounding, so it is the fair comparison for savings.' },
    { q: 'What does "pay yourself first" mean?', o: ['Buy something fun with each paycheck', 'Move money to savings before spending', 'Pay bills before payday', 'Ask for a raise'], a: 1, x: 'Saving comes off the top, ideally automatically.' },
    { q: 'Which is the most liquid?', o: ['A house', 'A 5-year CD', 'A savings account', 'A car'], a: 2, x: 'A savings account can become cash quickly with no loss of value.' },
    { q: 'What usually happens if you withdraw from a CD before it matures?', o: ['You earn bonus interest', 'Nothing', 'The CD converts to a stock', 'You pay an early withdrawal penalty'], a: 3, x: 'In exchange for a fixed rate, CDs usually charge a penalty for early withdrawal.' },
    { q: 'Your savings earn 1% while inflation is 3%. What is happening to your purchasing power?', o: ['Shrinking', 'Rising', 'Staying the same', 'Doubling'], a: 0, x: 'Prices rise faster than your balance grows, so you can buy less over time.' },
    { q: 'FDIC insurance protects:', o: ['Stock market losses', 'Deposits at insured banks up to a limit', 'Credit card debt', 'Cryptocurrency'], a: 1, x: 'FDIC covers deposits at insured banks (currently up to $250,000 per depositor, per bank, per ownership category). Check current limits.' },
    { q: 'Which is the best place for an emergency fund?', o: ['Individual stocks', 'An insured high-yield savings account', 'A 5-year CD', 'Cash hidden at home'], a: 1, x: 'Emergency money should be safe, liquid and still earn some interest.' },
    { q: 'Two friends save the same total amount. One starts at 18, the other at 30. Who likely ends up with more at 65?', o: ['The one who started at 30', 'They end up equal', 'Impossible to say', 'The one who started at 18'], a: 3, x: 'More years of compounding means more growth, even with the same contributions.' }
  ],
  investing: [
    { q: 'Using the Rule of 72, money earning 6% a year doubles in about:', o: ['12 years', '6 years', '8 years', '18 years'], a: 0, x: '72 / 6 = 12 years.' },
    { q: 'Buying a share of stock means you:', o: ['Lend money to a company', 'Insure a company', 'Own a small part of a company', 'Guarantee a return'], a: 2, x: 'Stocks are ownership. Bonds are loans.' },
    { q: 'Which usually has the lowest risk?', o: ['A government savings bond', 'A single small-company stock', 'A broad stock index fund', 'Cryptocurrency'], a: 0, x: 'Government bonds are backed by the government and swing far less than stocks.' },
    { q: 'Spreading money across many different investments is called:', o: ['Leverage', 'Liquidity', 'Diversification', 'Day trading'], a: 2, x: 'Diversification limits damage from any one investment doing badly.' },
    { q: 'An index fund generally aims to:', o: ['Beat the market by picking winners', 'Guarantee no losses', 'Invest only in one company', 'Match the performance of a market index'], a: 3, x: 'Index funds track an index, usually at low cost.' },
    { q: 'A Roth IRA is funded with:', o: ['Pre-tax money, taxed at withdrawal', 'After-tax money, with qualified withdrawals tax-free', 'Employer money only', 'Borrowed money'], a: 1, x: 'Roth: pay tax now, qualified withdrawals later are tax-free. Check current rules and limits.' },
    { q: 'Your employer matches 100% of contributions up to 4% of a $50,000 salary. You contribute 2%. How much match money are you missing each year?', o: ['$0', '$500', '$2,000', '$1,000'], a: 3, x: 'Full match = $2,000. At 2% you get $1,000, leaving $1,000 behind.' },
    { q: 'Which investment pays a set interest rate and returns your principal at maturity?', o: ['Bond', 'Stock', 'ETF', 'Collectible'], a: 0, x: 'A bond is a loan that pays interest and returns principal at the end of its term.' },
    { q: 'An expense ratio is:', o: ['Your debt-to-income ratio', 'A stock\'s dividend', 'A fund\'s yearly fee as a percentage of your investment', 'A tax rate'], a: 2, x: 'Lower expense ratios leave more of the return for you.' },
    { q: 'Money you need in 6 months for college tuition is best kept in:', o: ['A stock index fund', 'A savings account', 'Cryptocurrency', 'A single tech stock'], a: 1, x: 'Short-term money should not be exposed to market swings. Even a diversified stock fund can drop sharply in six months.' }
  ],
  credit: [
    { q: 'You owe $450 on a card with a $1,500 limit. Your utilization is:', o: ['15%', '45%', '30%', '33%'], a: 2, x: '$450 / $1,500 = 0.30, or 30%.' },
    { q: 'Which factor usually has the biggest impact on a credit score?', o: ['Number of bank accounts', 'Income', 'Age', 'Payment history'], a: 3, x: 'Paying on time is the most important factor. Income isn\'t part of the score.' },
    { q: 'What does APR represent?', o: ['The yearly cost of borrowing', 'Your credit limit', 'Your minimum payment', 'A monthly fee'], a: 0, x: 'APR is the annual cost of borrowing, including interest and some fees.' },
    { q: 'How can you avoid interest on credit card purchases?', o: ['Pay the minimum each month', 'Pay the full statement balance by the due date', 'Use the card only on weekends', 'Ask for a higher limit'], a: 1, x: 'Paying in full within the grace period usually avoids purchase interest.' },
    { q: 'Paying the highest-interest debt first is the:', o: ['Snowball method', 'Avalanche method', 'Consolidation method', 'Minimum method'], a: 1, x: 'Avalanche saves the most interest. Snowball pays the smallest balance first.' },
    { q: 'A car loan where the lender can take the car if you stop paying is:', o: ['Unsecured', 'Revolving', 'Interest-free', 'Secured'], a: 3, x: 'The car is collateral, so the loan is secured.' },
    { q: 'Monthly debt payments are $600 and gross monthly income is $3,000. Debt-to-income ratio is:', o: ['20%', '5%', '30%', '60%'], a: 0, x: '$600 / $3,000 = 20%.' },
    { q: 'Which red flag suggests a debt-relief scam?', o: ['Free counseling from a nonprofit', 'A written plan', 'A demand for big fees upfront and a promise to erase your debt', 'A suggestion to make a budget'], a: 2, x: 'Upfront fees and guaranteed results are classic warning signs.' },
    { q: 'Checking your own credit report:', o: ['Does not hurt your score', 'Lowers your score a lot', 'Closes your accounts', 'Costs $100'], a: 0, x: 'Checking your own report is a soft inquiry and does not affect your score.' },
    { q: 'Which choice builds credit for someone with no history?', o: ['Using a debit card', 'Paying rent in cash with no records', 'A secured credit card paid on time', 'Avoiding all credit'], a: 2, x: 'A secured card reports to the credit bureaus and builds history when paid on time.' }
  ],
  insurance: [
    { q: 'The amount you pay regularly to keep a policy active is the:', o: ['Deductible', 'Claim', 'Copay', 'Premium'], a: 3, x: 'The premium is the ongoing price of coverage.' },
    { q: 'A $3,000 car repair, with a $500 deductible. What does insurance pay?', o: ['$3,000', '$2,500', '$500', '$3,500'], a: 1, x: 'You pay the first $500, so insurance covers $2,500.' },
    { q: 'Raising your deductible usually:', o: ['Raises your premium', 'Has no effect', 'Cancels the policy', 'Lowers your premium'], a: 3, x: 'You take on more risk, so the insurer charges less.' },
    { q: 'Buying insurance is an example of which risk strategy?', o: ['Transferring risk', 'Avoiding risk', 'Retaining risk', 'Ignoring risk'], a: 0, x: 'You pay the insurer to take on a financial risk for you.' },
    { q: 'Renters insurance mainly covers:', o: ['The apartment building', 'The landlord\'s income', 'The tenant\'s belongings and liability', 'Car accidents'], a: 2, x: 'The landlord\'s policy covers the building; renters insurance covers your stuff.' },
    { q: 'After meeting the deductible, a plan with 20% coinsurance means you pay:', o: ['Nothing', '20% of covered costs', '80% of covered costs', 'A flat $20'], a: 1, x: 'You share 20% and the plan pays 80%, until the out-of-pocket max.' },
    { q: 'Which part of auto insurance pays for damage you cause to someone else?', o: ['Collision', 'Comprehensive', 'Liability', 'Roadside help'], a: 2, x: 'Liability covers harm to others. Collision covers your own car in a crash.' },
    { q: 'Term life insurance compared to whole life is usually:', o: ['More expensive and permanent', 'Only for retirees', 'An investment account', 'Cheaper and lasts a set number of years'], a: 3, x: 'Term is cheaper, temporary coverage. Whole life is permanent and costlier.' },
    { q: 'Wearing a helmet while biking is which risk strategy?', o: ['Reduce', 'Transfer', 'Avoid', 'Retain'], a: 0, x: 'You still bike, but you lower the chance and size of harm.' },
    { q: 'A text "from your bank" asks you to verify your account through a link. Best response?', o: ['Click and enter your info quickly', 'Ignore the link and call the number on your card', 'Reply with your PIN', 'Forward it to friends'], a: 1, x: 'That is likely phishing. Contact the bank using a number you trust.' }
  ],
  taxes: [
    { q: 'In a progressive tax system, people with higher incomes:', o: ['Pay the same rate on all income', 'Pay higher rates on higher slices of income', 'Pay no tax', 'Pay only sales tax'], a: 1, x: 'Each bracket\'s rate applies only to the income inside that bracket.' },
    { q: 'Moving into a higher tax bracket means:', o: ['All your income is taxed at the higher rate', 'You take home less money overall', 'You owe no FICA', 'Only the income above the bracket line is taxed at the higher rate'], a: 3, x: 'Only the extra dollars get the higher rate. A raise never lowers take-home pay because of brackets.' },
    { q: 'FICA taxes fund:', o: ['Social Security and Medicare', 'Roads and bridges', 'Public schools', 'The military'], a: 0, x: 'FICA is the payroll tax for Social Security and Medicare.' },
    { q: 'Which form shows your yearly wages and the tax your employer withheld?', o: ['W-4', '1099', 'W-2', 'I-9'], a: 2, x: 'Employers send the W-2 early in the year for filing.' },
    { q: 'A $1,000 tax credit compared to a $1,000 deduction is usually:', o: ['Worth more', 'Worth less', 'Worth the same', 'Not allowed'], a: 0, x: 'A credit cuts tax dollar for dollar; a deduction only lowers taxable income.' },
    { q: 'You paid $9,000 in total tax on $60,000 of income. Your effective tax rate is:', o: ['9%', '22%', '15%', '60%'], a: 2, x: '$9,000 / $60,000 = 15%.' },
    { q: 'A tax refund means:', o: ['The government gave you a bonus', 'You owe a penalty', 'You earned extra interest', 'You had more withheld than you owed'], a: 3, x: 'A refund usually means too much was withheld during the year, so your own overpaid money comes back. Refundable credits can also add to a refund.' },
    { q: 'Freelance income is often reported on which form?', o: ['W-2', '1099', 'W-4', '1098'], a: 1, x: 'Non-wage income like contract work is often reported on a 1099.' },
    { q: 'Property taxes most often pay for:', o: ['Social Security', 'National defense only', 'Credit card interest', 'Local services like schools and fire departments'], a: 3, x: 'Property taxes usually fund local government services.' },
    { q: 'Which is the best reason to adjust your W-4?', o: ['To better match withholding with what you will actually owe', 'To avoid filing a return', 'To raise your gross pay', 'To change your credit score'], a: 0, x: 'Updating the W-4 after life changes helps avoid big bills or big refunds.' }
  ]
};
