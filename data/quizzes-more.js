/* Extra quiz questions, added to the end of each topic so existing question numbers
   (used by Mistake review) stay the same. Same format as quizzes.js. All original. */
(function () {
  var MORE = {
    income: [
      { q: 'Gina\'s salary is $41,600 a year, paid every two weeks (26 paychecks). What is her gross pay per paycheck?', o: ['$3,467', '$800', '$1,600', '$1,733'], a: 2, x: '$41,600 / 26 = $1,600 before deductions.' },
      { q: 'On a pay stub, "YTD" means:', o: ['Your take-home pay this period', 'Your total so far this calendar year', 'Taxes you will owe next year', 'Your yearly salary goal'], a: 1, x: 'Year-to-date columns add up everything since January 1.' },
      { q: 'Which is an example of a non-wage employee benefit?', o: ['Overtime pay', 'A bonus check', 'Employer-paid health insurance', 'A raise'], a: 2, x: 'Benefits are value beyond your paycheck, like health insurance or retirement matching.' },
      { q: 'A worker earns $18/hour for 40 hours plus 5 overtime hours at time-and-a-half. What is the weekly gross pay?', o: ['$810', '$900', '$765', '$855'], a: 3, x: '40 x $18 = $720. Overtime is $27/hour x 5 = $135. Total $855.' },
      { q: 'Entrepreneurs differ from employees mainly because they:', o: ['Take on business risk in exchange for possible profit', 'Get a guaranteed paycheck', 'Never pay taxes', 'Always receive employer benefits'], a: 0, x: 'Business owners risk their own money and time, and keep the profit if it works.' }
    ],
    budgeting: [
      { q: 'Which is a fixed expense?', o: ['Groceries', 'Monthly rent', 'Gas', 'Eating out'], a: 1, x: 'Rent stays the same each month. The others change with how much you use.' },
      { q: 'Take-home pay is $2,000 and needs cost $1,200. What percent of income goes to needs?', o: ['50%', '60%', '40%', '120%'], a: 1, x: '$1,200 / $2,000 = 0.60, or 60%.' },
      { q: 'Comparison shopping means:', o: ['Buying the first brand you see', 'Only shopping on sale days', 'Using a credit card to earn points', 'Checking price, quality and reviews across sellers before buying'], a: 3, x: 'Comparing options helps you get the best value, not just the lowest sticker price.' },
      { q: 'A "buy now, pay later" plan is risky mainly because:', o: ['It can make spending feel painless and lead to missed payments and fees', 'It always has a 50% APR', 'It is illegal for teens', 'It lowers your income'], a: 0, x: 'Splitting payments makes purchases feel smaller, and late fees or stacked plans add up.' },
      { q: 'Kai spends $6 a day on coffee, 5 days a week. About how much is that in a year (52 weeks)?', o: ['$312', '$780', '$1,560', '$2,190'], a: 2, x: '$6 x 5 = $30 a week. $30 x 52 = $1,560.' }
    ],
    saving: [
      { q: 'What is the simple interest on $800 at 3% for 4 years?', o: ['$96', '$24', '$32', '$824'], a: 0, x: 'I = P x r x t = $800 x 0.03 x 4 = $96.' },
      { q: 'What is the main tradeoff of a CD compared with a regular savings account?', o: ['CDs pay no interest', 'CDs are not insured', 'CDs usually pay more but lock your money for a set time', 'CDs can be spent with a debit card'], a: 2, x: 'You earn a higher fixed rate in exchange for leaving the money alone until maturity.' },
      { q: 'Automatic transfers to savings on payday help mostly because they:', o: ['Always earn a higher rate', 'Are required by banks', 'Lower your taxes', 'Make saving happen first, without deciding each time'], a: 3, x: 'Automating "pay yourself first" removes the temptation to spend it.' },
      { q: 'A high-yield savings account at an online bank is usually:', o: ['Uninsured', 'Paying a higher rate than many traditional savings accounts', 'Locked for 5 years', 'The same as a stock fund'], a: 1, x: 'Online banks often pay more interest. Check that the bank is insured.' },
      { q: 'You want $1,200 for a trip in 8 months. How much should you save each month?', o: ['$100', '$120', '$200', '$150'], a: 3, x: '$1,200 / 8 = $150 a month.' }
    ],
    investing: [
      { q: 'A dividend is:', o: ['A share of company profits paid to shareholders', 'A loan fee', 'A tax on stocks', 'The price of one share'], a: 0, x: 'Some companies pay part of their profits to the people who own their stock.' },
      { q: 'Generally, investments with higher potential returns also have:', o: ['No risk', 'Guaranteed returns', 'Higher risk', 'Lower fees'], a: 2, x: 'This is the risk-return tradeoff: bigger possible gains come with bigger possible losses.' },
      { q: 'Dollar-cost averaging means:', o: ['Buying only when prices drop', 'Investing a fixed amount on a regular schedule', 'Selling everything at once', 'Converting dollars to foreign currency'], a: 1, x: 'Investing the same amount regularly buys more shares when prices are low and fewer when high.' },
      { q: 'A 401(k) is:', o: ['A savings account at any bank', 'A type of credit card', 'An employer-sponsored retirement plan', 'A government bond'], a: 2, x: 'It\'s a workplace retirement account, often with an employer match.' },
      { q: 'You buy a stock for $40 and sell it for $52. What is your capital gain per share?', o: ['$52', '$92', '$8', '$12'], a: 3, x: '$52 - $40 = $12 profit per share.' }
    ],
    credit: [
      { q: 'Paying only the minimum on a $1,000 card balance at 22% APR usually means:', o: ['You pay much more in interest and take years to pay it off', 'The debt is paid off in a few months', 'No interest is charged', 'Your credit score jumps'], a: 0, x: 'Minimum payments mostly cover interest, so the balance shrinks slowly.' },
      { q: 'Which is NOT one of the main credit score factors?', o: ['Payment history', 'Your income', 'Amounts owed', 'Length of credit history'], a: 1, x: 'Income is not part of a credit score, though lenders may ask about it separately.' },
      { q: 'A cosigner on a loan:', o: ['Only gives a reference', 'Is responsible for the debt if the borrower does not pay', 'Gets the loan money', 'Is never affected by the loan'], a: 1, x: 'Cosigning makes you legally on the hook, and missed payments hurt your credit too.' },
      { q: 'Compared with private student loans, federal student loans usually:', o: ['Require perfect credit', 'Never charge interest', 'Cannot be used for tuition', 'Have more flexible repayment options'], a: 3, x: 'Federal loans offer options like income-driven repayment that private loans often lack.' },
      { q: 'Most negative information, like late payments, stays on a credit report for about:', o: ['7 years', '30 days', '1 year', 'Forever'], a: 0, x: 'Most negative items, like late payments and collections, stay for about seven years. Some bankruptcies can stay up to ten.' }
    ],
    insurance: [
      { q: 'A copay is:', o: ['Your monthly premium', 'The total coverage limit', 'A fixed amount you pay for a covered service, like $25 for a doctor visit', 'A tax refund'], a: 2, x: 'A copay is a set fee per visit or prescription.' },
      { q: 'Which insurance replaces part of your income if illness or injury keeps you from working?', o: ['Disability', 'Liability', 'Renters', 'Collision'], a: 0, x: 'Disability insurance protects your paycheck, often your biggest asset.' },
      { q: 'Collision coverage on auto insurance pays for:', o: ['The other driver\'s medical bills', 'Theft only', 'Damage to your own car from a crash', 'Your rent'], a: 2, x: 'Collision repairs your car. Liability pays for damage you cause to others.' },
      { q: 'Which usually RAISES a teen\'s car insurance premium?', o: ['A good-student discount', 'A clean driving record', 'Taking a driver\'s ed course', 'A speeding ticket'], a: 3, x: 'Tickets and accidents signal higher risk, so premiums rise.' },
      { q: 'You see accounts you didn\'t open on your credit report. The best first step is:', o: ['Ignore it', 'Contact the companies and place a fraud alert or credit freeze', 'Close your bank account', 'Post about it online'], a: 1, x: 'Act fast: report the accounts and freeze or flag your credit to stop new ones.' }
    ],
    taxes: [
      { q: 'Taxable income is generally your income minus:', o: ['Sales tax', 'Net pay', 'Your refund', 'Deductions'], a: 3, x: 'Deductions lower the amount of income that gets taxed.' },
      { q: 'The standard deduction is:', o: ['A fixed amount most filers can subtract from income instead of itemizing', 'A tax added to purchases', 'A penalty for filing late', 'Money taken out for Social Security'], a: 0, x: 'Most people take the standard deduction rather than listing each deduction.' },
      { q: 'The federal income tax return is usually due around:', o: ['January 1', 'July 4', 'April 15', 'December 31'], a: 2, x: 'The usual deadline is mid-April. Check the exact date each year.' },
      { q: 'Sales tax is a tax on:', o: ['Income', 'Purchases', 'Property', 'Inheritance'], a: 1, x: 'Sales tax is added when you buy goods and some services.' },
      { q: 'Even if you earn too little to owe income tax, filing a return can help because:', o: ['It raises your income', 'It is required to open a bank account', 'You may get back income tax that was withheld', 'It lowers your FICA'], a: 2, x: 'Filing is how you get a refund of withheld income tax.' }
    ]
  };
  Object.keys(MORE).forEach(function (k) { if (PFL_QUIZZES[k]) Array.prototype.push.apply(PFL_QUIZZES[k], MORE[k]); });
})();
