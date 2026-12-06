/* Extra content for the hosp group, added with PFL_PLUS (see plus-helper.js). All content is original.
   Cluster-wide content goes to pht (and every event built on it); event-specific content follows. */
PFL_PLUS('pht', {
  topics: {
    ht_law: {
      name: 'Business Law & Risk Management',
      look: 'credit',
      guide: {
        icon: '⚖️',
        intro: 'The laws that shape hotels, restaurants and travel businesses, and how managers spot and reduce risk before it turns into a loss.',
        sections: [
          ['Contracts in hospitality', '<p>A valid contract needs an <strong>offer</strong>, <strong>acceptance</strong>, <strong>consideration</strong> (something of value on each side), parties with legal <strong>capacity</strong>, and a <strong>legal purpose</strong>. Reservations, group room blocks, catering orders and supplier agreements are all contracts.</p><ul><li><strong>Attrition clause:</strong> the client pays if they use fewer rooms or less food and beverage than promised.</li><li><strong>Cancellation clause:</strong> the fees owed if the client cancels by a certain date.</li><li><strong>Force majeure:</strong> excuses both sides when events outside their control, like a hurricane, make the contract impossible.</li></ul>'],
          ['Duty of care and liability', '<p>Hotels and restaurants owe guests <strong>reasonable care</strong>: safe floors, working locks, safe food and trained staff. Failing that duty and causing harm is <strong>negligence</strong>. Many states also have <strong>dram shop laws</strong> that can make a business liable when it serves alcohol to a visibly intoxicated guest who then hurts someone. Innkeeper laws often limit a hotel\'s liability for guest valuables if it offers a safe and posts notice.</p>'],
          ['Employment and guest rights', '<ul><li><strong>Fair Labor Standards Act:</strong> minimum wage, overtime (time and a half after 40 hours a week for most hourly workers) and child labor rules.</li><li><strong>Title VII of the Civil Rights Act:</strong> bans job discrimination based on race, color, religion, sex or national origin.</li><li><strong>Americans with Disabilities Act:</strong> requires accessible rooms, routes and service, and allows service animals.</li><li><strong>OSHA:</strong> workplace safety and health standards.</li><li>Businesses that serve the public may refuse a guest for legitimate reasons, like disorderly behavior or refusal to pay, but never for discriminatory ones.</li></ul>'],
          ['Managing risk', '<p>Risk management means identifying what could go wrong, then choosing a response:</p><ul><li><strong>Avoid:</strong> stop the risky activity (drop cliff diving from the tour).</li><li><strong>Reduce:</strong> lower the chance or size of the loss (wet floor signs, training).</li><li><strong>Transfer:</strong> shift the cost to someone else (insurance, contract clauses).</li><li><strong>Retain:</strong> accept small risks and budget for them.</li></ul><p>Protect guest data too: card data follows the <strong>PCI DSS</strong> standard, and brands are protected by <strong>trademarks</strong> and <strong>trade secrets</strong>.</p>']
        ],
        vocab: [
          ['Consideration', 'Something of value each party gives in a contract.'],
          ['Negligence', 'Failing to use reasonable care, causing harm.'],
          ['Dram shop law', 'A law that can make alcohol sellers liable for harm caused by guests they over-served.'],
          ['Attrition clause', 'A contract term requiring payment if a group uses less than it promised.'],
          ['Force majeure', 'A clause excusing both sides when uncontrollable events prevent performance.'],
          ['Risk transfer', 'Shifting the cost of a possible loss to another party, usually through insurance.']
        ],
        formulas: [['Attrition fee (simple)', '(Rooms promised × allowed % − Rooms used) × Rate', '(50 × 80% − 30) × $150 = 10 × $150 = $1,500']],
        notes: ['In role-plays about accidents or complaints, show care for the guest first, then explain the policy or legal step, then prevention.'],
        cheat: ['Contract = offer + acceptance + consideration + capacity + legal purpose', 'Negligence = no reasonable care + harm', 'Risk: avoid, reduce, transfer, retain', 'Overtime: 1.5× after 40 hours a week', 'Never refuse a guest for a discriminatory reason']
      },
      flashcards: [
        ['Dram shop law', 'Can make a bar or restaurant liable if it serves a visibly intoxicated guest who then injures someone.'],
        ['Attrition clause', 'Group contract term: the client pays if they pick up fewer rooms or spend less than promised.'],
        ['Force majeure', 'Clause that excuses both sides when a disaster or other uncontrollable event makes the contract impossible.'],
        ['Risk transfer', 'Shifting the cost of a loss to someone else, like buying liability insurance.'],
        ['PCI DSS', 'The security standard businesses follow to protect payment card data.']
      ],
      questions: [
        ['In a hotel reservation contract, which element is the consideration?', ['The guest\'s signature alone', 'A promise from one side with nothing in return', 'The date the contract is signed', 'Something of value each side gives, like payment for the room'], 3, 'Consideration is the exchange of value: the guest pays and the hotel provides the room.'],
        ['A hotel ignores a broken stair rail for weeks and a guest falls. The hotel is most likely liable for:', ['Arbitration', 'Consideration', 'Negligence', 'Depreciation'], 2, 'Negligence is failing to use reasonable care when that failure causes harm.'],
        ['A dram shop law can make a bar liable when it:', ['Raises drink prices on weekends', 'Refuses to serve a guest without ID', 'Serves a visibly intoxicated guest who then injures someone', 'Closes earlier than advertised'], 2, 'These laws hold alcohol sellers responsible for harm caused by guests they over-served.'],
        ['A hotel may legally refuse a room to a person who:', ['Practices a different religion', 'Uses a wheelchair', 'Is visiting from another country', 'Is disorderly and threatening staff'], 3, 'Businesses can refuse service for legitimate safety or payment reasons, never discriminatory ones.'],
        ['The Americans with Disabilities Act requires hotels to:', ['Give guests with disabilities free rooms', 'Ban service animals from guest rooms', 'Hire only employees with disabilities', 'Provide accessible rooms, routes and services for guests with disabilities'], 3, 'The ADA requires equal access, not free service.'],
        ['A hotel posts a notice that it is not responsible for valuables unless they are placed in the front desk safe. This relates to:', ['Dram shop laws', 'Minimum wage laws', 'Trademark law', 'Laws that limit an innkeeper\'s liability for guest property'], 3, 'Many states limit a hotel\'s liability for valuables if it offers a safe and posts notice.'],
        ['Buying liability insurance for a resort is an example of:', ['Avoiding risk', 'Transferring risk', 'Retaining risk', 'Ignoring risk'], 1, 'Insurance shifts the cost of a covered loss to the insurance company.'],
        ['A tour company removes cliff jumping from its trips because of injury claims. This is:', ['Risk transfer', 'Risk retention', 'Risk sharing', 'Risk avoidance'], 3, 'Stopping the risky activity entirely avoids the risk.'],
        ['Wet floor signs and nonslip mats in a hotel lobby are examples of:', ['Risk transfer', 'Risk avoidance', 'Risk retention', 'Risk reduction'], 3, 'They lower the chance of a slip without stopping the activity.'],
        ['The Fair Labor Standards Act mainly sets rules for:', ['Food holding temperatures', 'Hotel star ratings', 'Airline safety', 'Minimum wage, overtime and child labor'], 3, 'The FLSA is the main federal wage and hour law.'],
        ['Under federal law, most hourly employees must receive overtime pay after working:', ['30 hours in a workweek', '8 hours in a month', '50 hours in a workweek', '40 hours in a workweek'], 3, 'Overtime is at least time and a half for hours over 40 in a workweek.'],
        ['Which standard tells hotels and restaurants how to protect guests\' credit card data?', ['OSHA', 'FIFO', 'PCI DSS', 'USALI'], 2, 'The Payment Card Industry Data Security Standard covers card data security.'],
        ['A restaurant\'s name and logo are best protected by a:', ['Patent', 'Copyright on the menu prices', 'Business license', 'Trademark'], 3, 'Trademarks protect brand names, logos and slogans.'],
        ['A restaurant keeps its sauce formula locked away and has cooks sign confidentiality agreements. The formula is protected as a:', ['Patent', 'Trade secret', 'Trademark', 'Public domain recipe'], 1, 'Trade secrets stay protected as long as the business keeps them confidential.'],
        ['OSHA mainly sets standards for:', ['Menu labeling', 'Hotel room rates', 'Workplace safety and health', 'Tourism advertising'], 2, 'OSHA protects employees from workplace hazards.'],
        ['A wedding contract says the family pays if fewer than 80% of the blocked rooms are booked. This is:', ['A force majeure clause', 'An attrition clause', 'A noncompete clause', 'A warranty'], 1, 'Attrition clauses protect the hotel from unused room blocks.'],
        ['A hurricane forces a convention center to close, and the contract excuses both sides. The clause used is:', ['Attrition', 'Force majeure', 'Indemnity', 'Arbitration'], 1, 'Force majeure covers events outside either party\'s control.'],
        ['Refusing to hire a qualified server because of her religion violates:', ['The Fair Labor Standards Act', 'The Sherman Antitrust Act', 'The Truth in Lending Act', 'Title VII of the Civil Rights Act'], 3, 'Title VII bans employment discrimination based on religion and other protected traits.'],
        ['Workers\' compensation insurance pays for:', ['Guests who slip in the lobby', 'Stolen guest luggage', 'Lost reservations', 'Employees injured on the job'], 3, 'Guest injuries are covered by liability insurance instead.'],
        [
          'A guest refuses to leave a room after checkout and the hotel needs it back. The best first step is to:',
          ['Remove the guest\'s belongings and change the lock without notice', 'Triple the charge without telling the guest', 'Post the guest\'s name online', 'Follow the hotel\'s written policy and local law, involving security or police if needed'],
          3,
          'Following policy and the law protects both the guest and the hotel.'
        ],
        ['A guest with a service animal arrives. Under the ADA, the hotel may NOT:', ['Charge a pet fee for the service animal', 'Ask if the animal is required because of a disability', 'Ask what task the animal is trained to do', 'Require that the animal be under control'], 0, 'Service animals are not pets, so pet fees cannot be charged, though staff may ask those two questions.'],
        ['A group contract promises 50 rooms and allows the client to drop to 80% without a fee. The group uses 30 rooms at $150. The attrition fee is:', ['$3,000', '$4,500', '$1,500', '$6,000'], 2, '80% of 50 is 40 rooms. The group is 10 rooms short: 10 × $150 = $1,500.'],
        ['Selling guest email lists to another company without permission mainly raises concerns about:', ['Antitrust law', 'Zoning law', 'Food safety law', 'Guest privacy and data protection'], 3, 'Guests expect their personal information to be protected and used only as agreed.'],
        ['A resort accepts small losses from broken pool chairs and budgets for them instead of insuring them. This is:', ['Risk avoidance', 'Risk transfer', 'Risk retention', 'Risk elimination'], 2, 'Retaining makes sense for small, predictable losses.']
      ]
    },
    ht_econ: {
      name: 'Economics',
      look: 'investing',
      guide: {
        icon: '📈',
        intro: 'How supply, demand, prices and the wider economy drive travel spending and hospitality business decisions.',
        sections: [
          ['Supply and demand', '<p>When demand rises and supply stays the same, prices rise. Hotel rooms are a classic example: a city has a fixed number of rooms in the short run (<strong>inelastic supply</strong>), so a big festival pushes rates up. When demand falls, businesses lower prices or add value to attract guests.</p>'],
          ['Elasticity', '<p>Demand is <strong>elastic</strong> when buyers react strongly to price changes, like leisure travelers who cancel trips when fares rise. It is <strong>inelastic</strong> when buyers react little, like a business traveler who must attend a meeting. Substitutes (a video call instead of a trip) make demand more elastic. <strong>Complements</strong> are bought together, like flights and hotel rooms.</p>'],
          ['The economy and tourism', '<ul><li><strong>Business cycle:</strong> expansion, peak, contraction (recession), trough. Leisure travel drops fast in recessions.</li><li><strong>Inflation:</strong> a general rise in prices that raises food, labor and supply costs.</li><li><strong>Exchange rates:</strong> a weaker dollar makes the U.S. cheaper for foreign visitors.</li><li><strong>GDP:</strong> the total value of goods and services a country produces. Tourism adds to it.</li></ul>'],
          ['Market structures and impact', '<p>Restaurants operate in <strong>monopolistic competition</strong> (many sellers, slightly different products). Airlines are closer to an <strong>oligopoly</strong> (a few large firms). Tourism spending creates a <strong>multiplier effect</strong> as wages and profits are spent again locally, but <strong>leakage</strong> happens when money leaves the area, such as profits sent to outside owners.</p>']
        ],
        vocab: [
          ['Scarcity', 'Unlimited wants but limited resources.'],
          ['Opportunity cost', 'The value of the next best choice given up.'],
          ['Elastic demand', 'Demand that changes a lot when price changes.'],
          ['Multiplier effect', 'Tourism spending that is re-spent in the local economy, creating more income.'],
          ['Leakage', 'Tourism money that leaves the local economy.'],
          ['Factors of production', 'Land, labor, capital and entrepreneurship.']
        ],
        formulas: [['Percent change in price', '(New price − Old price) ÷ Old price × 100', '($180 − $150) ÷ $150 × 100 = 20%']],
        notes: ['When a case mentions an event, a recession or a new competitor, explain what it does to demand, supply or price.'],
        cheat: ['Demand up + same supply = price up', 'Hotel room supply is fixed in the short run', 'Leisure demand is more price elastic than business demand', 'Weak dollar brings more international visitors', 'Multiplier effect vs. leakage']
      },
      flashcards: [
        ['Price elasticity of demand', 'How strongly buyers react to a price change. Leisure travel is usually elastic.'],
        ['Multiplier effect', 'Visitor spending that gets re-spent locally as wages and purchases, creating more income.'],
        ['Leakage', 'Tourism money that leaves the local economy, like profits sent to an out-of-town owner.'],
        ['Oligopoly', 'A market controlled by a few large firms, like major airlines.'],
        ['Exchange rate', 'How much of one currency another currency buys. A weak dollar draws foreign tourists.']
      ],
      questions: [
        ['A music festival doubles demand for hotel rooms in a small city while the number of rooms stays the same. Room rates will most likely:', ['Fall', 'Rise', 'Stay the same by law', 'Drop to zero'], 1, 'Higher demand with fixed supply pushes prices up.'],
        ['A city cannot add hotel rooms quickly. In the short run, hotel room supply is:', ['Perfectly elastic', 'Unlimited', 'Inelastic', 'Set by guests'], 2, 'Building hotels takes years, so supply cannot respond fast to price.'],
        ['Many vacation travelers cancel trips when airfares rise 20%. Their demand is:', ['Price inelastic', 'Fixed', 'Unrelated to price', 'Price elastic'], 3, 'Elastic demand reacts strongly to price changes.'],
        ['A manager uses a slow Tuesday to train staff instead of deep cleaning. The deep cleaning given up is the:', ['Fixed cost', 'Sunk cost', 'Variable cost', 'Opportunity cost'], 3, 'Opportunity cost is the next best alternative given up.'],
        ['In a market economy, hotel and restaurant prices are mainly set by:', ['The government alone', 'Tradition', 'Supply and demand', 'A single company'], 2, 'Buyers and sellers interacting determine prices.'],
        ['During a recession, hospitality businesses usually see:', ['Record demand', 'No change in demand', 'Less leisure travel and dining out', 'Higher prices everywhere'], 2, 'People cut optional spending first when incomes fall.'],
        ['Inflation is:', ['A general fall in prices', 'More hotels opening', 'A rise in employment only', 'A general rise in prices over time'], 3, 'Inflation raises food, labor and supply costs for businesses.'],
        ['When the U.S. dollar is weak compared with other currencies, the U.S. tends to:', ['Lose most international visitors', 'Attract more international visitors', 'Become more expensive for foreign visitors', 'See no change in travel'], 1, 'Foreign visitors get more dollars for their money, so U.S. trips feel cheaper.'],
        ['GDP measures:', ['Total government debt', 'The total value of goods and services a country produces', 'The number of tourists', 'The average hotel rate'], 1, 'Gross domestic product is the broadest measure of economic output.'],
        ['A tourist pays a hotel, the hotel pays a housekeeper, and the housekeeper buys groceries locally. This shows:', ['Diminishing returns', 'Deflation', 'The multiplier effect', 'Opportunity cost'], 2, 'Each round of spending creates more local income.'],
        ['Profits from a beach resort go to a company headquartered in another country. Economists call this:', ['The multiplier effect', 'Inflation', 'Leakage', 'Scarcity'], 2, 'Leakage is tourism money that leaves the local economy.'],
        ['A town has dozens of small restaurants, each with a slightly different menu. This market structure is:', ['Monopoly', 'Oligopoly', 'Monopolistic competition', 'Pure command economy'], 2, 'Many sellers with differentiated products define monopolistic competition.'],
        ['A few large airlines carry most passengers in a country. This market structure is:', ['Pure competition', 'Monopoly', 'Monopolistic competition', 'Oligopoly'], 3, 'An oligopoly has a small number of large firms.'],
        ['The basic economic problem of scarcity means:', ['Everything is free', 'Resources are unlimited', 'Wants are unlimited but resources are limited', 'Prices never change'], 2, 'Scarcity forces choices about how to use resources.'],
        ['Land, labor, capital and entrepreneurship are called:', ['The marketing mix', 'Types of taxes', 'Stages of the business cycle', 'Factors of production'], 3, 'They are the resources used to produce goods and services.'],
        ['Which is a complement to airline tickets?', ['Video conferencing', 'Hotel rooms at the destination', 'Train tickets on the same route', 'Staying home'], 1, 'Complements are bought together. Trains and video calls are substitutes.'],
        ['More companies use video meetings, so business travel drops. Video meetings are a:', ['Complement to business trips', 'Factor of production', 'Substitute for business trips', 'Public good'], 2, 'Substitutes meet the same need, so demand shifts to them.'],
        ['The stage of the business cycle when output grows and unemployment falls is:', ['Contraction', 'Trough', 'Recession', 'Expansion'], 3, 'In expansion, consumer spending and travel usually rise.'],
        ['A large hotel chain pays less per bed and towel than a single small inn because it buys in bulk. This is:', ['Diseconomies of scale', 'Inflation', 'Price fixing', 'Economies of scale'], 3, 'Average costs fall as volume grows.'],
        ['A city raises its hotel occupancy tax from 6% to 8%. The most likely effect is:', ['A lower total price for guests', 'No change in what guests pay', 'A higher total price for guests', 'Less tax collected per room'], 2, 'The tax is added to the room rate, raising the total.'],
        ['A restaurant serves more meals with the same number of labor hours. This is an increase in:', ['Inflation', 'Scarcity', 'Productivity', 'Leakage'], 2, 'Productivity is output per unit of input.'],
        ['A traveler going to Europe checks the exchange rate to find out:', ['The hotel\'s star rating', 'The airline schedule', 'The local sales tax', 'How many euros her dollars will buy'], 3, 'Exchange rates set the price of one currency in another.'],
        ['A hotel raises its rate from $150 to $180. The percent increase is:', ['30%', '16.7%', '83%', '20%'], 3, '($180 − $150) ÷ $150 = 0.20, or 20%.']
      ]
    },
    ht_ei: {
      name: 'Emotional Intelligence & Communication',
      look: 'income',
      guide: {
        icon: '🤝',
        intro: 'Understanding and managing emotions, communicating clearly and working well with guests and teammates: skills the cluster exam tests heavily.',
        sections: [
          ['The parts of emotional intelligence', '<ul><li><strong>Self-awareness:</strong> knowing your emotions and how they affect your work.</li><li><strong>Self-management:</strong> controlling impulses and staying calm under pressure.</li><li><strong>Social awareness:</strong> empathy and respect for others, including other cultures.</li><li><strong>Relationship management:</strong> communicating, resolving conflict, leading and building teams.</li></ul>'],
          ['Communicating with guests and staff', '<p><strong>Active listening</strong> means giving full attention, nodding, and paraphrasing to confirm understanding. <strong>Nonverbal</strong> signals (eye contact, posture, tone) often say more than words. Written messages should be clear, polite and proofread. <strong>Assertive</strong> communication states needs clearly and respectfully, unlike passive (saying nothing) or aggressive (demanding).</p>'],
          ['Conflict and feedback', '<p>Handle conflict privately, listen to both sides and look for a <strong>win-win</strong> solution. Feedback should be <strong>specific, timely and about behavior</strong>, not personality. Admitting mistakes builds trust.</p>'],
          ['Ethics and leadership', '<p>Ethics means doing what is right even when no one is watching: protecting guest privacy, being honest about prices and refusing bribes. Good leaders share a clear vision, recognize good work, ask for input before making changes and stay positive during setbacks.</p>']
        ],
        vocab: [
          ['Self-awareness', 'Recognizing your own emotions and their effect on others.'],
          ['Empathy', 'Understanding and sharing how another person feels.'],
          ['Active listening', 'Full attention plus paraphrasing to confirm understanding.'],
          ['Assertiveness', 'Stating needs clearly and respectfully.'],
          ['Win-win', 'A solution that meets the key needs of both sides.'],
          ['Rapport', 'A friendly connection built on trust.']
        ],
        formulas: [],
        notes: ['In every role-play, the judge is scoring how you communicate: eye contact, calm tone, listening and clear next steps.'],
        cheat: ['EI: self-awareness, self-management, social awareness, relationship management', 'Paraphrase to show you listened', 'Feedback: specific, timely, behavior-based', 'Handle conflict privately and aim for win-win', 'Assertive, not passive or aggressive']
      },
      flashcards: [
        ['Emotional intelligence', 'The ability to recognize and manage your own emotions and understand and influence others\'.'],
        ['Active listening', 'Giving full attention, then paraphrasing what was said to confirm understanding.'],
        ['Assertive communication', 'Stating your needs clearly and respectfully, without being passive or aggressive.'],
        ['Constructive feedback', 'Specific, timely comments about behavior that help someone improve.'],
        ['Rapport', 'A trusting, friendly connection with a guest or coworker.']
      ],
      questions: [
        ['Emotional intelligence is best described as the ability to:', ['Recognize and manage your own emotions and understand others\'', 'Score high on IQ tests', 'Hide all feelings at work', 'Avoid working with people'], 0, 'EI covers both your own emotions and how you relate to others.'],
        ['A front desk agent notices she gets short with guests when the lobby is crowded. Recognizing this pattern shows:', ['Empathy', 'Delegation', 'Self-awareness', 'Networking'], 2, 'Self-awareness means knowing your emotions and how they affect your behavior.'],
        ['A server takes a slow breath before answering a rude guest calmly. This shows:', ['Self-management', 'Self-promotion', 'Avoidance', 'Groupthink'], 0, 'Self-management is controlling your reactions under pressure.'],
        ['Saying "I can see how frustrating a cold room is after a long flight" shows:', ['Defensiveness', 'Sarcasm', 'Indifference', 'Empathy'], 3, 'Naming the guest\'s feelings shows you understand them.'],
        ['Which is part of active listening?', ['Planning your reply while they talk', 'Interrupting to save time', 'Paraphrasing what the guest said to confirm understanding', 'Checking your screen while they speak'], 2, 'Paraphrasing proves you heard and understood.'],
        ['Which is an example of nonverbal communication?', ['An email', 'A printed menu', 'A phone script', 'Facial expressions and posture'], 3, 'Nonverbal messages are sent without words.'],
        ['A banquet manager stays positive and quickly rebooks space when a big event cancels. This shows:', ['Rigidity', 'Resilience and adaptability', 'Perfectionism', 'Avoidance'], 1, 'Bouncing back and adjusting plans are key EI traits.'],
        ['Two servers argue in the kitchen about table sections. The best manager response is to:', ['Ignore it and hope it ends', 'Side with the senior server right away', 'Meet with both privately, listen and work out a fair solution', 'Settle it loudly in front of the team'], 2, 'Private, fair conflict resolution protects relationships and service.'],
        ['A win-win approach to conflict aims for:', ['One side giving up everything', 'Avoiding the issue', 'A solution that meets both sides\' key needs', 'The manager deciding without input'], 2, 'Both parties leave with their most important needs met.'],
        ['Constructive feedback works best when it is:', ['Vague and saved for the annual review', 'Given in public to set an example', 'Specific, timely and focused on behavior', 'About the person\'s personality'], 2, 'Specific, prompt feedback on actions is easiest to act on.'],
        ['A desk clerk is offered $50 to reveal another guest\'s room number. The ethical response is to:', ['Accept if no one is watching', 'Accept and give a fake number', 'Ask a coworker to share it instead', 'Politely refuse and protect the guest\'s privacy'], 3, 'Guest privacy and safety come before personal gain.'],
        ['A business email to a guest should be:', ['Full of slang and emojis', 'Written in all capital letters', 'Clear, polite and proofread before sending', 'Sent without a greeting to save time'], 2, 'Professional writing reflects on the whole business.'],
        ['A hotel team works best when members:', ['Share goals, communicate and trust each other', 'Compete to blame each other', 'Work alone without updates', 'Avoid giving feedback'], 0, 'Shared goals and trust help departments serve guests together.'],
        ['Learning about the customs of guests from different countries is part of:', ['Self-promotion', 'Social awareness', 'Conflict avoidance', 'Time management'], 1, 'Social awareness includes empathy and respect for others.'],
        ['Which helps manage stress during a busy shift?', ['Skipping meals to keep working', 'Prioritizing tasks and taking short planned breaks', 'Taking on every task alone', 'Ignoring the problem'], 1, 'Prioritizing and short breaks keep energy and focus up.'],
        ['Assertive communication means:', ['Demanding your way', 'Staying silent to avoid conflict', 'Agreeing to everything', 'Stating your needs clearly and respectfully'], 3, 'Assertiveness sits between passive and aggressive.'],
        ['A guest speaks limited English. The best approach is to:', ['Speak slowly, use simple words and gestures, and use a translation tool if needed', 'Speak louder', 'Use more slang', 'Ask another guest to handle it'], 0, 'Simple language and tools respect the guest and prevent errors.'],
        ['Building rapport with a new guest starts with:', ['Asking for a review right away', 'A warm greeting, eye contact and genuine interest', 'Reading the hotel policies aloud', 'Rushing to finish quickly'], 1, 'First impressions set the tone for trust.'],
        ['A manager admits a scheduling mistake and fixes it right away. Staff are most likely to:', ['Lose all respect for the manager', 'Trust the manager more', 'Quit immediately', 'Stop following the schedule'], 1, 'Owning mistakes builds credibility.'],
        ['The best way to get a team to accept a new check-in process is to:', ['Announce it with no explanation', 'Threaten discipline for complaints', 'Explain the benefits and ask for their input', 'Make it optional and never explain it'], 2, 'People support changes they understand and help shape.'],
        ['A guest is yelling about a billing error. Which response best shows emotional intelligence?', ['Raise your voice to match the guest', 'Stay calm, let the guest finish, then acknowledge the problem and fix it', 'Tell the guest to calm down first', 'Walk away until the guest is quiet'], 1, 'Staying calm and listening lowers the guest\'s anger.'],
        ['Giving a guest your full attention instead of glancing at your phone mainly shows:', ['Efficiency', 'Authority', 'Indifference', 'Respect'], 3, 'Full attention tells the guest they matter.']
      ]
    },
    ht_fin: {
      name: 'Financial Analysis',
      look: 'budgeting',
      guide: {
        icon: '💵',
        intro: 'Reading financial statements, budgeting, controlling costs and making money decisions in hotels, restaurants and travel businesses.',
        sections: [
          ['Financial statements', '<p>The <strong>income statement</strong> shows revenue, expenses and profit over a period (a month or year). The <strong>balance sheet</strong> shows what the business owns (assets), owes (liabilities) and the owner\'s share (equity) on one date: <strong>Assets = Liabilities + Owner\'s equity</strong>. The <strong>cash flow statement</strong> tracks money coming in and going out.</p>'],
          ['Costs and break-even', '<p><strong>Fixed costs</strong> (rent, insurance, salaried managers) stay the same no matter how busy you are. <strong>Variable costs</strong> (food, hourly labor, guest supplies) rise and fall with volume. The <strong>break-even point</strong> is where revenue equals total costs: fixed costs ÷ (price − variable cost per unit).</p>'],
          ['Budgets and variances', '<p>A budget is a financial plan. Managers compare actual results to budget: spending more than planned is an <strong>unfavorable</strong> variance; earning more or spending less is <strong>favorable</strong>. Forecasts of occupancy or covers help adjust staffing and purchasing early.</p>'],
          ['Other money basics', '<ul><li><strong>Accounts receivable:</strong> money customers owe you (a company billed for a group stay).</li><li><strong>Accounts payable:</strong> money you owe suppliers.</li><li><strong>Depreciation:</strong> spreading the cost of long-lasting assets over their useful life.</li><li><strong>Payroll:</strong> gross pay minus deductions (income tax, Social Security, Medicare) equals net pay.</li><li>Sales tax collected belongs to the government, not the business.</li></ul>']
        ],
        vocab: [
          ['Income statement', 'Revenue, expenses and profit over a period.'],
          ['Balance sheet', 'Assets, liabilities and equity on one date.'],
          ['Fixed cost', 'A cost that does not change with sales volume.'],
          ['Variable cost', 'A cost that rises and falls with volume.'],
          ['Break-even point', 'Sales level where revenue equals total costs.'],
          ['Variance', 'The difference between actual and budgeted amounts.']
        ],
        formulas: [['Break-even units', 'Fixed costs ÷ (Price − Variable cost per unit)', '$12,000 ÷ ($20 − $8) = 1,000 meals'], ['Net profit margin', 'Net profit ÷ Revenue × 100', '$12,000 ÷ $80,000 × 100 = 15%'], ['Return on investment', 'Gain ÷ Cost of investment × 100', '$10,000 ÷ $40,000 × 100 = 25%'], ['Current ratio', 'Current assets ÷ Current liabilities', '$90,000 ÷ $60,000 = 1.5']],
        notes: ['Judges love numbers. Show one quick calculation, then say what it means for the decision.'],
        cheat: ['Assets = Liabilities + Equity', 'Break-even = fixed ÷ (price − variable)', 'Over budget on costs = unfavorable', 'Receivable = owed to you; payable = you owe', 'Sales tax is not revenue']
      },
      flashcards: [
        ['Break-even point', 'Where total revenue equals total costs: fixed costs ÷ (price − variable cost per unit).'],
        ['Unfavorable variance', 'Actual costs higher than budget, or revenue lower than budget.'],
        ['Accounts receivable', 'Money customers owe the business, like a company billed for a group stay.'],
        ['Depreciation', 'Spreading the cost of a long-lasting asset, like an oven, over its useful life.'],
        ['Current ratio', 'Current assets ÷ current liabilities. Shows ability to pay short-term bills.']
      ],
      questions: [
        ['An income statement shows:', ['Assets and liabilities on one date', 'Only cash in the bank', 'Revenue, expenses and profit over a period', 'Employee schedules'], 2, 'It answers "Did we make money this month or year?"'],
        ['A balance sheet shows:', ['Sales for the month', 'Menu item costs', 'Assets, liabilities and owner\'s equity on one date', 'Room rates by season'], 2, 'It is a snapshot of what the business owns and owes.'],
        ['Complete the equation: Assets = Liabilities + ___', ['Revenue', 'Expenses', 'Sales tax', 'Owner\'s equity'], 3, 'This is the basic accounting equation.'],
        ['A restaurant pays $5,000 rent every month no matter how many guests it serves. Rent is a:', ['Variable cost', 'Revenue', 'Fixed cost', 'Current asset'], 2, 'Fixed costs do not change with volume.'],
        ['Food purchases that rise when more guests are served are:', ['Fixed costs', 'Sunk costs', 'Owner\'s equity', 'Variable costs'], 3, 'Variable costs move with sales volume.'],
        ['A café has $12,000 in monthly fixed costs. Each meal sells for $20 and costs $8 to make. How many meals must it sell to break even?', ['1,000', '600', '1,500', '240'], 0, 'Each meal contributes $12. $12,000 ÷ $12 = 1,000 meals.'],
        ['A hotel has $80,000 in revenue and $68,000 in expenses. Its net profit margin is:', ['12%', '85%', '15%', '17.6%'], 2, 'Profit is $12,000. $12,000 ÷ $80,000 = 15%.'],
        ['A budget is:', ['A record of past mistakes', 'A tax form', 'A financial plan for expected revenue and expenses', 'A guest bill'], 2, 'Budgets guide spending and set targets.'],
        ['Labor was budgeted at $20,000 but actual labor was $22,000. The variance is:', ['$2,000 favorable', '$42,000 unfavorable', '$2,000 unfavorable', '$20,000 favorable'], 2, 'Spending more than planned is an unfavorable variance.'],
        ['A busy resort shows a profit but cannot pay suppliers on time. The most likely problem is:', ['Too much cash on hand', 'No expenses', 'Too many prepaid bookings', 'Cash flow: money goes out faster than it comes in'], 3, 'Profit on paper does not guarantee cash is available when bills are due.'],
        ['A company stays at a hotel and will pay its group bill in 30 days. For the hotel, this money is:', ['Accounts payable', 'Accounts receivable', 'Owner\'s equity', 'Depreciation'], 1, 'Receivables are amounts customers owe the business.'],
        ['A restaurant owes its produce supplier $3,200. This is:', ['Accounts receivable', 'Revenue', 'Accounts payable', 'Owner\'s equity'], 2, 'Payables are amounts the business owes.'],
        ['Depreciation spreads the cost of:', ['Daily food purchases', 'Employee tips', 'Sales tax collected', 'Long-lasting assets like ovens and furniture over their useful life'], 3, 'Assets lose value over time, so the cost is spread out.'],
        ['A cook earns $600 gross pay and has $132 in deductions. Net pay is:', ['$732', '$468', '$600', '$132'], 1, 'Net pay = gross pay − deductions.'],
        ['Common payroll deductions include:', ['Room revenue', 'Food cost', 'Federal income tax, Social Security and Medicare', 'Sales tax on meals'], 2, 'These are withheld from employee paychecks.'],
        ['A hotel invests $40,000 in a renovation that brings $10,000 in extra profit the first year. The first-year ROI is:', ['4%', '40%', '400%', '25%'], 3, '$10,000 ÷ $40,000 = 0.25, or 25%.'],
        ['Restaurant sales are $50,000 and cost of goods sold is $16,000. Gross profit is:', ['$66,000', '$16,000', '$34,000', '$50,000'], 2, 'Gross profit = sales − cost of goods sold.'],
        ['Sales tax a restaurant collects from guests is:', ['Owed to the government', 'Extra profit', 'A tip for staff', 'Owner\'s equity'], 0, 'The business holds sales tax temporarily and must pay it to the government.'],
        ['A hotel has $90,000 in current assets and $60,000 in current liabilities. Its current ratio is:', ['0.67', '30,000', '1.5', '150'], 2, '$90,000 ÷ $60,000 = 1.5. Above 1 means it can cover short-term bills.'],
        ['A forecast shows occupancy dropping next quarter. A manager should:', ['Wait until it happens', 'Order extra supplies', 'Hire more staff', 'Adjust the budget, staffing and purchasing plans now'], 3, 'Forecasts let managers control costs before revenue falls.'],
        ['Credit card processing fees on guest payments are:', ['Revenue', 'An asset', 'An operating expense', 'Owner\'s equity'], 2, 'Fees reduce profit, so they are recorded as expenses.'],
        ['Which financial statement would show whether a restaurant made a profit last quarter?', ['Balance sheet', 'Organizational chart', 'Inventory sheet', 'Income statement'], 3, 'The income statement reports profit or loss over a period.']
      ]
    },
    ht_info: {
      name: 'Information Management & Technology',
      look: 'saving',
      guide: {
        icon: '💻',
        intro: 'Collecting, protecting and using information, from POS data and guest profiles to market research and cybersecurity.',
        sections: [
          ['Systems hospitality uses', '<ul><li><strong>PMS (property management system):</strong> reservations, room status and guest folios.</li><li><strong>POS (point of sale):</strong> restaurant orders, payments and item sales.</li><li><strong>CRM (customer relationship management):</strong> guest history and preferences for personalized service and marketing.</li><li><strong>Channel manager:</strong> updates rates and availability on every booking site at once.</li></ul>'],
          ['Research and data', '<p><strong>Primary research</strong> is collected first-hand (surveys, observation, focus groups). <strong>Secondary research</strong> already exists (tourism board reports, industry studies). A good <strong>sample</strong> represents the whole group. Managers track <strong>KPIs</strong> like occupancy, ticket times or guest scores, and use charts to spot trends like seasonality.</p>'],
          ['Protecting information', '<p>Hotels hold card numbers, addresses and travel plans, so they are targets for hackers. Defenses include long unique passwords, <strong>multifactor authentication</strong>, staff training to spot <strong>phishing</strong>, separating guest Wi-Fi from business systems, regular backups, and giving access only to staff who need it.</p>'],
          ['Knowledge management', '<p>Capturing what experienced staff know in written procedures, training guides and shared notes keeps service consistent when people leave or change shifts.</p>']
        ],
        vocab: [
          ['PMS', 'Property management system: the hotel\'s central software.'],
          ['POS', 'Point-of-sale system that records orders and payments.'],
          ['CRM', 'Software that stores guest history and preferences.'],
          ['KPI', 'Key performance indicator: a number that shows progress to a goal.'],
          ['Phishing', 'Fake messages that trick people into sharing passwords or clicking harmful links.'],
          ['Primary research', 'Data you collect yourself.']
        ],
        formulas: [],
        notes: ['If a case involves a decision, suggest what data you would collect and how you would measure success.'],
        cheat: ['PMS = rooms; POS = orders; CRM = guest profiles', 'Primary = you collect it; secondary = already exists', 'KPIs measure progress', 'MFA + training beat phishing', 'Share data only on a need-to-know basis']
      },
      flashcards: [
        ['CRM system', 'Software that stores guest history and preferences so a business can personalize service and offers.'],
        ['Channel manager', 'Hotel software that updates rates and availability on all booking sites at once.'],
        ['Primary vs. secondary research', 'Primary: data you collect yourself. Secondary: data someone else already collected.'],
        ['KPI', 'Key performance indicator, a measurable number that shows progress toward a goal.'],
        ['Multifactor authentication', 'Signing in with a password plus a second proof, like a code, to block hackers.']
      ],
      questions: [
        ['A restaurant\'s point-of-sale (POS) system records:', ['Only employee birthdays', 'Only hotel reservations', 'Local weather', 'Orders, payments and item sales'], 3, 'POS data shows what sells and when.'],
        ['A CRM system helps a hotel:', ['Repair plumbing', 'Track guest history and preferences to personalize service and offers', 'Cook meals', 'Set the local tax rate'], 1, 'Knowing preferences lets staff personalize each stay.'],
        ['A hotel gives every checkout guest a short survey it wrote. This is:', ['Secondary research', 'A census', 'Industry benchmarking data', 'Primary research'], 3, 'Primary research is collected first-hand for your own purpose.'],
        ['A manager reads a state tourism board\'s annual visitor report. This is:', ['Primary research', 'A focus group', 'An observation study', 'Secondary research'], 3, 'Secondary data was already collected by someone else.'],
        ['A key performance indicator (KPI) is:', ['A job title', 'A menu category', 'A measurable number that shows progress toward a goal', 'A loyalty tier name'], 2, 'Examples include RevPAR, ticket time and guest satisfaction score.'],
        ['An email that looks like it is from the hotel\'s bank asks a clerk to "confirm" the hotel\'s login. This is most likely:', ['A firewall update', 'Phishing', 'Search engine optimization', 'A channel manager alert'], 1, 'Phishing messages trick people into giving away passwords.'],
        ['Which password practice is safest for hotel systems?', ['One password for every system', 'Sharing a login with the whole shift', 'Long, unique passwords with multifactor authentication', 'Taping passwords under the keyboard'], 2, 'Unique passwords plus MFA block most account takeovers.'],
        ['A hotel studies three years of bookings to predict demand next summer. This is:', ['Guesswork', 'Overbooking', 'Cross-contamination', 'Forecasting with historical data'], 3, 'Past patterns help predict future demand.'],
        ['Which tool is best for building a labor schedule and calculating total hours?', ['A guest comment card', 'A brochure', 'A key card encoder', 'A spreadsheet'], 3, 'Spreadsheets organize numbers and calculate totals.'],
        ['Writing down a veteran concierge\'s tips and contacts in a shared guide is an example of:', ['Data deletion', 'Risk transfer', 'Knowledge management', 'Price fixing'], 2, 'It keeps valuable know-how when people leave or change shifts.'],
        ['A survey asks, "Rate your check-in from 1 to 5." This is a:', ['Open-ended question', 'Focus group', 'Secondary data source', 'Closed-ended rating question'], 3, 'Fixed answer choices make results easy to compare.'],
        ['A manager makes a pricing decision with competitor rates that are six months old. The main problem is that the data:', ['May no longer reflect current conditions', 'Is always illegal to use', 'Is too detailed', 'Cannot be read'], 0, 'Information must be timely to be useful.'],
        ['Reading online reviews over several months mainly helps a manager:', ['Count inventory', 'Prepare payroll', 'File taxes', 'Spot trends in what guests like and dislike'], 3, 'Repeated comments point to real strengths and problems.'],
        ['Which system updates a hotel\'s rates and availability on all booking sites at once?', ['A channel manager', 'A POS system', 'A time clock', 'A kitchen display system'], 0, 'It prevents selling the same room twice on different sites.'],
        ['Letting only billing staff see guests\' full payment details follows the principle of:', ['Open access', 'Need to know (least access)', 'Full disclosure', 'First in, first out'], 1, 'Limiting access reduces the chance of misuse or leaks.'],
        ['Regular data backups matter because they:', ['Speed up service', 'Replace passwords', 'Let the business recover records after a crash or cyberattack', 'Raise sales directly'], 2, 'Backups protect against losing critical information.'],
        ['A bar chart of occupancy by month mainly helps managers:', ['Cook faster', 'Clean rooms', 'Avoid reports', 'See patterns like seasonality quickly'], 3, 'Visuals make trends easy to spot.'],
        ['A survey sample for a resort\'s guests should be:', ['Only the manager\'s friends', 'As small as possible', 'Representative of all its guests', 'Chosen to prove an opinion'], 2, 'A biased sample gives misleading results.'],
        ['POS data shows a dessert rarely sells. The best use of this information is to:', ['Ignore the data', 'Order more of it', 'Raise every price', 'Review its price, description or menu placement'], 3, 'Data should lead to a decision.'],
        ['Hotels keep guest Wi-Fi separate from their business network mainly to:', ['Make Wi-Fi slower', 'Protect guest and business data from hackers', 'Raise room rates', 'Avoid using passwords'], 1, 'Separation stops an attacker on guest Wi-Fi from reaching business systems.'],
        ['Mobile keys and self-check-in kiosks mainly help hotels:', ['Remove the need for any staff', 'Raise taxes', 'Stop collecting guest data', 'Speed up service and give guests more control'], 3, 'Technology frees staff to focus on personal service.'],
        ['A focus group is:', ['A large published report', 'A count of guests by month', 'A small group discussion led by a moderator to gather opinions', 'A sales quota meeting'], 2, 'Focus groups give in-depth primary data.']
      ]
    },
    ht_pd: {
      name: 'Professional Development & HR',
      look: 'income',
      guide: {
        icon: '🎓',
        intro: 'Building your career and building a strong team: hiring, training, motivating and keeping hospitality employees.',
        sections: [
          ['Getting hired and growing', '<p>A strong <strong>résumé</strong> is brief and shows relevant skills and results. In interviews, answer <strong>behavioral questions</strong> ("Tell me about a time...") with a situation, your action and the result. Hospitality offers clear <strong>career ladders</strong>, and certifications (food safety, hospitality management) show commitment to <strong>lifelong learning</strong>. Mentors and networking open doors.</p>'],
          ['Hiring and training', '<p>Managers write a <strong>job description</strong>, <strong>recruit</strong> applicants, interview (never asking about religion, age, national origin or other protected traits), then run <strong>orientation</strong> and on-the-job training. <strong>Cross-training</strong> lets staff cover other positions.</p>'],
          ['Motivation and retention', '<p>Hospitality turnover is high and expensive. <strong>Intrinsic</strong> motivation (pride, growth) and <strong>extrinsic</strong> motivation (pay, bonuses) both matter. Recognition, fair and predictable schedules, coaching and a path to promotion help keep good people. <strong>Exit interviews</strong> reveal why people leave.</p>'],
          ['Managing yourself and others', '<p>Set <strong>SMART goals</strong> (specific, measurable, achievable, relevant, time-bound), prioritize tasks, and <strong>delegate</strong> work while staying responsible for results. Performance appraisals compare work with clear standards.</p>']
        ],
        vocab: [
          ['Behavioral question', 'An interview question about how you handled a past situation.'],
          ['Orientation', 'A new employee\'s introduction to the company and job.'],
          ['Cross-training', 'Teaching employees more than one job.'],
          ['Turnover rate', 'Employees who leave ÷ average number of employees.'],
          ['Delegation', 'Assigning tasks while keeping responsibility for results.'],
          ['SMART goal', 'Specific, measurable, achievable, relevant and time-bound.']
        ],
        formulas: [['Turnover rate', 'Employees who left ÷ Average number of employees × 100', '30 ÷ 120 × 100 = 25%']],
        notes: ['HR role-plays: show respect for staff, fairness, and a clear plan with training, recognition and a way to measure results.'],
        cheat: ['Behavioral answers: situation, action, result', 'Never ask about protected traits in interviews', 'Turnover = left ÷ average staff', 'SMART goals', 'Delegate the task, keep the responsibility']
      },
      flashcards: [
        ['Employee turnover rate', 'Employees who left ÷ average number of employees. High turnover raises hiring and training costs.'],
        ['Intrinsic motivation', 'Drive that comes from inside, like pride in giving great service.'],
        ['Exit interview', 'A conversation with a departing employee to learn why they are leaving.'],
        ['Career ladder', 'The steps up in a career, like server to shift lead to restaurant manager.'],
        ['Mentor', 'An experienced person who guides someone\'s professional growth.']
      ],
      questions: [
        ['"Tell me about a time you calmed down an angry customer" is a:', ['Illegal interview question', 'Yes-or-no question', 'Behavioral interview question', 'Salary negotiation question'], 2, 'Behavioral questions ask how you handled real past situations.'],
        ['Which question should an interviewer NOT ask a job applicant?', ['"What religion do you practice?"', '"Can you work weekend shifts?"', '"Why do you want this job?"', '"What did you do in your last job?"'], 0, 'Religion is a protected trait and has no place in hiring decisions.'],
        ['New-employee orientation mainly:', ['Ends the probation period', 'Sets annual raises', 'Introduces the company, its policies and the basics of the job', 'Replaces all job training'], 2, 'Orientation helps new hires feel welcome and prepared.'],
        ['Cross-training front desk agents to help with reservations mainly helps the hotel:', ['Make staff less flexible', 'Raise turnover', 'Reduce teamwork', 'Cover positions when someone is out or it gets busy'], 3, 'Flexible staff keep service steady.'],
        ['A restaurant averaged 120 employees and 30 left this year. Its turnover rate is:', ['30%', '4%', '40%', '25%'], 3, '30 ÷ 120 = 0.25, or 25%.'],
        ['A career ladder in hospitality shows:', ['Ladder safety rules', 'The pay for one job only', 'Where guests can find the elevators', 'How employees can move up, like server to shift lead to manager'], 3, 'Clear paths to promotion help keep ambitious staff.'],
        ['A housekeeper feels proud when a guest praises her work. This is:', ['Extrinsic motivation', 'A bonus', 'A pay raise', 'Intrinsic motivation'], 3, 'Intrinsic motivation comes from inner satisfaction.'],
        ['A performance appraisal is:', ['A job posting', 'A pay stub', 'A formal review of an employee\'s work against standards', 'An exit interview'], 2, 'Appraisals guide feedback, training and raises.'],
        ['Professional networking means:', ['Fixing the hotel\'s Wi-Fi', 'Posting personal arguments online', 'Applying only through job websites', 'Building relationships with people in your industry'], 3, 'Contacts can share advice, referrals and job leads.'],
        ['Which is an example of lifelong learning for a restaurant manager?', ['Avoiding new technology', 'Earning a food safety manager certification', 'Refusing optional training', 'Doing the same tasks the same way forever'], 1, 'Ongoing learning keeps skills current.'],
        ['Good time management for a shift supervisor starts with:', ['Prioritizing tasks by importance and urgency', 'Always doing the easiest tasks first', 'Saying yes to every request', 'Skipping planning'], 0, 'Prioritizing makes sure the critical work gets done.'],
        ['A strong hospitality résumé should:', ['List every job since childhood in detail', 'Highlight relevant skills and results clearly and briefly', 'Focus mainly on personal hobbies', 'Use casual language and slang'], 1, 'Hiring managers skim quickly for relevant strengths.'],
        ['A manager assigns inventory counts to a shift lead but checks the results. This is:', ['Micromanagement', 'Abdication', 'Delegation', 'Termination'], 2, 'Delegation passes the task while the manager keeps responsibility.'],
        ['Recruiting means:', ['Firing workers', 'Training current staff', 'Finding and attracting qualified job applicants', 'Running payroll'], 2, 'Recruiting fills the applicant pool before hiring.'],
        ['A job description lists:', ['The employee\'s salary history', 'Guest complaints', 'The hotel\'s budget', 'The duties, skills and requirements of a position'], 3, 'It sets clear expectations for applicants and employees.'],
        ['Hospitality employers especially value soft skills such as:', ['Owning a car', 'Typing speed only', 'Communication, teamwork and a positive attitude', 'Knowledge of one software program'], 2, 'Guest-facing work depends on people skills.'],
        ['An exit interview helps a manager:', ['Hire a replacement instantly', 'Cut wages', 'Learn why employees leave so problems can be fixed', 'Train guests'], 2, 'Patterns in exit interviews reveal turnover causes.'],
        ['Professional appearance at a hotel front desk includes:', ['Wearing earbuds', 'Holding a personal phone', 'A clean uniform, name badge and neat grooming', 'Casual weekend clothes'], 2, 'Appearance is part of the guest\'s first impression.'],
        ['Which is a SMART goal for a server?', ['Do better at selling', 'Be the best server ever', 'Sell more someday', 'Raise my average check by $2 by the end of next month'], 3, 'It is specific, measurable, achievable, relevant and time-bound.'],
        ['A new agent is slow at check-in. Coaching should start with:', ['Writing the agent up immediately', 'Ignoring the problem', 'Moving the agent to another department without explanation', 'Observing, explaining the standard and practicing together'], 3, 'Coaching builds skills before discipline is considered.'],
        ['A mentor is:', ['A new hire you train', 'An experienced person who guides your development', 'A hotel guest', 'A competitor'], 1, 'Mentors share advice and help you grow.'],
        ['Regularly recognizing employees for good work mainly:', ['Increases turnover', 'Lowers service quality', 'Boosts morale and helps keep staff', 'Makes standards unclear'], 2, 'Recognition is a low-cost way to improve retention.']
      ]
    },
    ht_sell: {
      name: 'Selling',
      look: 'credit',
      guide: {
        icon: '🛎️',
        intro: 'Selling rooms, meals, events and travel by understanding needs, presenting benefits and closing honestly.',
        sections: [
          ['The selling process', '<ol><li><strong>Preapproach / prospecting:</strong> research and find likely customers.</li><li><strong>Approach:</strong> greet and build rapport.</li><li><strong>Determine needs:</strong> ask open-ended questions and listen.</li><li><strong>Present:</strong> match features to benefits for this customer.</li><li><strong>Handle objections:</strong> treat them as requests for more information.</li><li><strong>Close:</strong> ask for the sale.</li><li><strong>Follow up:</strong> confirm satisfaction and build loyalty.</li></ol>'],
          ['Features, benefits and motives', '<p>A <strong>feature</strong> is a fact (a suite with a kitchenette). A <strong>benefit</strong> is what it does for the guest (the family saves money by making breakfast). Buying motives can be <strong>rational</strong> (price, location, convenience) or <strong>emotional</strong> (prestige, romance, relaxation).</p>'],
          ['Raising the sale', '<p><strong>Upselling</strong> offers a higher-value version (an ocean-view room). <strong>Suggestion or cross-selling</strong> adds related items (a spa package, dinner reservation or tour). Both should add real value for the guest.</p>'],
          ['Closing and ethics', '<p>Watch for <strong>buying signals</strong> (questions about availability or details). Common closes include the <strong>choice close</strong> ("king or two queens?"), <strong>summary close</strong> (review agreed benefits) and <strong>trial close</strong> ("How does that sound?"). Ethical selling means honest pricing, no hidden fees and no false urgency.</p>']
        ],
        vocab: [['Prospecting', 'Finding potential customers.'], ['Feature', 'A fact about a product or service.'], ['Benefit', 'What a feature does for the customer.'], ['Objection', 'A concern that keeps a customer from buying.'], ['Buying signal', 'A sign the customer is ready to buy.'], ['Upselling', 'Offering a higher-value option.']],
        formulas: [['Upsell revenue', 'Extra charge × Number of upsells', '$30 × 12 upgrades = $360 a night']],
        notes: ['Selling role-plays: ask the judge about their needs first, then tie every feature to a benefit, then actually ask for the sale.'],
        cheat: ['Approach, needs, present, objections, close, follow up', 'Feature = fact; benefit = what it does for you', 'Objection = request for more information', 'Choice close: "this or that?"', 'Never hide fees or fake urgency']
      },
      flashcards: [
        ['Feature vs. benefit', 'Feature: a fact (free airport shuttle). Benefit: what it does for the guest (no taxi cost or stress).'],
        ['Buying signal', 'A clue a customer is ready to buy, like asking if a rate is still available today.'],
        ['Choice close', 'Asking the customer to pick between two options, like a king room or two queens.'],
        ['Rational vs. emotional motives', 'Rational: price, location, convenience. Emotional: prestige, romance, relaxation.'],
        ['Consultative selling', 'Selling by understanding the customer\'s problem and recommending the best solution.']
      ],
      questions: [
        ['After greeting a guest, a salesperson should next:', ['Close the sale', 'Determine the guest\'s needs by asking questions', 'Handle objections', 'Follow up'], 1, 'You must understand needs before presenting options.'],
        ['A feature is a fact about a product. A benefit is:', ['The product\'s price', 'A competitor\'s product', 'The salesperson\'s commission', 'What the feature does for the customer'], 3, 'Customers buy benefits, not just features.'],
        ['"Our suites have a separate living room, so you can relax while the kids sleep" turns a feature into a:', ['Objection', 'Close', 'Benefit', 'Prospect'], 2, 'It explains what the living room does for this guest.'],
        ['Suggesting a couples\' spa package to a guest booking an anniversary weekend is:', ['Bait and switch', 'Suggestion selling', 'Price fixing', 'A cold call'], 1, 'It adds a related product that fits the guest\'s occasion.'],
        ['A guest says, "That room is more than I wanted to spend." This is:', ['A closing signal', 'A benefit', 'A buying motive', 'An objection'], 3, 'Objections are concerns that must be addressed before the sale.'],
        ['The best response to a price objection is to:', ['Tell the guest they are wrong', 'Cut the price in half immediately', 'Restate the value or offer an option that fits the budget', 'End the conversation'], 2, 'Show value first, then offer alternatives.'],
        ['"Would you like the king room or the room with two queens?" is a:', ['Needs question', 'Objection', 'Choice close', 'Prospecting method'], 2, 'Offering two options assumes the guest will buy.'],
        ['A hotel sales manager researches local companies that hold meetings. This is:', ['Closing', 'Prospecting', 'Following up', 'Upselling'], 1, 'Prospecting finds potential customers.'],
        ['Which is a buying signal?', ['"I am just looking."', 'Checking the time and walking toward the door', '"Is breakfast included if I book today?"', '"I will think about it next year."'], 2, 'Questions about details and timing show interest in buying.'],
        ['Calling a guest a week after a banquet to ask how it went mainly helps:', ['Build loyalty and repeat business', 'Increase cancellations', 'Lower prices', 'End the relationship'], 0, 'Follow-up shows care and opens the door to future sales.'],
        ['Which is a rational buying motive?', ['Prestige of a luxury brand', 'Feeling pampered', 'Location close to the convention center', 'Romance'], 2, 'Rational motives are practical and logical.'],
        ['A guest books a penthouse to impress clients. The main buying motive is:', ['Rational (lowest price)', 'Rational (closest parking)', 'Rational (free Wi-Fi)', 'Emotional (prestige)'], 3, 'Wanting to impress others is an emotional motive.'],
        ['Upselling at check-in means:', ['Offering a cheaper room', 'Selling unrelated products', 'Refusing early check-in', 'Offering a higher-value room for an added charge'], 3, 'Upselling raises the value of what the guest already chose.'],
        ['Strong product knowledge mainly helps a salesperson:', ['Talk longer', 'Avoid questions', 'Answer questions confidently and match options to needs', 'Lower prices'], 2, 'Knowledge builds trust and better recommendations.'],
        ['An open-ended question like "What brings you to town?" helps a salesperson:', ['End the talk quickly', 'Get a yes-or-no answer', 'Skip the presentation', 'Uncover the guest\'s needs'], 3, 'Open questions get guests talking about what they want.'],
        ['Consultative selling focuses on:', ['High-pressure tactics', 'Always selling the most expensive option', 'One-time sales only', 'Solving the customer\'s problem and building a relationship'], 3, 'Consultative sellers act as advisers.'],
        ['A catering manager calls a company that has never used the hotel. This is a:', ['Follow-up call', 'Cold call', 'Referral close', 'Upsell'], 1, 'Cold calls reach prospects with no prior contact.'],
        ['Which is an example of ethical selling?', ['Hiding the resort fee until checkout', 'Promising an upgrade you cannot give', 'Telling guests about the resort fee before they book', 'Saying only two rooms are left when many are'], 2, 'Honesty protects trust and the brand.'],
        ['A sales quota is:', ['A tax', 'A discount', 'A sales goal set for a person or team', 'A complaint'], 2, 'Quotas measure sales performance.'],
        ['Suggesting dinner reservations and a city tour to a hotel guest is:', ['Cross-selling', 'Selling the same room twice', 'Upselling the room', 'Lowering the rate'], 0, 'Cross-selling adds related services.'],
        ['"How does that package sound so far?" is a:', ['Final invoice', 'Complaint response', 'Prospecting call', 'Trial close'], 3, 'A trial close checks readiness to buy.'],
        ['A meeting planner hesitates. The salesperson reviews the date, rate and free parking the planner already liked, then asks for the booking. This is a:', ['Choice close', 'Cold call', 'Summary close', 'Objection'], 2, 'Summarizing agreed benefits leads naturally to the close.'],
        ['Front desk agents upsell 12 guests a night to rooms that cost $30 more. The extra revenue per night is:', ['$360', '$42', '$300', '$250'], 0, '12 × $30 = $360.']
      ]
    },
    ht_ops: {
      name: 'Operations & Strategic Management',
      look: 'saving',
      guide: {
        icon: '⚙️',
        intro: 'The daily systems that keep hospitality businesses running, plus quality, safety and long-range planning. Operations is the largest part of the cluster exam.',
        sections: [
          ['Purchasing and inventory', '<p>Purchasing aims for the <strong>right product, quantity, quality and price at the right time</strong>. A <strong>par level</strong> is the amount to keep on hand: order quantity = par − on hand. Check deliveries against the order, and rotate stock (FIFO). Too much inventory ties up cash and spoils; too little causes stockouts.</p>'],
          ['Quality and procedures', '<p><strong>Standard operating procedures (SOPs)</strong> describe tasks step by step so every guest gets the same result. <strong>Total quality management</strong> asks every employee to improve continuously. Inspections, checklists and <strong>benchmarking</strong> (comparing with the best) keep standards high.</p>'],
          ['Safety, security and facilities', '<p>Operations include fire safety, cash handling, chemical safety (<strong>safety data sheets</strong>), crisis plans and <strong>preventive maintenance</strong> on a schedule. Energy and waste programs cut costs and support sustainability.</p>'],
          ['Strategic management', '<p>A <strong>mission statement</strong> states the purpose. <strong>SWOT analysis</strong> looks at internal strengths and weaknesses and external opportunities and threats. Strategic plans set long-range goals; projects, like a renovation, need clear goals, budgets, timelines and tasks.</p>']
        ],
        vocab: [
          ['Par level', 'The amount of an item to keep on hand between deliveries.'],
          ['SOP', 'Standard operating procedure: written steps for a task.'],
          ['TQM', 'Total quality management: everyone improves quality continuously.'],
          ['Preventive maintenance', 'Servicing equipment on a schedule before it breaks.'],
          ['SWOT', 'Strengths, weaknesses, opportunities, threats.'],
          ['Benchmarking', 'Comparing your results with the best performers.']
        ],
        formulas: [['Order quantity', 'Par level − Amount on hand', '500 − 320 = 180 napkins'], ['Inventory turnover', 'Cost of goods used ÷ Average inventory', '$24,000 ÷ $6,000 = 4 times']],
        notes: ['Operations role-plays reward systems thinking: a checklist, a schedule, a standard, a way to measure it.'],
        cheat: ['Order = par − on hand', 'SOPs make service consistent', 'SWOT: S/W internal, O/T external', 'Preventive beats reactive maintenance', 'Mission = purpose; strategy = long-range plan']
      },
      flashcards: [
        ['Par level', 'The amount of an item to keep on hand. Order quantity = par − on hand.'],
        ['Standard operating procedure (SOP)', 'Written step-by-step instructions so a task is done the same way every time.'],
        ['SWOT analysis', 'Strengths and weaknesses (internal) plus opportunities and threats (external).'],
        ['Preventive maintenance', 'Servicing equipment on a schedule before it breaks down.'],
        ['Benchmarking', 'Comparing your processes or results with the best performers to find improvements.']
      ],
      questions: [
        ['The goal of purchasing in a restaurant is to get:', ['The cheapest product no matter the quality', 'As much stock as possible', 'The right product, quantity, quality and price at the right time', 'Everything from one supplier'], 2, 'Good purchasing balances cost, quality and timing.'],
        ['A par level is:', ['A golf score', 'The menu price', 'The amount of an item to keep on hand between deliveries', 'The number of staff on a shift'], 2, 'Par levels guide how much to order.'],
        ['The par for napkins is 500 and there are 320 on hand. How many should be ordered?', ['180', '820', '320', '500'], 0, 'Order quantity = par − on hand = 500 − 320.'],
        ['Low inventory turnover in a kitchen usually means:', ['Items are selling out quickly', 'Stock sits too long and may spoil or tie up cash', 'The restaurant is very busy', 'Food is always fresh'], 1, 'Slow-moving stock wastes money and space.'],
        ['A standard operating procedure (SOP) is:', ['Written step-by-step instructions for doing a task the same way every time', 'A guest complaint form', 'A sales goal', 'A tax return'], 0, 'SOPs keep quality consistent across staff and shifts.'],
        ['Total quality management (TQM) means:', ['Only managers check quality', 'Every employee works to continuously improve quality', 'Quality is checked once a year', 'Standards are lowered to cut costs'], 1, 'TQM makes quality everyone\'s job.'],
        ['Servicing the walk-in cooler every three months before problems appear is:', ['Emergency maintenance', 'Deferred maintenance', 'Corrective maintenance', 'Preventive maintenance'], 3, 'Preventive maintenance avoids costly breakdowns.'],
        ['A hotel switches to LED lighting and key-card power controls in rooms. The main benefit is:', ['Higher water bills', 'More housekeeping work', 'Higher OTA commissions', 'Lower energy costs and better sustainability'], 3, 'Energy savings cut costs and help the environment.'],
        ['Safety data sheets (SDS) tell employees:', ['Today\'s room rates', 'Menu prices', 'Guest preferences', 'How to safely handle and store chemicals'], 3, 'SDS explain hazards and first aid for chemicals.'],
        ['SWOT stands for:', ['Sales, wages, orders and taxes', 'Suppliers, workers, owners and travelers', 'Strengths, weaknesses, opportunities and threats', 'Service, Wi-Fi, occupancy and turnover'], 2, 'SWOT is a basic strategic planning tool.'],
        ['In a SWOT analysis, a new competitor hotel opening across the street is a:', ['Strength', 'Threat', 'Weakness', 'Opportunity'], 1, 'Threats are external factors that could hurt the business.'],
        ['In a SWOT analysis, a hotel\'s outdated guest rooms are a:', ['Strength', 'Opportunity', 'Weakness', 'Threat'], 2, 'Weaknesses are internal problems the business can fix.'],
        ['A mission statement describes:', ['Last year\'s profits', 'The employee dress code', 'Tonight\'s specials', 'The organization\'s purpose and who it serves'], 3, 'It guides decisions across the business.'],
        ['Strategic planning is:', ['Planning tomorrow\'s schedule', 'Long-range planning about where the business wants to go and how to get there', 'Making a daily cleaning list', 'Ordering napkins'], 1, 'Strategy looks years ahead, not just days.'],
        ['Before starting a lobby renovation, a project manager should first:', ['Define the goals, budget, timeline and tasks', 'Start demolition right away', 'Skip the budget', 'Close the hotel without telling guests'], 0, 'Planning prevents delays and cost overruns.'],
        ['Which reduces waste in a hotel kitchen?', ['Ordering extra stock', 'Throwing out all leftovers unchecked', 'Ignoring the waste log', 'Tracking waste and adjusting prep amounts'], 3, 'Measuring waste shows where to cut it.'],
        ['A crisis plan for a power outage should include:', ['Only the marketing manager\'s phone number', 'Closing the hotel permanently', 'Backup power, staff roles and guest communication', 'Waiting to plan until it happens'], 2, 'Clear roles and communication keep guests safe and calm.'],
        ['A produce delivery arrives wilted. The receiving clerk should:', ['Accept it to save time', 'Store it with fresh produce', 'Serve it anyway', 'Refuse it or note the problem and request a credit'], 3, 'Checking deliveries protects quality and cost.'],
        ['Comparing your hotel\'s check-in time with the fastest hotels in your brand is:', ['Overbooking', 'Benchmarking', 'Prospecting', 'Price fixing'], 1, 'Benchmarking finds better practices to adopt.'],
        ['Quality control in housekeeping usually includes:', ['Skipping inspections when busy', 'Room inspections using a checklist', 'Letting guests inspect rooms', 'Inspecting once a year'], 1, 'Inspections catch problems before guests do.'],
        ['Safe cash-handling procedures include:', ['Leaving cash drawers open', 'Letting anyone use any drawer', 'Counting drawers at shift change with two people present', 'Skipping counts on busy nights'], 2, 'Two-person counts and assigned drawers prevent theft and errors.'],
        ['A hotel organizational chart shows:', ['Room rates by night', 'Guest preferences', 'Daily sales totals', 'Who reports to whom and how departments relate'], 3, 'It clarifies responsibility and communication lines.'],
        ['Fire safety in a hotel requires:', ['Locked emergency exits at night', 'Working alarms, clear exits and trained staff', 'Propping fire doors open', 'Storing boxes in stairwells'], 1, 'Blocked or locked exits are dangerous and illegal.'],
        ['A kitchen used $24,000 of food last quarter and kept an average inventory of $6,000. Inventory turnover is:', ['0.25 times', '$18,000', '30 times', '4 times'], 3, '$24,000 ÷ $6,000 = 4.']
      ]
    }
  },
  questions: {
    lodging: [
      ['A 250-room hotel has an ADR of $140 and 72% occupancy. Its RevPAR is:', ['$194.44', '$140.00', '$100.80', '$180.00'], 2, 'RevPAR = ADR × occupancy = $140 × 0.72.'],
      ['A room listed as "vacant and clean" (VC) is:', ['Occupied by a guest', 'Out of order for repairs', 'Waiting to be cleaned', 'Ready to sell to an arriving guest'], 3, 'Clean, empty rooms can be assigned right away.'],
      ['Many late checkouts on a busy day mainly affect:', ['Food cost percentage', 'Housekeeping schedules and early arrivals', 'OTA commission rates', 'Sales tax'], 1, 'Rooms can\'t be cleaned until guests leave.'],
      ['The night audit is usually done:', ['During the lunch rush', 'Once a month', 'Overnight, after most guest activity ends', 'Before the hotel opens for the season'], 2, 'Quiet overnight hours let the auditor close the day\'s records.'],
      ['Hotels ask for a credit card guarantee on reservations mainly to:', ['Avoid sales tax', 'Skip check-in', 'Raise the RevPAR index directly', 'Reduce losses from no-shows'], 3, 'A guarantee lets the hotel charge if the guest doesn\'t arrive.'],
      ['A boutique hotel is best described as:', ['A large airport hotel', 'A campground', 'A small, stylish hotel with a unique personality', 'A roadside motel with outdoor room doors'], 2, 'Boutique hotels stand out with design and character.'],
      ['A guest stays 4 nights in one room. How many room nights is that?', ['1', '2', '8', '4'], 3, 'Each night a room is occupied counts as one room night.'],
      ['A guest registration record mainly captures:', ['Employee schedules', 'Menu items', 'Supplier invoices', 'Guest name, contact details, dates, rate and payment method'], 3, 'Registration confirms the stay details and payment.']
    ],
    food: [
      ['In a cooler, raw poultry should be stored:', ['On the top shelf', 'On the bottom shelf', 'Above ready-to-eat foods', 'Next to salad greens'], 1, 'Storing it lowest keeps its juices from dripping onto other food.'],
      ['Cooked food must cool from 135°F to 70°F within about:', ['2 hours', '6 hours', '12 hours', '24 hours'], 0, 'Food codes require fast cooling through the danger zone: 2 hours to 70°F, then 4 more hours to 41°F.'],
      ['A dish costs $3.60 to make. To reach a 30% food cost, the menu price should be:', ['$10.80', '$4.68', '$13.60', '$12.00'], 3, 'Price = cost ÷ target food cost % = $3.60 ÷ 0.30.'],
      ['Which is one of the major food allergens in the U.S.?', ['Peanuts', 'Rice', 'Lettuce', 'Carrots'], 0, 'Peanuts, tree nuts, milk, eggs, wheat, soy, fish, shellfish and sesame are major allergens.'],
      ['Sanitizing a prep table means:', ['Removing visible dirt only', 'Reducing germs to safe levels after it has been cleaned', 'Rinsing it with cold water', 'Wiping it with a dry towel'], 1, 'Clean first to remove dirt, then sanitize to kill germs.'],
      ['In a restaurant kitchen, ticket time is:', ['The price of an event ticket', 'The length of a server\'s shift', 'How long the kitchen takes to prepare an order', 'How long a reservation is held'], 2, 'Managers track ticket times to keep service fast.'],
      ['A chef trims a 10-pound roast and gets 7 pounds of usable meat. The yield is:', ['30%', '143%', '70%', '7%'], 2, 'Yield = usable weight ÷ starting weight = 7 ÷ 10.'],
      ['A caterer gets a guaranteed guest count three days before an event. This mainly helps the caterer:', ['Set hotel room rates', 'Avoid health inspections', 'Plan food quantities, staffing and billing', 'Choose the band'], 2, 'The guarantee is the minimum the client will pay for.']
    ],
    travel: [
      ['A cruise that stops at several ports mainly sells:', ['Only transportation', 'Only lodging', 'Only attractions', 'Transportation, lodging, food and entertainment in one package'], 3, 'Cruises bundle several parts of the travel industry.'],
      ['A visa is:', ['A type of passport photo', 'A travel credit card', 'Permission from a country to enter for a set purpose and time', 'A hotel confirmation'], 2, 'Some countries require a visa in addition to a passport.'],
      ['Traveling to another country to get dental surgery at a lower cost is:', ['Ecotourism', 'Agritourism', 'Medical tourism', 'Business travel'], 2, 'Medical tourism combines travel with health care.'],
      ['Farm stays and pick-your-own orchards are examples of:', ['Medical tourism', 'MICE travel', 'Agritourism', 'Space tourism'], 2, 'Agritourism brings visitors to working farms.'],
      ['The most visitors a park can handle without damaging it is its:', ['Occupancy rate', 'Load factor', 'Carrying capacity', 'Par level'], 2, 'Going past carrying capacity leads to overtourism.'],
      ['Prices at a destination during its peak season are usually:', ['Lower, to attract crowds', 'Free', 'Higher, because demand is highest', 'The same as off-season by law'], 2, 'High demand lets businesses charge more.'],
      ['A family spends a week visiting attractions in its own city and sleeping at home. This is a:', ['Cruise', 'Business trip', 'Study-abroad program', 'Staycation'], 3, 'Staycations save on transportation and lodging.'],
      ['Heritage tourism attracts visitors interested in:', ['Theme park rides', 'Historic places and the stories of the past', 'Outlet shopping', 'Nightclubs'], 1, 'Battlefields, historic districts and old missions are heritage sites.']
    ],
    service: [
      ['A guest says the breakfast eggs are cold. An empowered server should:', ['Tell the guest to see a manager tomorrow', 'Explain that the kitchen is busy', 'Ignore it since breakfast is free', 'Apologize and bring a fresh plate right away'], 3, 'Fixing it on the spot is the fastest recovery.'],
      ['A service gap happens when:', ['Rooms are cleaned early', 'Staff take scheduled breaks', 'Prices are lowered', 'The service delivered falls short of what guests expected'], 3, 'Closing the gap means meeting or beating expectations.'],
      ['Under-promising and over-delivering means:', ['Promising more than you can deliver', 'Doing the bare minimum', 'Setting realistic expectations, then exceeding them', 'Lowering prices'], 2, 'Guests are delighted when service beats what they were told.'],
      ['A Net Promoter Score survey asks guests:', ['How much they paid', 'How long they stayed', 'How likely they are to recommend the business', 'Their age'], 2, 'It measures loyalty and word of mouth.'],
      ['In a hotel, internal customers are:', ['Guests staying inside the hotel', 'Suppliers', 'Competitors', 'Coworkers and departments that depend on your work'], 3, 'Housekeeping serves the front desk by turning rooms quickly, for example.'],
      ['Personalized service means:', ['Adjusting service to each guest\'s preferences', 'Treating every guest exactly the same', 'Using only scripts', 'Never making small talk'], 0, 'Remembering preferences makes guests feel valued.'],
      ['A five-star review praises a housekeeper by name. The manager should:', ['Share the praise with the housekeeper and thank the guest', 'Keep it private', 'Ignore it', 'Ask the site to remove it'], 0, 'Recognition motivates staff and the reply builds the guest relationship.'],
      ['A guest complains about noise at 2 a.m. The best first step is to:', ['Tell the guest to call back in the morning', 'Suggest earplugs and hang up', 'Apologize, contact the noisy room or send security, and follow up with the guest', 'Charge the guest for a room move'], 2, 'Act quickly, then confirm the problem is solved.']
    ],
    hmkt: [
      ['A hotel sells 100 rooms at $150 through an OTA that charges 15%. Net room revenue is:', ['$15,000', '$2,250', '$12,750', '$14,850'], 2, '$15,000 × 0.85 = $12,750 after the $2,250 commission.'],
      ['The four Ps of the marketing mix are:', ['People, profit, plan and power', 'Price, profit, payroll and place', 'Product, people, process and pay', 'Product, price, place and promotion'], 3, 'The four Ps are the tools marketers control.'],
      ['Market segmentation means:', ['Selling to everyone the same way', 'Raising all prices', 'Splitting the hotel into floors', 'Dividing a market into groups with similar needs'], 3, 'Segments can be targeted with tailored offers.'],
      ['A resort invites travel creators to stay and post about it on social media. This is:', ['Influencer marketing', 'Price fixing', 'Overbooking', 'Cold calling'], 0, 'Creators reach large, trusting audiences.'],
      ['A hotel offers a lower nonrefundable rate. Guests who choose it give up flexibility in exchange for:', ['A guaranteed upgrade', 'A lower price', 'Later checkout', 'Free meals'], 1, 'The hotel gets guaranteed revenue; the guest gets a discount.'],
      ['Brand image is:', ['The logo file', 'The CEO\'s photo', 'How customers see and feel about a brand', 'The hotel\'s address'], 2, 'Every guest experience shapes brand image.'],
      ['Getting a local news story about a hotel\'s charity event is an example of:', ['Public relations', 'Personal selling', 'Paid advertising', 'Revenue management'], 0, 'PR earns positive attention without buying ad space.'],
      ['Offering separate rates for seniors, government workers and corporate clients is:', ['Price fixing', 'The rack rate', 'Overbooking', 'Segment-based pricing'], 3, 'Different segments get rates that match their needs and value.']
    ]
  },
  flashcards: [
    ['Room night', 'One room occupied for one night. A 3-night stay in one room is 3 room nights.', 'lodging'],
    ['Boutique hotel', 'A small, stylish hotel with a unique personality and personal service.', 'lodging'],
    ['Guaranteed reservation', 'A booking held with a card or deposit; the hotel may charge if the guest doesn\'t show.', 'lodging'],
    ['Cooling rule', 'Cooked food must drop from 135°F to 70°F in 2 hours, then to 41°F within 4 more.', 'food'],
    ['Yield percentage', 'Usable weight ÷ starting weight. Shows how much product is left after trimming.', 'food'],
    ['Guaranteed count', 'The number of guests a catering client agrees to pay for, given a few days before the event.', 'food'],
    ['Carrying capacity', 'The most visitors a place can handle without harm to it or its residents.', 'travel'],
    ['Medical tourism', 'Traveling to receive health care, often for lower cost or faster treatment.', 'travel'],
    ['Heritage tourism', 'Travel to experience historic places and the stories of the past.', 'travel'],
    ['Service gap', 'The difference between what guests expected and what they received.', 'service'],
    ['Net Promoter Score', 'A loyalty measure based on how likely guests are to recommend the business.', 'service'],
    ['Internal customer', 'A coworker or department that relies on your work to serve guests.', 'service'],
    ['Marketing mix (4 Ps)', 'Product, price, place and promotion.', 'hmkt'],
    ['Market segmentation', 'Dividing a market into groups with similar needs, like families or business travelers.', 'hmkt'],
    ['Public relations', 'Earning positive attention and protecting reputation without paying for ad space.', 'hmkt']
  ],
  blueprint: {
    ht_ops: 16,
    ht_ei: 10,
    ht_info: 9,
    ht_pd: 9,
    ht_fin: 8,
    ht_econ: 7,
    ht_sell: 6,
    ht_law: 5,
    service: 8,
    hmkt: 8,
    lodging: 5,
    food: 5,
    travel: 4
  }
});

PFL_PLUS('hlm', {
  questions: {
    hlmx: [
      ['A hotel\'s RevPAR is $120 while its competitive set averages $100. Its RevPAR index is:', ['100', '83', '120', '20'], 2, '$120 ÷ $100 × 100 = 120, so it earns more than its fair share.'],
      ['A 150-room hotel has 15 rooms out of order. How many rooms are available to sell?', ['150', '165', '15', '135'], 3, 'Out-of-order rooms are removed from available inventory.'],
      ['The front office "house count" reports:', ['How many employees are on duty', 'How many floors the hotel has', 'How many rooms need repair', 'How many guests are staying in the hotel'], 3, 'House count helps plan breakfast, staffing and safety.'],
      ['Housekeeping labor cost is $9,000 for 1,500 occupied rooms. The labor cost per occupied room is:', ['$16.67', '$0.17', '$60.00', '$6.00'], 3, '$9,000 ÷ 1,500 = $6 per occupied room.'],
      ['Tracking cost per occupied room helps managers:', ['Set rack rates', 'Calculate OTA commissions', 'Count guests in the hotel', 'Compare cleaning costs fairly as occupancy changes'], 3, 'It adjusts cost for how busy the hotel was.'],
      ['Gross operating profit (GOP) in a hotel is:', ['Room revenue only', 'Revenue before any expenses', 'Total revenue minus operating expenses, before fees, rent, interest and taxes', 'Profit after all taxes and loan payments'], 2, 'GOP shows how well the hotel is run day to day.'],
      ['A hotel raised its ADR, but occupancy fell sharply and RevPAR dropped. The best conclusion is:', ['The hotel is beating its competitive set', 'Housekeeping is overstaffed', 'Nothing needs to change', 'Rates may be too high for current demand'], 3, 'RevPAR shows the combined effect of rate and occupancy.'],
      ['Next Tuesday is forecast at 92% occupancy. The rooms division manager should:', ['Cut staff on Tuesday', 'Take rooms out of order for repairs Tuesday', 'Deeply discount Tuesday rates', 'Schedule more housekeepers and front desk staff that day'], 3, 'Labor should match forecast demand.'],
      ['The person who usually leads the housekeeping department is the:', ['Concierge', 'Controller', 'Executive housekeeper', 'Bell captain'], 2, 'The executive housekeeper manages staff, supplies and room standards.'],
      ['The Uniform System of Accounts for the Lodging Industry (USALI) helps hotels:', ['Design staff uniforms', 'Set room rates', 'Train bell staff', 'Report finances in a standard way so results can be compared'], 3, 'Standard reports let owners compare hotels fairly.'],
      ['A guest reports a lost key card. Best practice is to:', ['Give a new card to whoever asks', 'Re-use the old card code', 'Verify the guest\'s identity, issue a new card and cancel the old one', 'Tell the guest to prop the door open'], 2, 'Verifying identity and re-coding protect guest safety.'],
      ['Which is a capital expenditure for a hotel?', ['Buying daily toiletries', 'Paying the electric bill', 'Replacing the carpet in every guest room', 'Running weekly payroll'], 2, 'Capital expenditures buy long-lasting improvements.'],
      ['A property improvement plan (PIP) is usually required by:', ['Guests at check-in', 'The health department', 'A brand when a hotel joins it or must update to standards', 'Travel agents'], 2, 'PIPs list the upgrades needed to meet brand standards.'],
      ['A hotel had 600 room nights from 200 bookings last month. Its average length of stay is:', ['0.33 nights', '3 nights', '400 nights', '12 nights'], 1, '600 ÷ 200 = 3 nights per booking.'],
      ['Turndown service is:', ['Refusing a reservation', 'Lowering the lobby thermostat', 'Rejecting a group contract', 'An evening housekeeping service that prepares the room for sleep'], 3, 'It is a common amenity at full-service hotels.'],
      ['A front desk agent should handle a guest\'s request to add a visitor\'s name to the room by:', ['Adding anyone who asks', 'Giving the visitor a key without checking', 'Following the hotel\'s policy, which usually requires the registered guest\'s approval', 'Refusing all visitors in every case'], 2, 'Policies protect guest safety and privacy.']
    ]
  },
  flashcards: [
    ['Cost per occupied room (CPOR)', 'A department\'s cost ÷ occupied rooms. Lets managers compare costs as occupancy changes.', 'hlmx'],
    ['Gross operating profit (GOP)', 'Hotel revenue minus operating expenses, before fees, rent, interest and taxes.', 'hlmx'],
    ['Property improvement plan (PIP)', 'The list of upgrades a brand requires so a hotel meets its standards.', 'hlmx'],
    ['Average length of stay', 'Total room nights ÷ number of bookings.', 'hlmx'],
    ['Executive housekeeper', 'The manager of the housekeeping department: staff, supplies and room standards.', 'hlmx']
  ],
  scenarios: [
    [
      'hlm-p1',
      'The Festival Week Staffing Plan',
      'Advanced',
      'The director of rooms at a 220-room hotel.',
      'Ms. Okafor, the hotel\'s general manager.',
      'A three-day music festival is coming, and the hotel forecasts 95% occupancy each night. Each room attendant cleans about 15 rooms per shift. Housekeeping has 10 attendants on staff, and two are on leave that week. Last year during the festival, rooms were not ready until 6 p.m. and review scores dropped. Ms. Okafor wants a staffing and service plan within budget.',
      ['Use the forecast to calculate how many attendants are needed each day.', 'Recommend ways to close the staffing gap.', 'Explain how housekeeping and the front desk will coordinate room status.', 'Explain how you will measure success and control labor cost.'],
      [
        ['How many attendants do we actually need?', 'About 209 occupied rooms ÷ 15 = about 14 attendants if every room is cleaned. Optional stayover cleaning can lower that.'],
        ['Where do we find extra help on short notice?', 'Cross-trained staff, temporary agencies, overtime for willing staff and part-time hires.'],
        ['How do we get rooms ready earlier?', 'Prioritize checkout rooms for early arrivals, update room status in the PMS in real time and offer late checkout fees.'],
        ['Won\'t overtime blow the labor budget?', 'Compare overtime and agency cost with the revenue at risk, and limit overtime to peak days.'],
        ['How will I know the plan worked?', 'Track room-ready times, review scores, cost per occupied room and overtime hours.']
      ],
      'Last festival week our rooms weren\'t ready until dinnertime and the reviews were brutal. We\'re forecasting almost a full house again. What is your plan?',
      'hlmx'
    ],
    [
      'hlm-p2',
      'The Phishing Close Call',
      'Intermediate',
      'The front office manager at an upscale hotel.',
      'Mr. Varga, the hotel\'s general manager.',
      'Last night a front desk agent received an email that looked like it came from the hotel\'s booking software company. It asked for the agent\'s login. The agent nearly entered it before a supervisor stopped her. The hotel stores guest names, addresses and payment details. Several agents share one login at the desk. Mr. Varga wants a plan to protect guest information.',
      ['Explain what phishing is and why hotels are targets.', 'Identify the weak spots in current front desk practices.', 'Recommend training, policies and technology to protect guest data.', 'Explain how the hotel should respond if data is ever exposed.'],
      [
        ['Why would anyone target a hotel?', 'Hotels store payment cards, addresses and travel dates that criminals can sell or use.'],
        ['What is wrong with sharing one login?', 'No one can trace who did what, and one leaked password exposes everything. Give each agent a unique login.'],
        ['What training do the agents need?', 'How to spot fake emails, verify requests by phone, and report anything suspicious right away.'],
        ['What technology should we add?', 'Multifactor authentication, separate guest Wi-Fi, automatic updates and limited access by job.'],
        ['What if guest data does get stolen?', 'Follow the response plan: contain it, notify the payment processor, required authorities and affected guests, then fix the cause.']
      ],
      'One of our agents almost handed our system password to a scammer last night. If guest card numbers get stolen, it would be a disaster. What should we do?',
      'ht_info'
    ],
    [
      'hlm-p3',
      'The Corporate Group Rate',
      'Intermediate',
      'A sales manager at a downtown hotel.',
      'Mr. Patel, a meeting planner for a regional company.',
      'Mr. Patel wants 60 rooms for three nights in October, plus a meeting room for 120 people. October is a shoulder month with about 70% occupancy. He is asking for a $129 rate; the hotel\'s usual October rate is $169. He also mentions his company holds four meetings a year.',
      ['Determine Mr. Patel\'s needs for the meeting.', 'Present the hotel\'s features as benefits for his group.', 'Respond to the rate request in a way that protects revenue.', 'Close the sale and explain the contract basics.'],
      [
        ['Why can\'t you just give me $129?', 'Explain value and demand. Offer a middle rate or extras like free meeting room rental or Wi-Fi instead of a deep cut.'],
        ['What do I get for booking here?', 'Location, meeting space, catering and group check-in, each tied to a benefit for his attendees.'],
        ['What if fewer people come?', 'Explain the cutoff date and attrition clause, and offer a reasonable allowance.'],
        ['Is there a deal if we book all four meetings?', 'A multi-meeting agreement can earn a better rate or perks, which builds a long-term relationship.'],
        ['What happens next?', 'Send a written proposal, confirm dates and the deposit, and set the cutoff date.']
      ],
      'I need sixty rooms and a meeting room for a hundred and twenty people in October. Another hotel offered me $129 a night. Can you beat that?',
      'ht_sell'
    ]
  ],
  blueprint: {
    hlmx: 12,
    lodging: 10,
    ht_ops: 14,
    ht_ei: 9,
    ht_info: 8,
    ht_pd: 8,
    ht_fin: 8,
    ht_econ: 6,
    ht_sell: 5,
    ht_law: 4,
    service: 7,
    hmkt: 6,
    food: 2,
    travel: 1
  }
});

PFL_PLUS('qsrm', {
  questions: {
    qsr: [
      ['A drive-thru serves 90 cars in one hour. This number measures:', ['Average check', 'Throughput', 'Food cost', 'Labor cost percentage'], 1, 'Throughput is orders served in a set time.'],
      ['A QSR has $2,400 in sales during an hour when 3 crew members work. Sales per labor hour are:', ['$7,200', '$2,400', '$240', '$800'], 3, '$2,400 ÷ 3 labor hours = $800.'],
      ['A QSR spends $9,800 on labor and has $35,000 in sales. Its labor cost percentage is:', ['36%', '72%', '28%', '3.6%'], 2, '$9,800 ÷ $35,000 = 0.28.'],
      ['A franchisee pays a 5% royalty on $800,000 in yearly sales. The royalty is:', ['$4,000', '$160,000', '$400,000', '$40,000'], 3, '$800,000 × 0.05 = $40,000.'],
      ['Holding times for fries and fried chicken exist to:', ['Increase waste on purpose', 'Slow down service', 'Reduce the crew needed', 'Keep quality high by discarding food held too long'], 3, 'Food past its hold time is thrown out so guests get fresh food.'],
      ['A dual-lane drive-thru mainly helps by:', ['Lowering menu prices', 'Reducing order accuracy', 'Removing the need for crew', 'Taking more orders at once during rushes'], 3, 'Two ordering points raise throughput at peak times.'],
      ['A kitchen display system (KDS) helps crew by:', ['Taking cash payments', 'Printing coupons', 'Showing orders on screens in the sequence they should be made', 'Tracking crew birthdays'], 2, 'KDS screens keep orders organized and timed.'],
      ['A QSR\'s food cost is 31%, above its 28% target. A good first step is to:', ['Raise every price immediately', 'Cut crew hours at lunch', 'Stop tracking waste', 'Check portioning, waste logs and inventory counts'], 3, 'Find the cause before changing prices.'],
      ['Setting up stations so food moves in one direction from prep to pickup improves:', ['Royalty payments', 'Workflow and speed of service', 'Menu engineering', 'Dynamic pricing'], 1, 'Smooth flow cuts steps and wait times.'],
      ['A delivery app charges 25% on a $20 order. The restaurant keeps:', ['$5', '$15', '$25', '$19.75'], 1, '$20 − ($20 × 0.25) = $15.'],
      ['A value menu in quick serve mainly aims to:', ['Raise the average check on every order', 'Reduce guest traffic', 'Bring in price-sensitive guests and build traffic', 'Replace combo meals entirely'], 2, 'Value items draw visits; add-ons can raise the check.'],
      ['A QSR loyalty app mainly helps the restaurant by:', ['Removing the drive-thru', 'Ending all promotions', 'Lowering food quality', 'Encouraging repeat visits and collecting order data'], 3, 'Rewards and data drive return visits and targeted offers.'],
      ['Same-store sales growth compares:', ['Sales at new stores only', 'Competitors\' sales', 'Labor hours by shift', 'Sales at existing locations with the same period last year'], 3, 'It shows growth without counting newly opened stores.'],
      ['A cashier suggests a large drink instead of a medium. This mainly increases:', ['Speed of service', 'Throughput', 'Average check', 'Labor cost'], 2, 'Upsizing raises the value of each order.'],
      ['Opening and closing checklists in a QSR help to:', ['Let crew skip steps', 'Replace food safety training', 'Make sure every task is done the same way each shift', 'Increase overtime'], 2, 'Checklists build consistency and accountability.'],
      ['A QSR is busy at breakfast but slow from 2 to 4 p.m. A smart idea is to:', ['Raise afternoon prices', 'Close at noon every day', 'Schedule the same crew as breakfast', 'Test an afternoon snack or drink promotion'], 3, 'Promotions can build traffic in slow dayparts.']
    ]
  },
  flashcards: [
    ['Sales per labor hour', 'Sales ÷ labor hours worked. Shows how productive the crew is.', 'qsr'],
    ['Holding time', 'The maximum time cooked food can sit before it must be thrown out for quality.', 'qsr'],
    ['Kitchen display system (KDS)', 'Screens that show orders to the crew in the order they should be made.', 'qsr'],
    ['Same-store sales', 'Sales at existing locations compared with the same period last year.', 'qsr']
  ],
  scenarios: [
    [
      'qsrm-p1',
      'When Ingredient Prices Jump',
      'Advanced',
      'A franchise business consultant.',
      'Ms. Reyes, a franchisee who owns four quick serve restaurants.',
      'Beef and egg prices have risen about 18% this year. Ms. Reyes\'s food cost has climbed from 27% to 32% of sales, and her stores do about $1.2 million in sales a year combined. Two nearby competitors recently raised prices. Her guests are price-sensitive, and the value menu brings in a lot of traffic.',
      ['Explain how supply and demand and inflation are affecting costs.', 'Calculate what the food cost increase costs her each year.', 'Recommend a mix of pricing, menu and operations changes.', 'Explain how to protect guest traffic and value perception.'],
      [
        ['How much is this costing me?', '5 points on $1.2 million is about $60,000 a year in lost profit.'],
        ['Why are prices rising so fast?', 'Higher costs for feed, fuel and labor plus strong demand reduce supply and push prices up.'],
        ['Should I raise every price?', 'Raise selectively on items guests are less price-sensitive about, keep a few value anchors, and watch traffic.'],
        ['What can I change besides price?', 'Tighten portioning, cut waste, feature lower-cost menu items and review supplier contracts.'],
        ['How will I know if guests are leaving?', 'Track transactions, average check and same-store sales weekly after any change.']
      ],
      'My beef and egg costs are through the roof and my profits are shrinking. My guests watch every penny. What should I do?',
      'ht_econ'
    ],
    [
      'qsrm-p2',
      'The Revolving Door Crew',
      'Intermediate',
      'The general manager of a quick serve restaurant.',
      'Mr. Lambert, the area director.',
      'Crew turnover at the restaurant hit 120% last year. Each new hire costs about $1,500 to recruit and train. Exit interviews say schedules are posted only two days ahead, training is rushed, and good work is rarely noticed. Mr. Lambert wants a retention plan.',
      ['Explain the true cost of turnover.', 'Identify the main causes using the exit interview data.', 'Recommend scheduling, training and recognition changes.', 'Explain how to track whether retention improves.'],
      [
        ['How much is turnover really costing us?', 'If the store has 30 crew, 120% means about 36 hires a year, around $54,000.'],
        ['Why does the schedule matter so much?', 'Crew with school or second jobs need to plan. Posting two weeks ahead shows respect.'],
        ['What would better training look like?', 'A structured plan with a trainer, station checklists and a check-in after the first two weeks.'],
        ['How do we recognize people without a big budget?', 'Shout-outs at pre-shift meetings, crew of the month, small rewards and promotion paths.'],
        ['How will we know it is working?', 'Track monthly turnover, 90-day retention and exit interview themes.']
      ],
      'We are hiring all the time, and new people quit within a month. It is killing our service and our budget. How do we keep people?',
      'ht_pd'
    ],
    [
      'qsrm-p3',
      'Should We Join the Delivery Apps?',
      'Beginner',
      'The manager of an independent burger restaurant.',
      'Mrs. Novak, the restaurant\'s owner.',
      'Mrs. Novak is thinking about joining third-party delivery apps. The apps charge about 25% commission. Her average check is $14, and her food cost is 30%. Her kitchen gets very busy at dinner, and she worries about quality when food travels.',
      ['Explain how third-party delivery works and what it costs.', 'Calculate what she keeps on an average delivery order.', 'Explain the operations changes needed to handle delivery orders.', 'Make a recommendation with a way to test it.'],
      [
        ['What do I actually keep on a $14 order?', 'The app takes $3.50 and food costs $4.20, leaving $6.30 before labor and packaging.'],
        ['Is it worth it?', 'It can reach new guests and fill slow hours, but prices or menu choices may need adjusting.'],
        ['Will my food arrive soggy?', 'Choose items that travel well, use vented packaging and seal bags for safety.'],
        ['How do we keep dinner from falling apart?', 'Set up a separate pickup shelf, pace orders on the tablet and pause the app when the kitchen is slammed.'],
        ['How do we test it?', 'Try one app for 60 days, then track orders, profit per order and in-store service times.']
      ],
      'Everybody keeps telling me I need to be on the delivery apps. But they take a big cut and I worry about my food. Should I do it?',
      'qsr'
    ]
  ],
  blueprint: {
    qsr: 12,
    food: 10,
    ht_ops: 14,
    ht_ei: 9,
    ht_info: 8,
    ht_pd: 8,
    ht_fin: 8,
    ht_econ: 6,
    ht_sell: 5,
    ht_law: 4,
    service: 7,
    hmkt: 6,
    lodging: 1,
    travel: 2
  }
});

PFL_PLUS('rfsm', {
  questions: {
    rfs: [
      ['A restaurant serves 360 covers and has $10,800 in sales. The average check per cover is:', ['$36', '$300', '$3', '$30'], 3, '$10,800 ÷ 360 covers = $30.'],
      ['Beverage cost is $3,000 on beverage sales of $15,000. The beverage cost percentage is:', ['5%', '30%', '80%', '20%'], 3, '$3,000 ÷ $15,000 = 0.20.'],
      ['In menu engineering, a "plowhorse" is an item that is:', ['Unpopular but highly profitable', 'Popular and highly profitable', 'Unpopular and low in profit', 'Popular but low in profit'], 3, 'Plowhorses sell well, so managers try to raise their margin.'],
      ['In menu engineering, a "puzzle" is an item that is:', ['Popular and low in profit', 'Popular and highly profitable', 'Highly profitable but not popular', 'Unpopular and low in profit'], 2, 'Puzzles need better placement or descriptions to sell more.'],
      ['Food and beverage cost is $30,000, labor is $28,000 and sales are $100,000. Prime cost percentage is:', ['28%', '30%', '42%', '58%'], 3, '($30,000 + $28,000) ÷ $100,000 = 58%.'],
      ['An expeditor (expo) in a restaurant:', ['Washes dishes', 'Seats guests', 'Orders supplies', 'Checks plates and coordinates orders between the kitchen and servers'], 3, 'The expo makes sure each order is complete and correct.'],
      ['A host quotes a 20-minute wait but seats the party after 35 minutes. The main problem is:', ['Too few menu items', 'High food cost', 'Low beverage sales', 'Inaccurate wait quotes that hurt guest trust'], 3, 'Accurate quotes set fair expectations.'],
      ['Contribution margin for a menu item is:', ['Food cost divided by price', 'Price plus sales tax', 'Menu price minus food cost', 'Labor cost per hour'], 2, 'It is the dollars each item adds toward other costs and profit.'],
      ['A pasta dish sells for $18 and costs $5 to make. Its contribution margin is:', ['$23', '$13', '$3.60', '$5'], 1, '$18 − $5 = $13.'],
      ['A 40-seat restaurant serves 100 guests at lunch. Seat turnover is:', ['0.4', '2.5', '60', '140'], 1, '100 guests ÷ 40 seats = 2.5 turns.'],
      ['Bartenders pouring more than the standard amount mainly raises:', ['Table turnover', 'Average check', 'Beverage cost percentage', 'Covers'], 2, 'Overpouring gives away product without extra sales.'],
      ['A comp given to fix a service mistake should be:', ['Left out of the records', 'Given without any manager knowing', 'Recorded so managers can track problems and costs', 'Charged back to the guest later'], 2, 'Tracking comps reveals repeated service problems.'],
      ['A credit card hold for large-party reservations mainly protects:', ['Food safety', 'Beverage cost', 'Revenue from empty tables during busy times', 'Server tip pooling'], 2, 'No-show fees discourage holding tables that go unused.'],
      ['Changing the menu with the seasons mainly helps a restaurant:', ['Raise food cost', 'Confuse regular guests', 'Use fresh, lower-cost ingredients and keep guests interested', 'Avoid staff training'], 2, 'In-season produce is fresher and often cheaper.'],
      ['Weekly physical inventory counts let a manager:', ['Set hotel room rates', 'Schedule bussers', 'Calculate actual food cost and spot waste or theft', 'Write online reviews'], 2, 'Actual usage compared with sales reveals problems.'],
      ['Fair, rotating server sections mainly help:', ['Food cost', 'Health inspection scores', 'Morale and keeping staff', 'Menu design'], 2, 'Servers stay where they feel treated fairly.']
    ]
  },
  flashcards: [
    ['Contribution margin', 'Menu price minus food cost: the dollars an item adds toward other costs and profit.', 'rfs'],
    ['Plowhorse', 'Menu engineering term for an item that is popular but low in profit.', 'rfs'],
    ['Puzzle', 'Menu engineering term for an item that is profitable but not popular.', 'rfs'],
    ['Expeditor (expo)', 'The person who checks plates and coordinates orders between kitchen and servers.', 'rfs']
  ],
  scenarios: [
    [
      'rfsm-p1',
      'After the Allergy Scare',
      'Intermediate',
      'The general manager of a casual dining restaurant.',
      'Ms. Fontaine, the restaurant\'s owner.',
      'Last weekend a guest told her server about a tree nut allergy. The dish she ordered was prepared on a cutting board that had been used for a walnut garnish, and she had a reaction that needed medical care. She is recovering. The restaurant has no written allergen procedure, and allergy notes are written by hand on tickets.',
      ['Explain the legal and reputational risks involved.', 'Explain how cross-contact happened and how to prevent it.', 'Recommend a written allergen procedure and training plan.', 'Explain how to respond to the guest and protect the business.'],
      [
        ['Could we be sued over this?', 'Yes. If the restaurant failed to use reasonable care, it could be found negligent. Contact the insurance company and document what happened.'],
        ['What exactly went wrong in the kitchen?', 'Cross-contact: allergen residue on a shared board. Use separate, color-coded tools and clean and sanitize between tasks.'],
        ['What should our new procedure include?', 'Allergy flags in the POS, a manager check on every allergy order, separate prep areas and clear menu information.'],
        ['How do we train everyone?', 'Train all staff on major allergens and the procedure, test them, and refresh training regularly.'],
        ['What should I say to the guest?', 'Reach out with sincere concern, avoid making promises about fault without guidance, and explain the changes you are making.']
      ],
      'A guest got sick from a nut allergy here last weekend. I am worried about her, about a lawsuit and about our reputation. What do we do now?',
      'ht_law'
    ],
    [
      'rfsm-p2',
      'The Menu Makeover',
      'Advanced',
      'A restaurant consultant.',
      'Chef Duarte, owner of a bistro.',
      'Chef Duarte\'s 38-item menu is hard for the kitchen to execute quickly. Sales data shows the short rib is very popular with a $22 contribution margin. The chicken dish is very popular with only a $9 margin. A seafood stew has a $24 margin but sells rarely. A vegetable lasagna sells rarely with a $7 margin. Food cost has climbed to 36%.',
      ['Classify the four items using menu engineering.', 'Recommend an action for each category.', 'Explain how menu design and descriptions influence choices.', 'Explain how a smaller menu affects cost, speed and quality.'],
      [
        ['Which items are stars, plowhorses, puzzles and dogs?', 'Short rib is a star, chicken a plowhorse, seafood stew a puzzle and lasagna a dog.'],
        ['What do I do with the chicken?', 'Keep it, but raise the price slightly, adjust portions or pair it with a higher-margin side.'],
        ['How do I sell more of the seafood stew?', 'Move it to a prime spot on the menu, improve the description and have servers recommend it.'],
        ['Should I cut the lasagna?', 'Likely yes, or rework it. Fewer items cut inventory and waste.'],
        ['Won\'t a smaller menu drive guests away?', 'A focused menu usually means faster tickets and more consistent food. Track sales mix and feedback after the change.']
      ],
      'My menu has grown to thirty-eight items, my cooks are overwhelmed, and my food cost keeps creeping up. I love every dish. Where do I start?',
      'rfs'
    ],
    [
      'rfsm-p3',
      'The Retirement Party',
      'Intermediate',
      'The private events manager at a full-service restaurant.',
      'Mr. Whitaker, planning a retirement party for a coworker.',
      'Mr. Whitaker wants a dinner for 40 guests in the restaurant\'s private room on a Friday night. His budget is about $2,000 before tax and gratuity. He is comparing the restaurant with a banquet hall that offers a cheaper buffet. He wants the evening to feel special for his coworker.',
      ['Determine his needs and priorities for the event.', 'Present menu and service options that fit the budget.', 'Use suggestion selling to add value without exceeding the budget.', 'Close the booking and explain the event order and deposit.'],
      [
        ['The banquet hall is cheaper. Why should I pick you?', 'Private room, plated or family-style service, a chef-designed menu and staff who handle every detail.'],
        ['What can I get for about fifty dollars a person?', 'Offer a three-course menu with choice of entrée, or family-style platters that feel generous.'],
        ['Can you make it feel special for her?', 'Suggest a custom dessert, a toast, a printed menu with her name or a slideshow screen.'],
        ['What if a few people don\'t show?', 'Explain the guaranteed count due a few days before and what will be charged.'],
        ['What do I need to do to lock it in?', 'Sign the event order, pay a deposit and confirm the final count by the deadline.']
      ],
      'I am planning a retirement dinner for about forty people. My budget is around two thousand dollars, and a banquet hall offered me a cheaper buffet. What can you do for me?',
      'ht_sell'
    ]
  ],
  blueprint: {
    rfs: 12,
    food: 10,
    ht_ops: 14,
    ht_ei: 9,
    ht_info: 8,
    ht_pd: 8,
    ht_fin: 8,
    ht_econ: 6,
    ht_sell: 5,
    ht_law: 4,
    service: 7,
    hmkt: 6,
    lodging: 1,
    travel: 2
  }
});
