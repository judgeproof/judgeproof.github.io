/* Housing pack: homeowners insurance, mortgages and lending, with older clients.
   Added after district feedback that tests and role-plays leaned on these topics.
   Everything is appended, so existing question numbers (used by Mistake review) stay the same.
   All content is original. Rates and limits change; the site tells students to check current figures. */
(function () {
  /* ---------- Quiz questions ---------- */
  var Q = {
    insurance: [
      { q: 'A standard homeowners policy usually does NOT cover damage from:', o: ['A kitchen fire', 'A burst pipe', 'A windstorm', 'A flood from a rising river'], a: 3, x: 'Flood is excluded from standard homeowners policies. It needs separate flood insurance, often through the National Flood Insurance Program.' },
      { q: 'Which part of a homeowners policy pays if a guest slips on your icy steps and sues you?', o: ['Personal liability coverage', 'Dwelling coverage', 'Personal property coverage', 'Loss of use coverage'], a: 0, x: 'Liability coverage pays for injuries or damage you are legally responsible for, including legal defense.' },
      { q: 'A fire makes your home unlivable for two months. Which coverage helps pay for a hotel and meals?', o: ['Medical payments', 'Loss of use (additional living expenses)', 'Other structures', 'Umbrella coverage'], a: 1, x: 'Loss of use, also called additional living expenses, covers the extra cost of living somewhere else while the home is repaired.' },
      { q: 'A 6-year-old TV that cost $1,000 is stolen. With actual cash value coverage, you are paid:', o: ['$1,000', 'Its value after depreciation, minus your deductible', 'The cost of a brand-new TV', 'Nothing, electronics are excluded'], a: 1, x: 'Actual cash value is replacement cost minus depreciation. Replacement cost coverage would pay what a similar new TV costs.' },
      { q: 'Replacement cost coverage is usually worth the higher premium because it:', o: ['Removes the deductible', 'Covers floods', 'Lowers your mortgage rate', 'Pays to replace items with new ones of similar quality instead of their worn-out value'], a: 3, x: 'Older belongings lose value fast, so actual cash value can leave a big gap. Replacement cost closes it.' },
      { q: 'Why does a mortgage lender require homeowners insurance?', o: ['The home is the collateral for the loan, so the lender wants it protected', 'It is a federal tax', 'It lowers the interest rate to zero', 'It replaces a down payment'], a: 0, x: 'If the house burns down, the lender wants the loan to still be repaid from the insurance money.' },
      { q: 'Your homeowners deductible is $2,000 and a storm causes $9,500 in covered damage. The insurer pays:', o: ['$9,500', '$11,500', '$7,500', '$2,000'], a: 2, x: '$9,500 - $2,000 deductible = $7,500 paid by the insurer.' },
      { q: 'Title insurance protects a buyer and lender against:', o: ['Someone else having a legal claim to the property, like an old lien or forged deed', 'Termites', 'Rising property taxes', 'Job loss'], a: 0, x: 'Title insurance covers problems with ownership records that were missed before closing. It is usually paid once, at closing.' },
      { q: 'An umbrella policy is mainly used to:', o: ['Cover weather damage', 'Replace health insurance', 'Add extra liability protection above your home and auto limits', 'Pay your mortgage if you die'], a: 2, x: 'Umbrella coverage kicks in after your home or auto liability limit runs out, often adding $1 million or more.' },
      { q: 'Which action will usually LOWER a homeowners insurance premium?', o: ['Choosing a lower deductible', 'Filing several small claims', 'Adding a trampoline', 'Installing smoke detectors, deadbolts or a monitored alarm'], a: 3, x: 'Safety features reduce risk, so insurers give discounts. Small claims and risky features can raise premiums.' },
      { q: 'Bundling your home and auto policies with one company usually:', o: ['Is illegal', 'Earns a multi-policy discount', 'Doubles your deductibles', 'Removes liability coverage'], a: 1, x: 'Many insurers discount each policy when you buy both from them. Still compare total cost with other quotes.' },
      { q: 'A home inventory (photos or video of your belongings) helps most when:', o: ['Applying for a mortgage', 'Paying property taxes', 'Choosing a deductible', 'Filing a claim after a fire or theft'], a: 3, x: 'Proof of what you owned makes claims faster and more accurate. Keep a copy stored outside the home.' },
      { q: 'Condo owners usually buy an HO-6 policy because:', o: ['The association policy covers the building, but not the inside of their unit or belongings', 'Condos are always flood-proof', 'It covers the whole building', 'It is required by the IRS'], a: 0, x: 'The association insures common areas and the structure. The owner insures walls-in, belongings and personal liability.' },
      { q: 'A homeowner insures a $400,000 house for only $250,000 to save money. The biggest risk is:', o: ['Higher property taxes', 'Losing the mortgage interest deduction', 'Not enough money to rebuild after a total loss, and smaller payouts on partial claims', 'Nothing, insurers pay full value anyway'], a: 2, x: 'Insure for the full cost to rebuild. Many policies reduce payouts if you insure for less than about 80% of replacement cost.' },
      { q: 'Earthquake damage is usually:', o: ['Fully covered by every homeowners policy', 'Excluded and needs a separate policy or endorsement', 'Covered by title insurance', 'Covered by PMI'], a: 1, x: 'Like flood, earthquake coverage is bought separately in most places.' },
      { q: 'Which person most needs term life insurance?', o: ['A retired couple with no debt and grown kids', 'A 16-year-old with no dependents', 'A 35-year-old with a new mortgage and two young children', 'Someone with no one relying on their income'], a: 2, x: 'Life insurance replaces income for people who depend on you. A young family with a mortgage has the biggest need.' },
      { q: 'The cash value inside a whole life insurance policy is:', o: ['A guaranteed stock market return', 'The death benefit paid to beneficiaries', 'A refund of every premium if you cancel', 'A savings feature that builds over time and can be borrowed against'], a: 3, x: 'Whole life is permanent coverage plus a cash value that grows slowly. Loans against it reduce the death benefit if not repaid. Term life has no cash value.' },
      { q: 'Mortgage protection life insurance pays off the loan if the borrower dies. A common alternative is:', o: ['A regular term life policy large enough to cover the mortgage', 'PMI', 'Title insurance', 'A home warranty'], a: 0, x: 'PMI protects the lender, not your family. A term policy often costs less and pays your family directly.' },
      { q: 'Long-term care insurance is most often considered by people in their:', o: ['Teens', 'Fifties and sixties', 'Twenties', 'First job'], a: 1, x: 'It pays for nursing homes or in-home help, which regular health insurance and Medicare mostly do not cover. Premiums rise with the age you buy it.' },
      { q: 'After a storm damages your roof, the best first steps are:', o: ['Wait a few months to see if it gets worse', 'Prevent further damage, take photos, and contact your insurer quickly', 'Hire the first contractor who knocks and pay cash up front', 'Cancel your policy'], a: 1, x: 'Insurers expect you to limit more damage, document everything and report promptly. Be careful of storm-chasing scams.' }
    ],
    credit: [
      { q: 'PITI, the parts of a typical monthly mortgage payment, stands for:', o: ['Price, Income, Taxes, Interest', 'Payment, Interest, Title, Inspection', 'Principal, Income, Title, Insurance', 'Principal, Interest, Taxes, Insurance'], a: 3, x: 'Lenders often collect property taxes and homeowners insurance with the loan payment and hold them in escrow.' },
      { q: 'An escrow account on a mortgage is used to:', o: ['Collect money monthly to pay property taxes and insurance when they are due', 'Hold the down payment forever', 'Pay the real estate agent', 'Store the deed'], a: 0, x: 'The lender adds a share of yearly taxes and insurance to each payment, then pays those bills for you.' },
      { q: 'With a conventional loan, private mortgage insurance (PMI) is usually required when the down payment is:', o: ['More than 20%', 'Exactly 50%', 'Less than 20%', 'Paid in cash'], a: 2, x: 'PMI protects the lender if you default. It can usually be removed once you reach about 20% equity.' },
      { q: 'PMI protects:', o: ['The lender', 'The borrower', 'The real estate agent', 'The home inspector'], a: 0, x: 'The borrower pays for it, but it covers the lender\'s loss if the borrower stops paying.' },
      { q: 'A $200,000, 30-year fixed mortgage at 6% has a monthly principal and interest payment of about:', o: ['$1,000', '$1,688', '$1,199', '$600'], a: 2, x: 'About $1,199 a month. Over 30 years that is roughly $231,700 in interest on top of the $200,000.' },
      { q: 'Compared with a 30-year mortgage, a 15-year mortgage usually has:', o: ['A lower monthly payment and more total interest', 'No interest at all', 'A required balloon payment', 'A higher monthly payment and much less total interest'], a: 3, x: 'Shorter loans have bigger payments but often lower rates, and you pay interest for half as long.' },
      { q: 'An adjustable-rate mortgage (ARM) is riskiest for a borrower who:', o: ['Plans to sell in 3 years', 'Plans to stay 25 years and has a tight budget', 'Has a large emergency fund', 'Pays cash'], a: 1, x: 'After the starting fixed period, ARM payments can rise. A long stay on a tight budget leaves little room if rates go up.' },
      { q: 'A borrower earns $6,000 a month in gross income. Using the common 28% guideline, the most they should spend on housing is about:', o: ['$2,160', '$1,200', '$3,000', '$1,680'], a: 3, x: '$6,000 x 0.28 = $1,680 for the total housing payment (PITI).' },
      { q: 'Debt-to-income ratio (DTI) compares:', o: ['Monthly debt payments to gross monthly income', 'Savings to spending', 'Home value to loan amount', 'Credit score to age'], a: 0, x: 'Lenders use DTI to judge whether you can handle a new payment. Many prefer total DTI around 36% or lower.' },
      { q: 'A home costs $300,000 and the loan is $270,000. The loan-to-value ratio (LTV) is:', o: ['10%', '110%', '90%', '27%'], a: 2, x: '$270,000 / $300,000 = 0.90, or 90% LTV. The buyer put down 10%.' },
      { q: 'A mortgage pre-approval is stronger than a pre-qualification because the lender:', o: ['Has already closed the loan', 'Has verified your income, assets and credit', 'Guarantees the lowest rate', 'Does not check credit'], a: 1, x: 'Pre-qualification is a quick estimate. Pre-approval uses documents and a credit check, so sellers take it more seriously.' },
      { q: 'One discount point on a $250,000 mortgage costs:', o: ['$250', '$25,000', '$2,500', '$1,000'], a: 2, x: 'One point is 1% of the loan amount. Paying points lowers the interest rate.' },
      { q: 'Under the Equal Credit Opportunity Act, a lender may NOT deny a 64-year-old a mortgage because of:', o: ['Their income', 'Their debt-to-income ratio', 'Their credit history', 'Their age'], a: 3, x: 'Lenders can look at ability to repay, but cannot discriminate based on age, race, religion, sex, national origin or marital status.' },
      { q: 'Refinancing costs $4,800 in closing costs and lowers the payment by $240 a month. The break-even point is:', o: ['20 months', '10 months', '48 months', '5 years'], a: 0, x: '$4,800 / $240 = 20 months. Refinancing makes sense if you will keep the loan longer than that.' },
      { q: 'A reverse mortgage (HECM) is generally available to homeowners who are at least:', o: ['18', '62', '50', '70'], a: 1, x: 'Borrowers 62 or older can turn home equity into cash. The loan grows over time and is usually repaid when the home is sold.' },
      { q: 'Closing costs on a home purchase are often about:', o: ['0.1% of the loan', '2% to 5% of the loan', '20% of the price', 'A flat $100'], a: 1, x: 'They include appraisal, title, lender and recording fees. The lender lists them on the Loan Estimate.' },
      { q: 'Home equity is:', o: ['The loan amount', 'Your monthly payment', 'The property tax rate', 'The home\'s value minus what you still owe on it'], a: 3, x: 'A $350,000 home with a $200,000 balance has $150,000 of equity.' },
      { q: 'If a borrower stops making mortgage payments for months, the lender can:', o: ['Foreclose and take the home to sell it', 'Raise their credit score', 'Forgive the loan automatically', 'Do nothing'], a: 0, x: 'The home is collateral. Borrowers in trouble should call the lender early about forbearance or a modification.' }
    ]
  };
  Object.keys(Q).forEach(function (k) { if (window.PFL_QUIZZES && PFL_QUIZZES[k]) Array.prototype.push.apply(PFL_QUIZZES[k], Q[k]); });

  /* ---------- Role-plays ---------- */
  var S = [
    {
      id: 'downsize-mortgage',
      title: 'Downsizing Before Retirement',
      topic: 'credit',
      level: 'Advanced',
      you: 'A mortgage loan officer at a community bank.',
      judge: 'Linda and Robert Hayes, both 58, applying for a mortgage on a smaller home.',
      situation: 'The Hayes are selling their family home and expect about $180,000 after paying off their old mortgage. They want a $330,000 condo near their grandkids. They earn $9,200 a month combined, plan to retire in about 7 years, and have $640 a month in car payments. A friend told them to "put as little down as possible and take a 30-year loan so the payment is tiny." They also want to know whether their age will hurt their chances.',
      goals: [
        'Explain the main loan choices (15 vs. 30 years, fixed vs. adjustable) and how each fits a 7-year retirement timeline.',
        'Show how the down payment affects the loan amount, PMI and the monthly payment.',
        'Calculate or estimate their debt-to-income ratio and explain what lenders look for.',
        'Explain that lenders cannot deny credit because of age, and recommend a plan that leaves the home paid off or affordable in retirement.'
      ],
      followUps: [
        { q: 'Should we put all $180,000 down?', tip: 'Weigh a smaller loan and no PMI against keeping cash for emergencies and retirement. Putting at least 20% down avoids PMI.' },
        { q: 'Will the bank turn us down because we are almost 60?', tip: 'No. The Equal Credit Opportunity Act bans age discrimination. Lenders look at income, credit, assets and DTI, and may ask about retirement income.' },
        { q: 'Why not just take a 30-year loan for the low payment?', tip: 'It costs far more total interest and would still have about 23 years left when they retire. A 15-year loan or extra payments could finish it sooner.' },
        { q: 'What will our real monthly payment include?', tip: 'PITI: principal, interest, property taxes and insurance, plus condo association dues. Lenders count all of it.' },
        { q: 'What do we need to bring to apply?', tip: 'Pay stubs, W-2s or tax returns, bank and retirement statements, the sale contract on the old home, and ID. Then get pre-approved before making an offer.' }
      ]
    },
    {
      id: 'riverside-homeowners',
      title: 'The House by the River',
      topic: 'insurance',
      level: 'Intermediate',
      you: 'An insurance agent who sells home and auto policies.',
      judge: 'Mr. Daniel Brooks, 46, who just closed on his first house.',
      situation: 'Mr. Brooks bought a $310,000 house a few blocks from a river. His lender requires homeowners insurance before closing. He found one quote for $1,050 a year with actual cash value coverage and a $500 deductible, and another for $1,380 with replacement cost coverage and a $1,500 deductible. He assumes "homeowners covers everything," including floods, and wants the cheapest option.',
      goals: [
        'Explain the main parts of a homeowners policy: dwelling, personal property, liability and loss of use.',
        'Compare actual cash value and replacement cost using an example.',
        'Explain how the deductible and premium trade off, and how to pick a deductible that fits his savings.',
        'Point out that floods are excluded and explain flood insurance and why it matters near a river.'
      ],
      followUps: [
        { q: 'Why would I pay $330 more a year?', tip: 'Replacement cost pays to rebuild and replace with new items. Actual cash value subtracts depreciation, which can leave him thousands short after a loss.' },
        { q: 'Is flood insurance really necessary? I am not in the river.', tip: 'Standard policies exclude flood, and even moderate flooding is expensive. Check the flood zone. Flood policies often have a waiting period, so buy before storm season.' },
        { q: 'How much liability coverage do I need?', tip: 'Enough to protect his assets. Many agents suggest at least $300,000, or an umbrella policy for more.' },
        { q: 'How can I bring the price down?', tip: 'Bundle with auto, raise the deductible to an amount he can cover, add smoke detectors and deadbolts, and compare quotes.' },
        { q: 'What do I do if something happens?', tip: 'Keep a home inventory, prevent further damage, take photos, call the insurer quickly and keep receipts for any temporary living costs.' }
      ]
    },
    {
      id: 'first-time-buyer',
      title: 'Ready to Buy?',
      topic: 'credit',
      level: 'Intermediate',
      you: 'A mortgage loan officer meeting a first-time buyer.',
      judge: 'Denise Carter, 36, a nurse who wants to stop renting.',
      situation: 'Denise earns $5,800 a month before taxes, has a 665 credit score, $26,000 saved, a $380 car payment and $190 in student loan payments. She wants a $260,000 townhouse. She has heard she needs 20% down and thinks she must wait three more years. She also does not know what closing costs are or the difference between pre-qualification and pre-approval.',
      goals: [
        'Explain down payment options, including conventional loans with PMI and FHA loans, and the tradeoffs of each.',
        'Estimate a comfortable housing payment and her debt-to-income ratio.',
        'Explain closing costs and why she should not spend all of her savings on the down payment.',
        'Explain pre-approval and give clear next steps, including how raising her credit score could lower her rate.'
      ],
      followUps: [
        { q: 'Do I really need 20% down?', tip: 'No. Many conventional loans allow less with PMI, and FHA loans allow 3.5% with qualifying credit. Less down means a bigger loan and mortgage insurance.' },
        { q: 'What is PMI and can it ever go away?', tip: 'Insurance that protects the lender when she puts less than 20% down. On conventional loans it can usually be removed at about 20% equity.' },
        { q: 'How much house can I afford?', tip: '28% of $5,800 is about $1,624 for PITI. With $570 in other debts, total DTI stays near 38%. Show the math and leave room for an emergency fund.' },
        { q: 'Would a higher credit score help?', tip: 'Yes. A better score usually means a lower rate and cheaper PMI. Pay on time and lower card balances.' },
        { q: 'What happens after I apply?', tip: 'She gets a Loan Estimate within three business days, then an appraisal and underwriting, and a Closing Disclosure at least three business days before closing.' }
      ]
    },
    {
      id: 'reverse-mortgage',
      title: 'Cash From the House',
      topic: 'credit',
      level: 'Advanced',
      you: 'A housing counselor at a nonprofit financial center.',
      judge: 'Mrs. Evelyn Ward, 71, a retired widow who owns her home.',
      situation: 'Mrs. Ward\'s home is worth about $290,000 and she owes $40,000 on it. Her Social Security and small pension barely cover her bills, and the roof needs $14,000 in repairs. She saw a TV ad promising "tax-free money and no more payments" with a reverse mortgage. Her son worries she will lose the house. She wants to know whether to sign up this week.',
      goals: [
        'Explain how a reverse mortgage works, who qualifies and how it is repaid.',
        'Explain the costs and risks, including fees, a growing balance and the need to keep paying taxes and insurance.',
        'Compare alternatives such as a home equity loan or HELOC, refinancing, downsizing or local repair programs.',
        'Warn about high-pressure sales and recommend involving her son and getting independent counseling before signing.'
      ],
      followUps: [
        { q: 'Is it true I will never make payments again?', tip: 'No monthly loan payments are required, but she must still pay property taxes, homeowners insurance and upkeep, or the loan can come due.' },
        { q: 'Will my son lose the house when I die?', tip: 'The loan is usually repaid when the home is sold. Heirs can keep it by paying off the loan, and they never owe more than the home is worth on federally insured loans.' },
        { q: 'Why does the balance go up?', tip: 'Interest and fees are added to the loan each month instead of being paid, so the equity left shrinks over time.' },
        { q: 'Are there cheaper ways to fix the roof?', tip: 'A home equity loan or HELOC if she can afford payments, local senior repair grants, or using some savings. Compare total cost.' },
        { q: 'The salesman said the deal ends Friday. Should I sign?', tip: 'Pressure is a red flag. Federally insured reverse mortgages require counseling first, and she should compare lenders with her son.' }
      ]
    },
    {
      id: 'storm-claim',
      title: 'After the Storm',
      topic: 'insurance',
      level: 'Intermediate',
      you: 'A claims adjuster at a homeowners insurance company.',
      judge: 'Gary Simmons, 54, whose home was damaged in a storm.',
      situation: 'High winds tore shingles off Gary\'s roof and rain soaked his upstairs bedroom. The same storm made a nearby creek overflow and flooded his basement, ruining a furnace and stored furniture. His policy has replacement cost coverage and a $1,000 deductible, but no flood coverage. A roofer at his door wants $3,000 cash today to start work. Gary expects the insurer to pay for everything.',
      goals: [
        'Explain which damage is likely covered (wind and rain through the roof) and which is not (rising flood water) and why.',
        'Explain how the deductible and replacement cost coverage affect his payout.',
        'Describe the claim steps: preventing more damage, documenting losses, the adjuster inspection and getting estimates.',
        'Warn about storm-chaser scams and explain what to look for in a contractor.'
      ],
      followUps: [
        { q: 'Why won\'t you pay for the basement?', tip: 'Rising water from a creek counts as flood, which standard policies exclude. Wind-driven damage through the roof is a different, covered cause.' },
        { q: 'How much will I actually get?', tip: 'The covered repair cost minus the $1,000 deductible. Replacement cost means new materials, sometimes paid in two parts as work is completed.' },
        { q: 'Should I pay the roofer at my door?', tip: 'No large cash deposits up front. Get several written estimates from licensed, insured local contractors and check reviews.' },
        { q: 'Can I start cleaning up now?', tip: 'Yes, prevent more damage with tarps and drying out, but take photos and keep receipts first. Reasonable emergency repairs are usually covered.' },
        { q: 'Will filing raise my rates?', tip: 'It might, but this is what insurance is for. Save claims for large losses, not small ones close to the deductible.' }
      ]
    },
    {
      id: 'refinance-decision',
      title: 'To Refinance or Not',
      topic: 'credit',
      level: 'Advanced',
      you: 'A mortgage loan officer.',
      judge: 'Mark and Teresa Nguyen, 44 and 42, homeowners with two teenagers.',
      situation: 'The Nguyens owe $280,000 on a 30-year mortgage at 7.25% with 27 years left. A new 30-year loan at 6% would cut principal and interest from about $1,910 to $1,679 a month, with $5,200 in closing costs. They are also thinking about a cash-out refinance to take $40,000 for a kitchen remodel, and they may move in about 5 years when the kids finish school.',
      goals: [
        'Calculate the monthly savings and the break-even point on closing costs.',
        'Explain how restarting a 30-year term can raise total interest even with a lower rate.',
        'Explain cash-out refinancing and the risk of borrowing against the home for a remodel.',
        'Recommend a choice that fits a possible move in 5 years.'
      ],
      followUps: [
        { q: 'How long until this pays off?', tip: 'About $231 saved a month. $5,200 / $231 is about 22 to 23 months, well before a 5-year move.' },
        { q: 'Is a lower rate always a better deal?', tip: 'Not if fees are high or the term restarts. Compare total cost, or choose a shorter term or extra payments.' },
        { q: 'Should we take the $40,000 for the kitchen?', tip: 'It adds to the debt secured by the house and may raise the rate. Compare with saving up or a smaller project, and consider resale value.' },
        { q: 'What are points, and should we pay them?', tip: 'One point costs 1% of the loan to lower the rate. It only pays off if they keep the loan long enough.' },
        { q: 'What if we move in 3 years instead?', tip: 'They would still pass the break-even point, but just barely. Show how the timeline changes the answer.' }
      ]
    },
    {
      id: 'empty-nest-insurance',
      title: 'Insurance for the Next Chapter',
      topic: 'insurance',
      level: 'Advanced',
      you: 'An insurance advisor at a local agency.',
      judge: 'Carol Jensen, 61, who plans to retire in four years.',
      situation: 'Carol\'s house is almost paid off, her kids are grown, and she still pays $95 a month for a whole life policy she bought decades ago. She has never thought about long-term care, has $350,000 in retirement savings, and just bought a lake cabin she rents out sometimes. Her homeowners and auto policies have $100,000 of liability coverage. She wants to "cut insurance costs before retirement."',
      goals: [
        'Review how insurance needs change when debts shrink and children are grown.',
        'Explain long-term care costs and the options for paying them.',
        'Explain why more liability protection, such as an umbrella policy, may matter as her assets grow.',
        'Explain that a rental cabin may need different coverage than a regular home.'
      ],
      followUps: [
        { q: 'Should I just cancel my life insurance?', tip: 'Check whether anyone depends on her income and the policy\'s cash value first. Do not cancel before comparing options.' },
        { q: 'Doesn\'t Medicare pay for nursing homes?', tip: 'Mostly no. Medicare covers only short stays after a hospital visit, so long-term care must be planned with savings or insurance.' },
        { q: 'What is an umbrella policy and do I need one?', tip: 'Extra liability coverage above home and auto, often $1 million for a few hundred dollars a year. It protects her savings from a big lawsuit.' },
        { q: 'Is the cabin covered by my homeowners policy?', tip: 'Often not when it is rented. She may need a landlord or short-term rental policy and enough liability coverage.' },
        { q: 'Where can I safely cut costs?', tip: 'Raise deductibles to match her savings, bundle policies, ask about mature-driver discounts and drop coverage she no longer needs.' }
      ]
    }
  ];
  var O = {
    'downsize-mortgage': 'Hi, thanks for meeting with us. We are selling our house and want to buy a condo closer to the grandkids. A friend said we should put as little down as we can and take a 30-year loan. Also, honestly, will the bank even lend to people our age?',
    'riverside-homeowners': 'Hello. I just bought my first house and the bank says I need insurance before closing. I have two quotes and the cheaper one looks fine to me. Homeowners covers everything anyway, right? Even if the river floods?',
    'first-time-buyer': 'Hi! I am so tired of renting. I found a townhouse I love, but everyone says I need 20% down, so I guess I have to wait three more years. Is that true? And what are closing costs?',
    'reverse-mortgage': 'Good afternoon, dear. I saw an ad on TV about a reverse mortgage. It said tax-free money and no more payments. My roof needs fixing and money is tight. The man said I should sign this week. What do you think?',
    'storm-claim': 'Thanks for coming out. The storm ripped up my roof and my upstairs bedroom got soaked. The basement flooded too when the creek came up. I pay my premiums every month, so I expect you to cover all of it. And there is a roofer here who wants to start today.',
    'refinance-decision': 'Hi. Rates have come down and our neighbor just refinanced. We are thinking about it, and maybe pulling out some cash for the kitchen too. We might move in about five years. Does refinancing make sense for us?',
    'empty-nest-insurance': 'Hello. I am retiring in a few years and I want to cut my insurance costs. My kids are grown and the house is almost paid off. Do I even need all these policies anymore?'
  };
  if (window.PFL_SCENARIOS) Array.prototype.push.apply(PFL_SCENARIOS, S);
  if (window.PFL_JUDGE_OPENERS) Object.keys(O).forEach(function (k) { PFL_JUDGE_OPENERS[k] = O[k]; });

  /* ---------- Flashcards ---------- */
  var F = [
    { id: 'hs1', topic: 'insurance', term: 'Homeowners policy parts', def: 'Dwelling (the house), other structures (fence, shed), personal property (belongings), liability (injuries or damage you cause), medical payments and loss of use (living costs while the home is repaired).' },
    { id: 'hs2', topic: 'insurance', term: 'Actual cash value vs. replacement cost', def: 'Actual cash value pays what an item is worth now, after depreciation. Replacement cost pays what it costs to buy a similar new one. Replacement cost costs more but pays much more after a loss.' },
    { id: 'hs3', topic: 'insurance', term: 'Flood and earthquake exclusions', def: 'Standard homeowners policies do not cover flood or earthquake damage. Those need separate policies, such as flood insurance through the National Flood Insurance Program.' },
    { id: 'hs4', topic: 'insurance', term: 'Loss of use', def: 'Also called additional living expenses. Pays for a hotel, meals and other extra costs if a covered loss makes your home unlivable.' },
    { id: 'hs5', topic: 'insurance', term: 'Umbrella policy', def: 'Extra liability coverage that starts after your home or auto liability limit runs out. Often $1 million of protection for a few hundred dollars a year.' },
    { id: 'hs6', topic: 'insurance', term: 'Title insurance', def: 'A one-time policy bought at closing that protects the buyer and lender if someone else turns out to have a legal claim to the property.' },
    { id: 'hs7', topic: 'insurance', term: 'Long-term care insurance', def: 'Pays for nursing home, assisted living or in-home help. Health insurance and Medicare mostly do not cover this care. Premiums are lower if you buy younger.' },
    { id: 'hs8', topic: 'credit', term: 'PITI', def: 'Principal, interest, taxes and insurance: the four parts of a typical monthly mortgage payment.' },
    { id: 'hs9', topic: 'credit', term: 'Escrow account', def: 'An account the lender uses to collect part of your property taxes and homeowners insurance each month, then pay those bills when due.' },
    { id: 'hs10', topic: 'credit', term: 'PMI', def: 'Private mortgage insurance. Usually required on conventional loans with less than 20% down. You pay it, but it protects the lender. It can usually be removed at about 20% equity.' },
    { id: 'hs11', topic: 'credit', term: 'Fixed vs. adjustable rate', def: 'A fixed-rate mortgage keeps the same rate and principal and interest payment for the whole loan. An adjustable-rate mortgage (ARM) starts with a set rate, then can change with the market.' },
    { id: 'hs12', topic: 'credit', term: 'Pre-qualification vs. pre-approval', def: 'Pre-qualification is a quick estimate based on what you report. Pre-approval means the lender checked your credit and documents, which makes your offer stronger.' },
    { id: 'hs13', topic: 'credit', term: 'Loan-to-value (LTV)', def: 'Loan amount divided by the home\'s value. A $270,000 loan on a $300,000 home is 90% LTV. Lower LTV usually means better terms.' },
    { id: 'hs14', topic: 'credit', term: '28/36 guideline', def: 'A common rule: housing costs (PITI) under about 28% of gross monthly income, and all debt payments under about 36%. Lenders may allow more, but lower is safer.' },
    { id: 'hs15', topic: 'credit', term: 'Discount points', def: 'Fees paid at closing to lower the interest rate. One point equals 1% of the loan amount. Worth it only if you keep the loan past the break-even point.' },
    { id: 'hs16', topic: 'credit', term: 'Refinancing break-even', def: 'Closing costs divided by monthly savings. $4,800 in costs and $240 saved a month breaks even in 20 months.' },
    { id: 'hs17', topic: 'credit', term: 'Reverse mortgage', def: 'Lets homeowners 62 or older borrow against home equity with no monthly loan payments. The balance grows and is usually repaid when the home is sold. Taxes, insurance and upkeep still must be paid.' },
    { id: 'hs18', topic: 'credit', term: 'Equal Credit Opportunity Act', def: 'A federal law that bans lenders from discriminating based on age, race, color, religion, national origin, sex, marital status or receiving public assistance.' }
  ];
  if (window.PFL_FLASHCARDS) Array.prototype.push.apply(PFL_FLASHCARDS, F);

  /* ---------- Glossary ---------- */
  var G = [
    ['Actual cash value', 'What a damaged or stolen item was worth at the time, after depreciation.'],
    ['Adjustable-rate mortgage (ARM)', 'A home loan whose rate is fixed for a starting period and then can change.'],
    ['Appraisal', 'A professional estimate of a home\'s value, ordered by the lender before approving a loan.'],
    ['Closing costs', 'Fees paid to finish a home purchase or refinance, often 2% to 5% of the loan.'],
    ['Closing Disclosure', 'The final loan terms and costs, given at least three business days before closing.'],
    ['Down payment', 'The part of a home\'s price paid up front in cash instead of borrowed.'],
    ['Earnest money', 'A deposit a buyer makes with an offer to show they are serious; it is applied at closing.'],
    ['Escrow', 'Money held by a third party, such as a lender collecting taxes and insurance with each payment.'],
    ['FHA loan', 'A government-insured mortgage that allows a smaller down payment and lower credit scores, with mortgage insurance.'],
    ['Foreclosure', 'When a lender takes and sells a home because the borrower stopped paying the mortgage.'],
    ['HELOC', 'Home equity line of credit: a revolving credit line that uses your home as collateral.'],
    ['Home equity', 'The home\'s value minus what is still owed on it.'],
    ['Homeowners insurance', 'A policy that covers the home, belongings, liability and living costs after covered losses.'],
    ['Loan Estimate', 'A standard form showing a mortgage\'s rate, payment and costs, sent within three business days of applying.'],
    ['Loan-to-value ratio', 'The loan amount divided by the home\'s value.'],
    ['Mortgage', 'A loan used to buy real estate, with the property as collateral.'],
    ['PITI', 'Principal, interest, taxes and insurance, the parts of a monthly mortgage payment.'],
    ['Pre-approval', 'A lender\'s conditional offer after checking your credit, income and assets.'],
    ['Private mortgage insurance (PMI)', 'Insurance that protects the lender when a conventional loan has less than 20% down.'],
    ['Refinance', 'Replacing your current loan with a new one, usually to get a lower rate or different term.'],
    ['Replacement cost', 'Coverage that pays to replace damaged items with new ones of similar kind and quality.'],
    ['Reverse mortgage', 'A loan for homeowners 62 or older that turns home equity into cash with no monthly loan payments.'],
    ['Title insurance', 'Protects against legal claims to a property\'s ownership that were missed before closing.'],
    ['Umbrella policy', 'Extra liability insurance that pays after home or auto liability limits are used up.'],
    ['Underwriting', 'The lender\'s review of your finances and the property before approving a loan.']
  ];
  if (window.PFL_GLOSSARY) {
    var have = {};
    PFL_GLOSSARY.forEach(function (g) { have[g[0].toLowerCase()] = 1; });
    G.forEach(function (g) { if (!have[g[0].toLowerCase()]) PFL_GLOSSARY.push(g); });
  }
})();
