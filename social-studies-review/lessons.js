const groups = ['Information Sources', 'Personal Financial Literacy'];
const lessons = [
  {
    unit: 0, title: 'Why use different sources?', pages: '20–21',
    notes: [
      'A source is where information comes from. People, books, websites and your own observations can all be sources.',
      'A conclusion is a decision you reach after considering information. One clue may be misleading. Nora first thinks the boy took her necklace, but later learns that he did not.',
      'Choose sources that can answer your question. Ask a lifeguard about swimming conditions, inspect a used bike and compare prices before buying it, or ask the gardener before removing a plant.'
    ],
    quiz: [
      ['Why should Nora check more sources?', ['A single clue could be misleading', 'She already knows what happened', 'Every source gives the same information'], 0, 'Comparing sources helps her check her first conclusion.'],
      ['Who can best advise Hadi about swimming conditions?', ['A bike seller', 'A lifeguard', 'A gardener'], 1, 'A lifeguard can explain local hazards even when waves look small.'],
      ['What should Naji check before buying a used bike?', ['Only its colour', 'Only the seller’s name', 'Its condition and the price of similar bikes'], 2, 'Both checks help him decide whether it is worth the price.']
    ],
    exam: [
      ['Salma sees a classmate standing near her missing water bottle. What should she do first?', ['Blame the classmate', 'Ask what people saw and check where she last left it', 'Assume the bottle was stolen'], 1, 'Being near the bottle is only one clue.'],
      ['Why can comparing sources improve a conclusion?', ['It makes all opinions identical', 'It removes the need to check facts', 'Sources can confirm facts or reveal missing details'], 2, 'Comparing information can show which details agree and which need checking.']
    ]
  },
  {
    unit: 0, title: 'How can I get information from different sources?', pages: '22–23',
    notes: [
      'A fact can be checked. An opinion expresses a feeling or belief. “The deer was over a metre tall” is a factual claim. “The deer was amazing!” is an opinion.',
      'The book shows wildlife in towns through a news article, a text message, a social media post and a TV report. The first three are written sources. People watch and listen to the TV report.',
      'Sources can focus on different details. For a historic building fire, books can explain the building’s history, eyewitnesses can describe what they saw, and firefighters can explain how the fire was put out.'
    ],
    quiz: [
      ['Which statement expresses an opinion?', ['Three goats were in the road', 'The animals were wonderful to watch', 'The deer crossed the street'], 1, '“Wonderful” describes a personal reaction.'],
      ['Which source is designed to be watched and listened to?', ['A text message', 'A newspaper article', 'A television report'], 2, 'A television report uses sound and moving images.'],
      ['Who can describe how the fire was put out?', ['A firefighter who attended', 'A reader of an old travel guide', 'A person who heard about it years later'], 0, 'The firefighter can explain the response first-hand.']
    ],
    exam: [
      ['Which sentence makes a factual claim?', ['Goats look wonderful', 'Seeing goats is the best experience', 'Three goats were in the street this morning'], 2, 'The number and location of the goats can be checked.'],
      ['Which is the best source for the age of a historic building?', ['A factual book about its history', 'An advert for a new bicycle', 'A witness describing the smoke'], 0, 'A factual history can give the date the building was built.']
    ]
  },
  {
    unit: 0, title: 'How do I know a source is good?', pages: '24–25',
    notes: [
      'A relevant source helps answer your question. A reliable source gives you good reasons to trust its information.',
      'Check the purpose, audience, qualifications, possible financial gain, tone and publication date. Ask whether claims are supported and whether the information is current.',
      'A meteorologist’s talk, a scientific journal and an educational science programme can help explain sunset colours. An advertisement is mainly trying to sell, and a traditional story has a different purpose.'
    ],
    quiz: [
      ['Who is best placed to explain why sunsets look red?', ['A shop advertiser', 'A meteorologist', 'A storyteller sharing a legend'], 1, 'A meteorologist has relevant scientific expertise.'],
      ['What should you check if information may be out of date?', ['Its publication date', 'The background colour', 'The number of pictures'], 0, 'The date helps you decide if newer information is needed.'],
      ['A website offers 25% off products. What is its main purpose?', ['To teach weather science', 'To record a historical event', 'To persuade people to buy'], 2, 'A sales offer is advertising.']
    ],
    exam: [
      ['What helps you judge whether an author has expertise?', ['The length of the article', 'The author’s qualifications in the topic', 'The size of the headline'], 1, 'Relevant qualifications help you evaluate the author’s expertise.'],
      ['Why should you check whether a source might earn money from its message?', ['Its financial interest may influence what it says', 'Every free source is accurate', 'It tells you exactly when it was published'], 0, 'A source’s incentives may affect which claims it emphasises.']
    ]
  },
  {
    unit: 0, title: 'Can different sources give me information?', pages: '26–27',
    notes: [
      'A perspective is a point of view. Different jobs and life experiences can help people notice different parts of the same issue.',
      'Sarah is a scientist working in Antarctica. Her research can explain how melting ice contributes to rising sea levels.',
      'Imad lives in the Maldives. He can describe how local storms and floods affect farms, towns and families. Together the two perspectives show scientific causes and local effects.'
    ],
    quiz: [
      ['Who can best explain scientific research in Antarctica?', ['Imad', 'A hotel visitor', 'Sarah'], 2, 'Sarah is a scientist studying climate change in Antarctica.'],
      ['What can Imad describe first-hand?', ['Local effects of storms and floods', 'Experimental methods used by Sarah’s team', 'All global sea-level data'], 0, 'Imad lives in the Maldives and can describe local effects.'],
      ['Why use both perspectives?', ['They say exactly the same thing', 'They give scientific and local information', 'They make further research unnecessary'], 1, 'Each perspective answers a different part of the question.']
    ],
    exam: [
      ['Who is the best source for how extreme weather affects crops?', ['A tourist taking beach photos', 'A used bike seller', 'A scientist researching farming and weather'], 2, 'This scientist has expertise directly related to the question.'],
      ['What does Imad add to a report based on Sarah’s research?', ['First-hand information about the people affected', 'A replacement for all scientific evidence', 'Details of Antarctica’s laboratory equipment'], 0, 'Local experience shows how the issue affects daily life.']
    ]
  },
  {
    unit: 1, title: 'What is financial literacy?', pages: '38–39',
    notes: [
      'Financial literacy means understanding how to manage money responsibly. Salary, earnings and income are words the text uses for money people earn.',
      'Essential needs include food, clothes and housing. A budget is a plan for spending and saving. Savings are money kept for later, including emergencies.',
      'Rami gets 20 dinars. He spends 6 on a book, 8 on a cinema ticket and 1.50 on popcorn. He puts the remaining 4.50 dinars into savings.'
    ],
    quiz: [
      ['Which is an essential need?', ['A cinema ticket', 'Groceries', 'A video game'], 1, 'Food is an essential need.'],
      ['How much does Rami have left after spending 15.50 of his 20 dinars?', ['4.50 dinars', '5.50 dinars', '15.50 dinars'], 0, '20 − 15.50 = 4.50 dinars.'],
      ['What is a budget?', ['Money borrowed from a friend', 'The price of everything in a shop', 'A plan for spending and saving'], 2, 'A budget helps you decide what you can spend and what you can keep.']
    ],
    exam: [
      ['Omar has 30 dinars and spends 12 on groceries, 6 on a cinema ticket and 2 on popcorn. How much can he save?', ['12 dinars', '20 dinars', '10 dinars'], 2, 'He spent 20 dinars in total, so 30 − 20 = 10.'],
      ['You are given money to buy groceries and see a game you want. What is the responsible choice?', ['Buy the groceries as requested', 'Buy the game first', 'Spend the grocery money on both without asking'], 0, 'The money was given for an essential purchase.']
    ]
  },
  {
    unit: 1, title: 'When do we borrow money?', pages: '40–41',
    notes: [
      'To borrow is to receive money and agree to repay it. To lend is to give money that the borrower must repay. A mortgage is a loan for buying a home. Instalments are regular repayments.',
      'Banks consider income and ability to repay. A good financial record includes repaying earlier debts on time.',
      'Fixed costs usually stay the same, like a scheduled car loan payment. Variable costs can change, like food costs. The Khalil family saves 1,200 − 970 = 230 dinars per month.'
    ],
    quiz: [
      ['What is a loan for buying a home called?', ['A transfer', 'A mortgage', 'A deposit'], 1, 'A mortgage is used to buy a home.'],
      ['Which is usually a fixed cost in the book’s budget?', ['Food', 'Clothing', 'A scheduled car loan payment'], 2, 'The agreed car loan payment usually stays the same each month.'],
      ['The Khalil family normally saves 230 dinars. It spends 40 dinars more on food. What can it save?', ['190 dinars', '270 dinars', '40 dinars'], 0, '230 − 40 = 190 dinars.']
    ],
    exam: [
      ['What does “repay in instalments” mean?', ['Pay back part of the loan regularly', 'Pay only if you want to', 'Pay the entire loan before borrowing'], 0, 'Instalments are scheduled part-payments.'],
      ['Which borrower has the better financial record?', ['Someone who has an overdue loan', 'Someone who repaid their last loan on time', 'Someone who refuses to discuss repayment'], 1, 'Repaying on time shows a good repayment record.']
    ]
  },
  {
    unit: 1, title: 'Why do we need banks?', pages: '42–43',
    notes: [
      'Banks help people keep and manage money. Employers can deposit salaries into bank accounts. To deposit means to put money into an account.',
      'A transfer moves money between accounts. A direct debit takes a payment automatically from an account, for example to pay a bill. To withdraw means to take money out of an account.',
      'A transaction is an activity such as a deposit, transfer or withdrawal. A bank balance is how much money is in the account at a particular time.'
    ],
    quiz: [
      ['What is moving money between two bank accounts called?', ['A transfer', 'A mortgage', 'A sales tax'], 0, 'A transfer moves money from one account to another.'],
      ['What is an automatic bank payment for a bill called?', ['An account balance', 'A direct debit', 'A cash withdrawal'], 1, 'A direct debit takes the payment automatically.'],
      ['You withdraw 25 dinars from an account with 80. What is the balance?', ['105 dinars', '65 dinars', '55 dinars'], 2, '80 − 25 = 55 dinars.']
    ],
    exam: [
      ['An employer puts a salary into an employee’s account. What is this called?', ['A withdrawal', 'A statement', 'A deposit'], 2, 'The salary is deposited into the account.'],
      ['Dana deposits 100 dinars, transfers 20 to savings, then pays a 15-dinar bill. What is left in her main account?', ['65 dinars', '80 dinars', '95 dinars'], 0, '100 − 20 − 15 = 65 dinars.']
    ]
  },
  {
    unit: 1, title: 'What is a tax?', pages: '44–45',
    notes: [
      'Governments collect taxes to pay for public services such as roads, schools, hospitals and waste collection. Tourism and natural resources can also provide government income.',
      'Income tax is paid on earnings. Sales tax is paid on goods and services. Corporation tax is paid on business profit. Property tax is paid on property that people own.',
      'Profit is the money left after business expenses. To find the price including sales tax, calculate the tax and add it to the original price. For example, 7% of $200 is $14, so the total is $214.'
    ],
    quiz: [
      ['What tax is paid on a business’s profit?', ['Property tax', 'Corporation tax', 'Sales tax'], 1, 'Corporation tax is paid on company profits.'],
      ['A jacket costs 60 dinars before 10% sales tax. What is the final price?', ['66 dinars', '60 dinars', '70 dinars'], 0, '10% of 60 is 6. The total is 66 dinars.'],
      ['Which pair shows public services that taxes can fund?', ['A loan and a credit limit', 'A private cinema ticket and popcorn', 'Schools and hospitals'], 2, 'Taxes can help pay for education and healthcare.']
    ],
    exam: [
      ['A bicycle costs 120 dinars before 10% sales tax. How much is the total?', ['108 dinars', '132 dinars', '130 dinars'], 1, 'The tax is 12 dinars, so the total is 132.'],
      ['How might a government raise money besides collecting income tax?', ['Tourism and natural resources', 'A customer’s credit limit', 'Only by selling groceries'], 0, 'Governments can earn revenue from other sources.']
    ]
  },
  {
    unit: 1, title: 'What are credit cards?', pages: '46–47',
    notes: [
      'With a debit card, payment comes directly from your bank account. With a credit card, the provider pays the shop and you repay the money you borrowed.',
      'A credit limit is the maximum you can borrow on the card. The outstanding balance is what you still owe. The minimum payment is the smallest amount you must pay by the due date.',
      'Banks can check whether you can afford repayment and consider your financial record. Dale can afford about £50 each month, and his minimum payment is £45.'
    ],
    quiz: [
      ['Which card takes money directly from your bank account?', ['Credit card', 'Debit card', 'Library card'], 1, 'A debit card uses money in your bank account.'],
      ['What is a credit limit?', ['The most you can borrow on the card', 'The amount you paid last month', 'The smallest payment due'], 0, 'Your credit limit sets the maximum available credit.'],
      ['A statement shows £240 owed and a £45 minimum. What is the smallest payment due?', ['£195', '£240', '£45'], 2, '£45 is the minimum payment, and £240 is the outstanding balance.']
    ],
    exam: [
      ['How does a credit card purchase work?', ['It automatically uses money from a savings account', 'The card provider pays the shop and you repay the provider', 'The shop pays the cardholder'], 1, 'A credit card lets you borrow to make a purchase.'],
      ['Your balance is £180 and your minimum payment is £40. How much do you owe before making a payment?', ['£180', '£40', '£140'], 0, 'The balance is the total still owed before the payment.']
    ]
  }
];
