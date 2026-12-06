/* Extra content for the Team Decision Making events, added with PFL_PLUS (see plus-helper.js).
   Each TDM event gets: a case-strategy topic with its own guide, more questions for its own topic,
   flashcards, four team case studies and a mock-exam blueprint. All content is original. */
(function () {
  var YOU = 'You and your partner are ';
  // Mock-exam blueprint: the event's own topics first, the rest follows the cluster pack's
  // blueprint (set by the cluster plus file) when one exists, otherwise the fallback weights.
  function BP(base, own, fallback) {
    var b = PFL_EVENTS[base] && PFL_EVENTS[base].blueprint;
    if (!b) return fallback;
    var out = {}, ownTot = 0, tot = 0;
    Object.keys(own).forEach(function (k) { out[k] = own[k]; ownTot += own[k]; });
    Object.keys(b).forEach(function (k) { if (!(k in out)) tot += b[k]; });
    if (!tot) return fallback;
    Object.keys(b).forEach(function (k) { if (!(k in out)) out[k] = Math.max(1, Math.round(b[k] * (100 - ownTot) / tot)); });
    return out;
  }

  /* ---------------- Business Law & Ethics TDM ---------------- */
  PFL_PLUS('bltdm', {
    topics: {
      bltdm_case: {
        name: 'Law & Ethics Case Strategy', look: 'taxes',
        guide: {
          icon: '🧑‍⚖️',
          intro: 'How to attack a Business Law and Ethics case as a team of two: spot the legal issue, weigh the ethics, compare options and recommend one plan.',
          sections: [
            ['The event in one minute', '<p>You and a partner get one case and a list of performance indicators. You have <strong>30 minutes to prepare</strong> (notes only) and up to <strong>15 minutes with the judge</strong>, who plays an executive. Part of that time is your presentation and part is the judge\'s questions. Each partner also takes the cluster exam, and the scores combine.</p>'],
            ['A structure that works', '<ol><li><strong>Issue:</strong> state the legal question and the ethical question in one sentence each.</li><li><strong>Facts that matter:</strong> pull the 3 or 4 facts from the case that drive the answer.</li><li><strong>Options:</strong> give two or three realistic choices.</li><li><strong>Analysis:</strong> for each option, legal risk, ethical impact on stakeholders and cost.</li><li><strong>Recommendation:</strong> one clear plan with steps, owners and a timeline.</li><li><strong>Prevention:</strong> a policy, training or audit so it does not happen again.</li></ol>'],
            ['Ethics lenses to name', '<p>Judges reward teams that reason out loud. Use one or two lenses: <strong>utilitarian</strong> (greatest good for the most people), <strong>rights and duties</strong> (some things are wrong regardless of payoff), <strong>fairness</strong> (treat similar people alike) and the <strong>publicity test</strong> (would we be fine seeing this on the news?).</p>'],
            ['Splitting the work', '<p>A common split: Partner A reads for the <strong>legal side</strong> (contracts, liability, employment, IP, consumer protection) and Partner B for the <strong>ethics and business side</strong> (stakeholders, reputation, cost). Spend the last 8 minutes merging into one recommendation and deciding who explains which indicator. Both partners should talk about equally and both should answer questions.</p>'],
            ['What judges look for', '<p>Every performance indicator explained and applied to the case, a recommendation that is legal <em>and</em> ethical <em>and</em> workable, realistic numbers, and calm, specific answers. You are not expected to be a lawyer: say when the company should involve legal counsel.</p>']
          ],
          vocab: [['Publicity test', 'Asking whether you would be comfortable if a decision appeared in the news.'], ['Utilitarian ethics', 'Judging an action by whether it produces the greatest good for the greatest number.'], ['Due diligence', 'Reasonable investigation and care before making a decision.'], ['Conflict of interest', 'When a personal interest could improperly influence a professional decision.'], ['Expected cost', 'The chance of an outcome times its cost, used to compare risky options.']],
          formulas: [['Expected cost of a risk', 'Probability × Cost if it happens', '0.30 × $3,000,000 = $900,000']],
          notes: ['Open by restating the problem and your recommendation in one or two sentences, then prove it.', 'End with next steps and invite the judge\'s questions.'],
          cheat: ['Issue, facts, options, analysis, recommendation, prevention', 'Name the legal issue AND the ethical issue', 'Use a lens: utilitarian, rights, fairness, publicity test', 'Split legal vs ethics/business, merge 8 minutes before time', 'Recommend counsel when the law is unclear']
        },
        questions: [
          ['With 30 minutes to prepare, what should your team do first?', ['Start drafting the closing statement', 'Read the case and list every performance indicator you must cover', 'Decide which partner will talk the most', 'Write down every law you have studied'], 1, 'The indicators are what you are scored on, so map them before planning anything else.'],
          ['Which partner split usually works best in a law and ethics case?', ['Each partner prepares a different recommendation', 'One partner presents while the other stays silent', 'Both partners read only the first half of the case', 'One covers the legal analysis, the other the ethics and business impact, then they agree on one plan'], 3, 'Dividing the analysis saves time, and one shared recommendation shows teamwork.'],
          ['Asking "Would we be comfortable if this decision appeared in the news?" is called the:', ['Publicity test', 'Business judgment rule', 'Statute of frauds', 'Reasonable person standard'], 0, 'The publicity test is a quick ethics check on whether a choice could survive public view.'],
          ['A utilitarian approach judges a decision by:', ['Whether it follows company rules exactly', 'Whether it produces the greatest good for the greatest number', 'Whether it benefits the decision-maker', 'Whether competitors do the same thing'], 1, 'Utilitarian ethics weighs total benefits and harms across everyone affected.'],
          ['A rights-and-duties (duty-based) approach to ethics says:', ['Only the final results matter', 'The cheapest option is the ethical one', 'Some duties, like honesty and safety, must be respected even if breaking them pays off', 'Ethics depends only on the law'], 2, 'Duty-based ethics holds that certain actions are right or wrong regardless of outcome.'],
          ['The judge asks, "What is our biggest legal risk?" The strongest answer:', ['Says there is no real risk', 'Lists every law the team can remember', 'Names the specific risk, its likely cost and how your plan reduces it', 'Says the lawyers will handle it'], 2, 'Specific, applied answers show you understand the case, not just vocabulary.'],
          ['There is a 30% chance of a $3 million lawsuit if a company does nothing. The expected cost of doing nothing is:', ['$3,000,000', '$300,000', '$2,100,000', '$900,000'], 3, 'Expected cost = 0.30 × $3,000,000 = $900,000, which you can compare with the cost of fixing the problem.'],
          ['A company is unsure whether a new practice breaks a state law. Your best recommendation is to:', ['Continue until someone complains', 'Gather the facts and consult legal counsel before deciding', 'Stop all business in that state permanently', 'Ask employees to keep it quiet'], 1, 'When the law is unclear, responsible teams recommend getting facts and qualified legal advice.'],
          ['A purchasing manager picks a supplier owned by her brother without telling anyone. This is mainly a:', ['Trademark issue', 'Breach of warranty', 'Conflict of interest', 'Product liability issue'], 2, 'A personal relationship influenced a business decision; it should have been disclosed.'],
          ['Why add a training program or policy to a recommendation that already fixes the problem?', ['It prevents repeat problems and shows the company acted responsibly', 'Judges require exactly one policy per case', 'It replaces the need to fix the problem', 'It guarantees no lawsuits'], 0, 'Prevention shows long-term thinking and due diligence.'],
          ['Which stakeholder do teams most often forget in ethics cases?', ['The owners', 'The local community and environment', 'The managers', 'The company\'s customers'], 1, 'Communities and the environment are affected by many decisions but are easy to overlook.'],
          ['After a contract breach, the injured party has a duty to take reasonable steps to limit its losses. This is called:', ['Specific performance', 'Rescission', 'Liquidated damages', 'Mitigation of damages'], 3, 'Courts may reduce damages if the injured party let losses grow when it could have limited them.'],
          ['When the judge asks a legal question you are not sure about, you should:', ['Invent a law that sounds right', 'Refuse to answer', 'Reason from principles you know and say how the company would confirm it', 'Let your partner guess'], 2, 'Honest reasoning plus a way to verify is more credible than bluffing.'],
          ['A strong closing in a TDM presentation:', ['Restates the recommendation and next steps, then invites questions', 'Introduces a brand-new option', 'Apologizes for running out of time', 'Repeats the case facts word for word'], 0, 'A clear close reminds the judge what you recommend and what happens next.'],
          ['A company\'s code of ethics mainly helps employees:', ['Avoid paying taxes', 'Know how to act in situations the law does not spell out', 'Replace all laws', 'Negotiate higher pay'], 1, 'A code of ethics sets expectations for honest, fair behavior beyond legal minimums.'],
          ['The two partners in a TDM disagree during prep. The best move is to:', ['Present both recommendations and let the judge pick', 'Flip a coin', 'Quickly compare options against the case facts and agree on one', 'Have the louder partner decide'], 2, 'Judges want one team recommendation backed by reasons.']
        ]
      }
    },
    questions: {
      bizlaw: [
        ['Which is NOT required to form a valid contract?', ['Consideration', 'A legal purpose', 'A notary\'s stamp', 'Parties with capacity'], 2, 'Valid contracts need agreement, consideration, capacity and legality; most do not need notarizing.'],
        ['A 16-year-old signs a contract to buy a used car. The contract is generally:', ['Void from the start', 'Voidable by the minor', 'Binding on the minor only', 'Illegal'], 1, 'Minors lack full capacity, so they can usually cancel most contracts they make.'],
        ['The statute of frauds requires certain contracts, such as a sale of land, to be:', ['Signed by a judge', 'Approved by a jury', 'Spoken in front of witnesses', 'In writing'], 3, 'Land sales and some other contracts must be written to be enforceable.'],
        ['In most states, contracts for the sale of goods are governed by the:', ['Uniform Commercial Code', 'Sherman Antitrust Act', 'Fair Labor Standards Act', 'Bill of Rights'], 0, 'The UCC sets common rules for sales of goods.'],
        ['The implied warranty of merchantability promises that goods:', ['Will never break', 'Are fit for their ordinary purpose', 'Come with a written guarantee', 'Can be returned for any reason'], 1, 'Sellers who regularly deal in goods imply the goods work as normally expected.'],
        ['A company\'s secret recipe that is protected by keeping it confidential is a:', ['Patent', 'Copyright', 'Trade secret', 'Trademark'], 2, 'Trade secrets stay protected as long as the business keeps them secret.'],
        ['Title VII of the Civil Rights Act prohibits job discrimination based on:', ['Race, color, religion, sex or national origin', 'Job performance', 'Education level', 'Work experience'], 0, 'Title VII protects these characteristics in hiring, firing and pay.'],
        ['The Americans with Disabilities Act requires employers to:', ['Hire every applicant with a disability', 'Pay higher wages to employees with disabilities', 'Provide reasonable accommodations to qualified workers', 'Avoid asking about job skills'], 2, 'Reasonable accommodations, like adjusted schedules or equipment, are required unless they cause undue hardship.'],
        ['The Fair Labor Standards Act sets rules for:', ['Product labels', 'Stock trading', 'Patents', 'Minimum wage, overtime and child labor'], 3, 'The FLSA is the main federal wage and hour law.'],
        ['Under at-will employment, an employer generally may end employment:', ['Only after a court hearing', 'For any legal reason or no reason, with exceptions such as discrimination', 'Only for theft', 'Never without a union vote'], 1, 'At-will is common in the U.S., but firing for illegal reasons is still prohibited.'],
        ['A sales rep signs an authorized contract on behalf of her company. The company is bound because of:', ['Agency law', 'Copyright law', 'Antitrust law', 'Zoning law'], 0, 'An agent acting within authority can bind the principal.'],
        ['Two competing gas stations agree to charge the same high price. This is:', ['Fair competition', 'Price discrimination', 'A legal partnership', 'Price fixing, which violates antitrust law'], 3, 'Agreements between competitors to set prices are illegal under antitrust law.'],
        ['Advertising a cheap item that the store never intends to sell, then pushing a pricier one, is:', ['Bait and switch', 'Loss leader pricing', 'Comparative advertising', 'Puffery'], 0, 'Bait and switch is a deceptive practice regulated by the FTC and state laws.'],
        ['Which agency sets and enforces workplace safety standards?', ['FTC', 'OSHA', 'SEC', 'FDA'], 1, 'The Occupational Safety and Health Administration covers workplace safety.'],
        ['Under strict liability, a seller of a defective, dangerous product can be liable:', ['Only if it was careless', 'Only if the buyer signed a contract', 'Even if it was not careless', 'Never, if it posted a warning'], 2, 'Strict liability focuses on the defect, not on whether the seller was careful.'],
        ['The owner of a sole proprietorship has:', ['No liability for business debts', 'Liability limited to the amount invested', 'Liability shared with shareholders', 'Unlimited personal liability for business debts'], 3, 'Sole proprietors are personally responsible; an LLC or corporation can limit this.']
      ]
    },
    flashcards: [
      ['Consideration', 'Something of value each side gives in a contract, such as money, goods or a promise.', 'bizlaw'],
      ['Capacity', 'The legal ability to enter a contract; minors and some others have limited capacity.', 'bizlaw'],
      ['Statute of frauds', 'A rule that certain contracts, like land sales, must be in writing.', 'bizlaw'],
      ['Uniform Commercial Code (UCC)', 'Standard rules most states use for sales of goods and other commercial deals.', 'bizlaw'],
      ['Implied warranty of merchantability', 'An unwritten promise that goods work for their ordinary purpose.', 'bizlaw'],
      ['Strict liability', 'Liability for harm from a defective product even without carelessness.', 'bizlaw'],
      ['Respondeat superior', 'The rule that an employer is responsible for employees\' acts within the scope of their jobs.', 'bizlaw'],
      ['Conflict of interest', 'A personal interest that could improperly influence a business decision.', 'bltdm_case'],
      ['Utilitarian ethics', 'Choosing the action that produces the greatest good for the greatest number.', 'bltdm_case'],
      ['Due diligence', 'Careful investigation before a decision, such as checking facts and risks.', 'bltdm_case']
    ],
    scenarios: [
      ['bltdm-p1', 'The Angry Post', 'Intermediate', YOU + 'human resources and legal consultants for a regional restaurant chain.', 'Mr. Delacroix, 52, the chain\'s director of operations.',
        'Three servers at one location posted on social media that the chain underpays staff and schedules them unfairly. One post used crude language about a manager. The manager wants all three fired today. The chain has no written social media policy, and other employees have started commenting in support.',
        ['Explain the legal risks of firing employees for discussing pay and working conditions.', 'Explain the ethical issues and how other employees may react.', 'Recommend how to handle the three servers fairly.', 'Recommend a lawful social media policy and how to roll it out.'],
        [['They insulted my manager in public. Why can\'t I fire them?', 'Employees discussing pay and conditions together is often legally protected, even without a union. Get legal advice before acting.'], ['Is there anything we can discipline?', 'Possibly threats or harassment, but treat everyone consistently and document the facts.'], ['What should a social media policy say?', 'Protect confidential information and ban harassment, but do not ban talking about pay or working conditions.'], ['What about the complaints themselves?', 'Review pay and scheduling. If staff are unhappy, the posts are a warning sign.'], ['How do we rebuild trust?', 'Hold listening sessions, explain any changes and create an internal way to raise concerns.']],
        'Three of my servers trashed us online, and one called a manager names. My manager wants them gone today. Can we do that, and should we?'],
      ['bltdm-p2', 'The Bargain Factory', 'Advanced', YOU + 'ethics and compliance advisors for a clothing retailer.', 'Ms. Haverford, 58, the retailer\'s chief executive officer.',
        'A supplier overseas makes 30% of the retailer\'s clothing at the lowest cost in the industry. A journalist has sent questions saying the factory forces 80-hour weeks and has blocked fire exits. Switching suppliers would raise costs about 12% and delay spring stock by six weeks.',
        ['Explain the ethical issues and the stakeholders affected.', 'Explain the legal and reputation risks for the retailer.', 'Compare options such as auditing, fixing or dropping the supplier.', 'Recommend a plan, including a response to the journalist.'],
        [['We don\'t own that factory. Why is it our problem?', 'Customers, investors and some laws hold brands responsible for their supply chains.'], ['Should we drop them immediately?', 'Verify first with an independent audit, then require fixes on a deadline. Drop them if they refuse.'], ['What do we tell the journalist?', 'Be honest: say you take it seriously, are investigating and will share results. Never deny before checking.'], ['How do we cover the 12% cost increase?', 'Small price changes, other cost savings and phasing in new suppliers.'], ['How do we stop this happening again?', 'A supplier code of conduct, regular audits and a way for workers to report problems.']],
        'A reporter says our biggest supplier runs an unsafe factory. Moving production would cost a fortune and delay spring. What do you two recommend?'],
      ['bltdm-p3', 'Too Good to Be True', 'Intermediate', YOU + 'marketing compliance consultants.', 'Ms. Okafor, 34, founder of a fast-growing skincare startup.',
        'The startup pays 40 influencers to post about its acne serum. Many posts do not say they are paid, and several claim the serum "cures acne in 3 days." The company has no testing to support that. Sales doubled, but a customer just filed a complaint with the state attorney general.',
        ['Explain the rules for disclosing paid endorsements.', 'Explain why unsupported health claims are a legal risk.', 'Recommend changes to the influencer program.', 'Recommend how to respond to the complaint and protect the brand.'],
        [['Everyone online does this. Is it really a problem?', 'Paid posts must be clearly disclosed, and false claims are deceptive advertising no matter who posts them.'], ['Who is responsible, us or the influencers?', 'Both can be. The brand should set rules and monitor posts.'], ['What can we still say about our serum?', 'Only claims you can support with evidence, like ingredient facts or customer survey results.'], ['How do we handle the complaint?', 'Cooperate, fix the posts quickly and document every change.'], ['Won\'t sales drop?', 'Maybe a little, but honest marketing protects long-term trust and avoids fines.']],
        'Our influencer posts are working great, but now someone complained to the attorney general. I think it\'s overblown. Am I wrong?'],
      ['bltdm-p4', 'The Departing Star', 'Advanced', YOU + 'business law advisors for a commercial printing company.', 'Mr. Brandt, 61, the company\'s owner.',
        'The top sales manager resigned to join a competitor and downloaded the full client list and pricing sheet the day before leaving. Mr. Brandt wants to sue. He also wants every employee, including part-time warehouse workers, to sign two-year noncompete agreements.',
        ['Explain trade secrets and whether the client list may be protected.', 'Explain the options for responding to the former manager.', 'Explain the legal and ethical concerns with broad noncompetes.', 'Recommend a plan to protect company information going forward.'],
        [['Can I sue him?', 'Possibly, if the list was kept confidential and he took it improperly. A lawyer can start with a demand letter.'], ['Isn\'t a lawsuit too expensive?', 'Compare legal costs with the value of the clients at risk. A demand letter or settlement may be cheaper.'], ['Why not have everyone sign noncompetes?', 'Many states limit them, and courts often reject broad ones for low-wage workers. They also hurt morale and hiring.'], ['What protects us better?', 'Confidentiality agreements, limited data access and removing access when someone resigns.'], ['How do we keep clients from leaving?', 'Contact key clients quickly, reassure them and assign a strong new account manager.']],
        'My best salesperson walked out with my client list and joined a competitor. I want to sue him, and I want everyone here to sign noncompetes. Tell me what to do.']
    ],
    blueprint: BP('pbm', { bizlaw: 12, bltdm_case: 5 }, { bizlaw: 12, bltdm_case: 5, law: 13, comm: 20, econ: 10, mgmt: 20, ops: 20 })
  });

  /* ---------------- Buying & Merchandising TDM ---------------- */
  PFL_PLUS('btdm', {
    topics: {
      btdm_case: {
        name: 'Buying Case Strategy & Math', look: 'saving',
        guide: {
          icon: '🧮',
          intro: 'How to attack a Buying and Merchandising case: read the numbers, find the problem, and back every buying decision with math and the target customer.',
          sections: [
            ['The event in one minute', '<p>Two buyers or merchandisers get one case, <strong>30 minutes to prepare</strong> and up to <strong>15 minutes with the judge</strong>, usually a merchandise manager or vendor. Both partners also take the Marketing cluster exam.</p>'],
            ['A structure that works', '<ol><li><strong>Situation:</strong> what is selling, what is not and why.</li><li><strong>Numbers:</strong> calculate sell-through, markup, open-to-buy or turnover from the case.</li><li><strong>Options:</strong> reorder, mark down, change vendors, change the assortment.</li><li><strong>Recommendation:</strong> how much to buy, from whom, on what terms.</li><li><strong>Tracking:</strong> the weekly numbers you will watch and when you will act.</li></ol>'],
            ['The math judges expect', '<p>Know <strong>markup on retail</strong>, <strong>markdown percent</strong>, <strong>sell-through</strong>, <strong>stock-to-sales ratio</strong>, <strong>inventory turnover</strong>, <strong>GMROI</strong> and <strong>open-to-buy</strong>. Show one or two calculations clearly instead of rushing through many.</p>'],
            ['Splitting the work', '<p>Partner A owns the <strong>numbers</strong> (calculations and budget split). Partner B owns the <strong>customer and vendor side</strong> (trends, assortment, negotiation points). Merge with 8 minutes left and rehearse who presents each indicator.</p>'],
            ['What judges look for', '<p>Decisions tied to data and the target customer, awareness of risk (overbuying, late shipments), realistic vendor terms and a plan to react in-season.</p>']
          ],
          vocab: [['Sell-through rate', 'Units sold ÷ units received, shown as a percent.'], ['Stock-to-sales ratio', 'Beginning-of-month stock ÷ sales for that month.'], ['GMROI', 'Gross margin return on inventory: gross margin ÷ average inventory at cost.'], ['Markdown money', 'Money a vendor gives a retailer to help cover markdowns on slow sellers.'], ['Chargeback', 'A deduction a retailer takes from a vendor\'s invoice for breaking agreed rules, like shipping late.']],
          formulas: [['Sell-through', 'Units sold ÷ Units received × 100', '360 ÷ 480 × 100 = 75%'], ['Markdown %', '(Original − New price) ÷ Original × 100', '($40 − $30) ÷ $40 × 100 = 25%'], ['Retail from cost', 'Cost ÷ (1 − Markup % on retail)', '$24 ÷ (1 − 0.40) = $40'], ['Open-to-buy (retail)', 'Planned sales + Planned markdowns + Planned EOM stock − BOM stock − On order', '$50k + $5k + $80k − $90k − $15k = $30k'], ['GMROI', 'Gross margin ÷ Average inventory at cost', '$90,000 ÷ $45,000 = 2.0']],
          notes: ['Say the formula out loud, then the answer, then what it means for the decision.'],
          cheat: ['Sell-through = sold ÷ received', 'Markdown % uses the ORIGINAL price', 'Retail = cost ÷ (1 − markup %)', 'GMROI = gross margin ÷ avg inventory at cost', 'Partner A numbers, Partner B customer + vendor']
        },
        questions: [
          ['A store received 480 units of a sweater and sold 360. The sell-through rate is:', ['33%', '75%', '133%', '25%'], 1, '360 ÷ 480 = 0.75, or 75%.'],
          ['Beginning-of-month stock is $60,000 and the month\'s sales are $20,000. The stock-to-sales ratio is:', ['0.33', '40', '3', '1.5'], 2, '$60,000 ÷ $20,000 = 3, meaning stock is three times the month\'s sales.'],
          ['A jacket is marked down from $40 to $30. The markdown percent is:', ['33%', '10%', '75%', '25%'], 3, 'Markdown % = $10 ÷ $40 (the original price) = 25%.'],
          ['An item costs $24 and the buyer wants a 40% markup on retail. The retail price should be:', ['$40', '$33.60', '$28', '$64'], 0, 'Retail = $24 ÷ (1 − 0.40) = $40. Check: $16 markup ÷ $40 = 40%.'],
          ['An item retails for $60 with a 45% markup on retail. Its cost is:', ['$27', '$33', '$15', '$45'], 1, 'Cost = $60 × (1 − 0.45) = $33.'],
          ['Gross margin is $90,000 and average inventory at cost is $45,000. GMROI is:', ['0.5', '$45,000', '2.0', '4.5'], 2, 'GMROI = $90,000 ÷ $45,000 = 2.0, so each inventory dollar earned $2 of gross margin.'],
          ['Net sales are $300,000 and average inventory at retail is $75,000. Inventory turnover is:', ['4', '0.25', '225,000', '3.75'], 0, 'Turnover = $300,000 ÷ $75,000 = 4 times a year.'],
          ['Planned sales $50,000, planned markdowns $5,000, planned end-of-month stock $80,000, beginning stock $90,000 and $15,000 on order. Open-to-buy at retail is:', ['$45,000', '$20,000', '$50,000', '$30,000'], 3, '$50k + $5k + $80k − $90k − $15k = $30,000.'],
          ['A vendor invoice of $5,000 has terms of 2/10, net 30. If paid on day 8, the retailer pays:', ['$5,000', '$4,900', '$4,000', '$5,100'], 1, 'Paying within 10 days earns a 2% discount: $5,000 − $100 = $4,900.'],
          ['Money a vendor gives a retailer to offset markdowns on its slow-selling goods is called:', ['A chargeback', 'A slotting fee', 'Markdown money', 'A royalty'], 2, 'Markdown money shares the risk of a weak product between vendor and retailer.'],
          ['A retailer deducts $800 from a vendor\'s invoice because the shipment arrived two weeks late. This is a:', ['Chargeback', 'Cash discount', 'Trade discount', 'Rebate'], 0, 'Chargebacks penalize vendors for breaking agreed shipping or packing rules.'],
          ['Merchandise customers buy all year, like white socks, is called:', ['Fashion merchandise', 'Seasonal merchandise', 'Fad merchandise', 'Basic stock'], 3, 'Basic stock has steady demand and is often reordered automatically.'],
          ['In a buying case, the partner handling the "numbers" should mainly:', ['Design the store windows', 'Calculate key measures and show how they support the plan', 'Do all the talking', 'Skip the calculations to save time'], 1, 'Clear, relevant math is what makes a buying recommendation believable.'],
          ['The judge asks, "Why not just go with the cheapest vendor?" Your best answer compares:', ['Only the logos', 'Only the unit cost', 'Total value: cost, quality, minimums, delivery and return terms', 'Which vendor called first'], 2, 'The lowest cost can be the most expensive if it brings leftovers, delays or no returns.'],
          ['Sell-through on a new line is only 20% after four weeks while similar lines average 55%. The best first action is usually to:', ['Find out why, then adjust with a markdown, better placement or a vendor talk', 'Order more immediately', 'Ignore it until season end', 'Stop carrying the whole category'], 0, 'Diagnose first, then act early while there is still selling time left.'],
          ['A buyer keeps part of the open-to-buy unspent at the start of the season mainly to:', ['Lower the stock-to-sales ratio to zero', 'Avoid meeting vendors', 'React to hot sellers and trends during the season', 'Pay employees'], 2, 'Holding back some budget lets the buyer chase winners.']
        ]
      }
    },
    questions: {
      buying: [
        ['A unique code assigned to each specific product, size and color is a:', ['Planogram', 'SKU', 'Purchase order', 'Invoice'], 1, 'A stock keeping unit tracks each exact item variation.'],
        ['A diagram showing exactly where each product goes on a shelf is a:', ['Planogram', 'Floor plan', 'Price list', 'Vendor matrix'], 0, 'Planograms keep displays consistent across stores.'],
        ['A six-month merchandise plan mainly forecasts:', ['Employee schedules', 'Store rent', 'Sales, stock levels, markdowns and purchases by month', 'Advertising slogans'], 2, 'It is the buyer\'s budget roadmap for a season.'],
        ['Managing a group of related products as one business unit, like "snacks," is:', ['Visual merchandising', 'Drop shipping', 'Consignment', 'Category management'], 3, 'Category managers plan assortment, pricing and space for the whole group.'],
        ['When a vendor ships orders directly to the retailer\'s online customers, it is called:', ['Cross-docking', 'Drop shipping', 'Backordering', 'Consolidating'], 1, 'Drop shipping lets retailers sell items they never stock.'],
        ['With vendor-managed inventory, who decides when to restock the retailer\'s shelves?', ['The vendor, using the retailer\'s sales data', 'The customer', 'The store cashier', 'A government agency'], 0, 'Vendors monitor sales and replenish automatically.'],
        ['Under FOB shipping point terms, the buyer:', ['Never pays shipping', 'Owns the goods only when they arrive', 'Owns the goods and pays freight once they leave the vendor', 'Splits the cost with the customer'], 2, 'Ownership and shipping costs transfer at the shipping point.'],
        ['A vendor lowers the price per unit when a retailer orders 1,000 units instead of 100. This is a:', ['Cash discount', 'Seasonal discount', 'Trade-in', 'Quantity discount'], 3, 'Quantity discounts reward larger orders.'],
        ['Private label products usually give retailers:', ['Lower margins than national brands', 'Higher margins and more control', 'No control over quality', 'Free advertising from manufacturers'], 1, 'The retailer avoids the national brand\'s markup and controls the product.'],
        ['Inventory lost to theft, damage or errors is called:', ['Shrinkage', 'Markdown', 'Turnover', 'Sell-through'], 0, 'Buyers plan markups high enough to cover expected shrinkage.'],
        ['RFID tags help buyers mainly by:', ['Replacing price tags with coupons', 'Giving accurate, real-time inventory counts', 'Lowering vendor costs', 'Designing products'], 1, 'Better inventory accuracy improves reorders and reduces stockouts.'],
        ['Buying a small amount of a new trend first, then reordering if it sells, is a way to:', ['Increase shrinkage', 'Guarantee sellouts', 'Limit risk on unproven items', 'Avoid vendor relationships'], 2, 'Testing protects the budget from big markdowns.'],
        ['A buyer forecasting trends would most likely use:', ['Only last year\'s receipts', 'Runway shows, social media, sales data and trade shows', 'The store\'s utility bills', 'Employee schedules'], 1, 'Good forecasting blends industry signals with the store\'s own data.'],
        ['A store that sells out of a best seller in week two has a:', ['Stockout, which means lost sales', 'Markdown', 'Chargeback', 'Healthy surplus'], 0, 'Stockouts send shoppers to competitors.'],
        ['Retailers often negotiate cooperative (co-op) advertising with vendors so that:', ['The vendor helps pay for ads featuring its products', 'The retailer pays for the vendor\'s ads', 'No ads run at all', 'Ads only show competitors'], 0, 'Co-op money stretches the retailer\'s ad budget.']
      ]
    },
    flashcards: [
      ['Sell-through rate', 'Units sold ÷ units received; shows how well an item is selling.', 'btdm_case'],
      ['Stock-to-sales ratio', 'Beginning-of-month stock ÷ that month\'s sales.', 'btdm_case'],
      ['GMROI', 'Gross margin ÷ average inventory at cost; profit earned per inventory dollar.', 'btdm_case'],
      ['Markdown money', 'Vendor money that helps a retailer cover markdowns.', 'btdm_case'],
      ['Chargeback', 'A deduction from a vendor\'s invoice for breaking shipping or packing rules.', 'btdm_case'],
      ['2/10, net 30', 'Take a 2% discount if paid within 10 days; full amount due in 30 days.', 'buying'],
      ['FOB shipping point', 'The buyer owns the goods and pays freight once they leave the vendor.', 'buying'],
      ['Basic stock', 'Items customers buy all year that are reordered regularly.', 'buying'],
      ['Planogram', 'A diagram showing where each product goes on shelves or fixtures.', 'buying'],
      ['Six-month merchandise plan', 'A budget forecasting sales, stock, markdowns and purchases for a season.', 'buying']
    ],
    scenarios: [
      ['btdm-p1', 'The Warm Winter', 'Intermediate', YOU + 'assistant buyers for an outdoor apparel chain.', 'Mr. Vasquez, 55, the chain\'s divisional merchandise manager.',
        'An unusually warm winter has slowed coat sales. By mid-December, sell-through on $180,000 of heavy coats is 35% versus a plan of 60%. Spring rain jackets are due to arrive in six weeks. The main coat vendor has offered markdown money if the chain commits to next year\'s order now.',
        ['Calculate and explain the sell-through gap.', 'Recommend a markdown plan for the coats.', 'Evaluate the vendor\'s markdown money offer.', 'Recommend changes to spring and next winter\'s buying plans.'],
        [['How bad is 35% sell-through?', 'It is 25 points behind plan, so about $45,000 more coats should have sold by now. Act before January.'], ['How deep should the markdowns go?', 'Start moderate, like 25%, then go deeper on a schedule if sell-through does not improve.'], ['Should we take the vendor\'s offer?', 'Markdown money helps now, but only commit to a smaller, flexible order for next year.'], ['Could we move coats another way?', 'Online clearance, bundling with accessories or sending stock to colder-climate stores.'], ['How do we avoid this next year?', 'Buy closer to the season, keep more open-to-buy in reserve and watch weather forecasts.']],
        'Our coats are just sitting there because it hasn\'t gotten cold. Spring stock arrives in six weeks. What is your plan?'],
      ['btdm-p2', 'Our Own Yoga Line', 'Advanced', YOU + 'buyers for a sporting goods chain with 40 stores.', 'Ms. Lindqvist, 50, the chain\'s vice president of merchandising.',
        'Yoga apparel from national brands sells well but earns only a 38% margin. A manufacturer offers to make a private label line at a cost that would allow a 55% margin. It requires a 6,000-unit first order and nine months of lead time. Shoppers in surveys say they trust the national brands more.',
        ['Compare the margins and risks of private label and national brands.', 'Recommend whether to launch the private label line.', 'Recommend an assortment, quantity and pricing approach.', 'Explain how to measure success and adjust.'],
        [['Is 17 more margin points worth the risk?', 'Yes, if it sells. Start with core items and keep national brands for shoppers who want them.'], ['6,000 units feels like a lot. Can we start smaller?', 'Negotiate a smaller first order or split it across two deliveries.'], ['How do we price it?', 'Below national brands, but not so low that it looks cheap.'], ['How do we get shoppers to trust it?', 'Quality fabric, fit testing, good displays and a satisfaction guarantee.'], ['What would make you stop?', 'Low sell-through or many returns after the first season.']],
        'A manufacturer can make us our own yoga line with a much better margin. But shoppers love the big brands. Should we do it?'],
      ['btdm-p3', 'Selling Secondhand', 'Intermediate', YOU + 'merchandise planners for a teen apparel retailer.', 'Mr. Achebe, 47, the retailer\'s general merchandise manager.',
        'Teen shoppers are buying more secondhand clothing online. Leadership is considering a trade-in program: customers bring in gently used items from the brand for store credit, and the stores resell them in a small section. Space would come from a slow-selling accessories area.',
        ['Explain why resale is attractive to teen shoppers.', 'Analyze how resale affects the assortment, space and margins.', 'Recommend how the trade-in program should work.', 'Explain the measures you will track.'],
        [['Won\'t used items steal sales from new ones?', 'Some, but store credit brings customers back to buy new items too.'], ['How do we price used items?', 'Grade items by condition and set clear price tiers.'], ['Is the accessories space a good choice?', 'Yes, if its sales per square foot are low. Compare before moving it.'], ['What could go wrong?', 'Poor-quality items, extra labor to sort them and messy displays. Set clear standards.'], ['How will we know it worked?', 'Trade-ins per week, resale sell-through, credit redemption and new-item sales.']],
        'Kids are buying used clothes online instead of new ones from us. Someone suggested we start selling our own used items. Is that crazy?'],
      ['btdm-p4', 'The Late Backpacks', 'Advanced', YOU + 'buyers for a discount retail chain.', 'Ms. Ferraro, 59, the chain\'s senior buyer for back-to-school.',
        'The chain\'s main backpack vendor says its shipment of 20,000 backpacks will arrive three weeks late, after the peak back-to-school weeks start. Air freight would get half the order in on time for an extra $1.20 per backpack. A second vendor can deliver 8,000 similar backpacks on time but at $2 more per unit.',
        ['Analyze the cost of lost sales versus the cost of each option.', 'Recommend how to cover demand during peak weeks.', 'Recommend how to use chargebacks or other terms with the late vendor.', 'Explain how to prevent this problem next season.'],
        [['What does air freight cost us?', 'About $12,000 for 10,000 backpacks. Compare that with the profit lost if shelves are empty.'], ['Should we use the second vendor?', 'Possibly for part of the gap. Check quality and make sure total supply does not become an overstock.'], ['Can we make the late vendor pay?', 'Check the contract for chargebacks or ask them to share air freight costs.'], ['What happens to backpacks that arrive late?', 'Plan a promotion or move them to later sales, or negotiate returns.'], ['How do we prevent this?', 'Earlier ship dates, backup vendors and tracking production milestones.']],
        'Our backpacks will be three weeks late, right when back-to-school hits. I have some options, but they all cost money. What should we do?']
    ],
    blueprint: BP('pmk', { buying: 15, btdm_case: 5 }, { buying: 15, btdm_case: 5, mkt: 25, product: 18, price: 10, promo: 12, sell: 15 })
  });

  /* ---------------- Entrepreneurship TDM ---------------- */
  PFL_PLUS('etdm', {
    topics: {
      etdm_case: {
        name: 'Startup Case Strategy', look: 'investing',
        guide: {
          icon: '🚀',
          intro: 'How to attack an Entrepreneurship case as co-owners or advisors: find the real business problem, test options with simple numbers and recommend a plan the owner can actually afford.',
          sections: [
            ['The event in one minute', '<p>Two partners get one case about starting or growing a business, <strong>30 minutes to prepare</strong> and up to <strong>15 minutes with the judge</strong>, often an investor, owner or advisor. Both partners take the Entrepreneurship exam.</p>'],
            ['A structure that works', '<ol><li><strong>The opportunity or problem</strong> in one sentence.</li><li><strong>Quick analysis:</strong> SWOT, target customer and competitors.</li><li><strong>The numbers:</strong> startup cost, break-even, cash needs, funding source.</li><li><strong>Options and recommendation</strong> with reasons.</li><li><strong>Launch plan:</strong> first 90 days, who does what, how you will measure it.</li></ol>'],
            ['Tools that impress judges', '<p>A one-line <strong>value proposition</strong>, a <strong>break-even</strong> calculation, a comparison of <strong>funding options</strong> (savings, loans, investors, crowdfunding), a small <strong>test or pilot</strong> before a big bet, and a clear view of <strong>cash flow</strong> and risk.</p>'],
            ['Splitting the work', '<p>Partner A handles <strong>market and marketing</strong> (customer, competition, promotion). Partner B handles <strong>money and operations</strong> (costs, break-even, funding, staffing). Merge into one recommendation with 8 minutes left.</p>'],
            ['What judges look for', '<p>Realistic thinking about cash and the owner\'s time, a recommendation that fits the business\'s size, numbers that make sense and confident answers when the judge pushes back.</p>']
          ],
          vocab: [['Value proposition', 'A short statement of why customers should choose your product.'], ['Break-even point', 'The sales level where total revenue equals total costs.'], ['Burn rate', 'How fast a startup spends its cash each month.'], ['Runway', 'How many months a startup can operate before cash runs out.'], ['Minimum viable product (MVP)', 'The simplest version of a product that can test whether customers want it.']],
          formulas: [['Break-even units', 'Fixed costs ÷ (Price − Variable cost per unit)', '$24,000 ÷ ($20 − $8) = 2,000 units'], ['Runway', 'Cash on hand ÷ Monthly burn rate', '$150,000 ÷ $25,000 = 6 months'], ['Post-money valuation', 'Investment ÷ Ownership % given', '$100,000 ÷ 20% = $500,000']],
          notes: ['Test small before betting big: a pilot, pop-up or MVP is often the smartest first step.', 'Always mention the owner\'s time and cash, not just the idea.'],
          cheat: ['Problem, analysis, numbers, recommendation, 90-day plan', 'Break-even = fixed ÷ (price − variable)', 'Runway = cash ÷ burn rate', 'Pilot before a big bet', 'A: market side, B: money side']
        },
        questions: [
          ['Fixed costs are $24,000, the price is $20 and variable cost is $8 per unit. Break-even is:', ['1,200 units', '3,000 units', '2,000 units', '800 units'], 2, '$24,000 ÷ ($20 − $8) = 2,000 units.'],
          ['A product sells for $15 with a $6 variable cost. Its contribution margin per unit is:', ['$9', '$21', '$6', '$2.50'], 0, 'Contribution margin = $15 − $6 = $9 toward fixed costs and profit.'],
          ['A startup has $150,000 in cash and spends $25,000 more than it earns each month. Its runway is:', ['25 months', '4 months', '12 months', '6 months'], 3, '$150,000 ÷ $25,000 = 6 months before cash runs out.'],
          ['An investor offers $100,000 for 20% of a company. The post-money valuation is:', ['$120,000', '$500,000', '$200,000', '$2,000,000'], 1, '$100,000 ÷ 0.20 = $500,000.'],
          ['Starting a business using personal savings and early sales instead of outside investors is:', ['Bootstrapping', 'Franchising', 'Leveraging', 'Licensing'], 0, 'Bootstrapping keeps full ownership but limits how fast you can grow.'],
          ['A wealthy individual who invests in early-stage startups in exchange for ownership is a(n):', ['Loan officer', 'Venture capital firm', 'Angel investor', 'Underwriter'], 2, 'Angels invest their own money, often before venture capital firms get involved.'],
          ['Collecting small pledges from many backers online in exchange for early products is:', ['Equity financing from a bank', 'Rewards-based crowdfunding', 'A line of credit', 'Factoring'], 1, 'Rewards crowdfunding raises money and tests demand at the same time.'],
          ['A meal-kit startup shifts from selling to families to selling to offices after poor results. This is a:', ['Pivot', 'Merger', 'Liquidation', 'Recall'], 0, 'A pivot changes direction based on what the business has learned.'],
          ['Launching a simple version of an app to see if customers will use it is building a(n):', ['Exit strategy', 'Franchise', 'Patent', 'Minimum viable product'], 3, 'An MVP tests demand before spending heavily.'],
          ['A study that checks whether a business idea is practical and likely to be profitable is a:', ['Feasibility study', 'Audit', 'Balance sheet', 'Recall notice'], 0, 'Feasibility studies examine the market, costs and risks before launch.'],
          ['When a founder sells more shares to investors, the founder\'s ownership percentage:', ['Increases', 'Stays the same', 'Decreases (dilution)', 'Doubles'], 2, 'New shares dilute existing owners\' percentages.'],
          ['In an ETDM case, the partner handling "money and operations" should be ready to explain:', ['Startup costs, break-even and how the plan is funded', 'Only the logo design', 'The judge\'s background', 'Every competitor\'s slogan'], 0, 'Judges expect the numbers behind the idea.'],
          ['The judge says, "That plan costs more than I have." The strongest response is to:', ['Repeat the same plan louder', 'Give up on the idea', 'Offer a smaller first phase or pilot that fits the budget', 'Suggest a payday loan'], 2, 'Scaling a plan to the owner\'s resources shows realistic thinking.'],
          ['A customer is worth $600 in profit over time and costs $150 to acquire. The LTV-to-CAC ratio is:', ['4 to 1', '1 to 4', '450 to 1', '6 to 1'], 0, '$600 ÷ $150 = 4. A ratio above about 3 to 1 is often seen as healthy.'],
          ['Which is usually the BEST first step before a small business signs a long, expensive lease for a second location?', ['Hire a full staff', 'Order all equipment', 'Test demand in that area, such as with a pop-up or events', 'Announce the opening online'], 2, 'Testing reduces the risk of a costly mistake.'],
          ['Which part of a business plan is written last but placed first?', ['The appendix', 'The executive summary', 'The financial statements', 'The table of contents'], 1, 'The executive summary sums up the whole plan, so it is easiest to write at the end.']
        ]
      }
    },
    questions: {
      entgrowth: [
        ['A franchisee pays the franchisor a regular percentage of sales. This payment is a:', ['Royalty', 'Dividend', 'Tariff', 'Commission'], 0, 'Royalties pay for continued use of the brand and support.'],
        ['Which business form protects owners from personal liability while letting profits pass through to their personal taxes?', ['Sole proprietorship', 'General partnership', 'Limited liability company (LLC)', 'Cooperative only'], 2, 'An LLC limits personal liability and usually has pass-through taxation.'],
        ['When a business hires its first employee, the owner must start:', ['Paying dividends', 'Withholding and paying payroll taxes', 'Issuing stock', 'Filing a patent'], 1, 'Employers withhold income and payroll taxes and pay their share.'],
        ['Working capital equals:', ['Total assets − total liabilities', 'Revenue − expenses', 'Cash + equipment', 'Current assets − current liabilities'], 3, 'It shows whether a business can cover short-term bills.'],
        ['A growing business has strong sales but customers take 60 days to pay. Its biggest risk is:', ['Too much cash', 'A cash flow shortage', 'Too few customers', 'Low demand'], 1, 'Sales on credit do not pay bills until the cash arrives.'],
        ['A supplier lets a store pay for inventory 30 days after delivery. This is:', ['Trade credit', 'Venture capital', 'A grant', 'Equity'], 0, 'Trade credit is a common short-term financing source for small businesses.'],
        ['Setting a low price at launch to quickly win market share is:', ['Price skimming', 'Prestige pricing', 'Penetration pricing', 'Odd pricing'], 2, 'Penetration pricing trades early margin for fast growth.'],
        ['Setting a high price at launch for an innovative product, then lowering it later, is:', ['Penetration pricing', 'Price skimming', 'Bundle pricing', 'Loss leader pricing'], 1, 'Skimming earns more from eager early buyers first.'],
        ['A business that sells mainly to other businesses is called:', ['B2C', 'C2C', 'Nonprofit', 'B2B'], 3, 'Business-to-business sales are often larger and involve longer decisions.'],
        ['Talking to potential customers to confirm they have the problem your product solves is:', ['Customer validation', 'Liquidation', 'Underwriting', 'Auditing'], 0, 'Validation reduces the risk of building something nobody wants.'],
        ['A plan for who will run a family business when the owner retires is a:', ['Marketing plan', 'Succession plan', 'Budget', 'Franchise agreement'], 1, 'Succession planning protects the business and its value.'],
        ['A larger company buys a small startup. For the founder, this is an exit through:', ['Acquisition', 'Bankruptcy', 'Bootstrapping', 'Licensing'], 0, 'Being acquired is a common exit for successful startups.'],
        ['Allowing another company to use your brand or technology for a fee is:', ['Franchising a new location yourself', 'Licensing', 'Merging', 'Downsizing'], 1, 'Licensing earns income without building new operations.'],
        ['A bakery can bake only 500 loaves a day but gets orders for 800. Its main growth limit is:', ['Demand', 'Pricing', 'Production capacity', 'Branding'], 2, 'Capacity must grow, through equipment, staff or shifts, before sales can.'],
        ['A new business owner who keeps business and personal money in the same account mainly risks:', ['Higher sales', 'Messy records and tax problems', 'Lower rent', 'Faster growth'], 1, 'Separate accounts make bookkeeping, taxes and liability protection easier.'],
        ['Which is an intangible resource that can give a small business a competitive advantage?', ['A delivery van', 'A strong reputation for service', 'A cash register', 'Office chairs'], 1, 'Reputation is hard for competitors to copy.']
      ]
    },
    flashcards: [
      ['Break-even point', 'The sales level where revenue equals total costs: fixed ÷ (price − variable).', 'etdm_case'],
      ['Contribution margin', 'Price minus variable cost per unit; what each sale adds toward fixed costs.', 'etdm_case'],
      ['Burn rate', 'How much more cash a startup spends than it brings in each month.', 'etdm_case'],
      ['Runway', 'Months until cash runs out: cash on hand ÷ burn rate.', 'etdm_case'],
      ['Minimum viable product', 'A simple first version of a product used to test demand.', 'etdm_case'],
      ['Pivot', 'Changing a business\'s direction based on what it learned.', 'etdm_case'],
      ['Angel investor', 'An individual who invests personal money in early-stage startups.', 'entgrowth'],
      ['Bootstrapping', 'Funding a business with savings and sales instead of outside investors.', 'entgrowth'],
      ['Dilution', 'The drop in an owner\'s percentage when new shares are sold.', 'entgrowth'],
      ['Working capital', 'Current assets minus current liabilities.', 'entgrowth']
    ],
    scenarios: [
      ['etdm-p1', 'The Leaky Subscription', 'Intermediate', YOU + 'co-owners of a snack subscription box business.', 'Ms. Whitaker, 45, a local investor considering a $50,000 investment.',
        'Your box costs $25 a month and has 1,200 subscribers. You gain about 200 new subscribers a month through ads costing $40 each, but about 15% of subscribers cancel every month, mostly after the second box. Ms. Whitaker wants to know whether her money should go to more ads or something else.',
        ['Explain the churn problem and what it costs the business.', 'Analyze why customers might be canceling.', 'Recommend how to use the $50,000.', 'Explain the measures you will report to the investor.'],
        [['How many subscribers are you losing?', 'About 180 a month at 15%, so the 200 new ones barely cover the losses.'], ['Why not just spend more on ads?', 'More ads into a leaky bucket wastes money. Fix retention first.'], ['Why do people cancel?', 'Survey them. Common reasons are repeats, price or snacks they do not like.'], ['What would you change?', 'Let subscribers pick snacks, add a cheaper plan and offer a reward at month three.'], ['What will you report to me?', 'Monthly churn, cost to acquire a customer and how long customers stay.']],
        'I like your snack box, but I see a lot of people canceling. If I give you fifty thousand dollars, what will you do with it?'],
      ['etdm-p2', 'The Big Contract', 'Advanced', YOU + 'owners of a three-person landscaping company.', 'Mr. Petrakis, 60, a retired business owner who mentors local entrepreneurs.',
        'A property management firm offers a two-year contract worth $240,000 a year to maintain 15 apartment complexes. Your current revenue is $180,000 a year. Taking it would require $60,000 in equipment and four new workers. The firm pays its bills 60 days after each month\'s work.',
        ['Analyze the opportunity and the risks of the contract.', 'Explain the cash flow challenge of the 60-day payment terms.', 'Recommend how to finance the equipment and payroll.', 'Recommend whether to accept and what to negotiate.'],
        [['This more than doubles your business. What scares you?', 'Paying four workers for two months before the first check arrives, and relying on one big customer.'], ['How would you pay for the equipment?', 'An equipment loan or lease so cash stays free for payroll.'], ['What would you negotiate?', 'Payment in 30 days, a deposit, or a gradual start with fewer complexes.'], ['What if they cancel after a year?', 'Get a cancellation notice period in the contract and keep serving current clients.'], ['So, yes or no?', 'Yes, if terms and financing cover the cash gap. Otherwise, negotiate a smaller start.']],
        'A big property company wants you to take care of fifteen apartment complexes. It is more than you make now. Should you take it?'],
      ['etdm-p3', 'The Retail Offer', 'Intermediate', YOU + 'founders of a handmade candle company that sells online.', 'Ms. Sandoval, 38, a regional buyer for a home goods store chain.',
        'Ms. Sandoval wants 5,000 candles for 60 stores within 10 weeks. She will pay $9 per candle; you sell them online for $22. Your cost to make one is $5.50. You can currently make about 300 candles a week by hand in a rented kitchen.',
        ['Calculate the profit per candle and for the whole order.', 'Analyze whether you can meet the order on time.', 'Explain the benefits and risks of selling through a retailer.', 'Recommend a response to the offer and what to negotiate.'],
        [['Is $9 enough for you?', 'It leaves $3.50 per candle, about $17,500 on the order. Lower than online, but much bigger volume.'], ['Can you make 5,000 in 10 weeks?', 'Not at 300 a week. That is only 3,000. We need help, more space or a later delivery date.'], ['What do you want from us?', 'A split delivery, a slightly higher price or a smaller first order.'], ['Won\'t this hurt your online sales?', 'It may help. More people will see the brand in stores.'], ['What if the candles do not sell in our stores?', 'Agree on a reorder process and a fair return or markdown policy before signing.']],
        'I love your candles and want them in sixty stores, five thousand candles in ten weeks at nine dollars each. Can you do it?'],
      ['etdm-p4', 'Investor or Loan?', 'Advanced', YOU + 'co-founders of a mobile phone repair startup.', 'Mr. Huang, 52, a small business advisor.',
        'You need $200,000 to open two more repair kiosks. An investor offers the full amount for 40% of the company. A bank offers a $120,000 loan at 9% over five years if both of you personally guarantee it. A crowdfunding campaign might raise $30,000 to $50,000. The business earns $70,000 a year in profit.',
        ['Calculate the valuation implied by the investor\'s offer.', 'Compare equity, debt and crowdfunding for this business.', 'Recommend a funding plan, possibly a mix.', 'Explain the risks and how you will manage them.'],
        [['What is the investor saying you are worth?', '$200,000 ÷ 40% = $500,000 after the investment.'], ['Is giving up 40% too much?', 'It is a big share of future profits and control. A mix could lower it.'], ['Can you afford loan payments?', 'Yes, $120,000 at 9% over five years is about $30,000 a year, well under the $70,000 profit, but it is still a risk.'], ['What does a personal guarantee mean for you?', 'If the business cannot repay, the bank can come after our personal assets.'], ['What is your final plan?', 'For example, the loan plus crowdfunding to start, then investors later at a higher value.']],
        'You need two hundred thousand dollars and you have three ways to get it. Walk me through which one you would choose and why.']
    ],
    blueprint: BP('pbm', { entgrowth: 20, etdm_case: 8 }, { entgrowth: 20, etdm_case: 8, law: 10, comm: 10, econ: 12, mgmt: 20, ops: 20 })
  });

  /* ---------------- Financial Services TDM ---------------- */
  PFL_PLUS('ftdm', {
    topics: {
      ftdm_case: {
        name: 'Financial Services Case Strategy', look: 'credit',
        guide: {
          icon: '💼',
          intro: 'How to attack a Financial Services case: learn the client\'s goals, run the key numbers and recommend products that fit, while staying ethical and compliant.',
          sections: [
            ['The event in one minute', '<p>Two partners, often advisors or managers at a bank, credit union, investment or insurance firm, get one case, <strong>30 minutes to prepare</strong> and up to <strong>15 minutes with the judge</strong>. Both partners take the Finance cluster exam.</p>'],
            ['A structure that works', '<ol><li><strong>Needs:</strong> the client\'s or company\'s goals, timeline and risk tolerance.</li><li><strong>Numbers:</strong> budget, debt-to-income, interest, returns, costs.</li><li><strong>Options:</strong> two or three products or strategies.</li><li><strong>Recommendation:</strong> the best fit and why it is suitable.</li><li><strong>Compliance and trust:</strong> disclosures, privacy, fees explained.</li><li><strong>Follow-up:</strong> how and when you will review the plan.</li></ol>'],
            ['Numbers worth knowing', '<p>Simple and compound interest, the <strong>Rule of 72</strong>, <strong>debt-to-income</strong> and <strong>loan-to-value</strong> ratios, APR versus APY, and the idea that higher potential return usually means higher risk.</p>'],
            ['Splitting the work', '<p>Partner A covers <strong>analysis and numbers</strong>. Partner B covers <strong>products, client communication and compliance</strong>. Both should be able to explain the final recommendation in plain language.</p>'],
            ['What judges look for', '<p>Recommendations that fit the client, not the firm\'s sales goals; clear explanations without jargon; awareness of risk, fees and regulation; and a plan to keep the relationship going.</p>']
          ],
          vocab: [['Fiduciary', 'Someone legally required to act in a client\'s best interest.'], ['Suitability', 'Whether a product fits a client\'s goals, timeline and risk tolerance.'], ['Risk tolerance', 'How much ups and downs in value a person can accept.'], ['Debt-to-income ratio', 'Monthly debt payments ÷ gross monthly income.'], ['Loan-to-value ratio', 'Loan amount ÷ value of the asset securing it.']],
          formulas: [['Rule of 72', '72 ÷ Interest rate = Years to double', '72 ÷ 8 = 9 years'], ['Compound interest', 'Principal × (1 + rate)^years', '$1,000 × 1.05² = $1,102.50'], ['Debt-to-income', 'Monthly debt payments ÷ Gross monthly income × 100', '$1,500 ÷ $5,000 × 100 = 30%'], ['Loan-to-value', 'Loan ÷ Property value × 100', '$180,000 ÷ $225,000 × 100 = 80%']],
          notes: ['Always explain fees and risks. Judges notice when a team pushes a product without disclosing the downsides.'],
          cheat: ['Needs, numbers, options, recommendation, compliance, follow-up', 'Rule of 72: 72 ÷ rate', 'DTI = debt payments ÷ gross income', 'Suitability first, sales second', 'A: numbers, B: products + compliance']
        },
        questions: [
          ['By the Rule of 72, an investment growing 8% a year takes about how long to double?', ['6 years', '9 years', '12 years', '8 years'], 1, '72 ÷ 8 = 9 years.'],
          ['$1,000 earns 5% interest compounded yearly for 2 years. The balance is:', ['$1,100.00', '$1,050.00', '$1,102.50', '$1,125.00'], 2, '$1,000 × 1.05 × 1.05 = $1,102.50.'],
          ['A borrower pays $1,500 a month in debt and earns $5,000 a month before taxes. The debt-to-income ratio is:', ['30%', '33%', '3.3%', '70%'], 0, '$1,500 ÷ $5,000 = 30%.'],
          ['A buyer borrows $180,000 to buy a $225,000 home. The loan-to-value ratio is:', ['125%', '45%', '20%', '80%'], 3, '$180,000 ÷ $225,000 = 80%.'],
          ['An advisor legally required to put the client\'s interests ahead of their own is a:', ['Fiduciary', 'Broker-dealer only', 'Teller', 'Underwriter'], 0, 'Fiduciaries must act in the client\'s best interest.'],
          ['A 70-year-old retiree who needs steady income is advised to put all savings in a risky startup stock. This mainly violates:', ['The Rule of 72', 'Diversification only', 'Suitability', 'Liquidity rules for banks'], 2, 'The product does not fit the client\'s age, goals or risk tolerance.'],
          ['Most experts suggest an emergency fund covering about:', ['One week of expenses', '3 to 6 months of expenses', '5 years of income', 'One month of rent only'], 1, 'An emergency fund prevents borrowing when surprises happen.'],
          ['FDIC insurance covers deposits up to:', ['$100,000 per bank', '$1 million per person', 'Unlimited amounts', '$250,000 per depositor, per insured bank, per ownership category'], 3, 'This standard limit protects most depositors if a bank fails.'],
          ['The factor that usually affects a credit score the most is:', ['Payment history', 'Number of bank accounts', 'Income', 'Age'], 0, 'Paying on time is the largest part of most scoring models.'],
          ['Roth IRA contributions are made with after-tax money, so qualified withdrawals in retirement are:', ['Taxed twice', 'Taxed as regular income', 'Tax-free', 'Not allowed'], 2, 'That is the key difference from a traditional IRA.'],
          ['Investing the same dollar amount every month regardless of price is called:', ['Market timing', 'Dollar-cost averaging', 'Day trading', 'Short selling'], 1, 'It buys more shares when prices are low and fewer when they are high.'],
          ['APY differs from APR because APY:', ['Includes the effect of compounding', 'Ignores interest', 'Is only for loans', 'Is always lower'], 0, 'APY shows the true yearly return on savings after compounding.'],
          ['A 25-year-old saving for retirement in 40 years can usually accept:', ['Only cash savings', 'No risk at all', 'More stock investments than someone near retirement', 'Only short-term bonds'], 2, 'A long time horizon gives more time to recover from market drops.'],
          ['In an FTDM case, the partner covering compliance should mention:', ['Ways to avoid disclosures', 'Hidden fees', 'Only the products with the highest commission', 'Clear disclosures, privacy protection and following lending rules'], 3, 'Trust and regulation are central in financial services.'],
          ['Term life insurance differs from whole life because term:', ['Covers a set period and usually costs less', 'Lasts forever', 'Builds large cash value', 'Has no premiums'], 0, 'Term is often the most affordable way to protect a young family.'],
          ['A client asks about a product you do not fully understand. You should:', ['Guess confidently', 'Say you will confirm the details and follow up', 'Change the subject', 'Tell them it is too complicated'], 1, 'Honesty and follow-up build client trust.']
        ]
      }
    },
    questions: {
      finsvc: [
        ['A mortgage whose interest rate can change after an initial period is a(n):', ['Fixed-rate mortgage', 'Adjustable-rate mortgage', 'Balloon loan only', 'Reverse mortgage'], 1, 'ARMs often start lower but can rise later.'],
        ['Credit unions differ from banks mainly because they are:', ['Owned by members and not-for-profit', 'Owned by the government', 'Not allowed to make loans', 'Uninsured'], 0, 'Member ownership lets credit unions return value through rates and fees.'],
        ['Deposits at federally insured credit unions are protected by the:', ['FDIC', 'SEC', 'NCUA', 'IRS'], 2, 'The National Credit Union Administration insures credit union deposits.'],
        ['The Truth in Lending Act requires lenders to:', ['Approve every loan', 'Lend at 0%', 'Hide fees until closing', 'Clearly disclose the APR and total finance charges'], 3, 'Disclosure helps borrowers compare loans.'],
        ['The Equal Credit Opportunity Act prohibits lenders from:', ['Checking credit scores', 'Discriminating based on race, sex, age, marital status and other protected traits', 'Charging any interest', 'Requiring collateral'], 1, 'Lending decisions must be based on creditworthiness.'],
        ['The federal agency created to protect consumers in financial products is the:', ['CFPB', 'FAA', 'EPA', 'FCC'], 0, 'The Consumer Financial Protection Bureau writes and enforces many consumer finance rules.'],
        ['Requiring a password plus a code sent to a phone is:', ['Encryption only', 'Phishing', 'Two-factor authentication', 'Underwriting'], 2, 'A second factor makes accounts much harder to break into.'],
        ['An email pretending to be from a bank that asks customers to "verify" their password is:', ['Phishing', 'Cross-selling', 'A wire transfer', 'Escrow'], 0, 'Banks warn customers never to share passwords through email links.'],
        ['Electronic transfers like direct deposit of paychecks usually move through the:', ['Stock exchange', 'ACH network', 'Post office', 'FDIC'], 1, 'The Automated Clearing House handles many routine electronic payments.'],
        ['The process a lender uses to judge whether to approve a loan and on what terms is:', ['Amortization', 'Arbitration', 'Escrow', 'Underwriting'], 3, 'Underwriters review income, credit, debt and collateral.'],
        ['A car that secures an auto loan and can be repossessed if the borrower defaults is:', ['Collateral', 'Equity', 'A cosigner', 'A dividend'], 0, 'Collateral lowers risk for the lender.'],
        ['The Federal Reserve mainly influences the economy by:', ['Setting store prices', 'Managing money supply and interest rates', 'Collecting income taxes', 'Insuring credit unions'], 1, 'The Fed uses monetary policy to manage inflation and employment.'],
        ['A major risk of peer-to-peer payment apps for customers is:', ['Payments are always reversible', 'They charge 20% fees', 'Sending money to a scammer can be hard to recover', 'They cannot send money'], 2, 'Many app payments work like cash, so customers must verify recipients.'],
        ['A bank offering a low-fee "second chance" checking account mainly aims to serve:', ['Large corporations', 'People who were denied accounts in the past', 'Only investors', 'Wealthy retirees'], 1, 'Second-chance accounts bring underserved customers into banking.'],
        ['Explaining a product\'s fees in plain language before a customer signs mainly builds:', ['Trust and fewer complaints', 'Higher hidden revenue', 'Longer wait times', 'Regulatory penalties'], 0, 'Transparency reduces complaints and supports compliance.']
      ]
    },
    flashcards: [
      ['Fiduciary', 'An advisor legally required to act in the client\'s best interest.', 'ftdm_case'],
      ['Suitability', 'How well a product fits a client\'s goals, timeline and risk tolerance.', 'ftdm_case'],
      ['Rule of 72', '72 ÷ interest rate ≈ years for money to double.', 'ftdm_case'],
      ['Debt-to-income ratio', 'Monthly debt payments ÷ gross monthly income.', 'ftdm_case'],
      ['Loan-to-value ratio', 'Loan amount ÷ value of the property securing it.', 'ftdm_case'],
      ['APY', 'Annual percentage yield: the yearly return including compounding.', 'ftdm_case'],
      ['Dollar-cost averaging', 'Investing a fixed amount on a regular schedule regardless of price.', 'finsvc'],
      ['Truth in Lending Act', 'Law requiring lenders to disclose the APR and finance charges.', 'finsvc'],
      ['Underwriting', 'Evaluating a borrower\'s risk to decide whether and how to lend.', 'finsvc'],
      ['Two-factor authentication', 'Login security that needs a password plus a second check, like a code.', 'finsvc']
    ],
    scenarios: [
      ['ftdm-p1', 'The Branch That Left', 'Intermediate', YOU + 'business development managers at a community credit union.', 'Ms. Castellano, 57, the credit union\'s chief executive officer.',
        'The only bank branch in a nearby small town closed last month. About 3,000 residents and 120 small businesses now drive 25 minutes to bank. The credit union is considering serving the town but has never made small business loans. Opening a full branch would cost $600,000; a shared-space mini branch would cost $90,000.',
        ['Explain the opportunity and the community need.', 'Compare a full branch, a mini branch and digital-only service.', 'Explain the risks of starting small business lending.', 'Recommend a plan and how to measure success.'],
        [['Is this town worth it?', 'Yes, if enough residents join. Thousands of people and businesses need a nearby option.'], ['Which option would you choose?', 'Start with the mini branch plus strong mobile banking, then grow if membership grows.'], ['We have never made business loans. Is that risky?', 'Yes. Hire or train an experienced lender, start with small loans and set clear lending standards.'], ['How do we get people to join?', 'Community events, help for businesses that lost their bank and simple account switching.'], ['How will we know it is working?', 'New members, deposits, loans made, loan defaults and branch visits.']],
        'The bank in the next town over just closed and people are frustrated. Should we move in, and if so, how?'],
      ['ftdm-p2', 'The New Nurse', 'Beginner', YOU + 'financial advisors at a bank.', 'Mr. Okoro, 23, a newly hired nurse and a new bank customer.',
        'Mr. Okoro just started a job paying $62,000 a year and received a $10,000 signing bonus. He has $28,000 in student loans at 5%, a $3,000 credit card balance at 24% and no emergency savings. His employer matches retirement contributions up to 4% of pay, but he has not enrolled.',
        ['Identify his financial goals and priorities.', 'Recommend how to use the $10,000 bonus.', 'Explain the value of the employer retirement match.', 'Recommend a simple monthly plan and follow-up.'],
        [['What should I do with my bonus first?', 'Pay off the 24% credit card, then start an emergency fund.'], ['Should I pay off my student loans early?', 'At 5%, it is fine to pay on schedule while building savings and investing.'], ['Why does the retirement match matter?', 'It is free money. Contributing 4% earns an extra 4% of pay, about $2,480 a year.'], ['How much should I keep for emergencies?', 'Aim for three to six months of expenses, built over time.'], ['How do I stay on track?', 'Automatic transfers, a simple budget and a review every six months.']],
        'I just got my first real job and a ten-thousand-dollar bonus. I have student loans and some credit card debt. Where do I even start?'],
      ['ftdm-p3', 'The Scam Wave', 'Advanced', YOU + 'fraud prevention and customer experience managers at a regional bank.', 'Ms. Grunwald, 54, the bank\'s chief risk officer.',
        'Losses from scams targeting older customers tripled this year to $1.4 million. Scammers pose as grandchildren or government agents and convince customers to send wire transfers or buy gift cards. Customers who lose money often blame the bank, and complaints are rising.',
        ['Explain how these scams work and why older customers are targeted.', 'Recommend steps tellers and systems can take to stop scams.', 'Recommend a customer education plan.', 'Explain how to balance protection with customer freedom and privacy.'],
        [['Customers send the money themselves. Why is this our problem?', 'Losses, complaints, regulators and trust all affect the bank.'], ['What can tellers do?', 'Train them to spot warning signs and ask caring questions before large or unusual transfers.'], ['What about technology?', 'Alerts for unusual transfers, a delay for first-time large wires and trusted-contact options.'], ['How do we teach customers?', 'Workshops at senior centers, mailers and short videos with real examples.'], ['Won\'t customers be annoyed if we slow their transfers?', 'Explain it is for their protection and keep the delays short and clear.']],
        'Scams against our older customers tripled this year. They send the money themselves, but they blame us. What do we do?'],
      ['ftdm-p4', 'Covering the Bakery', 'Intermediate', YOU + 'commercial insurance agents.', 'Mrs. Lindgren, 49, owner of a bakery with eight employees.',
        'Mrs. Lindgren\'s only coverage is a basic property policy on her ovens. She now delivers wedding cakes in a company van, rents the building and recently had a customer slip near the counter (no injury). Her budget for insurance is about $6,000 a year.',
        ['Identify the risks her bakery faces.', 'Explain the types of business insurance she needs.', 'Recommend coverage that fits her budget.', 'Explain other ways to reduce risk.'],
        [['What could actually go wrong?', 'Customer injuries, van accidents, employee injuries, fire, theft and having to close for repairs.'], ['What insurance do I need most?', 'General liability, commercial auto, workers\' compensation (required in most states with employees) and property.'], ['Can I afford all of this?', 'A business owner\'s policy bundles several coverages at a lower cost. Choose deductibles that fit your budget.'], ['What if a fire shuts me down for a month?', 'Business interruption coverage replaces lost income and helps pay bills.'], ['How can I lower my premiums?', 'Safety training, non-slip mats, good driving records and alarms.']],
        'Someone slipped in my bakery last week. They were fine, but it scared me. I only insure my ovens. What do I really need?']
    ],
    blueprint: BP('pfn', { finsvc: 15, ftdm_case: 5 }, { finsvc: 15, ftdm_case: 5, acct: 18, fa: 20, bank: 17, inv: 12, risk: 13 })
  });

  /* ---------------- Hospitality Services TDM ---------------- */
  PFL_PLUS('htdm', {
    topics: {
      htdm_case: {
        name: 'Hospitality Case Strategy & KPIs', look: 'income',
        guide: {
          icon: '🏨',
          intro: 'How to attack a Hospitality Services case: map the guest journey, read the key performance numbers and recommend changes that improve both guest satisfaction and profit.',
          sections: [
            ['The event in one minute', '<p>Two partners, usually managers or consultants for a hotel, resort, restaurant or venue, get one case, <strong>30 minutes to prepare</strong> and up to <strong>15 minutes with the judge</strong>. Both take the Hospitality and Tourism cluster exam.</p>'],
            ['A structure that works', '<ol><li><strong>The problem</strong> from the guest\'s point of view and the owner\'s.</li><li><strong>The numbers:</strong> occupancy, ADR, RevPAR, costs, reviews.</li><li><strong>Root causes</strong> along the guest journey.</li><li><strong>Recommendation:</strong> people, process and technology changes.</li><li><strong>Cost and payback</strong> of your plan.</li><li><strong>Measures</strong> you will track.</li></ol>'],
            ['Key performance indicators', '<p><strong>Occupancy</strong> = rooms sold ÷ rooms available. <strong>ADR</strong> = room revenue ÷ rooms sold. <strong>RevPAR</strong> = room revenue ÷ rooms available (or ADR × occupancy). Restaurants watch <strong>food cost %</strong> and <strong>labor cost %</strong>. Guest scores and online ratings show satisfaction.</p>'],
            ['Splitting the work', '<p>Partner A covers <strong>operations and numbers</strong> (staffing, costs, KPIs, payback). Partner B covers <strong>guest experience and marketing</strong> (service, reviews, promotion). Merge into one plan and practice the opening line together.</p>'],
            ['What judges look for', '<p>A plan that fixes the root cause, keeps the human touch, is affordable, trains staff and includes a clear way to measure results.</p>']
          ],
          vocab: [['Occupancy rate', 'Rooms sold ÷ rooms available.'], ['ADR', 'Average daily rate: room revenue ÷ rooms sold.'], ['RevPAR', 'Revenue per available room: room revenue ÷ rooms available.'], ['OTA', 'Online travel agency, a third-party booking site that charges a commission.'], ['Payback period', 'How long it takes for savings or new profit to repay an investment.']],
          formulas: [['Occupancy', 'Rooms sold ÷ Rooms available × 100', '160 ÷ 200 × 100 = 80%'], ['ADR', 'Room revenue ÷ Rooms sold', '$24,000 ÷ 160 = $150'], ['RevPAR', 'Room revenue ÷ Rooms available', '$24,000 ÷ 200 = $120'], ['Payback period', 'Investment ÷ Yearly savings', '$40,000 ÷ $10,000 = 4 years']],
          notes: ['Tie every idea to a stage of the guest journey and a number you will move.'],
          cheat: ['Occupancy = sold ÷ available', 'ADR = revenue ÷ sold', 'RevPAR = revenue ÷ available = ADR × occupancy', 'Payback = cost ÷ yearly savings', 'A: operations + numbers, B: guest + marketing']
        },
        questions: [
          ['A 200-room hotel sells 160 rooms tonight. Occupancy is:', ['80%', '75%', '125%', '40%'], 0, '160 ÷ 200 = 80%.'],
          ['A hotel earns $24,000 in room revenue from 160 rooms sold. ADR is:', ['$120', '$160', '$150', '$240'], 2, '$24,000 ÷ 160 = $150.'],
          ['The same 200-room hotel earns $24,000 in room revenue. RevPAR is:', ['$150', '$120', '$200', '$80'], 1, '$24,000 ÷ 200 rooms available = $120 (also $150 × 80%).'],
          ['A restaurant\'s food costs are $9,000 on $30,000 of food sales. Food cost percentage is:', ['33%', '3%', '21%', '30%'], 3, '$9,000 ÷ $30,000 = 30%.'],
          ['A $40,000 energy system saves a hotel $10,000 a year. The payback period is:', ['4 years', '2.5 years', '10 years', '40 years'], 0, '$40,000 ÷ $10,000 = 4 years.'],
          ['An OTA charges an 18% commission on a $200 booking. The hotel pays:', ['$18', '$36', '$20', '$164'], 1, '0.18 × $200 = $36, which is why hotels push direct bookings.'],
          ['Which change raises RevPAR even if occupancy stays the same?', ['Selling fewer rooms', 'Lowering ADR', 'Raising ADR', 'Closing a floor'], 2, 'RevPAR = ADR × occupancy, so a higher ADR raises it.'],
          ['The best order for handling a guest complaint is:', ['Explain the policy, then listen', 'Listen, apologize, fix it, follow up', 'Offer a refund before listening', 'Send them to a manager immediately'], 1, 'Service recovery starts with listening and ends with checking that the fix worked.'],
          ['Net Promoter Score is based on asking guests:', ['How likely they are to recommend the business', 'How much they spent', 'Their room number', 'How long they stayed'], 0, 'NPS compares promoters with detractors.'],
          ['Selling more rooms than are available, expecting some no-shows, is:', ['Upselling', 'Yield pricing', 'Walking a guest', 'Overbooking'], 3, 'Hotels overbook carefully and must take care of any guest they cannot house.'],
          ['In an HTDM case, the partner covering "operations and numbers" should explain:', ['Staffing, costs, KPIs and payback of the plan', 'Only the decor', 'The judge\'s background', 'Competitor slogans'], 0, 'Judges expect the plan to make financial sense.'],
          ['A hotel\'s labor costs are $45,000 on $150,000 of revenue. Labor cost percentage is:', ['45%', '15%', '30%', '3.3%'], 2, '$45,000 ÷ $150,000 = 30%.'],
          ['Offering an arriving guest a room upgrade for a fee is:', ['Downselling', 'Overbooking', 'Comping', 'Upselling'], 3, 'Upselling raises revenue per guest when it adds real value.'],
          ['The judge says, "Your plan costs too much." The best response is to:', ['Repeat the plan', 'Show the payback or phase the plan to fit the budget', 'Drop all the ideas', 'Blame the budget'], 1, 'Phasing or proving payback shows business sense.'],
          ['Which is the BEST way to measure whether a new check-in process worked?', ['Count lobby plants', 'Ask one employee', 'Track check-in times, complaints and guest scores before and after', 'Check the weather'], 2, 'Before-and-after data proves impact.']
        ]
      }
    },
    questions: {
      hospsvc: [
        ['Software a hotel uses to manage reservations, check-ins and room status is a:', ['Point-of-sale system', 'Property management system', 'Payroll system', 'Learning system'], 1, 'The PMS is the hotel\'s central operating system.'],
        ['Hotel employees who deal directly with guests, like front desk agents, work in the:', ['Back of the house', 'Accounting office', 'Front of the house', 'Engineering department'], 2, 'Front-of-house staff shape first impressions.'],
        ['The standard number of towels or sheets a hotel keeps on hand per room is its:', ['Par level', 'Yield', 'Rack rate', 'Load factor'], 0, 'Par levels prevent shortages during busy times.'],
        ['A document detailing the menu, setup and timing for a banquet is a:', ['Purchase order', 'Guest folio', 'Room rate sheet', 'Banquet event order'], 3, 'The BEO keeps kitchen, setup and service teams aligned.'],
        ['Letting front desk staff solve guest problems up to a set dollar amount without asking a manager is:', ['Employee empowerment', 'Micromanagement', 'Overbooking', 'Outsourcing'], 0, 'Empowerment speeds up service recovery.'],
        ['A trained person who poses as a guest to evaluate service is a:', ['Concierge', 'Mystery shopper', 'Auditor', 'Bellhop'], 1, 'Mystery shoppers give honest, specific feedback.'],
        ['The hotel employee who books tours, restaurant tables and tickets for guests is the:', ['Housekeeper', 'Night auditor', 'Concierge', 'Engineer'], 2, 'Concierges personalize the stay.'],
        ['A loyalty program in hospitality mainly aims to:', ['Raise one-time prices', 'Reduce staff', 'Lower guest satisfaction', 'Encourage repeat stays and direct bookings'], 3, 'Members often book directly, saving commission costs.'],
        ['A hotel sales team that sells blocks of rooms for weddings and conferences works in:', ['Group sales', 'Housekeeping', 'Maintenance', 'Room service'], 0, 'Group business fills many rooms at once.'],
        ['Collecting guest preferences means the hotel must also:', ['Sell the data', 'Protect the data and use it only as promised', 'Share it on social media', 'Ignore privacy laws'], 1, 'Guests trust hotels that handle data responsibly.'],
        ['Which is the BEST response when a guest reports a food allergy at a hotel restaurant?', ['Guess which dishes are safe', 'Ask the guest to order elsewhere', 'Confirm ingredients with the kitchen and flag the order', 'Serve the dish and hope'], 2, 'Allergy safety needs a reliable process, not guesses.'],
        ['Training housekeepers to also help at the front desk during rush hours is:', ['Cross-training', 'Downsizing', 'Outsourcing', 'Overbooking'], 0, 'Cross-trained staff cover gaps during shortages.'],
        ['A hotel\'s posted maximum room price before any discounts is the:', ['ADR', 'RevPAR', 'Rack rate', 'Net rate'], 2, 'Most guests pay less than the rack rate after discounts.'],
        ['Guests in town for a long work project who need kitchens and laundry fit which product?', ['Hostels', 'Extended-stay hotels', 'Casino resorts', 'Bed and breakfasts only'], 1, 'Extended-stay properties are built for longer visits.'],
        ['Which practice best reduces no-shows for a hotel?', ['Removing confirmations', 'Charging no deposit ever', 'Hiding the cancellation policy', 'Requiring a card guarantee and sending reminders'], 3, 'Guarantees and reminders encourage guests to show up or cancel in time.']
      ]
    },
    flashcards: [
      ['Occupancy rate', 'Rooms sold ÷ rooms available.', 'htdm_case'],
      ['ADR', 'Average daily rate: room revenue ÷ rooms sold.', 'htdm_case'],
      ['RevPAR', 'Room revenue ÷ rooms available, or ADR × occupancy.', 'htdm_case'],
      ['OTA', 'Online travel agency that sells rooms for a commission.', 'htdm_case'],
      ['Payback period', 'Investment ÷ yearly savings or profit.', 'htdm_case'],
      ['Property management system', 'Hotel software for reservations, check-in and room status.', 'hospsvc'],
      ['Banquet event order', 'A document listing the menu, setup and timing for an event.', 'hospsvc'],
      ['Par level', 'The standard amount of an item kept on hand.', 'hospsvc'],
      ['Employee empowerment', 'Letting staff solve guest problems without waiting for a manager.', 'hospsvc'],
      ['Rack rate', 'A hotel\'s full posted room price before discounts.', 'hospsvc']
    ],
    scenarios: [
      ['htdm-p1', 'The Empty Dining Room', 'Intermediate', YOU + 'food and beverage consultants for a hotel group.', 'Ms. Ostrowski, 53, general manager of a 220-room business hotel.',
        'The hotel\'s full-service restaurant loses $180,000 a year. Breakfast is busy, but lunch and dinner are often nearly empty because guests eat at nearby chains or order delivery. Guests often ask for quick, healthy food they can take to their rooms or meetings.',
        ['Analyze why the restaurant is losing money.', 'Compare options such as a grab-and-go market, a smaller menu or a local partnership.', 'Recommend a new food and beverage concept.', 'Explain the costs, staffing changes and measures of success.'],
        [['Why don\'t guests eat here?', 'Price, slow service and a menu that does not fit busy business travelers.'], ['What would you replace it with?', 'Keep breakfast, and add a 24-hour grab-and-go market with fresh, healthy options.'], ['What happens to the staff?', 'Retrain them for the market, catering and meetings rather than cutting everyone.'], ['Will this make money?', 'Lower labor and waste costs, plus sales at all hours, should shrink the loss.'], ['How will you measure it?', 'Food and beverage profit, sales per guest and guest scores for food.']],
        'Our restaurant loses money every year. Breakfast is fine, but dinner is empty. Should we close it or change it?'],
      ['htdm-p2', 'Hooked on Booking Sites', 'Advanced', YOU + 'revenue and marketing managers for a 120-room beach hotel.', 'Mr. Whitlock, 58, the hotel\'s owner.',
        'Sixty-five percent of bookings come through online travel agencies that charge an 18% commission. The hotel\'s own website is slow and hard to use on phones, and it has no loyalty program. Last year, commissions cost the hotel about $520,000.',
        ['Explain the costs and benefits of selling through OTAs.', 'Recommend ways to move guests to direct booking.', 'Recommend improvements to the website and loyalty offerings.', 'Explain how to measure the shift and its savings.'],
        [['Why not just stop using booking sites?', 'They bring many guests who would never find us. Use them, but depend on them less.'], ['How do we get guests to book direct?', 'Offer perks only for direct bookings, like free parking or late checkout.'], ['What should we fix on the website?', 'Fast mobile booking, clear photos and the best-rate promise.'], ['What about returning guests?', 'A simple loyalty program and emails before the next season.'], ['What are we aiming for?', 'For example, cutting OTA share from 65% to 50% would save roughly $120,000 a year.']],
        'I paid over half a million dollars in commissions to booking websites last year. That makes me sick. How do we fix it?'],
      ['htdm-p3', 'Two Weddings, One Ballroom', 'Intermediate', YOU + 'event and guest relations managers at a resort.', 'Ms. Carrington, 61, the resort\'s director of sales.',
        'A booking error has two weddings scheduled in the same ballroom on the same Saturday, four months from now. Both couples have paid deposits. The resort has a smaller garden terrace and a partner hotel 10 minutes away with an open ballroom.',
        ['Explain how to communicate the error to both couples.', 'Recommend options for resolving the conflict.', 'Recommend fair compensation.', 'Recommend system changes to prevent double bookings.'],
        [['Which couple do we move?', 'The one who booked second is usually fair, but talk to both and see if one prefers another option.'], ['What do we offer?', 'A free upgrade, a discount and personal planning help, adjusted to how much the plan changes.'], ['What if they want to cancel?', 'Refund the deposit fully and help them find another venue.'], ['How do we keep this off social media?', 'Act fast, be honest and make the fix generous.'], ['How did this happen?', 'Bookings were tracked in two places. Use one shared system with approval steps.']],
        'We booked two weddings in the same ballroom on the same day. Both couples paid. I feel terrible. How do we fix this?'],
      ['htdm-p4', 'Losing to Vacation Rentals', 'Advanced', YOU + 'strategy consultants for a 90-room boutique hotel downtown.', 'Mr. Benedetti, 49, the hotel\'s managing partner.',
        'Weekend leisure bookings fell 20% in two years as families and groups switched to vacation rentals with kitchens and multiple bedrooms. The hotel still does well with weekday business travelers. Twelve rooms on one floor could be combined into six suites for about $300,000.',
        ['Analyze why leisure guests choose vacation rentals.', 'Identify the hotel\'s advantages over rentals.', 'Evaluate the suite conversion investment.', 'Recommend a strategy to win back weekend guests.'],
        [['Why are families leaving us?', 'Rentals offer more space, kitchens and lower cost per person for groups.'], ['What do we offer that rentals don\'t?', 'Daily cleaning, a front desk, safety, amenities, a restaurant and no surprise fees.'], ['Is the suite conversion worth $300,000?', 'Compare added suite revenue against lost room nights. Test demand with packages first.'], ['What else can we do?', 'Family packages, connecting rooms, kitchenettes and local experience bundles.'], ['How do we market this?', 'Show the full-service advantages and compare total costs honestly.']],
        'Families used to fill us on weekends. Now they rent houses online. Should I spend three hundred thousand dollars building suites?']
    ],
    blueprint: BP('pht', { hospsvc: 15, htdm_case: 5 }, { hospsvc: 15, htdm_case: 5, lodging: 20, food: 15, travel: 10, service: 20, hmkt: 15 })
  });

  /* ---------------- Marketing Management TDM ---------------- */
  PFL_PLUS('mtdm', {
    topics: {
      mtdm_case: {
        name: 'Marketing Plan Case Strategy', look: 'credit',
        guide: {
          icon: '📈',
          intro: 'How to attack a Marketing Management case: diagnose the situation, set measurable goals and build a focused plan with a budget, a timeline and metrics.',
          sections: [
            ['The event in one minute', '<p>Two marketing managers or consultants get one case, <strong>30 minutes to prepare</strong> and up to <strong>15 minutes with the judge</strong>, usually a marketing executive. Both partners take the Marketing cluster exam.</p>'],
            ['A structure that works', '<ol><li><strong>Situation:</strong> a quick SWOT and what the data says.</li><li><strong>Objective:</strong> one or two SMART goals.</li><li><strong>Target and positioning:</strong> who, and why they should choose you.</li><li><strong>Marketing mix:</strong> product, price, place and promotion choices.</li><li><strong>Budget and timeline:</strong> where the money goes and when.</li><li><strong>Metrics:</strong> how you will know it worked.</li></ol>'],
            ['Numbers worth knowing', '<p><strong>Market share</strong> = company sales ÷ total market sales. <strong>ROMI</strong> = (gross profit from marketing − marketing cost) ÷ marketing cost. <strong>Conversion rate</strong> = buyers ÷ visitors. <strong>CAC</strong> and <strong>customer lifetime value</strong>.</p>'],
            ['Splitting the work', '<p>Partner A owns <strong>analysis, target market and goals</strong>. Partner B owns <strong>the mix, budget and metrics</strong>. Rehearse the hand-offs so the plan sounds like one story.</p>'],
            ['What judges look for', '<p>A clear target, goals with numbers, a budget that adds up, choices backed by the case data and specific measures. Fewer, focused tactics beat a long list.</p>']
          ],
          vocab: [['SMART goal', 'Specific, measurable, achievable, relevant and time-bound.'], ['ROMI', 'Return on marketing investment.'], ['Conversion rate', 'The share of people who take a desired action, like buying.'], ['Positioning statement', 'A sentence that defines the target, the brand\'s category and why it is different.'], ['Integrated marketing communications', 'Coordinating all messages and channels so they tell one consistent story.']],
          formulas: [['Market share', 'Company sales ÷ Total market sales × 100', '$2M ÷ $25M × 100 = 8%'], ['ROMI', '(Gross profit from campaign − Campaign cost) ÷ Campaign cost × 100', '($80,000 − $50,000) ÷ $50,000 × 100 = 60%'], ['Conversion rate', 'Buyers ÷ Visitors × 100', '600 ÷ 20,000 × 100 = 3%']],
          notes: ['State one SMART goal early, then make every tactic serve it.'],
          cheat: ['Situation, SMART goal, target + positioning, mix, budget + timeline, metrics', 'Share = your sales ÷ market sales', 'ROMI = (profit − cost) ÷ cost', 'Focus beats a long tactic list', 'A: analysis + goals, B: mix + budget + metrics']
        },
        questions: [
          ['Which is a SMART marketing objective?', ['Increase brand awareness', 'Become the best brand', 'Increase online sales by 15% by December 31', 'Post more on social media'], 2, 'It is specific, measurable and time-bound.'],
          ['A company sells $2 million in a $25 million market. Its market share is:', ['8%', '12.5%', '80%', '2.5%'], 0, '$2M ÷ $25M = 8%.'],
          ['A $50,000 campaign produces $80,000 in gross profit. ROMI is:', ['160%', '30%', '60%', '37.5%'], 2, '($80,000 − $50,000) ÷ $50,000 = 60%.'],
          ['A website has 20,000 visitors and 600 buyers. The conversion rate is:', ['0.3%', '6%', '30%', '3%'], 3, '600 ÷ 20,000 = 3%.'],
          ['A customer spends $40 per purchase, buys 6 times a year and stays 3 years. Lifetime revenue is:', ['$240', '$720', '$120', '$1,440'], 1, '$40 × 6 × 3 = $720.'],
          ['Showing two versions of an ad to similar audiences to see which performs better is:', ['A/B testing', 'Focus grouping', 'Cannibalization', 'Positioning'], 0, 'A/B tests let data choose the winner.'],
          ['A positioning statement should include:', ['Every product feature', 'Employee names', 'The price history', 'The target, the category and the key point of difference'], 3, 'Positioning tells the target why the brand is the better choice.'],
          ['The usual order of the customer journey or funnel is:', ['Purchase, awareness, loyalty, consideration', 'Awareness, consideration, purchase, loyalty', 'Loyalty, purchase, awareness, consideration', 'Consideration, loyalty, awareness, purchase'], 1, 'People must know about a brand before they consider and buy it.'],
          ['A chart showing tasks across a launch timeline is a:', ['Gantt chart', 'Perceptual map', 'Pie chart', 'Organizational chart'], 0, 'Gantt charts show when each task starts and ends.'],
          ['Promoting heavily to consumers so they ask stores for the product is a:', ['Push strategy', 'Pull strategy', 'Skimming strategy', 'Penetration strategy'], 1, 'Pull strategies create consumer demand that pulls the product through stores.'],
          ['A new low-price version of a product takes sales away from the company\'s original version. This is:', ['Cannibalization', 'Diversification', 'Market development', 'Brand equity'], 0, 'Cannibalization shifts sales instead of growing them.'],
          ['Data the team gathers firsthand, like a survey of current customers, is:', ['Secondary research', 'Syndicated data', 'Primary research', 'Census data'], 2, 'Primary research is collected for the specific question.'],
          ['In an MTDM case, the partner handling "mix, budget and metrics" should make sure:', ['The budget adds up and each tactic has a measure', 'Every tactic gets equal money', 'No numbers are used', 'Metrics are left for later'], 0, 'Judges check that the plan is affordable and measurable.'],
          ['The judge asks, "Why not use TV ads?" The strongest answer:', ['TV is always bad', 'Explains how the chosen channels reach the target more efficiently for the budget', 'Agrees to add TV without thinking', 'Says the team forgot about TV'], 1, 'Tie channel choices to the target and budget.'],
          ['Making sure ads, social posts, packaging and store displays share one message is:', ['Cannibalization', 'Price skimming', 'Market penetration', 'Integrated marketing communications'], 3, 'Consistency makes each message reinforce the others.'],
          ['A brand\'s best first step when sales fall for unclear reasons is to:', ['Cut the price in half', 'Fire the ad agency', 'Research customers and sales data to find the cause', 'Launch a new logo'], 2, 'Diagnose before prescribing.']
        ]
      }
    },
    questions: {
      mktmgmt: [
        ['In the BCG matrix, a product with high market share in a slow-growing market is a:', ['Star', 'Cash cow', 'Question mark', 'Dog'], 1, 'Cash cows generate steady cash that can fund other products.'],
        ['In the BCG matrix, a product with low share in a fast-growing market is a:', ['Question mark', 'Cash cow', 'Dog', 'Star'], 0, 'Question marks need investment decisions: grow them or drop them.'],
        ['The added value a strong brand name gives a product is:', ['Market share', 'Brand equity', 'Markup', 'Distribution'], 1, 'Brand equity lets companies charge more and launch new products more easily.'],
        ['A cookie brand launching its own ice cream is an example of:', ['Brand extension', 'Cannibalization', 'Market penetration', 'Repositioning'], 0, 'Brand extensions use a known name in a new category.'],
        ['Two brands teaming up on one product, like a cereal flavored after a candy, is:', ['Private labeling', 'Licensing to competitors', 'Co-branding', 'Downsizing'], 2, 'Co-branding combines the appeal of both brands.'],
        ['During the maturity stage of the product life cycle, marketers usually focus on:', ['Creating awareness for a brand-new idea', 'Defending share and finding new uses or segments', 'Pulling the product immediately', 'Raising prices sharply'], 1, 'Competition is intense and growth slows in maturity.'],
        ['A diagram that shows how customers see brands on two attributes, like price and quality, is a:', ['Gantt chart', 'Perceptual map', 'Sales forecast', 'Flowchart'], 1, 'Perceptual maps reveal gaps and crowded spots in a market.'],
        ['Dividing a market by lifestyle, values and interests is:', ['Psychographic segmentation', 'Geographic segmentation', 'Demographic segmentation', 'Mass marketing'], 0, 'Psychographics describe why people buy.'],
        ['The percentage of customers who stop buying or cancel during a period is the:', ['Conversion rate', 'Market share', 'Churn rate', 'Penetration rate'], 2, 'Lower churn means customers stay longer.'],
        ['A complete review of a company\'s marketing goals, strategies and results is a:', ['Marketing audit', 'Tax audit', 'Press release', 'Patent search'], 0, 'Audits find what is working and what should change.'],
        ['A brand that focuses on a small, specific group, like gear for left-handed golfers, uses:', ['Mass marketing', 'Niche marketing', 'Undifferentiated marketing', 'Penetration pricing'], 1, 'Niche marketing serves a narrow segment very well.'],
        ['Which is an ethical concern in marketing?', ['Targeting with honest offers', 'Using customer data without clear consent', 'Testing ads', 'Setting goals'], 1, 'Customers expect transparency about how their data is used.'],
        ['A key performance indicator (KPI) is:', ['A measurable value that shows progress toward a goal', 'A type of logo', 'A pricing law', 'An advertising slogan'], 0, 'KPIs turn goals into numbers you can track.'],
        ['Making a product stand out from competitors through unique features or service is:', ['Differentiation', 'Commoditization', 'Liquidation', 'Standardization'], 0, 'Differentiation gives customers a reason to choose you.'],
        ['When a market is crowded and a brand cannot win on price, a strong strategy is often to:', ['Exit immediately', 'Copy the market leader exactly', 'Compete on a clear benefit for a specific target', 'Stop all promotion'], 2, 'Focused positioning beats a price war for smaller brands.']
      ]
    },
    flashcards: [
      ['SMART objective', 'A goal that is specific, measurable, achievable, relevant and time-bound.', 'mtdm_case'],
      ['ROMI', '(Gross profit from marketing − marketing cost) ÷ marketing cost.', 'mtdm_case'],
      ['Market share', 'A company\'s sales ÷ total market sales.', 'mtdm_case'],
      ['Conversion rate', 'Buyers ÷ visitors (or prospects), as a percent.', 'mtdm_case'],
      ['Pull strategy', 'Promoting to consumers so they demand the product from stores.', 'mtdm_case'],
      ['Cannibalization', 'When a new product takes sales from the company\'s existing products.', 'mtdm_case'],
      ['BCG matrix', 'A tool sorting products into stars, cash cows, question marks and dogs.', 'mktmgmt'],
      ['Cash cow', 'A high-share product in a slow-growth market that generates steady cash.', 'mktmgmt'],
      ['Brand extension', 'Using an existing brand name on a product in a new category.', 'mktmgmt'],
      ['Perceptual map', 'A chart showing how customers see brands on two attributes.', 'mktmgmt']
    ],
    scenarios: [
      ['mtdm-p1', 'Losing Shelf Space', 'Intermediate', YOU + 'brand managers for a plant-based snack company.', 'Ms. Delgado-Price, 51, the company\'s chief marketing officer.',
        'A national grocery chain warned that it will cut the brand from 4 shelf facings to 2 unless sales per store rise 20% in six months. Shoppers who try the chips rate them highly, but few know the brand. You have $250,000 to spend.',
        ['Analyze why sales are low despite strong ratings.', 'Set a SMART goal tied to the grocery chain\'s demand.', 'Recommend tactics and a budget split.', 'Explain how you will track progress week by week.'],
        [['If people like the chips, why aren\'t they buying?', 'Awareness and trial are low. Few shoppers notice the brand on the shelf.'], ['What is your goal?', 'Raise sales per store 20% within six months to keep our four facings.'], ['Where does the money go?', 'In-store sampling, digital coupons and displays in the chain\'s stores, plus targeted social ads.'], ['Why not a big national ad campaign?', 'The problem is in specific stores and the budget is limited, so spend where shoppers decide.'], ['How will we know it is working?', 'Weekly sales per store, coupon redemptions and repeat purchases from loyalty data.']],
        'The grocery chain says we lose half our shelf space unless sales jump twenty percent. People love the chips once they try them. What is your plan?'],
      ['mtdm-p2', 'New City, New Customers', 'Advanced', YOU + 'marketing managers for a regional pizza chain with 30 locations.', 'Mr. Faulkner, 56, the chain\'s president.',
        'The chain plans to open 5 restaurants in a city 200 miles away where nobody knows the brand. Two national chains and many local pizzerias already compete there. The marketing budget for the first year is $400,000.',
        ['Analyze the new market and the competition.', 'Recommend a target market and positioning.', 'Recommend a launch plan and budget for year one.', 'Explain the measures of success.'],
        [['How do we stand out?', 'Pick a clear position, like fresh local ingredients at a fair price or the fastest delivery.'], ['Who should we target first?', 'Families and college students near the new locations, based on research.'], ['What does the launch look like?', 'Pre-opening social buzz, free pizza events, local partnerships and delivery app promotions.'], ['How do we split $400,000?', 'Heavier spending in the first 90 days, then steady loyalty and digital spending.'], ['What does success look like?', 'Sales per store, repeat customers, app ratings and awareness surveys.']],
        'We are opening five restaurants in a city where nobody has heard of us, and there is plenty of pizza there already. How do we win?'],
      ['mtdm-p3', 'Selling Direct Without Angering Stores', 'Advanced', YOU + 'channel and marketing managers for a premium pet food brand.', 'Ms. Arnaud, 48, the brand\'s vice president of sales.',
        'The brand sells only through pet stores. Leadership wants to launch an online subscription that ships food directly to customers at the same price. Pet store owners have warned they may give the brand less shelf space if it competes with them.',
        ['Explain the benefits of a direct subscription.', 'Explain channel conflict and the risk to store partners.', 'Recommend a plan that grows direct sales while keeping retailers.', 'Explain how to measure the results.'],
        [['Why sell direct at all?', 'Customer data, steady repeat orders and higher margins.'], ['How do we keep pet stores happy?', 'Keep the same prices, offer store-only products and share some subscription credit with local stores.'], ['Could stores fill subscriptions?', 'Yes. Let customers pick up or have local stores deliver.'], ['What if a big store drops us?', 'Talk to key retailers before launch and roll out slowly.'], ['How will we measure it?', 'Subscriber growth, retailer sales, retailer feedback and total brand sales.']],
        'We want to sell our food directly online, but our pet store partners are not happy. How do we grow without losing them?'],
      ['mtdm-p4', 'Winning Back Younger Buyers', 'Intermediate', YOU + 'marketing managers for an outdoor gear brand.', 'Mr. Sato, 59, the company\'s chief executive officer.',
        'Sales to buyers under 30 fell 18% over two years. Research shows younger buyers see the brand as expensive and "for serious mountaineers," while they mostly want gear for day hikes, festivals and city use. The marketing budget is $300,000 for the year.',
        ['Analyze why younger buyers are drifting away.', 'Recommend product and positioning changes.', 'Recommend promotion channels and a budget split.', 'Explain the measures of success.'],
        [['Should we change who we are?', 'Keep the quality image, but show the gear in everyday adventures, not just extreme climbs.'], ['Do we need new products?', 'A lighter, lower-priced line for day hikes and city use could help.'], ['Where should the money go?', 'Short-form video, outdoor creators, campus clubs and event sponsorships.'], ['Will this hurt our loyal mountaineers?', 'Keep the pro line and its messaging, and add the new line beside it.'], ['How will we measure it?', 'Sales to buyers under 30, social engagement, brand perception surveys and new-customer share.']],
        'Younger customers think our brand is only for mountaineers. Sales to them are dropping. What do we do with three hundred thousand dollars?']
    ],
    blueprint: BP('pmk', { mktmgmt: 15, mtdm_case: 5 }, { mktmgmt: 15, mtdm_case: 5, mkt: 28, product: 15, price: 10, promo: 14, sell: 13 })
  });

  /* ---------------- Sports & Entertainment Marketing TDM ---------------- */
  PFL_PLUS('stdm', {
    topics: {
      stdm_case: {
        name: 'Sports & Entertainment Case Strategy', look: 'insurance',
        guide: {
          icon: '🏟️',
          intro: 'How to attack a Sports and Entertainment Marketing case: know the fans, know the revenue streams and build partnerships and promotions that can be measured.',
          sections: [
            ['The event in one minute', '<p>Two marketing managers for a team, league, venue, festival or entertainment brand get one case, <strong>30 minutes to prepare</strong> and up to <strong>15 minutes with the judge</strong>. Both take the Marketing cluster exam.</p>'],
            ['A structure that works', '<ol><li><strong>The goal:</strong> fill seats, grow fans, keep a sponsor, launch an event.</li><li><strong>Fans:</strong> which segments (casual, die-hard, families, out-of-market) and what they want.</li><li><strong>Revenue:</strong> tickets, sponsorship, media, merchandise, concessions, premium.</li><li><strong>Plan:</strong> pricing, promotions, partnerships and the fan experience.</li><li><strong>Measures:</strong> attendance, per-cap spending, engagement, sponsor results.</li></ol>'],
            ['Sponsorship thinking', '<p>A good deal fits both audiences, lists clear <strong>deliverables</strong>, includes <strong>activation</strong> (fans interact with the sponsor) and reports <strong>results</strong>. Watch for <strong>category exclusivity</strong> and <strong>ambush marketing</strong>.</p>'],
            ['Splitting the work', '<p>Partner A covers <strong>fans and the experience</strong> (segments, promotions, game-day or show-day ideas). Partner B covers <strong>money and partners</strong> (pricing, sponsorship value, revenue math, measurement).</p>'],
            ['What judges look for', '<p>Ideas that fit the specific fans, realistic revenue thinking, partnerships with measurable value and energy and creativity backed by numbers.</p>']
          ],
          vocab: [['Per capita spending', 'Average amount each attendee spends on concessions or merchandise.'], ['Category exclusivity', 'A promise that only one sponsor from a product category will be featured.'], ['Ambush marketing', 'A non-sponsor trying to associate itself with an event without paying.'], ['Licensing royalty', 'A percentage of sales paid to a team or brand for using its logo.'], ['Fan avidity', 'How intensely a fan follows and spends on a team or entertainment brand.']],
          formulas: [['Per capita spending', 'Total sales ÷ Attendance', '$72,000 ÷ 6,000 = $12'], ['Capacity utilization', 'Attendance ÷ Capacity × 100', '9,600 ÷ 12,000 × 100 = 80%'], ['Licensing royalty', 'Licensed sales × Royalty rate', '$500,000 × 10% = $50,000']],
          notes: ['Always explain what each partner (team and sponsor) gets out of a deal.'],
          cheat: ['Goal, fans, revenue, plan, measures', 'Per cap = sales ÷ attendance', 'Utilization = attendance ÷ capacity', 'Sponsorship: fit, deliverables, activation, results', 'A: fans + experience, B: money + partners']
        },
        questions: [
          ['Concessions sold $72,000 at a game with 6,000 fans. Per capita spending is:', ['$12', '$1.20', '$120', '$8.33'], 0, '$72,000 ÷ 6,000 = $12 per fan.'],
          ['A 12,000-seat arena draws 9,600 fans. Capacity utilization is:', ['96%', '125%', '80%', '20%'], 2, '9,600 ÷ 12,000 = 80%.'],
          ['Licensed merchandise sales are $500,000 with a 10% royalty. The team earns:', ['$5,000', '$50,000', '$500,000', '$450,000'], 1, '$500,000 × 0.10 = $50,000.'],
          ['A sponsor pays $150,000 and tracks $450,000 in sales from the deal. Each sponsorship dollar returned about:', ['$0.33', '$1', '$4.50', '$3'], 3, '$450,000 ÷ $150,000 = $3 in sales per dollar.'],
          ['A non-sponsor shoe brand hands out free hats outside a stadium during a big game, making fans think it is a sponsor. This is:', ['Ambush marketing', 'Activation', 'Licensing', 'Cause marketing'], 0, 'Ambush marketing borrows an event\'s attention without paying.'],
          ['A sponsorship contract promising that no other soft drink brand will be featured includes:', ['A morals clause', 'Category exclusivity', 'A naming right', 'A royalty'], 1, 'Exclusivity makes the sponsorship more valuable.'],
          ['Changing ticket prices based on demand, opponent and date is:', ['Fixed pricing', 'Bundling', 'Dynamic pricing', 'Penetration pricing'], 2, 'Dynamic pricing raises revenue for big games and fills seats for slow ones.'],
          ['The market where fans resell tickets to other fans is the:', ['Primary market', 'Black market', 'Wholesale market', 'Secondary market'], 3, 'Teams watch secondary prices to judge demand.'],
          ['A team donates $1 per ticket sold on a "Hometown Heroes" night to a local charity. This is:', ['Cause marketing', 'Ambush marketing', 'Price fixing', 'Licensing'], 0, 'Cause marketing ties sales to a social good.'],
          ['In an STDM case, the partner covering "money and partners" should explain:', ['Only the halftime show', 'Pricing, sponsorship value and how results will be measured', 'The team\'s history', 'Player statistics'], 1, 'Judges expect the plan to make financial sense.'],
          ['The judge, playing a sponsor, says, "I can\'t tell if this works." Your best answer offers:', ['A bigger logo', 'Tracking tools like promo codes, surveys and sales data', 'A lower-quality seat', 'No changes'], 1, 'Measurement is the most common sponsor concern.'],
          ['Which group is usually the BEST target for a weeknight "family four-pack" promotion?', ['Corporate suite holders', 'Out-of-town scouts', 'Local families with young children', 'Season ticket holders only'], 2, 'Match the offer to the segment that values it.'],
          ['A fan who attends every game, buys jerseys and follows the team daily shows high:', ['Fan avidity', 'Price sensitivity', 'Shrinkage', 'Churn'], 0, 'Highly avid fans are the core of season ticket sales.'],
          ['Which is an example of sponsorship activation?', ['A logo on a website only', 'A sponsor\'s interactive fan zone with games and prizes', 'An invoice', 'A contract signature'], 1, 'Activation gets fans to interact with the sponsor.'],
          ['Why do teams sell premium hospitality packages?', ['To lower revenue', 'To reduce sponsor interest', 'Because tickets are free', 'To earn higher revenue from fans and companies willing to pay for exclusive experiences'], 3, 'Premium seating is a major revenue source.']
        ]
      }
    },
    questions: {
      sportsmgmt: [
        ['College athletes can now earn money from endorsements under rules about their:', ['Name, image and likeness', 'Scholarships only', 'Coaching contracts', 'Media rights'], 0, 'NIL rules allow athletes to profit from their personal brand within school and state rules.'],
        ['A clause allowing a sponsor to end a deal if an athlete behaves badly is a:', ['Exclusivity clause', 'Morals clause', 'Royalty clause', 'Naming clause'], 1, 'Morals clauses protect a brand\'s reputation.'],
        ['The sponsor whose name appears in an event\'s official title is the:', ['Supporting sponsor', 'Official supplier', 'Title sponsor', 'Media partner'], 2, 'Title sponsorship is usually the most expensive level.'],
        ['Travel to watch or play in sporting events is called:', ['Ecotourism', 'Business travel', 'Heritage tourism', 'Sports tourism'], 3, 'Tournaments and big games bring visitors and spending to host cities.'],
        ['A team\'s youth clinics and school visits are part of its:', ['Community relations', 'Licensing program', 'Media rights deal', 'Ticket resale'], 0, 'Community programs build goodwill and future fans.'],
        ['Selling 20 or more tickets at a discount to a company or school is:', ['Season ticketing', 'Group sales', 'Dynamic pricing', 'Scalping'], 1, 'Group sales fill seats and bring in new fans.'],
        ['A ticket package that includes a hot dog, drink and seat for one price is:', ['Bundling', 'Skimming', 'Ambush marketing', 'Licensing'], 0, 'Bundles make the outing feel like a better value.'],
        ['Fantasy sports help leagues mainly by:', ['Reducing TV viewing', 'Increasing engagement with more games and players', 'Lowering ticket prices', 'Replacing sponsors'], 1, 'Fantasy players follow many teams, not just their own.'],
        ['Giveaway items like bobbleheads are mainly used to:', ['Lower attendance', 'Raise taxes', 'Boost attendance for specific games', 'Replace concessions'], 2, 'Popular giveaways often sell out games.'],
        ['A music festival earns money from tickets, sponsors, food sales and:', ['Merchandise and VIP upgrades', 'Tariffs', 'Player trades', 'Interest on loans'], 0, 'Entertainment events have revenue streams similar to sports.'],
        ['A team app that lets fans order food to their seats mainly improves:', ['Player performance', 'Ticket taxes', 'The fan experience and concession sales', 'Media rights'], 2, 'Less time in line means more time watching and more buying.'],
        ['Most esports audiences are made up mainly of:', ['Retirees', 'Teens and young adults', 'Young children only', 'Business travelers'], 1, 'Sponsors targeting younger audiences value esports.'],
        ['A movie studio holding a film in theaters before it streams uses a:', ['Release window', 'Morals clause', 'Group sale', 'Licensing royalty'], 0, 'Release windows protect theater revenue.'],
        ['Which sponsor is the BEST fit for a high school sports tournament?', ['A sports betting app', 'An energy drink with age limits', 'A tobacco brand', 'A local sporting goods store'], 3, 'Sponsors must fit the audience, and many products are inappropriate for minors.'],
        ['Hosting a concert at a ballpark during the off-season mainly improves:', ['Venue utilization and revenue', 'Player salaries', 'League rules', 'Ticket resale fees only'], 0, 'Venues earn money only when events are held.']
      ]
    },
    flashcards: [
      ['Per capita spending', 'Total concession or merchandise sales ÷ attendance.', 'stdm_case'],
      ['Capacity utilization', 'Attendance ÷ seating capacity.', 'stdm_case'],
      ['Ambush marketing', 'A non-sponsor trying to look connected to an event without paying.', 'stdm_case'],
      ['Category exclusivity', 'Only one sponsor per product category is featured.', 'stdm_case'],
      ['Licensing royalty', 'A percentage of licensed product sales paid to the team or brand.', 'stdm_case'],
      ['Secondary ticket market', 'Where fans resell tickets to other fans.', 'stdm_case'],
      ['Name, image and likeness (NIL)', 'An athlete\'s right to earn money from their personal brand.', 'sportsmgmt'],
      ['Morals clause', 'A contract term letting a sponsor end a deal over bad conduct.', 'sportsmgmt'],
      ['Title sponsor', 'The sponsor whose name is in an event\'s official name.', 'sportsmgmt'],
      ['Fan avidity', 'How intensely a fan follows and spends on a team or brand.', 'sportsmgmt']
    ],
    scenarios: [
      ['stdm-p1', 'The New Team in Town', 'Intermediate', YOU + 'marketing managers for a new professional soccer team.', 'Ms. Moreau, 46, the team\'s president.',
        'The team plays its first season in a 9,000-seat stadium in four months. The city has many soccer players and youth clubs but no history of attending pro games. Only 1,500 season tickets have been sold, and the goal is 4,000.',
        ['Identify the fan segments most likely to buy.', 'Recommend ticket packages and pricing.', 'Recommend promotions and community partnerships.', 'Explain how to track progress toward 4,000 season tickets.'],
        [['Who will buy season tickets?', 'Youth club families, adult league players, local soccer fans from other countries and young professionals.'], ['What packages should we sell?', 'Full season, half season, family plans and group deals for youth clubs.'], ['How do we reach youth clubs?', 'Club nights, discounted group seats, players visiting practices and a halftime youth scrimmage.'], ['How do we build excitement?', 'Fan naming contests, open practices, social media and a launch party.'], ['How will we track it?', 'Weekly ticket sales by package and source, compared with the goal.']],
        'We are a brand-new team and we have only sold fifteen hundred season tickets. We need four thousand. How do we get there?'],
      ['stdm-p2', 'The Hot Festival', 'Advanced', YOU + 'marketing and operations managers for a two-day summer music festival.', 'Mr. Reinholt, 52, the festival\'s founder.',
        'Last year, 25,000 fans attended, but social media filled with complaints about heat, long water lines and $16 drinks. Ticket sales for this year are 30% behind last year. A water bottle brand and a sunscreen brand both want to sponsor.',
        ['Analyze why ticket sales have slowed.', 'Recommend changes to the fan experience.', 'Recommend how to use the potential sponsors.', 'Recommend a promotion plan and success measures.'],
        [['Why are sales down?', 'Bad reviews about heat, lines and prices. Fans need proof it will be better.'], ['How do we fix the heat problem?', 'Shade structures, cooling stations, free water refill stations and evening headliners.'], ['How do the sponsors fit in?', 'The water brand sponsors refill stations; the sunscreen brand sponsors shaded zones with free samples.'], ['How do we tell fans things changed?', 'Share the new layout and fan-requested fixes on social media and in emails to past buyers.'], ['What will you measure?', 'Ticket sales pace, sentiment on social media, water line wait times and sponsor engagement.']],
        'Last year fans roasted us online for the heat and the lines, and ticket sales are way down. What do we change?'],
      ['stdm-p3', 'The Jersey Patch Offer', 'Advanced', YOU + 'partnership managers for a professional esports team.', 'Ms. Albrecht, 44, the team\'s chief executive officer.',
        'Two companies want the team\'s jersey patch. A sports betting app offers $900,000 a year. A computer hardware brand offers $550,000 plus free equipment. About 40% of the team\'s fans are under 21, and some leagues and platforms limit betting ads.',
        ['Compare the two offers on value and fit.', 'Explain the ethical and legal concerns with each.', 'Recommend which sponsor to choose and what to negotiate.', 'Explain how sponsor value will be measured.'],
        [['The betting app pays more. Why not take it?', 'Many fans are under 21, betting ads face legal limits, and the team\'s reputation is at risk.'], ['Is the hardware deal worth less?', 'Not when you count free equipment, a better fan fit and fewer risks.'], ['Can we get the hardware brand to pay more?', 'Offer more activation, like product reviews, streams and fan events.'], ['What would the hardware brand want to see?', 'Streaming views, engagement, promo code sales and survey results.'], ['Could we take both?', 'Possibly with limits, but check league rules and fan reaction first.']],
        'A betting app offered almost a million dollars a year for our jersey patch. The hardware company offered less. Which one do we take?'],
      ['stdm-p4', 'Back to the Movies', 'Intermediate', YOU + 'marketing managers for a regional movie theater chain with 12 locations.', 'Mr. Oyelaran, 57, the chain\'s owner.',
        'Attendance is down 25% from five years ago as people stream more movies at home. Weekends are still decent, but weekday shows are often nearly empty. Concessions earn most of the chain\'s profit.',
        ['Analyze why moviegoers are staying home.', 'Recommend ways to make theaters a better experience than streaming.', 'Recommend promotions to fill weekday shows.', 'Explain how to measure success.'],
        [['How can we beat streaming?', 'Offer what home cannot: giant screens, great sound, events and a social outing.'], ['What would bring people in on weekdays?', 'Discount days, a monthly subscription, student nights and classic movie nights.'], ['Should we invest in recliners and premium screens?', 'Test them in one or two locations first and compare results.'], ['How else can we use empty theaters?', 'Rent them for gaming, parties, school events and live sports viewing.'], ['How will we measure it?', 'Attendance by day, concession spending per person and subscription members.']],
        'People just stay home and stream now. My weekday shows are almost empty. How do I get people back in the seats?']
    ],
    blueprint: BP('pmk', { sportsmgmt: 15, stdm_case: 5 }, { sportsmgmt: 15, stdm_case: 5, mkt: 25, product: 15, price: 10, promo: 18, sell: 12 })
  });

  /* ---------------- Travel & Tourism TDM ---------------- */
  PFL_PLUS('ttdm', {
    topics: {
      ttdm_case: {
        name: 'Tourism Case Strategy', look: 'investing',
        guide: {
          icon: '✈️',
          intro: 'How to attack a Travel and Tourism case: know the destination\'s strengths, pick the right travelers, build packages with partners and protect the community.',
          sections: [
            ['The event in one minute', '<p>Two partners, often managers at a visitors bureau, tour company, attraction or travel agency, get one case, <strong>30 minutes to prepare</strong> and up to <strong>15 minutes with the judge</strong>. Both take the Hospitality and Tourism cluster exam.</p>'],
            ['A structure that works', '<ol><li><strong>Destination or business strengths</strong> and the problem.</li><li><strong>Target travelers:</strong> who, where they come from and what they want.</li><li><strong>Product:</strong> events, packages, itineraries and partners.</li><li><strong>Promotion and distribution:</strong> how travelers find and book it.</li><li><strong>Impact:</strong> economic benefits and how to protect residents and the environment.</li><li><strong>Measures:</strong> visitors, spending, length of stay, satisfaction.</li></ol>'],
            ['Numbers worth knowing', '<p>Visitor spending = visitors × average spending. Longer stays raise spending. Package price = total costs plus markup. Watch <strong>leakage</strong> (money leaving the local economy) and the <strong>multiplier effect</strong> (local spending recirculating).</p>'],
            ['Splitting the work', '<p>Partner A covers <strong>travelers and promotion</strong>. Partner B covers <strong>product, partners and impact</strong> (packages, pricing, community, sustainability). Merge into one plan.</p>'],
            ['What judges look for', '<p>A clear target traveler, creative but realistic products, partnerships that benefit local businesses, attention to residents and the environment, and specific measures.</p>']
          ],
          vocab: [['DMO', 'Destination marketing organization, such as a visitors bureau.'], ['Leakage', 'Tourism money that leaves the local economy, such as profits to outside companies.'], ['Multiplier effect', 'Visitor spending that recirculates through local businesses and wages.'], ['FIT', 'Free independent traveler, who plans their own trip rather than joining a group tour.'], ['Bleisure travel', 'Adding leisure days to a business trip.']],
          formulas: [['Visitor spending', 'Visitors × Average spending per visitor', '30,000 × $180 = $5.4 million'], ['Package price (markup on cost)', 'Total cost × (1 + Markup %)', '$420 × 1.25 = $525'], ['Commission', 'Booking value × Commission rate', '$3,000 × 10% = $300']],
          notes: ['Always show who benefits locally and how you will keep the destination from being overwhelmed.'],
          cheat: ['Strengths, travelers, product, promotion, impact, measures', 'Spending = visitors × average spend', 'Longer stays = more spending', 'Watch leakage; boost local spending', 'A: travelers + promotion, B: product + impact']
        },
        questions: [
          ['A tour package costs $420 per person to put together, and the company adds a 25% markup on cost. The price is:', ['$445', '$525', '$560', '$315'], 1, '$420 × 1.25 = $525.'],
          ['A travel agent earns a 10% commission on a $3,000 vacation. The commission is:', ['$300', '$30', '$3,000', '$330'], 0, '$3,000 × 0.10 = $300.'],
          ['30,000 visitors spend an average of $180 each. Total visitor spending is:', ['$540,000', '$54 million', '$5.4 million', '$1.8 million'], 2, '30,000 × $180 = $5,400,000.'],
          ['Visitors spend about $150 per night. Increasing the average stay from 2 nights to 3 adds per visitor:', ['$300', '$450', '$50', '$150'], 3, 'One extra night × $150 = $150 more per visitor.'],
          ['Tourism money that leaves a local area, such as profits sent to an out-of-town hotel company, is called:', ['Leakage', 'The multiplier effect', 'Load factor', 'Yield'], 0, 'Destinations try to keep more spending with local businesses.'],
          ['When a tourist\'s spending at a local restaurant pays wages that workers then spend in town, it shows:', ['Leakage', 'The multiplier effect', 'Overtourism', 'Seasonality'], 1, 'Local spending recirculates and grows its impact.'],
          ['A city visitors bureau that promotes the area to travelers is a:', ['DMO', 'OTA', 'GDS', 'PMS'], 0, 'Destination marketing organizations lead tourism promotion.'],
          ['Travelers coming into a country from abroad represent:', ['Outbound tourism', 'Domestic tourism', 'Inbound tourism', 'Business tourism only'], 2, 'Inbound tourism brings in foreign spending.'],
          ['Responsible travel to natural areas that protects the environment and supports locals is:', ['Mass tourism', 'Ecotourism', 'Dark tourism', 'Overtourism'], 1, 'Ecotourism limits harm and shares benefits.'],
          ['A traveler who plans their own trip instead of joining a group tour is a(n):', ['FIT', 'Group traveler', 'Tour operator', 'Wholesaler'], 0, 'Free independent travelers book pieces themselves.'],
          ['A consultant attending a conference stays two extra days to explore the city. This is:', ['Ecotourism', 'Bleisure travel', 'Heritage tourism', 'Medical tourism'], 1, 'Bleisure blends business and leisure.'],
          ['In a TTDM case, the partner covering "product, partners and impact" should explain:', ['Packages, local partners and how residents and the environment are protected', 'Only the slogan', 'The judge\'s travel history', 'Airline stock prices'], 0, 'Judges look for complete, responsible plans.'],
          ['The judge asks, "How do residents benefit?" The strongest answer includes:', ['Nothing, tourism is for visitors', 'Higher taxes only', 'Local jobs, spending at local businesses and tax revenue for services, plus limits on crowding', 'More traffic'], 2, 'Good tourism plans share benefits and manage downsides.'],
          ['A day-by-day plan of a trip\'s activities and travel is a(n):', ['Invoice', 'Manifest', 'Voucher', 'Itinerary'], 3, 'Itineraries help travelers and tour operators stay organized.'],
          ['Which measure BEST shows whether a new winter festival helped local businesses?', ['Number of festival posters printed', 'Visitor spending and sales at local businesses compared with last winter', 'The weather', 'Social media followers only'], 1, 'Compare real spending with a baseline.']
        ]
      }
    },
    questions: {
      tourism: [
        ['Travel to see historic sites and learn about a place\'s past is:', ['Heritage tourism', 'Ecotourism', 'Medical tourism', 'Agritourism'], 0, 'Heritage tourism focuses on history and culture.'],
        ['Visiting farms for activities like apple picking is:', ['Dark tourism', 'Agritourism', 'Space tourism', 'Business travel'], 1, 'Agritourism adds income for farms.'],
        ['A company that buys hotel rooms, transport and tours and combines them into packages is a:', ['Tour operator', 'Concierge', 'Car rental agent', 'Hotel engineer'], 0, 'Tour operators design and sell packaged trips.'],
        ['A traveler who visits a place for less than 24 hours without staying overnight is a:', ['Resident', 'Excursionist (day visitor)', 'Expatriate', 'Long-stay guest'], 1, 'Day visitors often spend less than overnight visitors.'],
        ['Signs, maps and apps that help visitors find their way around a destination are called:', ['Leakage', 'Wayfinding', 'Yield management', 'Branding only'], 1, 'Good wayfinding improves the visitor experience.'],
        ['The percentage of an airline\'s seats filled with paying passengers is its:', ['Occupancy', 'Load factor', 'RevPAR', 'Yield'], 1, 'Airlines track load factor like hotels track occupancy.'],
        ['A U.S. passport and sometimes a visa are needed for:', ['Domestic travel only', 'International travel', 'Driving to work', 'Hotel check-in'], 1, 'Travelers must check entry rules for each country.'],
        ['Which is a common cause of seasonality in tourism?', ['Weather and school calendars', 'Hotel paint color', 'Airline logos', 'Tax forms'], 0, 'Demand rises and falls with weather and vacation times.'],
        ['A destination brand slogan and logo mainly help a place:', ['Raise sales taxes', 'Stand out and be remembered by travelers', 'Reduce visitors', 'Close attractions'], 1, 'Destination branding builds a clear image.'],
        ['Tourism that focuses on attending conferences, conventions and trade shows is often called:', ['MICE tourism', 'Ecotourism', 'Agritourism', 'Voluntourism'], 0, 'MICE stands for meetings, incentives, conferences and exhibitions.'],
        ['Which partnership would MOST help a small town create a weekend package?', ['A local inn, a winery and a guided trail tour', 'An overseas car factory', 'A national tax office', 'A competitor town\'s bureau only'], 0, 'Packages combine lodging, food and activities from local partners.'],
        ['Travelers with disabilities are more likely to visit when a destination:', ['Shares clear accessibility information and accessible options', 'Hides details', 'Offers only stairs', 'Removes rest areas'], 0, 'Accessible tourism opens travel to more people.'],
        ['The main benefit of travel insurance for a traveler is protection against:', ['Bad weather on any day', 'Trip cancellations, medical emergencies and lost bags', 'Higher hotel prices', 'Boredom'], 1, 'Insurance limits the cost of things going wrong.'],
        ['Cruise passengers who leave the ship for a few hours often spend little locally because:', ['Meals and entertainment are already paid for on the ship', 'Ports have no shops', 'They are not allowed to buy anything', 'Cruises are free'], 0, 'Ports work to give cruise visitors reasons to spend in town.'],
        ['Volunteering on a community project while traveling is called:', ['Voluntourism', 'Bleisure', 'MICE', 'Heritage tourism'], 0, 'Good voluntourism programs meet real local needs.']
      ]
    },
    flashcards: [
      ['DMO', 'Destination marketing organization that promotes a place to travelers.', 'ttdm_case'],
      ['Leakage', 'Tourism money that leaves the local economy.', 'ttdm_case'],
      ['Multiplier effect', 'Visitor spending that recirculates through local wages and businesses.', 'ttdm_case'],
      ['FIT', 'Free independent traveler who books their own trip.', 'ttdm_case'],
      ['Bleisure travel', 'Adding leisure days to a business trip.', 'ttdm_case'],
      ['Itinerary', 'A day-by-day plan of a trip.', 'ttdm_case'],
      ['Tour operator', 'A company that combines travel pieces into packages.', 'tourism'],
      ['Load factor', 'The percentage of airline seats filled with paying passengers.', 'tourism'],
      ['MICE tourism', 'Travel for meetings, incentives, conferences and exhibitions.', 'tourism'],
      ['Agritourism', 'Visiting farms for activities, food and experiences.', 'tourism']
    ],
    scenarios: [
      ['ttdm-p1', 'The App Took Our Riders', 'Intermediate', YOU + 'managers of a guided bike tour company in a historic city.', 'Ms. Kowalczyk, 50, the company\'s owner.',
        'Bookings for the company\'s $65 three-hour guided tours fell 30% in two years. Many visitors now rent bikes for $20 and use a free audio-tour app. Reviews of the guides are excellent, and cruise passengers and families are still the biggest customer groups.',
        ['Analyze why visitors are choosing self-guided options.', 'Identify what guided tours offer that apps cannot.', 'Recommend new tour products and pricing.', 'Recommend promotion and partnerships to win back riders.'],
        [['Why pay $65 when the app is free?', 'Local stories, safety, hidden spots, no getting lost and a fun group experience.'], ['Should we lower our prices?', 'Add a shorter, lower-priced option instead of cutting the main tour.'], ['What new tours could we add?', 'Food tours, sunset rides, family tours and e-bike tours.'], ['Who should we partner with?', 'Cruise lines, hotels and restaurants for packages and referrals.'], ['How will we measure success?', 'Bookings by tour type, reviews and repeat or referral customers.']],
        'People rent cheap bikes and use a free app instead of our tours. Our guides are great. How do we compete?'],
      ['ttdm-p2', 'Tournament Town', 'Advanced', YOU + 'sports tourism consultants for a mid-sized city\'s visitors bureau.', 'Mr. Aldana, 55, director of the visitors bureau.',
        'The city just finished a 12-field youth sports complex. The bureau wants to attract weekend tournaments that bring teams and families from out of town. Hotels are full on weekdays with business travelers but only 50% full on weekends.',
        ['Explain the economic benefits of sports tourism for the city.', 'Identify the target events and travelers.', 'Recommend packages and partnerships with hotels and restaurants.', 'Explain how to measure economic impact.'],
        [['Why focus on youth sports?', 'Families travel every weekend, stay overnight and spend on hotels, food and activities.'], ['How do we attract tournaments?', 'Pitch tournament organizers with field rental deals, hotel blocks and marketing support.'], ['How do hotels and restaurants help?', 'Team room rates, group meal deals and discount cards for families.'], ['What could go wrong?', 'Traffic, crowded restaurants and poor scheduling. Plan parking, shuttles and event dates.'], ['How will we show it worked?', 'Weekend hotel occupancy, visitor spending, number of events and visitor surveys.']],
        'We just built a twelve-field sports complex. How do we turn it into weekend tourism for the whole city?'],
      ['ttdm-p3', 'The Cruise Day-Trippers', 'Intermediate', YOU + 'tourism planners for a small port town.', 'Ms. Fairbanks, 62, the town\'s tourism director.',
        'Cruise ships bring up to 6,000 passengers a day, but most stay in a three-block area near the dock for two hours and spend little. Residents complain about crowded sidewalks. Local shops and tour operators say they are not benefiting.',
        ['Explain why cruise visitors spend little in town.', 'Recommend experiences that increase local spending.', 'Recommend ways to manage crowds and support residents.', 'Explain how to measure results.'],
        [['Why don\'t cruise passengers spend more?', 'Meals and activities are already paid for on the ship, and they have little time.'], ['How do we get them beyond three blocks?', 'Short guided walking routes, shuttles and clear signs to other districts.'], ['What experiences could we offer?', 'Food tastings, local craft workshops and short tours that fit a two-hour stop.'], ['How do we help residents?', 'Spread visitors out, limit sidewalk crowding and use a small port fee for town services.'], ['How will we measure it?', 'Spending per passenger, local business sales and resident surveys.']],
        'Thousands of cruise passengers come through every day, but our shops barely see a dime and residents are fed up. What do we do?'],
      ['ttdm-p4', 'The Lost Flight', 'Advanced', YOU + 'marketing managers for a mountain region\'s visitors bureau.', 'Mr. Thibodeaux, 58, the visitors bureau\'s chief executive officer.',
        'An airline dropped the region\'s only direct flight from a large city 600 miles away, which brought about 20% of winter visitors. The airline might return if the region guarantees $500,000 in revenue. Three large cities are within a five-hour drive.',
        ['Analyze the impact of losing the flight.', 'Evaluate the airline\'s revenue guarantee request.', 'Recommend a strategy for drive-in markets.', 'Recommend how to measure and adjust the plan.'],
        [['How big a problem is this?', 'If 20% of winter visitors used the flight, the region could lose a large share of winter spending.'], ['Should we pay the $500,000 guarantee?', 'Only with partners like hotels and ski areas sharing the cost, and if visitor spending clearly exceeds the risk.'], ['How do we attract drivers?', 'Weekend packages, road-trip itineraries and ads in the three nearby cities.'], ['What about travelers who must fly?', 'Shuttles from the nearest major airport and partner deals with other airlines.'], ['How will we measure it?', 'Visitors by origin, hotel occupancy, lift ticket sales and campaign response.']],
        'We lost our only direct flight from the big city. The airline wants five hundred thousand dollars to come back. What do we do?']
    ],
    blueprint: BP('pht', { tourism: 15, ttdm_case: 5, travel: 8 }, { tourism: 15, ttdm_case: 5, lodging: 12, food: 8, travel: 25, service: 17, hmkt: 18 })
  });
})();
