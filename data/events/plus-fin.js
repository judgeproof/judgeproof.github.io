/* Extra content for the fin group, added with PFL_PLUS (see plus-helper.js). All content is original.
   Covers the Finance cluster pack (pfn, which flows into act, bfs and other pfn-based events) plus
   event content for act, bfs, hrm and ent (hrm and ent are built on pbm, so they get their own calls). */
PFL_PLUS('pfn', {
  topics: {
    fin_law: {
      name: "Business Law & Regulation",
      look: "taxes",
      guide: {
        icon: "⚖️",
        intro: "The legal rules finance professionals work within: contracts, forms of business ownership, consumer credit laws, property rights and how disputes are settled.",
        sections: [["Contracts","<p>A valid contract needs an <strong>offer</strong>, <strong>acceptance</strong>, <strong>consideration</strong> (something of value from each side), <strong>capacity</strong> (parties able to agree, such as adults of sound mind) and a <strong>legal purpose</strong>. Contracts with minors are usually <em>voidable</em> by the minor. The <strong>Uniform Commercial Code (UCC)</strong> sets common rules for sales of goods across states.</p>"],["Forms of ownership","<ul><li><strong>Sole proprietorship:</strong> one owner, easy to start, unlimited personal liability.</li><li><strong>Partnership:</strong> two or more owners; general partners share unlimited liability.</li><li><strong>Corporation:</strong> a separate legal entity with limited liability; a C corporation's profits can be taxed twice (corporate tax, then tax on dividends).</li><li><strong>LLC:</strong> limited liability with pass-through taxation.</li></ul>"],["Consumer credit and financial laws","<ul><li><strong>Truth in Lending Act:</strong> lenders must disclose APR and finance charges.</li><li><strong>Fair Credit Reporting Act:</strong> consumers can see and dispute credit report errors.</li><li><strong>Equal Credit Opportunity Act:</strong> no credit discrimination based on race, sex, marital status, age and other protected traits.</li><li><strong>Fair Debt Collection Practices Act:</strong> limits harassment by debt collectors.</li><li><strong>Dodd-Frank Act:</strong> passed after the 2008 crisis; created the Consumer Financial Protection Bureau (CFPB).</li></ul>"],["Property and disputes","<p>Intellectual property includes <strong>patents</strong> (inventions), <strong>trademarks</strong> (brand names and logos), <strong>copyrights</strong> (creative works) and <strong>trade secrets</strong>. A <strong>lien</strong> is a legal claim on property until a debt is paid. Disputes can be settled by <strong>negotiation</strong>, <strong>mediation</strong> (a neutral helper, non-binding), <strong>arbitration</strong> (a neutral decision-maker, usually binding) or <strong>litigation</strong> (a lawsuit).</p>"],["Bankruptcy","<p><strong>Chapter 7</strong> sells (liquidates) a debtor's assets to pay creditors. <strong>Chapter 11</strong> lets a business reorganize its debts while it keeps operating. <strong>Chapter 13</strong> lets individuals with regular income repay debts over a set plan.</p>"]],
        vocab: [["Consideration","Something of value each party gives in a contract."],["Voidable contract","A contract one party may choose to cancel, such as one signed by a minor."],["Limited liability","Owners can lose only what they invested, not their personal assets."],["Lien","A legal claim on property until a debt is paid."],["Arbitration","Settling a dispute by having a neutral third party make a decision, usually binding."]],
        notes: ["When a role-play involves a legal risk, name the law or principle, explain the risk in plain words and recommend getting proper legal advice."],
        cheat: ["Contract: offer, acceptance, consideration, capacity, legal purpose","LLC and corporation = limited liability; sole prop and general partners = unlimited","C corp = double taxation","TILA = disclose APR; FCRA = credit reports; ECOA = no credit discrimination","Chapter 7 liquidates; Chapter 11 reorganizes","Mediation suggests; arbitration decides"]
      },
      questions: [
        ["In a contract, the element described as 'something of value exchanged by each party' is:",["Capacity","Legal purpose","Acceptance","Consideration"],3,"Consideration is what each side gives up, such as money for a service."],
        ["A 16-year-old signs a contract to buy a used car on credit. The contract is generally:",["Void for both parties from the start","Fully binding on both sides","Voidable by the minor","Binding only on the minor"],2,"Minors lack full contractual capacity, so they can usually choose to cancel."],
        ["Which business form gives owners limited liability while passing profits through to their personal tax returns?",["Limited liability company (LLC)","Sole proprietorship","General partnership","C corporation"],0,"An LLC combines liability protection with pass-through taxation."],
        ["In a general partnership, each partner is typically:",["Protected from all business debts","Taxed twice on business profits","Required to sell shares to the public","Personally liable for the business's debts"],3,"General partners share unlimited personal liability."],
        ["'Double taxation' is a drawback of which business form?",["Sole proprietorship","LLC","C corporation","General partnership"],2,"The corporation pays tax on profits, then shareholders pay tax on dividends."],
        ["The Uniform Commercial Code (UCC) mainly governs:",["Criminal trials","Employee overtime pay","Federal income tax rates","Sales of goods and other commercial transactions"],3,"The UCC gives states common rules for business transactions."],
        ["A struggling company asks a court to restructure its debts while it keeps operating. This is:",["Chapter 11 bankruptcy","Chapter 7 bankruptcy","A merger","Factoring"],0,"Chapter 11 is reorganization; Chapter 7 is liquidation."],
        ["Chapter 7 bankruptcy usually involves:",["Reorganizing while staying open","A government bailout","Selling the debtor's assets to pay creditors","Issuing new stock to the public"],2,"Chapter 7 is liquidation."],
        ["Which law requires lenders to clearly disclose the APR and finance charges on a loan?",["Fair Labor Standards Act","Sarbanes-Oxley Act","Securities Act of 1933","Truth in Lending Act"],3,"TILA helps borrowers compare the true cost of credit."],
        ["The Fair Credit Reporting Act gives consumers the right to:",["Have any debt erased after one year","See their credit reports and dispute errors","Borrow at the prime rate","Ignore collection agencies"],1,"It promotes accurate, private credit reporting."],
        ["The Equal Credit Opportunity Act makes it illegal for a lender to:",["Check an applicant's credit score","Charge interest on a loan","Deny credit because of an applicant's race, sex or marital status","Ask for collateral"],2,"Credit decisions must be based on creditworthiness, not protected traits."],
        ["The Fair Debt Collection Practices Act limits:",["How much interest banks may charge","Who may open a bank account","Stock market trading hours","Abusive or harassing behavior by third-party debt collectors"],3,"Collectors cannot threaten, harass or lie to debtors."],
        ["Which agency was created after the 2008 financial crisis to protect consumers using mortgages, credit cards and other financial products?",["Consumer Financial Protection Bureau","Federal Deposit Insurance Corporation","Occupational Safety and Health Administration","Internal Revenue Service"],0,"The Dodd-Frank Act created the CFPB in 2010."],
        ["The Dodd-Frank Act was passed mainly in response to:",["The Great Depression","The invention of credit cards","The 2008 financial crisis","World War II"],2,"It added rules for banks and consumer protection after the crisis."],
        ["A company's secret sauce recipe that it never discloses is protected as a:",["Patent","Copyright","Trademark","Trade secret"],3,"Trade secrets stay protected as long as they are kept confidential."],
        ["A company wants to stop others from copying its new invention for a limited time. It should apply for a:",["Patent","Copyright","Trademark","Warranty"],0,"Patents protect inventions; copyrights protect creative works."],
        ["A customer slips on an unmarked wet floor in a bank lobby and sues. The claim is most likely based on:",["Breach of contract","Insider trading","Securities fraud","Negligence"],3,"Negligence is failing to take reasonable care to prevent harm."],
        ["Two companies let a neutral third party hear their dispute and make a binding decision outside court. This is:",["Mediation","Litigation","Arbitration","Collective bargaining"],2,"Arbitrators decide; mediators only help the sides agree."],
        ["In an agency relationship, the person who authorizes someone else to act on their behalf is the:",["Principal","Agent","Third party","Creditor"],0,"The agent acts for the principal."],
        ["A written promise that a product will perform as described is a(n):",["Implied warranty","Lien","Patent","Express warranty"],3,"Express warranties are stated directly; implied warranties come from the law."],
        ["A lender's legal claim on a borrower's property until a debt is paid is a:",["Dividend","Warranty","Lien","Copyright"],2,"The property can be used to satisfy the debt if it is not paid."],
        ["Know-your-customer and anti-money-laundering rules require banks to:",["Approve every loan applicant","Share customer data with marketers","Pay the same interest rate on all accounts","Verify customer identities and report suspicious transactions"],3,"These rules help stop fraud, money laundering and terrorist financing."],
        ["A business owner wants protection for the company's brand name and logo. The right tool is a:",["Trademark","Patent","Trade secret","Lien"],0,"Trademarks protect names, logos and slogans that identify a brand."]
      ],
      flashcards: [["Elements of a contract","Offer, acceptance, consideration, capacity and legal purpose."],["Limited liability company (LLC)","A business form with limited liability for owners and pass-through taxation."],["Truth in Lending Act","Requires lenders to disclose the APR and total finance charges before a loan."],["Chapter 11 bankruptcy","A court-supervised reorganization that lets a business keep operating while it restructures debts."],["Mediation vs. arbitration","A mediator helps both sides reach their own agreement; an arbitrator makes a decision, usually binding."],["Consumer Financial Protection Bureau","Federal agency created by the Dodd-Frank Act to protect consumers using financial products."]]
    },
    fin_econ: {
      name: "Economics for Finance",
      look: "income",
      guide: {
        icon: "🌐",
        intro: "How supply and demand, inflation, interest rates and government policy shape the decisions of businesses, lenders and investors.",
        sections: [["Supply, demand and prices","<p>The <strong>law of demand</strong>: as price rises, quantity demanded falls. The <strong>law of supply</strong>: as price rises, quantity supplied rises. Where they meet is the <strong>equilibrium price</strong>. A price set below equilibrium causes a <strong>shortage</strong>; above it causes a <strong>surplus</strong>.</p>"],["Measuring the economy","<ul><li><strong>GDP:</strong> total value of final goods and services produced in a year.</li><li><strong>Inflation:</strong> a general rise in prices, often measured by the <strong>Consumer Price Index (CPI)</strong>.</li><li><strong>Unemployment rate:</strong> share of the labor force that is jobless and looking for work.</li></ul><p>The <strong>business cycle</strong> moves through expansion, peak, contraction and trough.</p>"],["Monetary and fiscal policy","<p><strong>Monetary policy</strong> is set by the Federal Reserve. To cool inflation it raises interest rates; to boost a weak economy it lowers them. <strong>Fiscal policy</strong> is government taxing and spending, decided by Congress and the President.</p>"],["Why it matters in finance","<p>Interest rates affect borrowing costs and bond prices. Inflation erodes the value of cash, so the <strong>real return</strong> on savings is roughly the interest rate minus inflation. Exchange rates affect businesses that import or export.</p>"]],
        vocab: [["Equilibrium price","The price where quantity supplied equals quantity demanded."],["Opportunity cost","The value of the next-best option given up when making a choice."],["Recession","A significant decline in economic activity, often two quarters of falling real GDP."],["Tariff","A tax on imported goods."],["Real return","Return after adjusting for inflation."]],
        formulas: [["Real return (approx.)","Nominal rate − Inflation rate","5% − 3% = about 2%"],["Growth rate","(New − Old) ÷ Old × 100","($575 − $500) ÷ $500 × 100 = 15%"]],
        notes: ["Link economic conditions to the client: rising rates make loans costlier, inflation hurts cash savings, a recession can slow sales."],
        cheat: ["Price up = quantity demanded down","Below equilibrium = shortage; above = surplus","Fed raises rates to fight inflation","Fiscal = taxes and spending; monetary = the Fed","Real return = nominal − inflation","Cycle: expansion, peak, contraction, trough"]
      },
      questions: [
        ["When the price of a product rises and nothing else changes, the quantity demanded usually:",["Rises","Stays exactly the same","Falls","Doubles"],2,"This is the law of demand."],
        ["The price at which quantity supplied equals quantity demanded is the:",["Price ceiling","Prime rate","Break-even price","Equilibrium price"],3,"At equilibrium there is no shortage or surplus."],
        ["If the government sets a maximum price below the equilibrium price, the usual result is a:",["Surplus","Shortage","Recession","Monopoly"],1,"Buyers want more than sellers will supply at that low price."],
        ["Gross domestic product (GDP) measures:",["The government's total debt","The value of exports only","The total value of final goods and services produced in a country in a year","The average household's income"],2,"GDP is the broadest measure of economic output."],
        ["A general rise in prices across the economy over time is:",["Deflation","Depreciation","Diversification","Inflation"],3,"Inflation reduces purchasing power."],
        ["A savings account pays 1.5% while inflation is 4%. The real return is about:",["−2.5%","5.5%","2.5%","1.5%"],0,"Real return ≈ 1.5% − 4% = −2.5%, so purchasing power shrinks."],
        ["The four phases of the business cycle are expansion, peak, contraction and:",["Inflation","Equilibrium","Trough","Surplus"],2,"The trough is the low point before recovery."],
        ["To slow down high inflation, the Federal Reserve is most likely to:",["Lower interest rates","Cut income tax rates","Increase government spending","Raise interest rates"],3,"Higher rates make borrowing costlier and cool spending. Tax and spending changes are fiscal policy."],
        ["Fiscal policy refers to:",["Government decisions about taxes and spending","The Fed's control of interest rates","A bank's lending rules","Currency trading by investors"],0,"Fiscal policy is set by Congress and the President."],
        ["A business spends $50,000 on new software instead of a marketing campaign it also wanted. The marketing campaign is the:",["Sunk cost","Fixed cost","Variable cost","Opportunity cost"],3,"Opportunity cost is the next-best option given up."],
        ["Which market structure has a single seller and no close substitutes?",["Oligopoly","Perfect competition","Monopoly","Monopolistic competition"],2,"A monopoly faces no direct competitors."],
        ["An industry where a few large firms control most sales, such as commercial airlines, is a(n):",["Oligopoly","Monopoly","Perfect competition","Traditional economy"],0,"Oligopolies have a small number of powerful firms."],
        ["The Consumer Price Index (CPI) tracks:",["Stock prices of large companies","Consumer credit scores","Retail employment levels","Price changes for a typical basket of consumer goods and services"],3,"CPI is the most common inflation measure."],
        ["When the U.S. dollar strengthens against other currencies, U.S. exports usually:",["Become cheaper for foreign buyers","Are banned by law","Become more expensive for foreign buyers","Are unaffected"],2,"Foreign buyers need more of their own currency to buy U.S. goods."],
        ["A tax placed on imported goods is a:",["Quota","Subsidy","Dividend","Tariff"],3,"Tariffs raise the price of imports."],
        ["The unemployment rate measures the percentage of:",["The labor force that is jobless and actively looking for work","All adults without a job, including retirees","Workers earning minimum wage","People working part-time"],0,"People not looking for work are not counted in the labor force."],
        ["The factors of production are land, labor, capital and:",["Inflation","Taxes","Entrepreneurship","Profit"],2,"Entrepreneurs combine the other resources to produce goods."],
        ["In economics, 'capital' as a factor of production means:",["Only money in a bank account","A country's capital city","Raw natural resources","Tools, equipment and buildings used to produce goods"],3,"Capital goods are made to produce other goods."],
        ["If demand for a product rises while supply stays the same, the equilibrium price will usually:",["Fall","Rise","Stay the same","Drop to zero"],1,"More buyers competing for the same supply push the price up."],
        ["Demand is called 'elastic' when:",["Demand never changes","Price never changes","Quantity demanded changes a lot when the price changes","Supply depends on the weather"],2,"Luxury and easily replaced goods tend to have elastic demand."],
        ["Which is usually considered a leading indicator of where the economy is heading?",["Last year's GDP total","The unemployment rate from last year","Corporate profits from two years ago","The number of new building permits issued"],3,"Leading indicators change before the overall economy does."],
        ["Country A can produce coffee at a lower opportunity cost than Country B. Country A has a(n):",["Comparative advantage in coffee","Absolute disadvantage in coffee","Trade deficit in coffee","Monopoly on coffee"],0,"Comparative advantage is about lower opportunity cost."],
        ["Lower interest rates usually encourage businesses to:",["Stop all borrowing","Raise prices sharply","Borrow and invest more","Cut every job"],2,"Cheaper credit makes new projects more affordable."]
      ],
      flashcards: [["Law of demand","When price rises, quantity demanded falls, if nothing else changes."],["Inflation","A general rise in prices that lowers what each dollar can buy."],["Monetary vs. fiscal policy","Monetary policy is the Fed's control of money and interest rates; fiscal policy is government taxing and spending."],["Business cycle","Expansion, peak, contraction and trough."],["Opportunity cost","The value of the next-best choice you give up."],["Comparative advantage","Producing something at a lower opportunity cost than others, which makes trade beneficial."]]
    },
    fin_comm: {
      name: "Communication, Customer Relations & EI",
      look: "credit",
      guide: {
        icon: "🤝",
        intro: "Finance runs on trust. This topic covers listening, explaining money clearly, handling unhappy clients and using emotional intelligence at work.",
        sections: [["Communicating about money","<p>Use plain language, avoid jargon and check for understanding. Ask <strong>open-ended questions</strong> (\"What are your goals for this money?\") to learn needs, and <strong>closed questions</strong> to confirm facts. <strong>Active listening</strong> means paying full attention, paraphrasing and asking follow-up questions.</p>"],["Customer relations","<p>Loyal clients come from reliability, honesty and personal service. When a client complains: <strong>listen</strong>, <strong>acknowledge</strong> their feelings, <strong>apologize</strong> where appropriate, <strong>solve</strong> or offer options, then <strong>follow up</strong>. A complaint handled well can build more loyalty than no problem at all. <strong>CRM</strong> software tracks each client's history so service feels personal.</p>"],["Emotional intelligence","<p>Emotional intelligence (EI) is the ability to understand and manage emotions. Its four parts: <strong>self-awareness</strong>, <strong>self-management</strong>, <strong>social awareness</strong> (including empathy) and <strong>relationship management</strong>. High EI helps with stress, conflict, teamwork and leadership.</p>"],["Written and visual communication","<p>Business writing should be clear, concise and organized. Reports for busy readers open with an <strong>executive summary</strong>. Bad-news messages often start with a neutral buffer, give reasons, state the news and offer an alternative. Charts make trends easy to see.</p>"]],
        vocab: [["Active listening","Giving full attention, paraphrasing and asking questions to understand the speaker."],["Empathy","Understanding and sharing another person's feelings."],["Jargon","Technical words that outsiders may not understand."],["Nonverbal communication","Messages sent through body language, eye contact, tone and posture."],["Customer relationship management (CRM)","Tools and strategies to track and improve customer relationships."]],
        notes: ["In every role-play: greet the judge, listen first, restate their concern, explain in plain words and close by confirming next steps."],
        cheat: ["Open questions learn goals; closed questions confirm facts","Complaint: listen, acknowledge, apologize, solve, follow up","EI: self-awareness, self-management, social awareness, relationship management","Avoid jargon; check understanding","Executive summary first for busy readers"]
      },
      questions: [
        ["Restating a client's concern in your own words to show you understood is called:",["Interrupting","Using jargon","Closing","Paraphrasing"],3,"Paraphrasing is a key active-listening skill."],
        ["When explaining loan terms to a first-time borrower, the best approach is to:",["Use plain language and check that they understand","Use technical terms to sound expert","Talk quickly to save time","Skip the fees to keep it simple"],0,"Clear explanations build trust and prevent surprises."],
        ["A client is angry about an unexpected account fee. The best first step is to:",["Tell them it is their own fault","Transfer them to another department right away","Refuse to discuss fees","Listen calmly and acknowledge their frustration"],3,"People calm down when they feel heard."],
        ["Emotional intelligence includes self-awareness, self-management, social awareness and:",["Technical analysis","Revenue management","Relationship management","Asset allocation"],2,"These four parts make up most EI models."],
        ["Empathy in customer service means:",["Understanding how the customer feels from their point of view","Agreeing to every demand","Feeling sorry for yourself","Hiding your own opinions"],0,"Empathy helps you respond to the real concern."],
        ["Which is an example of nonverbal communication?",["An email","A voicemail","A printed report","Eye contact and posture"],3,"Nonverbal messages come from body language and tone."],
        ["A letter denying a loan application should usually:",["Open with the denial in bold capital letters","Give no reasons at all","Start with a neutral opening, explain the reasons, give the decision and suggest next steps","Blame the applicant"],2,"The indirect approach softens bad news and keeps goodwill."],
        ["Open-ended questions help a financial advisor:",["Get quick yes or no answers","End the meeting faster","Avoid the client's concerns","Learn the client's goals in their own words"],3,"They invite the client to explain needs and feelings."],
        ["Which question is open-ended?",["What would you like this money to do for you?","Do you have a savings account?","Is your income over $50,000?","Will you sign today?"],0,"It cannot be answered with yes or no."],
        ["Consistently keeping promises to clients mainly builds:",["Higher fees","More complaints","Trust and loyalty","Faster loan approvals"],2,"Reliability is the base of long-term client relationships."],
        ["A customer whose complaint is solved quickly and fairly often:",["Always closes their account","Files a lawsuit","Stops talking to anyone","Becomes more loyal than before"],3,"Good service recovery can strengthen the relationship."],
        ["In emotional intelligence, self-management means:",["Managing other people's schedules","Controlling your reactions and staying calm under pressure","Working without a supervisor","Tracking your own expenses"],1,"It lets you respond thoughtfully instead of reacting."],
        ["Two coworkers disagree about how to split a project. The best approach is usually to:",["Complain to other coworkers","Ignore the problem","Talk privately and focus on a solution both can accept","Email the whole department"],2,"Direct, respectful conversation resolves most conflicts."],
        ["Which is a barrier to effective communication?",["Asking clarifying questions","Summarizing key points","Making appropriate eye contact","Using jargon the listener does not understand"],3,"Jargon confuses people outside the field."],
        ["Before presenting a proposal to bank executives, the most important first step is to:",["Analyze the audience and the purpose","Choose the fonts","Memorize some jokes","Write the closing slide"],0,"Knowing the audience shapes every other choice."],
        ["A report for busy executives should usually begin with:",["Pages of raw data","A list of references","An executive summary of key findings","Personal stories"],2,"Executives want the main points first."],
        ["Customer relationship management (CRM) software helps a bank:",["Print currency","Set the federal funds rate","Audit tax returns","Track each customer's interactions so service can be personalized"],3,"CRM keeps customer history in one place."],
        ["Constructive feedback works best when it is:",["Specific, timely and focused on behavior","Vague and general","Saved for the yearly review","Focused on personality"],0,"Specific feedback tells the person exactly what to change."],
        ["A client says, 'I just don't trust banks.' The best response is to:",["Tell them they are wrong","Change the subject","Promise they will never lose money","Ask what happened to make them feel that way and address it honestly"],3,"Understanding the cause lets you rebuild trust."],
        ["Which shows positive body language in a client meeting?",["Crossing arms and checking a phone","Looking at the door","Leaning slightly forward and nodding","Tapping a pen loudly"],2,"Open posture signals interest and respect."],
        ["Persuading a client to choose a financial product should be based on:",["Facts and the client's real needs","Pressure and fake deadlines","Exaggerated promises","Hiding the risks"],0,"Honest persuasion protects the client and the firm's reputation."],
        ["Social awareness in emotional intelligence includes:",["Posting on social media","Knowing every coworker's salary","Avoiding group work","Reading other people's emotions and needs"],3,"It involves empathy and noticing how others feel."],
        ["A team member is stressed about a deadline and snaps at you. A response showing high emotional intelligence is to:",["Snap back to defend yourself","Report them immediately","Stay calm, acknowledge the stress and ask how you can help","Stop speaking to them"],2,"Managing your reaction and showing empathy defuses tension."]
      ],
      flashcards: [["Active listening","Full attention, paraphrasing and follow-up questions to truly understand someone."],["Emotional intelligence","Recognizing and managing your own emotions and understanding others' emotions."],["Open-ended question","A question that cannot be answered with yes or no, used to learn needs and goals."],["Service recovery","Fixing a customer's problem so well that their loyalty grows."],["Self-management","Controlling reactions and staying calm and focused under pressure."],["Executive summary","A short overview at the start of a report that gives the key findings and recommendations."]]
    },
    fin_pd: {
      name: "Professional Development & Careers",
      look: "saving",
      guide: {
        icon: "🎓",
        intro: "Careers in finance, the licenses and credentials they require, professional ethics, and the habits that help you grow on the job.",
        sections: [["Finance careers","<ul><li><strong>Banking:</strong> tellers, personal bankers, loan officers, credit analysts.</li><li><strong>Accounting:</strong> bookkeepers, staff accountants, auditors, CPAs.</li><li><strong>Investments:</strong> financial analysts, brokers, portfolio managers.</li><li><strong>Insurance:</strong> agents, underwriters (decide whether and at what price to insure), actuaries (use statistics to predict losses), claims adjusters.</li><li><strong>Financial planning:</strong> advisors and CFP professionals.</li></ul>"],["Licenses and credentials","<p><strong>CPA:</strong> licensed by a state board after an exam. <strong>CFA:</strong> investment analysis. <strong>CFP:</strong> personal financial planning. Securities representatives pass exams run by <strong>FINRA</strong>; insurance agents need a state license. Many licenses require <strong>continuing education</strong>.</p>"],["Ethics and professionalism","<p>Professionals avoid <strong>conflicts of interest</strong>, protect confidential information and follow their firm's code of ethics. Professional behavior includes punctuality, preparation, appropriate dress and owning mistakes.</p>"],["Growing your career","<p>Set <strong>SMART goals</strong> (specific, measurable, achievable, relevant, time-bound). Build skills through internships, mentors, networking and training. Manage time by ranking tasks by urgency and importance.</p>"]],
        vocab: [["Underwriter","Evaluates risk to decide whether to approve insurance or a loan and on what terms."],["Actuary","Uses math and statistics to estimate the likelihood and cost of future events."],["Conflict of interest","When personal gain could influence a professional's judgment."],["Continuing education","Ongoing training many professionals must complete to keep a license."],["Networking","Building professional relationships that lead to advice and opportunities."]],
        notes: ["Judges notice professionalism: firm handshake, eye contact, confident tone and a clear close."],
        cheat: ["CPA = accounting license (state); CFA = investment analysis; CFP = personal planning","Securities licenses: FINRA exams","Underwriter judges risk; actuary calculates probabilities","SMART goals","Avoid conflicts of interest; protect confidential data"]
      },
      questions: [
        ["A certified public accountant (CPA) is licensed by:",["The Securities and Exchange Commission","The Federal Reserve","Any college that offers accounting","A state board of accountancy after passing the CPA exam"],3,"CPA licenses are issued by individual states."],
        ["Which credential is best known for investment analysis and portfolio management?",["Chartered Financial Analyst (CFA)","Certified Public Accountant (CPA)","Professional in Human Resources (PHR)","Commercial Driver's License (CDL)"],0,"The CFA program focuses on investments."],
        ["A certified financial planner (CFP) mainly helps clients:",["Audit corporate tax returns","Set the Federal Reserve's interest rates","Plan their overall personal finances, such as retirement and savings","Design company logos"],2,"CFP professionals focus on personal financial planning."],
        ["People who sell stocks and bonds to the public generally must:",["Hold a law degree","Work for the government","Be a licensed CPA","Pass securities licensing exams administered by FINRA"],3,"FINRA oversees broker-dealers and their representatives."],
        ["Which professional reviews an applicant's risk to decide whether to issue an insurance policy and at what price?",["Bank teller","Underwriter","Bookkeeper","Loan collector"],1,"Underwriters evaluate and price risk."],
        ["Which career uses statistics to estimate the probability and cost of future events for insurance companies?",["Teller","Bookkeeper","Actuary","Claims adjuster"],2,"Actuaries build the models insurers use to set rates."],
        ["A professional code of ethics helps finance workers:",["Avoid paying taxes","Earn more commissions","Skip regulations","Make honest, consistent decisions when facing pressure"],3,"Codes set clear standards for behavior."],
        ["Continuing education is important in finance mainly because:",["Laws, products and technology change, and many licenses require it","It replaces work experience","It guarantees promotions","It is only for retirees"],0,"Staying current protects clients and keeps licenses active."],
        ["Which is the best example of a SMART career goal?",["Be rich someday","Get better at finance","Pass the first section of the CPA exam by June of next year","Work really hard"],2,"It is specific, measurable and has a deadline."],
        ["Networking in a career means:",["Setting up computer networks","Applying to every job online","Avoiding coworkers","Building professional relationships that can lead to advice and opportunities"],3,"Many jobs are found through contacts."],
        ["A conflict of interest exists when:",["Personal gain could influence a professional's judgment","Two coworkers disagree about lunch","A company opens a second office","A client switches banks"],0,"Conflicts must be disclosed or avoided."],
        ["A bank teller's main job is to:",["Approve large business loans","Set the bank's interest rates","Audit the bank's financial statements","Process deposits, withdrawals and other routine transactions"],3,"Tellers handle everyday customer transactions."],
        ["Which soft skill is most important for avoiding costly errors in accounting work?",["Public speaking","Artistic talent","Attention to detail","Physical strength"],2,"Small mistakes in numbers can cause big problems."],
        ["A resume for an entry-level finance job should highlight:",["Relevant skills, experience and measurable achievements","Every hobby since childhood","Your salary demands","Personal family details"],0,"Specific results show what you can do for an employer."],
        ["Ranking tasks by urgency and importance helps a professional:",["Avoid all deadlines","Work fewer hours with no plan","Skip meetings","Focus on what matters most first"],3,"Prioritizing is a core time-management skill."],
        ["An internship mainly helps a student:",["Avoid going to college","Earn a professional license instantly","Gain real work experience and professional contacts","Skip job interviews forever"],2,"Internships build skills and networks."],
        ["Which shows professionalism in a client meeting?",["Checking your phone often","Arriving late with an excuse","Using slang to seem relaxed","Arriving on time, prepared and appropriately dressed"],3,"First impressions shape client trust."],
        ["A mentor is:",["An experienced person who gives career guidance and advice","A new hire you supervise","A government regulator","A software program"],0,"Mentors help you learn faster and avoid mistakes."],
        ["Good leadership on a team project includes:",["Doing all the work yourself","Letting everyone do whatever they want","Setting a direction, sharing tasks fairly and supporting teammates","Taking credit for others' work"],2,"Leaders guide and enable the team."],
        ["Handling confidential client data responsibly means:",["Posting it in a shared team chat","Discussing it with friends","Keeping printouts on your desk overnight","Sharing it only with authorized people who need it for business"],3,"Privacy is an ethical and often legal duty."],
        ["Which is an ethical dilemma a finance employee might face?",["Choosing where to eat lunch","Being asked by a manager to backdate a document for a client","Learning new accounting software","Attending a training session"],1,"Backdating can misrepresent facts and may be illegal."],
        ["After making a mistake on a client report, the most professional response is to:",["Hide it and hope no one notices","Blame a coworker","Tell your supervisor, correct it and explain how you will prevent it","Quit your job"],2,"Owning mistakes builds trust."],
        ["Which personal trait do employers mean when they ask for 'integrity'?",["Working the most overtime","Knowing the most software","Speaking several languages","Being honest and doing the right thing even when no one is watching"],3,"Integrity is essential when handling other people's money."]
      ],
      flashcards: [["CPA","Certified public accountant: licensed by a state board after passing the CPA exam."],["CFA","Chartered Financial Analyst: a credential focused on investment analysis and portfolio management."],["Underwriter","A professional who evaluates risk to approve insurance or loans and set terms."],["Actuary","Uses statistics to predict the probability and cost of events such as accidents or deaths."],["SMART goal","Specific, measurable, achievable, relevant and time-bound."],["Conflict of interest","A situation where personal benefit could bias a professional decision."]]
    },
    fin_info: {
      name: "Information Management & Operations",
      look: "income",
      guide: {
        icon: "💻",
        intro: "How finance teams use technology and data safely, and how daily operations keep a financial business running smoothly.",
        sections: [["Data and technology","<p>Spreadsheets organize data and run calculations; databases store and search large amounts of information; dashboards show key numbers at a glance. <strong>Primary data</strong> is collected yourself (like a customer survey); <strong>secondary data</strong> comes from others (like a government report).</p>"],["Cybersecurity","<ul><li><strong>Phishing:</strong> fake messages that trick people into revealing information.</li><li><strong>Ransomware:</strong> malware that locks files until a payment is made.</li><li><strong>Protections:</strong> multi-factor authentication, encryption, strong passwords, regular backups and staff training.</li></ul>"],["Fintech","<p>Financial technology includes mobile payments, online lending, robo-advisors and <strong>blockchain</strong>, a shared digital ledger that records transactions in linked blocks.</p>"],["Operations","<p>Operations are the daily processes that deliver a product or service. Tools include <strong>standard operating procedures (SOPs)</strong>, quality control checks, purchasing from competing vendors, <strong>Gantt charts</strong> for project timelines and <strong>business continuity plans</strong> for disasters. Automation reduces errors and saves time.</p>"]],
        vocab: [["Phishing","A fake message designed to steal passwords or personal data."],["Encryption","Scrambling data so only authorized users can read it."],["Multi-factor authentication","Signing in with two or more forms of verification."],["Standard operating procedure","Written step-by-step instructions for a routine task."],["Business continuity plan","A plan to keep operating during and after a disaster."]],
        formulas: [["Spreadsheet sum","=SUM(first:last)","=SUM(B2:B10) adds cells B2 through B10"],["Spreadsheet average","=AVERAGE(first:last)","=AVERAGE(C2:C13) gives the monthly average"]],
        notes: ["If a case mentions customer data, mention security and privacy. If it mentions errors or delays, suggest a clear procedure or automation."],
        cheat: ["Primary = you collect it; secondary = someone else did","Phishing tricks; ransomware locks","MFA + encryption + backups + training","SOP = written steps; Gantt chart = project timeline","Continuity plan keeps the business running after disasters"]
      },
      questions: [
        ["A spreadsheet is most useful in finance for:",["Organizing data and performing calculations such as budgets","Writing long letters","Editing photos","Sending text messages"],0,"Spreadsheets handle formulas and tables of numbers."],
        ["Which spreadsheet formula adds the values in cells B2 through B10?",["=ADD(B2-B10)","=TOTAL B2+B10","=SUM(B2:B10)","SUM=B2:B10"],2,"SUM with a colon range adds every cell in the range."],
        ["An email that pretends to be from a bank and asks you to 'verify your password' is an example of:",["Encryption","Backup","Firewall","Phishing"],3,"Phishing tricks people into giving up information."],
        ["Multi-factor authentication improves security by:",["Requiring two or more forms of verification to sign in","Removing passwords entirely","Letting anyone log in faster","Deleting old files"],0,"A stolen password alone is not enough to get in."],
        ["Encryption protects data by:",["Deleting it after a week","Printing it on paper","Sharing it with more people","Scrambling it so only authorized users can read it"],3,"Encrypted data is useless to thieves without the key."],
        ["Backing up financial records regularly mainly protects a business against:",["Higher taxes","Employee turnover","Data loss from hardware failure, ransomware or disasters","Inflation"],2,"Backups let the business restore its information."],
        ["Malware that locks a company's files until a payment is made is:",["Ransomware","Spreadsheet","Firewall","Cookie"],0,"Ransomware holds data hostage."],
        ["Which is an example of financial technology (fintech)?",["A paper check register","A printed bank brochure","A coin-counting jar","A mobile app that lets users send payments to friends"],3,"Fintech uses software to deliver financial services."],
        ["Blockchain is best described as:",["A type of bank vault","A credit scoring formula","A shared digital ledger that records transactions in linked blocks","A government savings bond"],2,"Its records are hard to change once added."],
        ["A database helps a business:",["Replace all employees","Avoid recording transactions","Print money","Store, search and update large amounts of organized information"],3,"Databases organize records like customer accounts."],
        ["A bank surveys its own customers about a new app. The survey results are:",["Primary data","Secondary data","Public data","Estimated data"],0,"Primary data is collected firsthand for a specific purpose."],
        ["Using unemployment figures from a government report is an example of using:",["Primary data","Experimental data","Secondary data","Internal data"],2,"Someone else collected it."],
        ["Bank operations include:",["Only advertising campaigns","Only setting stock prices","Only hiring executives","Daily processes like handling transactions and maintaining systems"],3,"Operations keep services running every day."],
        ["A loan department checks a random sample of completed loan files for errors each month. This is:",["Marketing research","Quality control","Recruiting","Insider trading"],1,"Quality control catches mistakes before they cause harm."],
        ["Written step-by-step instructions for a routine task, like opening a new account, are a(n):",["Mission statement","Income statement","Standard operating procedure","Press release"],2,"SOPs make work consistent and easier to train."],
        ["Getting price quotes from several vendors before buying new computers helps a business:",["Avoid paying taxes","Skip the budget","Hire more staff","Get the best value for its money"],3,"Competitive bids lower costs."],
        ["A Gantt chart shows:",["Project tasks and their timelines","Stock price history","An organization's pay grades","Customer satisfaction scores"],0,"It helps managers track project progress."],
        ["A business continuity plan helps a company:",["Plan its holiday party","Choose a new logo","Keep operating during and after a disaster","Set employee salaries"],2,"It covers backups, alternate sites and communication."],
        ["Automating routine work such as invoice processing mainly helps a business:",["Increase paperwork","Avoid customers","Slow down payments","Reduce errors and save time"],3,"Automation handles repetitive tasks consistently."],
        ["In financial software, a dashboard is:",["A visual summary of key numbers and trends","A list of passwords","A type of loan","The company's legal contract"],0,"Dashboards help managers spot problems fast."],
        ["Data privacy laws generally require businesses to:",["Sell customer data to the highest bidder","Post customer data online","Delete all records every day","Protect personal information and limit how it is used and shared"],3,"Customers must be able to trust how their data is handled."],
        ["What is the safest way to dispose of old paper records that contain customer account numbers?",["Put them in a recycling bin","Throw them in the regular trash","Shred them","Stack them in a hallway"],2,"Shredding prevents identity theft from discarded documents."],
        ["An employee receives an unexpected email with an attachment from an unknown sender. The best action is to:",["Avoid opening it and report it to IT","Open it to see what it is","Forward it to coworkers","Reply asking who they are"],0,"Unknown attachments can contain malware."]
      ],
      flashcards: [["Phishing","A fraudulent message that tricks people into giving up passwords or personal information."],["Encryption","Converting data into code so only authorized people can read it."],["Primary vs. secondary data","Primary data is collected firsthand; secondary data was gathered by someone else."],["Blockchain","A shared digital ledger where transactions are recorded in linked, hard-to-change blocks."],["Gantt chart","A bar chart that shows project tasks and their timelines."],["Business continuity plan","A plan that keeps critical operations running during and after a disruption."]]
    }
  },
  questions: {
    acct: [
      ["Under the cost principle, assets are recorded at:",["Their current market value","The owner's personal estimate","Their expected selling price","Their original purchase price"],3,"Cost is objective and can be verified with documents."],
      ["The going concern assumption means accountants assume a business:",["Is about to close","Will be sold next year","Will keep operating into the foreseeable future","Has no debts"],2,"This is why long-term assets are depreciated over their useful lives."],
      ["A customer pays $1,200 in advance for six months of service. Until the service is provided, the business records this as:",["Revenue","An expense","Owner's equity","A liability (unearned revenue)"],3,"The business owes the service, so it is a liability until earned."],
      ["A business owes $15,000 on a loan due in six months. On the balance sheet this is a:",["Current liability","Long-term liability","Current asset","Owner's equity account"],0,"Debts due within one year are current liabilities."],
      ["Which of these is a long-term (noncurrent) asset?",["Cash","Accounts receivable","A building the business uses","Merchandise inventory"],2,"Long-term assets are used for more than one year."],
      ["A business has $200,000 in assets and $120,000 in owner's equity. Its liabilities are:",["$320,000","$120,000","$200,000","$80,000"],3,"Liabilities = Assets − Equity = $200,000 − $120,000."],
      ["A business pays $3,000 cash toward its accounts payable. The effect is:",["Assets increase and liabilities decrease","Assets and liabilities both decrease by $3,000","Owner's equity decreases by $3,000","Only liabilities change"],1,"Cash goes down and the debt goes down, so the equation stays balanced."],
      ["A company buys $8,000 of equipment on credit. The effect is:",["Assets increase and equity decreases","Cash decreases by $8,000","Assets and liabilities both increase by $8,000","Revenue increases by $8,000"],2,"Equipment (asset) goes up and accounts payable (liability) goes up."],
      ["Which are operating expenses?",["Repaying the principal on a loan","Owner withdrawals","Buying a new building","Rent, utilities and office salaries"],3,"Operating expenses are the costs of running the business day to day."],
      ["Beginning owner's equity is $50,000, net income is $30,000 and owner draws are $10,000. Ending equity is:",["$70,000","$90,000","$80,000","$60,000"],0,"$50,000 + $30,000 − $10,000 = $70,000."],
      ["A machine cost $50,000 and has $20,000 of accumulated depreciation. Its book value is:",["$70,000","$50,000","$30,000","$20,000"],2,"Book value = cost − accumulated depreciation."],
      ["Paying cash dividends to shareholders appears in which section of the cash flow statement?",["Operating activities","Investing activities","It does not appear","Financing activities"],3,"Dividends, loans and stock sales are financing activities."],
      ["Cash received from customers for everyday sales appears in which section of the cash flow statement?",["Operating activities","Investing activities","Financing activities","Owner's equity"],0,"Core business activities are operating cash flows."],
      ["The full disclosure principle requires that financial statements:",["Show only good news","Be kept secret from lenders","List every employee's salary","Include all information that could affect users' decisions"],3,"Notes to the statements explain important details like lawsuits."],
      ["Managerial accounting differs from financial accounting because it:",["Is published for outside investors","Is required by the SEC for all companies","Produces internal reports to help managers make decisions","Only records taxes"],2,"Financial accounting is mainly for outsiders; managerial is for insiders."],
      ["A bank deciding whether to lend to a company would most likely study its financial statements because the bank is a:",["Creditor","Competitor","Supplier of raw materials","Government regulator"],0,"Creditors want to know if the company can repay."],
      ["A document a seller sends to a buyer listing the goods shipped and the amount owed is a(n):",["Purchase order","Packing slip","Pay stub","Invoice"],3,"The buyer pays from the invoice; a purchase order is the buyer's request."],
      ["Sales tax collected from customers is recorded as:",["Revenue","An operating expense","A liability owed to the government","Owner's equity"],2,"The business is only holding that money for the government."],
      ["Which financial statement would show that a company has $40,000 in inventory on December 31?",["Income statement","Statement of owner's equity","Cash budget","Balance sheet"],3,"Inventory is an asset listed on the balance sheet."],
      ["Retained earnings represent:",["Total profits kept in the business over time instead of paid out","Cash in the bank today","Money borrowed from lenders","This year's revenue"],0,"Retained earnings are part of equity, not a pile of cash."]
    ],
    fa: [
      ["Current assets are $80,000, inventory is $30,000 and current liabilities are $40,000. The quick ratio is:",["2.0","0.75","1.25","1.75"],2,"Quick ratio = ($80,000 − $30,000) ÷ $40,000 = 1.25."],
      ["Net income is $45,000 and total assets are $300,000. Return on assets is:",["6.7%","45%","30%","15%"],3,"ROA = $45,000 ÷ $300,000 = 0.15."],
      ["Net income is $40,000 and owner's equity is $160,000. Return on equity is:",["4%","25%","40%","16%"],1,"ROE = $40,000 ÷ $160,000 = 0.25."],
      ["A product sells for $40 and has a variable cost of $25. The contribution margin per unit is:",["$65","$25","$15","$40"],2,"Contribution margin = price − variable cost."],
      ["Fixed costs are $45,000 and the contribution margin is $15 per unit. The break-even point is:",["1,125 units","1,800 units","675,000 units","3,000 units"],3,"$45,000 ÷ $15 = 3,000 units."],
      ["Showing every income statement item as a percentage of total revenue is called:",["Vertical analysis","Horizontal analysis","Auditing","Depreciation"],0,"Vertical analysis compares each line to a base figure in the same period."],
      ["A favorable revenue variance means:",["Actual revenue was lower than budgeted","Expenses were higher than budgeted","Actual revenue was higher than budgeted","The budget was never set"],2,"For revenue, more than planned is favorable."],
      ["Sales grew this year, but the gross profit margin fell. A likely reason is:",["The company sold fewer units","Interest expense went down","Taxes were lower","Cost of goods sold rose faster than selling prices"],3,"Gross margin depends on the gap between price and product cost."],
      ["The average collection period tells a manager:",["How many days, on average, customers take to pay","How long inventory sits on shelves","How many employees quit","How long a loan lasts"],0,"A rising collection period can signal cash flow trouble."],
      ["Earnings before interest and taxes are $90,000 and interest expense is $15,000. Times interest earned is:",["0.17 times","15 times","1.5 times","6 times"],3,"$90,000 ÷ $15,000 = 6, so earnings cover interest six times."],
      ["A stock sells for $60 and earnings per share are $4. The price-to-earnings (P/E) ratio is:",["240","0.067","15","64"],2,"P/E = $60 ÷ $4 = 15."],
      ["A high P/E ratio compared with similar companies often means investors:",["Expect strong future earnings growth","Expect the company to go bankrupt","Receive very large dividends","Own no shares"],0,"Investors pay more per dollar of earnings when they expect growth."],
      ["Which budget plans day-to-day revenue and expenses for the coming year?",["Capital budget","Personal budget","Cash register report","Operating budget"],3,"Capital budgets cover large long-term purchases."],
      ["In zero-based budgeting:",["Last year's budget is copied exactly","Expenses are set to zero","Every expense must be justified from zero each period","Only revenue is budgeted"],2,"It forces managers to question every cost."],
      ["A budget that adjusts planned costs to the actual level of sales or production is a:",["Static budget","Capital budget","Zero-based budget","Flexible budget"],3,"It gives a fair comparison when volume changes."],
      ["A manager tests how profit would change if sales dropped 10%. This is:",["Sensitivity (what-if) analysis","An internal audit","A credit check","Depreciation"],0,"Sensitivity analysis shows how results respond to changing assumptions."],
      ["Liquidity ratios measure a company's ability to:",["Grow over ten years","Gain market share","Pay its short-term obligations","Hire new employees"],2,"The current and quick ratios are liquidity ratios."],
      ["Comparing a company's ratios with industry averages is called:",["Underwriting","Factoring","Amortizing","Benchmarking"],3,"It shows whether results are strong or weak for that industry."],
      ["Sales were $500,000 last year and $575,000 this year. The growth rate is:",["13%","15%","75%","115%"],1,"($575,000 − $500,000) ÷ $500,000 = 15%."],
      ["A business with high fixed costs and low variable costs will see its profit:",["Stay the same no matter what","Rise only when costs rise","Change sharply when sales rise or fall","Never be affected by sales"],2,"This is high operating leverage."]
    ],
    bank: [
      ["Fractional reserve banking means banks:",["Keep every deposit in the vault","Lend only their owners' money","Never make loans","Keep part of their deposits on hand and lend out the rest"],3,"Lending deposits helps expand the money supply."],
      ["The discount rate is the interest rate:",["The Federal Reserve charges banks for short-term loans","Stores give for coupons","Banks pay on savings accounts","Charged on credit cards"],0,"It is one of the Fed's monetary policy tools."],
      ["The federal funds rate is the interest rate:",["Paid on U.S. savings bonds","The IRS charges on late taxes","Banks charge each other for overnight loans","Charged on all mortgages"],2,"The Fed sets a target for this rate."],
      ["When the Federal Reserve buys government securities in the open market, the money supply usually:",["Decreases","Stays the same","Disappears","Increases"],3,"The Fed pays for the securities with new reserves that banks can lend."],
      ["A cashier's check is:",["A check guaranteed by the bank itself","A check written by a store cashier","A personal check with no guarantee","A gift card"],0,"Sellers accept them for large purchases because the bank backs them."],
      ["A $5,000 deposit earns 4% compounded annually. After 2 years it is worth about:",["$5,400","$5,200","$5,816","$5,408"],3,"$5,000 × 1.04 × 1.04 = $5,408. Simple interest would give $5,400."],
      ["An amortized loan is one where:",["Only interest is paid until the end","No interest is charged","Each payment covers interest and part of the principal until the loan is paid off","The balance grows every month"],2,"Car loans and mortgages are usually amortized."],
      ["Early in an amortized loan, most of each payment goes toward:",["Interest","Principal","Fees","Insurance"],0,"Interest is highest when the balance is largest."],
      ["A business owner has $1,500 in monthly debt payments and $5,000 in gross monthly income. The debt-to-income ratio is:",["3.3%","70%","15%","30%"],3,"$1,500 ÷ $5,000 = 0.30."],
      ["Merchant services from a bank allow a business to:",["Avoid all taxes","Issue its own currency","Accept credit and debit card payments","Trade stocks for free"],2,"Card processing is a key service for retailers."],
      ["Which account is designed for frequent deposits and payments?",["Certificate of deposit","Retirement account","Savings bond","Checking account"],3,"Checking accounts are built for daily transactions."],
      ["A personal guarantee on a small business loan means:",["The owner promises to repay from personal assets if the business cannot","The bank guarantees the business will succeed","The loan has no interest","The government repays the loan"],0,"Lenders often require it for small or new businesses."],
      ["An SBA-guaranteed loan is easier for some small businesses to get because:",["The SBA gives the money as a free grant","No application is required","The government guarantees part of the loan, lowering the lender's risk","It never has to be repaid"],2,"The guarantee makes banks more willing to lend."],
      ["A variable-rate loan has an interest rate that:",["Never changes","Is always zero","Drops every year","Can change with a benchmark rate"],3,"Payments can rise if benchmark rates rise."],
      ["Which factor usually has the biggest effect on a credit score?",["Type of job","Payment history","Age of your car","Number of bank branches nearby"],1,"Paying on time is the most important habit."],
      ["Buying supplies from a vendor now and paying in 30 days is an example of:",["Equity financing","A dividend","Trade credit","A stock split"],2,"Suppliers often extend short-term credit to business customers."],
      ["From a bank's point of view, customer deposits are:",["Assets, because the bank owns them","Revenue","Equity","Liabilities, because the bank owes that money to depositors"],3,"Depositors can withdraw their money, so the bank owes it."],
      ["From a bank's point of view, loans it has made to customers are:",["Assets","Liabilities","Expenses","Owner's equity"],0,"Loans are money owed to the bank."],
      ["Online-only banks often pay higher savings rates mainly because:",["They are not allowed to make loans","They are government agencies","They have lower costs without physical branches","They charge no taxes"],2,"Savings on branches can be passed on to customers."],
      ["A business needs to send a large payment to a supplier the same day. The best option is usually a:",["Paper check by mail","Savings bond","Money order sent next week","Wire transfer"],3,"Wire transfers move funds between banks quickly."]
    ],
    inv: [
      ["A bond has a $1,000 face value and a 5% coupon rate. It pays annual interest of:",["$50","$5","$500","$1,050"],0,"$1,000 × 0.05 = $50 per year."],
      ["A bond selling for less than its face value is selling at a:",["Premium","Dividend","Par","Discount"],3,"Bonds sell at a discount when their rate is below market rates."],
      ["Credit rating agencies rate bonds mainly to show:",["How popular the company is","The bond's color","The risk that the issuer will not repay","The number of shareholders"],2,"Lower ratings mean higher default risk."],
      ["High-yield ('junk') bonds pay higher interest because they:",["Have a greater risk of default","Are guaranteed by the government","Never lose value","Mature in one day"],0,"Investors demand more return for more risk."],
      ["Municipal bonds are attractive to many investors because their interest is often:",["Guaranteed to double","Paid in stock","Higher than all corporate bonds","Exempt from federal income tax"],3,"Tax-free interest can beat a higher taxable rate."],
      ["An exchange-traded fund (ETF) is:",["A savings account","A single company's bond","A fund that trades on a stock exchange throughout the day","A government grant"],2,"ETFs offer diversification with stock-like trading."],
      ["A fund's expense ratio is:",["Its yearly return","The number of stocks it owns","The tax rate on gains","Its yearly fee as a percentage of the money invested"],3,"Lower expense ratios leave more return for investors."],
      ["A company's shares trade at $40 and it has 10 million shares outstanding. Its market capitalization is:",["$400 million","$40 million","$4 billion","$250,000"],0,"Market cap = price × shares outstanding."],
      ["Using the Rule of 72, money earning 8% a year doubles in about:",["8 years","12 years","9 years","72 years"],2,"72 ÷ 8 = 9."],
      ["Dividing a portfolio among stocks, bonds and cash is called:",["Day trading","Underwriting","Leverage","Asset allocation"],3,"The mix should match goals, timeline and risk tolerance."],
      ["An order to buy a stock only at $30 per share or less is a:",["Market order","Limit order","Stop-loss order","Margin call"],1,"Limit orders set the maximum buy price or minimum sell price."],
      ["An order that executes right away at the best available price is a:",["Limit order","Bond order","Market order","Proxy vote"],2,"It is fast but the exact price is not guaranteed."],
      ["Investing a fixed $200 every month no matter what the share price is, is called:",["Market timing","Short selling","Arbitrage","Dollar-cost averaging"],3,"It buys more shares when prices are low and fewer when high."],
      ["You own 100 shares at $80 and the company does a 2-for-1 stock split. You now own:",["200 shares at about $40","100 shares at $160","200 shares at $80","50 shares at $160"],0,"A split changes the share count, not the total value."],
      ["Common stockholders usually have the right to:",["Receive fixed interest payments","Be paid before bondholders","Vote on the board of directors","Set the company's prices"],2,"Voting rights are a key feature of common stock."],
      ["You buy a stock for $50, receive a $2 dividend and sell it for $56. Your total return is:",["12%","4%","112%","16%"],3,"($6 gain + $2 dividend) ÷ $50 = 16%."],
      ["Market (systematic) risk is risk that:",["Affects the whole market and cannot be removed by diversifying","Only affects one company","Disappears with more stocks","Only applies to savings accounts"],0,"Recessions and rate changes hit most investments."],
      ["Inflation risk is the risk that:",["A company will go bankrupt","A bond will be called early","A stock will split","Investment returns will not keep up with rising prices"],3,"Cash and low-rate savings carry high inflation risk."],
      ["Oil, wheat and gold traded on markets are examples of:",["Bonds","Mutual funds","Commodities","Certificates of deposit"],2,"Commodities are raw materials or basic goods."],
      ["Investors buying and selling existing shares with each other on a stock exchange are trading in the:",["Secondary market","Primary market","Money market","Black market"],0,"The primary market is where new securities are first sold."]
    ],
    risk: [
      ["The price a business pays for an insurance policy is the:",["Deductible","Claim","Beneficiary","Premium"],3,"Premiums are paid monthly or yearly to keep coverage."],
      ["Which risk is generally insurable?",["Losing money on a new product launch","A competitor lowering prices","Damage to a delivery truck in a crash","A drop in the stock market"],2,"Insurers cover pure risks that can only cause a loss."],
      ["The law of large numbers helps insurers:",["Avoid paying any claims","Set the same price for everyone","Guarantee profits","Predict losses more accurately across many similar policyholders"],3,"Large groups make loss patterns predictable."],
      ["Using a financial contract to offset possible losses from price changes is called:",["Hedging","Speculating","Embezzling","Underwriting"],0,"Hedging reduces uncertainty about future costs or prices."],
      ["A bakery signs a contract to lock in next year's flour price. It is:",["Avoiding all risk","Speculating for profit","Hedging against rising ingredient costs","Committing fraud"],2,"Locking the price protects the bakery's budget."],
      ["Credit risk is the risk that:",["Interest rates will fall","A building will burn","An employee will quit","A borrower will not repay a loan"],3,"Lenders manage it with credit checks and collateral."],
      ["Interest rate risk affects a business when:",["Its logo changes","Changing rates raise borrowing costs or lower the value of investments","It hires new staff","It moves offices"],1,"Variable-rate loans and bonds are sensitive to rates."],
      ["Product liability insurance covers claims that:",["An employee was hurt at work","Inventory was stolen","A product the business sold caused injury or damage","Sales were lower than expected"],2,"Manufacturers and sellers can be sued for harmful products."],
      ["An accounting firm is sued for a costly mistake in a client's tax return. The coverage that helps is:",["Workers' compensation","Auto insurance","Flood insurance","Professional liability (errors and omissions) insurance"],3,"It covers claims of negligence in professional services."],
      ["A fidelity bond protects a business against losses from:",["Employee theft or dishonesty","Bad weather","Falling stock prices","Customer injuries"],0,"It is common for businesses that handle cash."],
      ["Cyber liability insurance helps a business pay for:",["Broken office chairs","Employee vacations","Costs of a data breach, such as notifying customers and legal fees","Advertising"],2,"Data breaches can be very expensive."],
      ["Key person insurance is:",["Insurance for office keys","Health insurance for all workers","A type of car insurance","Life insurance on someone vital to the business's success"],3,"It helps the business survive if that person dies."],
      ["The first step in the risk management process is to:",["Identify possible risks","Buy as much insurance as possible","Ignore small risks","File a claim"],0,"You cannot manage a risk you have not identified."],
      ["A risk matrix ranks risks by:",["Color and size","Age and gender","Price and brand","Likelihood and impact"],3,"High-likelihood, high-impact risks get attention first."],
      ["Choosing a higher deductible on an insurance policy usually:",["Raises the premium and lowers out-of-pocket costs","Eliminates the premium","Lowers the premium but raises what the business pays per claim","Doubles the coverage"],2,"The business takes on more of each loss."],
      ["An employee reports illegal accounting practices at their company to regulators. This employee is a:",["Whistleblower","Insider trader","Underwriter","Fiduciary"],0,"Laws protect whistleblowers from retaliation."],
      ["A Ponzi scheme pays returns to earlier investors using:",["Real business profits","Government grants","Bank interest","Money from new investors"],3,"It collapses when new money stops coming in."],
      ["Spreading false rumors online to push up a stock's price before selling it is:",["Diversification","Dollar-cost averaging","Market manipulation","Hedging"],2,"It is illegal securities fraud."],
      ["An internal audit department helps a company by:",["Selling products","Setting employee pay","Designing advertisements","Independently reviewing controls and records to find problems"],3,"Internal auditors help prevent fraud and errors."],
      ["A bank's name appears in news stories about hidden fees, and customers start leaving. This is an example of:",["Reputational risk","Interest rate risk","Weather risk","Inflation risk"],0,"Loss of trust can cost more than the original problem."]
    ]
  },
  flashcards: [["Quick ratio","(Current assets − inventory) ÷ current liabilities. A stricter test of short-term liquidity.","fa"],["Return on equity (ROE)","Net income ÷ owner's equity. How much profit the owners' investment earns.","fa"],["Contribution margin","Selling price − variable cost per unit. Covers fixed costs, then becomes profit.","fa"],["Unearned revenue","Cash received before the work is done; a liability until earned.","acct"],["Book value","An asset's cost minus its accumulated depreciation.","acct"],["Federal funds rate","The rate banks charge each other for overnight loans; the Fed sets a target for it.","bank"],["Amortized loan","A loan repaid in regular payments that cover both interest and principal.","bank"],["Trade credit","Buying from a supplier now and paying later on agreed terms.","bank"],["Rule of 72","72 ÷ interest rate ≈ years for money to double.","inv"],["Exchange-traded fund (ETF)","A diversified fund that trades on an exchange like a stock.","inv"],["Market vs. limit order","A market order buys now at the best price; a limit order buys only at a set price or better.","inv"],["Hedging","Using a contract to offset possible losses from price changes.","risk"],["Premium vs. deductible","The premium is the price of the policy; the deductible is what you pay before insurance pays.","risk"],["Whistleblower","An employee who reports illegal or unethical conduct; protected by law from retaliation.","risk"],["Ponzi scheme","A fraud that pays earlier investors with money from newer investors.","risk"]],
  blueprint: {
    fa: 20,
    acct: 12,
    bank: 5,
    inv: 5,
    risk: 8,
    fin_econ: 7,
    fin_law: 6,
    fin_comm: 14,
    fin_pd: 13,
    fin_info: 10
  }
});

PFL_PLUS('act', {
  questions: {
    actx: [
      ["A $20,000 machine has a 5-year life. Using double-declining-balance (ignoring salvage), first-year depreciation is:",["$4,000","$10,000","$8,000","$6,000"],2,"Straight-line rate is 20%; doubled is 40%. $20,000 × 40% = $8,000."],
      ["A machine costs $60,000, has a $10,000 salvage value and is expected to make 100,000 units. It makes 18,000 units this year. Units-of-production depreciation is:",["$10,800","$12,000","$18,000","$9,000"],3,"($60,000 − $10,000) ÷ 100,000 = $0.50 per unit × 18,000 = $9,000."],
      ["Accumulated depreciation is best described as a:",["Liability account","Contra-asset account that reduces the asset's value","Revenue account","Expense paid in cash"],1,"It is subtracted from the asset's cost on the balance sheet."],
      ["Expense accounts normally have a:",["Credit balance","Zero balance at all times","Debit balance","Liability balance"],2,"Expenses increase with debits."],
      ["A customer pays $400 on their account. The journal entry is:",["Debit Accounts Receivable, credit Cash","Debit Cash, credit Revenue","Debit Revenue, credit Cash","Debit Cash, credit Accounts Receivable"],3,"Cash goes up and the amount the customer owes goes down. The revenue was recorded earlier."],
      ["The owner invests $10,000 of personal cash in the business. The entry is:",["Debit Cash, credit Owner's Capital","Debit Owner's Capital, credit Cash","Debit Cash, credit Revenue","Debit Cash, credit Loans Payable"],0,"Owner investment increases equity, not revenue."],
      ["The checkbook shows $4,200. The bank statement lists a $25 service charge not yet recorded. The adjusted book balance is:",["$4,225","$4,200","$4,175","$4,150"],2,"Bank fees reduce the book balance: $4,200 − $25."],
      ["In a bank reconciliation, deposits in transit are:",["Subtracted from the bank statement balance","Subtracted from the book balance","Ignored","Added to the bank statement balance"],3,"The bank has not recorded them yet."],
      ["When prices are rising, FIFO usually reports:",["Higher net income than LIFO","Lower net income than LIFO","The same income as LIFO","No cost of goods sold"],0,"FIFO expenses the older, cheaper costs first."],
      ["A perpetual inventory system:",["Counts inventory only once a year","Never tracks inventory","Records only cash sales","Updates inventory records with every purchase and sale"],3,"Scanners and point-of-sale systems make perpetual tracking common."],
      ["An employee earns $600 in gross pay. Employee FICA at 7.65% is:",["$60.00","$91.80","$45.90","$4.59"],2,"$600 × 0.0765 = $45.90."],
      ["Form W-2 is:",["A yearly statement of an employee's wages and taxes withheld","The form a new hire uses to choose withholding","A sales invoice","A loan application"],0,"Employers send W-2s by the end of January. The W-4 is for withholding choices."],
      ["Interest earned on a note receivable but not yet collected at year-end is recorded as:",["Unearned revenue","Prepaid expense","Accrued expense","Accrued revenue"],3,"Revenue is recorded when earned, even if the cash comes later."],
      ["A post-closing trial balance contains only:",["Revenue and expense accounts","Owner's draws","Permanent (balance sheet) accounts","Temporary accounts"],2,"Temporary accounts are closed to zero."],
      ["The adjusting entry to record supplies used during the month is:",["Debit Supplies, credit Cash","Debit Cash, credit Supplies Expense","Debit Supplies, credit Supplies Expense","Debit Supplies Expense, credit Supplies"],3,"The asset decreases and the expense increases."],
      ["Under the allowance method, writing off a specific uncollectible customer account is recorded as:",["Debit Allowance for Doubtful Accounts, credit Accounts Receivable","Debit Bad Debt Expense, credit Cash","Debit Accounts Receivable, credit Revenue","Debit Cash, credit Allowance for Doubtful Accounts"],0,"The expense was already estimated, so the write-off uses the allowance."]
    ]
  },
  flashcards: [["Double-declining-balance","An accelerated method: book value × (2 ÷ useful life). Larger expense in early years.","actx"],["Contra-asset account","An account, like accumulated depreciation, that reduces the balance of a related asset.","actx"],["Accrued revenue","Revenue earned but not yet received or billed, recorded with an adjusting entry.","actx"],["Perpetual inventory","A system that updates inventory records with every purchase and sale.","actx"]],
  scenarios: [
    [
      "act-p1",
      "The Reconciliation Gap",
      "Intermediate",
      "A staff accountant at a regional furniture retailer.",
      "The controller of the furniture retailer.",
      "The company's checkbook shows $19,140, but the bank statement shows $20,155. You found outstanding checks of $3,400, a deposit in transit of $2,100, a $35 bank service charge and a $250 customer check returned for insufficient funds. The controller wants to understand the difference and what entries are needed before the month is closed.",
      ["Explain the purpose of a bank reconciliation.","Calculate the adjusted bank and book balances.","Identify the journal entries the company must record.","Recommend internal controls over cash."],
      [["Why don't the two balances match?","Timing: checks not cleared and deposits not yet recorded by the bank, plus bank items not yet in the books."],["What are the adjusted balances?","Bank: $20,155 + $2,100 − $3,400 = $18,855. Book: $19,140 − $35 − $250 = $18,855. Both adjusted balances match, so the books are reconciled."],["What entries do we record?","Only book-side items: debit Bank Service Charge Expense $35 and debit Accounts Receivable $250, credit Cash for both."],["What if the balances still did not match?","Recheck each deposit and check against the records, and look for transposed numbers or unrecorded transfers."],["How do we stop this from happening again?","Reconcile monthly, separate who writes checks from who reconciles, and review reconciliations."]],
      "Our books and the bank statement are off by about a thousand dollars. I need to close the month this week. What is going on and what do we need to record?",
      "actx"
    ],
    [
      "act-p2",
      "FIFO or Weighted Average?",
      "Advanced",
      "An accountant at a CPA firm.",
      "The owner of a hardware store.",
      "The hardware store's supplier prices rose about 8% this year. The owner currently uses weighted average for inventory and heard that switching to FIFO would make profits look better for an upcoming bank loan. The owner wants to understand the choice and its effect on taxes and on how lenders view the business.",
      ["Explain how FIFO and weighted average assign costs.","Explain how each method affects cost of goods sold, net income and taxes when prices rise.","Explain the consistency principle and why switching methods must be disclosed.","Recommend a method with clear reasoning."],
      [["Why would FIFO show more profit?","With rising prices, FIFO expenses the older, cheaper costs, so cost of goods sold is lower and profit higher."],["Will I pay more tax with FIFO?","Usually yes, because higher reported profit means higher taxable income."],["Can I just switch for the loan?","Changes must be justified and disclosed. Lenders read the notes and see the change."],["Which one makes my balance sheet more accurate?","FIFO leaves the newest costs in ending inventory, closer to current value."],["What would you do?","Pick based on real business reasons and stay consistent; explain the impact openly to the bank."]],
      "My supplier raised prices all year. Someone told me if I switch my inventory method my profit will look better for the bank. Is that true, and should I do it?",
      "actx"
    ],
    [
      "act-p3",
      "The Month-End Adjustments",
      "Beginner",
      "A bookkeeper for a dental practice.",
      "The dentist who owns the practice.",
      "At month end you must record: $3,200 of staff wages earned but not paid until next week, one month of a $6,000 yearly insurance policy paid in advance, $1,500 of equipment depreciation, and $2,000 earned from a patient payment plan collected in advance. The owner is surprised that profit dropped after your adjustments.",
      ["Explain why adjusting entries are needed under accrual accounting.","Describe each adjusting entry and its effect.","Calculate the total effect on net income.","Explain how adjustments make the statements more accurate."],
      [["Why do we need adjustments at all?","Accrual accounting records revenue when earned and expenses when incurred, which requires updates at period end."],["How much is one month of insurance?","$6,000 ÷ 12 = $500 moves from prepaid insurance to insurance expense."],["What happens to net income?","Expenses: $3,200 + $500 + $1,500 = $5,200. Revenue earned: $2,000. Net income falls by $3,200."],["Why record wages we have not paid?","The staff earned them this month, so the expense and a liability belong here."],["Is the lower profit bad news?","No, it is more accurate. It shows the true cost of running the practice this month."]],
      "I looked at this month's report after your adjustments and my profit went down. I didn't spend any extra money. What changed?",
      "actx"
    ]
  ],
  blueprint: {
    actx: 25,
    fa: 15,
    acct: 12,
    bank: 3,
    inv: 3,
    risk: 7,
    fin_econ: 6,
    fin_law: 5,
    fin_comm: 11,
    fin_pd: 9,
    fin_info: 4
  }
});

PFL_PLUS('bfs', {
  questions: {
    corpfin: [
      ["The present value of $11,000 received one year from now, at a 10% discount rate, is:",["$9,900","$12,100","$10,000","$11,000"],2,"$11,000 ÷ 1.10 = $10,000."],
      ["$5,000 invested at 8% compounded annually for 2 years grows to:",["$5,800","$5,400","$10,800","$5,832"],3,"$5,000 × 1.08 × 1.08 = $5,832."],
      ["A project costs $100,000 and the present value of its future cash inflows is $112,000. Its NPV is:",["−$12,000, so it should be rejected","$12,000, so it should be accepted","$212,000","$0"],1,"NPV = $112,000 − $100,000 = $12,000, a positive value."],
      ["The internal rate of return (IRR) is the discount rate that:",["The Fed charges banks","Doubles the investment","Makes a project's NPV equal zero","Equals the inflation rate"],2,"If the IRR is above the cost of capital, the project adds value."],
      ["A project's IRR is 9% and the company's cost of capital is 11%. The company should generally:",["Accept the project","Borrow more to fund it","Pay a dividend instead","Reject the project"],3,"The project earns less than it costs to finance."],
      ["The weighted average cost of capital (WACC) is:",["The average cost of debt and equity, weighted by how much of each the company uses","The interest rate on savings accounts","Total wages divided by employees","The price of one share of stock"],0,"WACC is the minimum return projects should earn."],
      ["Because interest on business debt is usually tax-deductible:",["Debt has no cost","Equity becomes free","The after-tax cost of debt is lower than its interest rate","Taxes rise"],2,"The tax savings lower the true cost of borrowing."],
      ["The cash conversion cycle measures the time between:",["Hiring and firing an employee","Issuing and retiring a bond","Opening and closing a store each day","Paying for inventory and collecting cash from customers"],3,"A shorter cycle means less cash is tied up."],
      ["A customer who skips a 2/10, net 30 discount and pays on day 30 is effectively:",["Paying about 2% to keep the money 20 extra days, a very high yearly rate","Paying nothing extra","Earning interest from the seller","Breaking the law"],0,"Over a year, that 2% for 20 days works out to roughly 36% or more."],
      ["A fast-growing company with many profitable projects is most likely to:",["Pay out all profits as dividends","Stop investing","Sell all its equipment","Keep most of its earnings instead of paying large dividends"],3,"Reinvesting in high-return projects builds more value."],
      ["Selling a building and immediately leasing it back is called a:",["Stock split","Merger","Sale-leaseback","Line of credit"],2,"It frees up cash while the company keeps using the asset."],
      ["A company's capital structure is:",["The mix of debt and equity it uses to finance itself","Its office layout","Its organizational chart","Its list of products"],0,"Too much debt adds risk; too little may raise the cost of capital."],
      ["A series of equal payments made at regular intervals, like loan payments, is called an:",["Equity","Audit","Arbitrage","Annuity"],3,"Present and future value formulas for annuities help price loans and leases."],
      ["A company spent $40,000 studying a project last year. When deciding whether to go ahead, that $40,000 is a:",["Future cost that must be recovered first","Opportunity cost","Sunk cost that should not affect the decision","Variable cost"],2,"Only future cash flows matter for the decision."],
      ["The present value of a project's inflows is $130,000 and it costs $100,000. The profitability index is:",["0.77, so it should be rejected","$30,000","13","1.3, so the project should be accepted"],3,"PI = $130,000 ÷ $100,000 = 1.3; above 1 means value is created."],
      ["Which source of short-term financing is usually cheapest for a creditworthy business?",["A bank line of credit","A merchant cash advance","Payday loans","Late payments to suppliers with penalties"],0,"Bank credit lines carry lower rates than high-fee advances."]
    ]
  },
  flashcards: [["Internal rate of return (IRR)","The discount rate that makes NPV zero. Accept if IRR exceeds the cost of capital.","corpfin"],["WACC","Weighted average cost of capital: the blended cost of a company's debt and equity.","corpfin"],["Cash conversion cycle","Days from paying for inventory to collecting cash from customers.","corpfin"],["Sunk cost","Money already spent that cannot be recovered and should not drive future decisions.","corpfin"]],
  scenarios: [
    [
      "bfs-p1",
      "Two Projects, One Budget",
      "Advanced",
      "A financial analyst at a regional bakery chain.",
      "The chief financial officer of the bakery chain.",
      "The chain has $250,000 to invest this year and two options. Project A, a new delivery fleet, costs $250,000, returns $70,000 a year for 5 years and has an NPV of $15,000 at the company's 10% cost of capital. Project B, an automated oven line, costs $250,000, returns $55,000 a year for 8 years and has an NPV of $43,000. The CFO likes Project A because it pays back faster.",
      ["Explain payback period and net present value.","Calculate the payback period for each project.","Explain why NPV and payback may point to different choices.","Recommend a project with clear financial reasoning."],
      [["Which pays back faster?","A: $250,000 ÷ $70,000 ≈ 3.6 years. B: $250,000 ÷ $55,000 ≈ 4.5 years."],["Then why not choose A?","Payback ignores cash after the payback point and the time value of money. B creates more value overall."],["What does NPV tell me?","How much value a project adds in today's dollars after covering the cost of capital."],["Is a longer project riskier?","It can be. Weigh how certain the later cash flows are, but B still has a higher NPV."],["What is your recommendation?","Usually B for higher NPV, unless cash needs or risk concerns make fast payback critical; explain the tradeoff."]],
      "We can only afford one of these projects this year. I like the delivery fleet because we get our money back faster. Convince me either way.",
      "corpfin"
    ],
    [
      "bfs-p2",
      "Cash Tied Up in the Warehouse",
      "Intermediate",
      "A business finance consultant.",
      "The owner of a sporting goods wholesaler.",
      "The wholesaler holds inventory about 90 days, customers pay in about 45 days and the company pays its suppliers in 30 days. Sales are growing, but the owner keeps running short of cash and wants to borrow more. You have been asked to find ways to free up cash before taking on new debt.",
      ["Explain the cash conversion cycle and calculate it.","Explain how the cycle affects the need to borrow.","Recommend ways to shorten the cycle.","Explain when borrowing still makes sense."],
      [["What is my cash conversion cycle?","90 days of inventory + 45 days to collect − 30 days to pay = 105 days."],["Why does growth make it worse?","More sales mean more inventory and receivables to fund before cash comes in."],["How do I shorten it?","Reduce slow-moving inventory, tighten customer terms or offer early-payment discounts, and negotiate longer supplier terms."],["Should I still borrow?","A line of credit can cover seasonal gaps, but fixing the cycle reduces how much is needed."],["How do I track progress?","Measure inventory days, collection days and payment days monthly."]],
      "We are selling more than ever, but I am always short on cash and the bank is asking questions. My warehouse is packed. What am I missing?",
      "corpfin"
    ],
    [
      "bfs-p3",
      "Dividend or Reinvest?",
      "Beginner",
      "A financial advisor to family-owned businesses.",
      "The president of a family-owned printing company.",
      "The company earned $300,000 in net income this year. Family shareholders want a $200,000 dividend. The company also has a $250,000 loan at 9% and a chance to buy a digital press expected to return 15% a year. The president must recommend how to use the profit at the next board meeting.",
      ["Explain retained earnings and dividend policy.","Compare paying a dividend, paying down debt and reinvesting.","Use returns and costs to support a recommendation.","Explain how to communicate the decision to shareholders."],
      [["What is wrong with paying the dividend?","Nothing, but cash paid out cannot fund the press or reduce the 9% loan."],["Why compare to the loan rate?","Paying debt is like earning a sure 9%. The press may earn 15% but with more risk."],["Could we do a mix?","Yes, for example a smaller dividend plus funding the press."],["How do we keep the family happy?","Explain how reinvesting raises future profits and dividends; set a clear, predictable dividend policy."],["What would you recommend?","Make a clear choice using the 15% vs 9% comparison and shareholders' needs."]],
      "We had a great year and the family wants a big dividend. But I also have a loan and a chance to buy a new press. How should we split up the profit?",
      "corpfin"
    ]
  ],
  blueprint: {
    corpfin: 20,
    fa: 16,
    acct: 9,
    bank: 5,
    inv: 5,
    risk: 7,
    fin_econ: 7,
    fin_law: 5,
    fin_comm: 12,
    fin_pd: 10,
    fin_info: 4
  }
});

(function () {
  var bp = {"hrx":25,"law":10,"comm":18,"econ":8,"mgmt":22,"ops":17};
  // Own topic first; the rest follows the Business Management cluster blueprint (pbm) when one exists.
  var base = PFL_EVENTS.pbm && PFL_EVENTS.pbm.blueprint, ev = PFL_EVENTS['hrm'];
  if (base) {
    var tot = 0; Object.keys(base).forEach(function (k) { tot += base[k]; });
    bp = { hrx: 25 };
    Object.keys(base).forEach(function (k) { bp[k] = Math.round(base[k] * 75 / tot); });
  }
  if (ev) Object.keys(ev.topics).forEach(function (k) { if (!(k in bp)) bp[k] = 2; });
  PFL_PLUS('hrm', {
    questions: {
      hrx: [
        ["Which law requires employers to pay men and women equally for substantially equal work?",["Family and Medical Leave Act","Occupational Safety and Health Act","Equal Pay Act","National Labor Relations Act"],2,"The Equal Pay Act of 1963 targets sex-based pay gaps."],
        ["The Age Discrimination in Employment Act protects workers who are:",["Under 18","Over 65 only","Any age under 30","40 and older"],3,"It bans age discrimination against workers 40 and over."],
        ["COBRA lets employees who leave a job:",["Collect unemployment forever","Keep their group health insurance for a limited time, usually paying the full cost","Keep their company car","Receive free retirement benefits"],1,"Coverage continues temporarily after a job loss or other event."],
        ["The National Labor Relations Act protects employees' right to:",["Receive overtime pay","Take medical leave","Form unions and bargain collectively","Work in a safe workplace"],2,"The NLRB enforces this law."],
        ["Negotiation between a union and an employer over wages and working conditions is called:",["Arbitration","Onboarding","Job analysis","Collective bargaining"],3,"The result is usually a written labor contract."],
        ["A bona fide occupational qualification (BFOQ) is:",["A rare exception allowing a trait-based hiring requirement that is truly essential to the job","A standard job description","A college degree requirement","A performance review form"],0,"BFOQs are interpreted very narrowly."],
        ["Repeated offensive jokes about an employee's religion that make it hard to work may create:",["A bona fide occupational qualification","An at-will agreement","A hostile work environment","A fair performance review"],2,"This is a form of illegal harassment."],
        ["Demoting an employee because they filed a discrimination complaint is:",["Progressive discipline","A legal business decision","Constructive feedback","Illegal retaliation"],3,"Employees are protected from punishment for reporting discrimination."],
        ["A 401(k) is an example of a:",["Defined contribution retirement plan","Defined benefit pension","Health savings plan","Life insurance policy"],0,"The final amount depends on contributions and investment returns."],
        ["An employer matches 50% of employee 401(k) contributions up to 6% of salary. An employee earning $50,000 contributes 6%. The employer match is:",["$3,000","$6,000","$750","$1,500"],3,"6% of $50,000 = $3,000; half of that is $1,500."],
        ["A salary range with a minimum, midpoint and maximum for similar jobs is a:",["Job posting","Benefit plan","Pay grade","Severance package"],2,"Pay grades keep compensation consistent and fair."],
        ["Treating a worker as an independent contractor when they should be an employee can lead to:",["Back taxes, penalties and owed benefits","Lower taxes with no risk","Automatic union membership","Free health insurance"],0,"Classification depends on how much control the company has over the work."],
        ["Job evaluation is used to:",["Rate individual employees' performance","Recruit new candidates","Plan the holiday schedule","Decide the relative worth of jobs so pay is set fairly"],3,"It compares jobs, not people."],
        ["A company had 18 employees leave this year and an average of 120 employees. Its turnover rate is:",["18%","6.7%","15%","12%"],2,"18 ÷ 120 = 0.15."],
        ["When an employee reports harassment, HR should first:",["Wait to see if it happens again","Tell the accused person to handle it","Ask the employee to drop it","Take the complaint seriously and start a prompt, fair investigation"],3,"Quick action protects employees and the company."],
        ["Which practice best supports pay transparency?",["Publishing the pay range for each open position","Banning employees from discussing pay","Setting pay based on personal friendships","Hiding job titles"],0,"Clear ranges build trust and support fair pay."]
      ]
    },
    flashcards: [["Equal Pay Act","Requires equal pay for men and women doing substantially equal work.","hrx"],["ADEA","Age Discrimination in Employment Act: protects workers 40 and older.","hrx"],["Defined contribution plan","A retirement plan like a 401(k) where the benefit depends on contributions and investment returns.","hrx"],["Retaliation","Punishing an employee for reporting discrimination or harassment; it is illegal.","hrx"]],
    scenarios: [
      [
        "hrm-p1",
        "Building a Benefits Package",
        "Intermediate",
        "An HR manager at a 40-person software startup.",
        "The startup's chief executive officer.",
        "The startup offers salaries but no benefits beyond what the law requires, and it lost three candidates to competitors this quarter. The CEO has about $180,000 a year to spend on benefits and wants a package that attracts and keeps talent without hurting cash flow.",
        ["Explain the difference between required and voluntary benefits.","Recommend a benefits package that fits the budget.","Explain how benefits affect recruiting and retention.","Explain how to communicate the package to employees."],
        [["What do we already have to provide?","Legally required items such as Social Security and Medicare contributions, unemployment insurance and workers' compensation."],["What should we add first?","Health insurance is usually most valued, followed by a retirement plan with a match and paid time off."],["Can we afford a 401(k) match?","A modest match, like 50% up to 4% of salary, can be budgeted and is easy to explain."],["What low-cost extras help?","Flexible schedules, remote days, training budgets and wellness programs."],["How do we tell employees?","A clear summary of total compensation, an open meeting and an annual benefits statement."]],
        "We keep losing great candidates to bigger companies. I have about one hundred eighty thousand a year for benefits. What should we offer?",
        "hrx"
      ],
      [
        "hrm-p2",
        "The Harassment Complaint",
        "Advanced",
        "An HR manager at a regional grocery chain.",
        "The general manager of one of the stores.",
        "An employee has reported that a shift supervisor repeatedly makes comments about her appearance and schedules her for worse shifts after she objected. The general manager thinks the supervisor is 'just joking' and wants to handle it quietly by moving the employee to another store.",
        ["Explain what workplace harassment and retaliation are.","Explain the steps of a fair investigation.","Explain why moving the employee could create legal risk.","Recommend actions to stop the behavior and prevent future problems."],
        [["Isn't this just a joke?","Repeated unwelcome comments based on sex can create a hostile work environment, whatever the intent."],["Why not just move her?","Moving the person who complained can look like retaliation, which is illegal."],["How should the investigation work?","Interview the employee, the supervisor and witnesses, review schedules, document everything and decide promptly."],["What happens to the supervisor if it is true?","Discipline that fits the severity, up to termination, plus training."],["How do we prevent this?","A clear policy, multiple reporting channels, regular training and no tolerance for retaliation."]],
        "One of my cashiers complained about her supervisor. Honestly, he is just a joker. I figured I would transfer her to the other store and move on. Any problem with that?",
        "hrx"
      ],
      [
        "hrm-p3",
        "Contractor or Employee?",
        "Beginner",
        "An HR consultant.",
        "The owner of a home cleaning company.",
        "The owner pays all 12 cleaners as independent contractors. The company sets their schedules, requires uniforms, provides all supplies and trains them on its cleaning methods. A cleaner who was hurt on the job just asked about workers' compensation.",
        ["Explain the difference between employees and independent contractors.","Explain the risks of misclassifying workers.","Explain the employer obligations for employees.","Recommend steps to fix the classification."],
        [["What makes someone a contractor?","Contractors control how and when they work, use their own tools and often serve many clients."],["Why does it matter?","Employees get minimum wage, overtime, payroll tax withholding, workers' comp and unemployment coverage."],["What could happen if I am wrong?","Back taxes, penalties, unpaid overtime claims and lawsuits."],["What about the injured cleaner?","Talk with a lawyer and insurer right away; employees are generally covered by workers' compensation."],["How do I fix this?","Reclassify the cleaners as employees, set up payroll and get workers' comp coverage."]],
        "All my cleaners are contractors so I do not have to deal with payroll. One of them got hurt and is asking about workers' comp. Do I owe her anything?",
        "hrx"
      ]
    ],
    blueprint: bp
  });
})();

(function () {
  var bp = {"entx":30,"law":10,"comm":12,"econ":12,"mgmt":18,"ops":18};
  // Own topic first; the rest follows the Business Management cluster blueprint (pbm) when one exists.
  var base = PFL_EVENTS.pbm && PFL_EVENTS.pbm.blueprint, ev = PFL_EVENTS['ent'];
  if (base) {
    var tot = 0; Object.keys(base).forEach(function (k) { tot += base[k]; });
    bp = { entx: 30 };
    Object.keys(base).forEach(function (k) { bp[k] = Math.round(base[k] * 70 / tot); });
  }
  if (ev) Object.keys(ev.topics).forEach(function (k) { if (!(k in bp)) bp[k] = 2; });
  PFL_PLUS('ent', {
    questions: {
      entx: [
        ["When a startup lists its strengths and weaknesses in a SWOT analysis, it is looking at:",["External factors","Government rules only","Internal factors","Competitor actions"],2,"Opportunities and threats come from outside the business."],
        ["The total demand for a product if every possible customer bought it is the:",["Break-even point","Profit margin","Burn rate","Total addressable market"],3,"Investors use it to judge how big a startup could grow."],
        ["A product sells for $30 with a variable cost of $18. Monthly fixed costs are $6,000. Monthly break-even is:",["200 units","500 units","333 units","72,000 units"],1,"$6,000 ÷ ($30 − $18) = 500 units."],
        ["A startup's burn rate is:",["Its yearly revenue","Its number of customers","How much cash it spends each month","Its tax rate"],2,"Investors watch burn rate to see how long the cash lasts."],
        ["A startup has $90,000 in cash and burns $15,000 a month. Its runway is:",["9 months","4 months","15 months","6 months"],3,"$90,000 ÷ $15,000 = 6 months."],
        ["The main advantage of a sole proprietorship is that it is:",["Easy and inexpensive to start, with full owner control","Protected by limited liability","Able to sell stock to the public","Free of all taxes"],0,"The tradeoff is unlimited personal liability."],
        ["When a startup issues new shares to an investor, the founders' ownership percentage usually:",["Increases","Stays exactly the same","Decreases (dilution)","Becomes zero"],2,"The pie is cut into more slices."],
        ["A startup's pre-money valuation is $800,000 and an investor puts in $200,000. The investor owns about:",["25%","15%","80%","20%"],3,"Post-money = $1,000,000; $200,000 ÷ $1,000,000 = 20%."],
        ["A social enterprise is a business that:",["Aims to solve a social or environmental problem while staying financially sustainable","Must be run by the government","Never makes a profit","Only sells online"],0,"It balances mission and money."],
        ["An employee who develops a new venture inside an existing company is an:",["Investor","Franchisor","Auditor","Intrapreneur"],3,"Companies encourage intrapreneurs to drive innovation."],
        ["Original creative works like an app's code or a company's written content are protected by:",["Patent","Trademark","Copyright","Lien"],2,"Copyright protects expression of creative work."],
        ["A founder shares a product idea with a manufacturer and wants it kept private. The founder should use a:",["Non-disclosure agreement","Franchise agreement","Purchase order","Business license"],0,"An NDA legally requires the other party to keep information confidential."],
        ["The build-measure-learn loop encourages entrepreneurs to:",["Build the perfect product before showing anyone","Ignore customer feedback","Spend the whole budget at launch","Test small versions quickly and improve based on data"],3,"Fast learning cycles reduce wasted money."],
        ["A startup spends $3,000 on ads and gains 150 new customers. Its customer acquisition cost is:",["$50 per customer","$450 per customer","$20 per customer","$2 per customer"],2,"$3,000 ÷ 150 = $20."],
        ["A business is called 'scalable' when:",["It can only serve local customers","Its costs rise as fast as sales","It has no employees","It can grow revenue much faster than its costs"],3,"Software and online businesses are often highly scalable."],
        ["A franchisee pays the franchisor an ongoing percentage of sales called a:",["Royalty","Dividend","Premium","Tariff"],0,"Royalties pay for the brand, training and support."]
      ]
    },
    flashcards: [["Burn rate","The amount of cash a startup spends each month.","entx"],["Runway","Cash on hand ÷ monthly burn rate: how many months until the money runs out.","entx"],["Dilution","The drop in existing owners' percentage when new shares are issued.","entx"],["Customer acquisition cost (CAC)","Marketing and sales spending ÷ number of new customers gained.","entx"]],
    scenarios: [
      [
        "ent-p1",
        "Running Out of Runway",
        "Advanced",
        "A startup advisor at a business incubator.",
        "The founder of a fitness app startup.",
        "The startup has $120,000 in the bank and spends $20,000 a month. It has 2,000 users, but only 150 pay $8 a month. The founder wants to spend $40,000 on a big ad campaign to attract investors' attention before raising money.",
        ["Explain burn rate and runway and calculate the runway.","Evaluate the ad campaign's effect on runway and risk.","Recommend ways to extend runway and improve revenue.","Explain what investors will want to see before funding."],
        [["How long do I have?","$120,000 ÷ $20,000 = 6 months. The ad campaign would cut that to about 4 months."],["Won't the ads bring in investors?","Investors care more about paying users, retention and customer acquisition cost than raw downloads."],["How can I make more money now?","Test pricing, push paid features, and convert free users with trials and limited free tiers."],["How do I cut burn without hurting growth?","Cut low-value spending, delay hires and focus on the features paying users want."],["When should I start raising money?","Now, while there are still several months of runway, with clear metrics to show."]],
        "I have six months of cash left and I want to spend forty thousand on ads so investors notice us. My cofounder thinks I am crazy. Who is right?",
        "entx"
      ],
      [
        "ent-p2",
        "Choosing a Business Structure",
        "Beginner",
        "A small business counselor.",
        "One of two friends opening a bakery together.",
        "Two friends plan to open a bakery with $30,000 from each of them. They have not chosen a legal structure or written any agreement. One friend plans to work full-time while the other will only invest money. They want to keep taxes simple and protect their personal savings.",
        ["Compare a general partnership and an LLC.","Explain liability and tax differences.","Explain why a written operating or partnership agreement matters.","Recommend a structure and next steps."],
        [["Can't we just shake hands and start?","Then they are a general partnership by default, with unlimited personal liability."],["What does an LLC give us?","Limited liability for both owners and pass-through taxation."],["How do we handle one of us working and one only investing?","Spell out roles, salaries or draws and profit splits in the agreement."],["What if one of us wants out later?","Include a buyout clause with how the business will be valued."],["What do we do first?","Register the LLC with the state, get an EIN, open a business bank account and get licenses."]],
        "My friend and I are each putting in thirty thousand dollars to open a bakery. Do we really need to set up anything official, or can we just start baking?",
        "entx"
      ],
      [
        "ent-p3",
        "Protecting the Big Idea",
        "Intermediate",
        "An entrepreneurship mentor.",
        "An inventor of a new reusable water bottle with a built-in filter.",
        "The inventor has a working prototype, a catchy brand name and a manufacturer interested in producing it. The inventor plans to post the design online next week to build buzz, but has not protected any of the intellectual property.",
        ["Explain patents, trademarks, copyrights and trade secrets.","Identify which protections fit the bottle, name and design.","Explain the risks of sharing the design before protecting it.","Recommend a plan to protect the idea before launch."],
        [["What protects the filter design?","A patent protects a new, useful invention. A provisional patent application can secure a filing date."],["What about the brand name?","Search existing names, then register a trademark."],["Is posting it online risky?","Public disclosure can start deadlines or help copycats; file first."],["How do I talk to the manufacturer safely?","Use a non-disclosure agreement before sharing details."],["What should I do this week?","Hold the post, consult a patent attorney, run a trademark search and sign an NDA."]],
        "I have a working prototype and a great name for my water bottle. I am about to post the design online to get people excited. Any reason to wait?",
        "entx"
      ]
    ],
    blueprint: bp
  });
})();

