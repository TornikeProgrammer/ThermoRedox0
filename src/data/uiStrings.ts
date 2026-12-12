import { Language } from '../types/chemistry';

export interface UiStrings {
  brandTitle: string;
  nav: {
    topics: string;
    diagram: string;
    lab: string;
    guide: string;
    quiz: string;
  };
  langToggleLabel: string;
  hero: {
    kicker: string;
    title: string;
    keyQuestionLabel: string;
    keyQuestion: string;
    subtitle: string;
    ctaLab: string;
    ctaTopics: string;
    highlights: Array<{ label: string; value: string }>;
  };
  topicsSection: {
    heading: string;
    subheading: string;
    equationLabel: string;
    oxidationNote: string;
    criteriaLabels: {
      process: string;
      thermal: string;
      balance: string;
      redox: string;
    };
    balanceHeaders: {
      halfReaction: string;
      change: string;
      electrons: string;
      multiplier: string;
      process: string;
      role: string;
    };
    redoxLabels: {
      oxidized: string;
      reduced: string;
      reductant: string;
      oxidant: string;
    };
  };
  diagramSection: {
    heading: string;
    subheading: string;
    yAxisLabel: string;
    xAxisLabel: string;
    activationBarrier: string;
    catalystLabel: string;
    catalystActive: string;
    catalystInactive: string;
    toggleCatalyst: string;
    heatReleasedLabel: string;
    heatAbsorbedLabel: string;
    simpleRuleTitle: string;
    simpleRuleExo: string;
    simpleRuleEndo: string;
    inspectStageLabel: string;
    stages: {
      reactants: string;
      transition: string;
      products: string;
    };
  };
  labSection: {
    heading: string;
    subheading: string;
    amountLabel: string;
    amountUnit: string;
    boostLabelExo: string;
    boostLabelEndo: string;
    boostLabelRust: string;
    boostLabelCombustion: string;
    boostLabelFuel: string;
    everydayModeLabel: string;
    everydayModeRust: string;
    everydayModeCombustion: string;
    startButton: string;
    runningButton: string;
    resetButton: string;
    tempLabel: string;
    startTempLabel: string;
    progressLabel: string;
    yieldLabel: string;
    voltageLabel: string;
    heatFlowLabel: string;
    heatReleasedTag: string;
    heatAbsorbedTag: string;
    logsTitle: string;
    logsEmpty: string;
    stageLabels: {
      flaskTitle: string;
      beakerTitle: string;
      rustTitle: string;
      combustionTitle: string;
      fuelCellTitle: string;
      anode: string;
      cathode: string;
      membrane: string;
      externalLoad: string;
      pureWater: string;
    };
  };
  guideSection: {
    heading: string;
    subheading: string;
    hookLabel: string;
    takeawayLabel: string;
    demoTipLabel: string;
    judgeTitle: string;
    judgeQuestionLabel: string;
    judgeAnswerLabel: string;
    rubricOverviewTitle: string;
    rubricCriteria: Array<{ title: string; desc: string }>;
  };
  quizSection: {
    heading: string;
    subheading: string;
    questionCounter: string;
    scoreLabel: string;
    nextButton: string;
    finishButton: string;
    retryButton: string;
    correctBadge: string;
    incorrectBadge: string;
    explanationLabel: string;
    completedTitle: string;
    tiers: {
      excellent: string;
      good: string;
      review: string;
    };
    topicTags: Record<'exothermic' | 'endothermic' | 'everyday_redox' | 'fuel_cell', string>;
  };
  footer: {
    title: string;
    subtitle: string;
    backToTop: string;
  };
}

export const UI_STRINGS: Record<Language, UiStrings> = {
  ka: {
    brandTitle: 'ქიმია და ენერგია',
    nav: {
      topics: 'თემები',
      diagram: 'დიაგრამა',
      lab: 'ლაბორატორია',
      guide: 'სცენარი',
      quiz: 'ტესტი',
    },
    langToggleLabel: 'ენის არჩევა',
    hero: {
      kicker: 'სამეცნიერო გამოფენის ინტერაქტიული გზამკვლევი · მე-9–10 კლასი',
      title: 'ნივთიერებების გარდაქმნა და ენერგიის ცვლილება ქიმიურ რეაქციებში',
      keyQuestionLabel: 'გამოფენის საკვანძო კითხვა',
      keyQuestion:
        'როგორ გარდაიქმნება ქიმიური რეაქციის დროს ნივთიერებები და როგორ ვლინდება ენერგიის ცვლილება?',
      subtitle:
        'გამოიკვლიეთ სითბოს გამოყოფისა და შთანთქმის პროცესები, ელექტრონების გადაცემა ჟანგვა-აღდგენით რეაქციებში და წყალბადის საწვავი ელემენტის მუშაობა ერთ სივრცეში.',
      ctaLab: 'ვირტუალური ლაბორატორია',
      ctaTopics: 'ოთხივე მიმართულება',
      highlights: [
        { label: 'მიმართულება', value: '4 სრული თემა' },
        { label: 'გათანაბრება', value: 'ელექტრონული ბალანსი' },
        { label: 'ექსპერიმენტი', value: 'ტემპერატურის სიმულაცია' },
        { label: 'შემოწმება', value: '10 კითხვიანი ტესტი' },
      ],
    },
    topicsSection: {
      heading: 'გამოფენის 4 მიმართულება',
      subheading:
        'აირჩიეთ სასურველი თემა, რათა იხილოთ ქიმიური გარდაქმნა, ჟანგვის ხარისხები, ელექტრონული ბალანსი, სითბური ეფექტი და შესაბამისი დიაგრამა.',
      equationLabel: 'გათანაბრებული ქიმიური ტოლობა და ჟანგვის ხარისხები',
      oxidationNote: 'სიმბოლოების ზემოთ ნაჩვენებია თითოეული ატომის ჟანგვის ხარისხი.',
      criteriaLabels: {
        process: '1. ქიმიური პროცესის ახსნა',
        thermal: '2. სითბური ეფექტის განსაზღვრა',
        balance: '3. გათანაბრება ელექტრონული ბალანსით',
        redox: '4. ჟანგვა-აღდგენითი პროცესის ანალიზი',
      },
      balanceHeaders: {
        halfReaction: 'ნახევარრეაქცია',
        change: 'ჟანგვის ხარისხის ცვლილება',
        electrons: 'ელექტრონები',
        multiplier: 'მამრავლი',
        process: 'პროცესი',
        role: 'ნივთიერების როლი',
      },
      redoxLabels: {
        oxidized: 'იჟანგება (გასცემს e⁻)',
        reduced: 'აღდგება (იძენს e⁻)',
        reductant: 'აღმდგენი',
        oxidant: 'მჟანგველი',
      },
    },
    diagramSection: {
      heading: 'ინტერაქტიული ენერგეტიკული დიაგრამა',
      subheading:
        'დიაგრამა თვალსაჩინოდ აჩვენებს, როგორ იცვლება ნივთიერებებში შენახული ქიმიური ენერგია რეაგენტებიდან პროდუქტებამდე გადასვლისას.',
      yAxisLabel: 'ნივთიერებების ენერგია',
      xAxisLabel: 'რეაქციის მიმდინარეობა',
      activationBarrier: 'აქტივაციის ბარიერი (Ea)',
      catalystLabel: 'კატალიზატორი',
      catalystActive: 'ჩართულია',
      catalystInactive: 'გამორთულია',
      toggleCatalyst: 'კატალიზატორის ჩვენება',
      heatReleasedLabel: 'სითბო გამოიყოფა გარემოში',
      heatAbsorbedLabel: 'სითბო შთაინთქმება გარემოდან',
      simpleRuleTitle: 'მარტივი წესი სითბური ეფექტის ამოსაცნობად',
      simpleRuleExo:
        'როცა პროდუქტებს ნაკლები ქიმიური ენერგია აქვთ, ვიდრე რეაგენტებს — ზედმეტი ენერგია სითბოს სახით გამოიყოფა გარემოში და ჭურჭელი თბება.',
      simpleRuleEndo:
        'როცა პროდუქტებს მეტი ქიმიური ენერგია სჭირდებათ, ვიდრე რეაგენტებს აქვთ — სისტემა სითბოს გარემოდან იღებს (შთანთქავს) და ჭურჭელი გრილდება.',
      inspectStageLabel: 'ეტაპის დათვალიერება:',
      stages: {
        reactants: 'საწყისი რეაგენტები',
        transition: 'გარდამავალი მდგომარეობა (ბარიერი)',
        products: 'საბოლოო პროდუქტები',
      },
    },
    labSection: {
      heading: 'ვირტუალური ქიმიური ლაბორატორია',
      subheading:
        'შეცვალეთ რეაგენტების რაოდენობა და პირობები, გაუშვით რეაქცია და დააკვირდით ტემპერატურის (°C) ცვლილებასა და ეტაპობრივ დაკვირვებებს.',
      amountLabel: 'რეაგენტის რაოდენობა',
      amountUnit: 'მოლი',
      boostLabelExo: 'მჟავას მაღალი კონცენტრაცია',
      boostLabelEndo: 'კარგი შერევა (ინტენსიური კონტაქტი)',
      boostLabelRust: 'მარილისა და ტენის კატალიზატორი (ხელის სათბობი)',
      boostLabelCombustion: 'ჟანგბადის გაძლიერებული მიწოდება',
      boostLabelFuel: 'პლატინის კატალიზატორი მემბრანაზე',
      everydayModeLabel: 'ყოველდღიური პროცესის არჩევა',
      everydayModeRust: 'რკინის ჟანგვა (Fe + O₂)',
      everydayModeCombustion: 'მეთანის წვა (CH₄ + 2O₂)',
      startButton: 'რეაქციის გაშვება',
      runningButton: 'მიმდინარეობს...',
      resetButton: 'თავიდან დაწყება',
      tempLabel: 'მიმდინარე ტემპერატურა',
      startTempLabel: 'საწყისი: 22.0 °C',
      progressLabel: 'რეაქციის პროგრესი',
      yieldLabel: 'პროდუქტის გამოსავალი',
      voltageLabel: 'ელექტრული ძაბვა',
      heatFlowLabel: 'სითბური ნაკადი',
      heatReleasedTag: 'გამოიყოფა (+°C)',
      heatAbsorbedTag: 'შთაინთქმება (−°C)',
      logsTitle: 'ლაბორატორიული დაკვირვების ჟურნალი',
      logsEmpty: 'დააჭირეთ ღილაკს „რეაქციის გაშვება“, რათა იხილოთ ეტაპობრივი ცვლილებები.',
      stageLabels: {
        flaskTitle: 'ერლენმეიერის კოლბა · Mg + 2HCl',
        beakerTitle: 'ქიმიური ჭიქა · Ba(OH)₂·8H₂O + 2NH₄Cl',
        rustTitle: 'რკინის ფირფიტა ჰაერსა და ტენში · Fe + O₂',
        combustionTitle: 'გაზის სანთურა · CH₄ + 2O₂',
        fuelCellTitle: 'წყალბადის საწვავი ელემენტი · 2H₂ + O₂',
        anode: 'ანოდი (−)',
        cathode: 'კათოდი (+)',
        membrane: 'პროტონული მემბრანა',
        externalLoad: 'ნათურა / წრედი',
        pureWater: 'სუფთა H₂O',
      },
    },
    guideSection: {
      heading: 'გამოფენის სცენარი და პრეზენტაციის გზამკვლევი',
      subheading:
        'მზა სტრუქტურა სამეცნიერო გამოფენის ჟიურისა და სტუმრების წინაშე არჩეული თემის 2–3 წუთში დამაჯერებლად წარსადგენად.',
      hookLabel: 'გამხსნელი კითხვა სტუმრებისთვის',
      takeawayLabel: 'მთავარი დასკვნა',
      demoTipLabel: 'სადემონსტრაციო რჩევა',
      judgeTitle: 'ჟიურის სავარაუდო კითხვა და პასუხი',
      judgeQuestionLabel: 'კითხვა:',
      judgeAnswerLabel: 'პასუხი:',
      rubricOverviewTitle: 'შეფასების 5 კრიტერიუმის დაფარვა (10 ქულა)',
      rubricCriteria: [
        {
          title: 'ქიმიური პროცესის ახსნა',
          desc: 'როგორ იშლება საწყისი ბმები და როგორ ყალიბდება ახალი ნივთიერებები.',
        },
        {
          title: 'ტოლობა და ელექტრონული ბალანსი',
          desc: 'ზუსტი ფორმულები, ინდექსები, კოეფიციენტები და ჟანგვის ხარისხები.',
        },
        {
          title: 'სითბური ეფექტი',
          desc: 'სითბოს გამოყოფისა და შთანთქმის მარტივი, ყოველდღიურ მაგალითებზე დაფუძნებული ახსნა.',
        },
        {
          title: 'ჟანგვა-აღდგენის ანალიზი',
          desc: 'აღმდგენისა და მჟანგველის მკაფიო გამიჯვნა ელექტრონების გაცემა-შეძენით.',
        },
        {
          title: 'შემოქმედებითობა და წარდგენა',
          desc: 'ინტერაქტიული დიაგრამა, ვირტუალური ლაბორატორია და გამოფენის სცენარი.',
        },
      ],
    },
    quizSection: {
      heading: 'თვითშემოწმების ტესტი',
      subheading:
        'შეამოწმეთ თქვენი ცოდნა ოთხივე თემიდან: სითბური ეფექტები, ჟანგვის ხარისხები, ელექტრონული ბალანსი და წყალბადის საწვავი ელემენტი.',
      questionCounter: 'კითხვა',
      scoreLabel: 'ქულა',
      nextButton: 'შემდეგი კითხვა',
      finishButton: 'შედეგის ნახვა',
      retryButton: 'თავიდან გავლა',
      correctBadge: 'სწორია',
      incorrectBadge: 'არასწორია',
      explanationLabel: 'ახსნა:',
      completedTitle: 'ტესტი დასრულებულია',
      tiers: {
        excellent: 'ბრწყინვალე შედეგი! მზად ხართ სამეცნიერო გამოფენის წარმატებული პრეზენტაციისთვის.',
        good: 'კარგი შედეგია! გადახედეთ გამოტოვებული კითხვების ახსნებს სრული სიზუსტისთვის.',
        review: 'სასურველია თემების გამეორება — გადაამოწმეთ ელექტრონული ბალანსისა და სითბური ეფექტის ბარათები.',
      },
      topicTags: {
        exothermic: 'ქიმია ათბობს',
        endothermic: 'ქიმია აციებს',
        everyday_redox: 'ჟანგვა-აღდგენა ყოველდღიურობაში',
        fuel_cell: 'მომავლის ენერგია',
      },
    },
    footer: {
      title: 'ქიმია და ენერგია · სამეცნიერო გამოფენის საგანმანათლებლო პლატფორმა',
      subtitle: 'ქიმიური გარდაქმნები, ელექტრონული ბალანსი და სითბური ეფექტები',
      backToTop: 'ზემოთ ასვლა',
    },
  },
  en: {
    brandTitle: 'Chemistry & Energy',
    nav: {
      topics: 'Topics',
      diagram: 'Diagram',
      lab: 'Virtual Lab',
      guide: 'Presentation',
      quiz: 'Quiz',
    },
    langToggleLabel: 'Select language',
    hero: {
      kicker: 'Science Exhibition Interactive Guide · Grades 9–10',
      title: 'How Substances Transform and Energy Changes in Chemical Reactions',
      keyQuestionLabel: 'Exhibition Key Question',
      keyQuestion:
        'How do substances transform during a chemical reaction and how is the energy change revealed?',
      subtitle:
        'Explore heat-releasing and heat-absorbing reactions, electron transfer in redox processes, and how a hydrogen fuel cell generates clean electricity.',
      ctaLab: 'Open Virtual Lab',
      ctaTopics: 'Explore All 4 Topics',
      highlights: [
        { label: 'Tracks', value: '4 Core Topics' },
        { label: 'Balancing', value: 'Electron Balance' },
        { label: 'Simulation', value: 'Live °C Curves' },
        { label: 'Assessment', value: '10-Question Quiz' },
      ],
    },
    topicsSection: {
      heading: 'The 4 Exhibition Tracks',
      subheading:
        'Select any track to inspect the chemical transformation, oxidation numbers, electron balance table, thermal effect, and matching energy diagram.',
      equationLabel: 'Balanced Chemical Equation & Oxidation Numbers',
      oxidationNote: 'The oxidation number of each atom is shown above its element symbol.',
      criteriaLabels: {
        process: '1. Chemical Process Explanation',
        thermal: '2. Thermal Effect Determination',
        balance: '3. Balancing via Electron Balance',
        redox: '4. Redox Process Analysis',
      },
      balanceHeaders: {
        halfReaction: 'Half-Reaction',
        change: 'Oxidation Change',
        electrons: 'Electrons',
        multiplier: 'Multiplier',
        process: 'Process',
        role: 'Substance Role',
      },
      redoxLabels: {
        oxidized: 'Oxidized (loses e⁻)',
        reduced: 'Reduced (gains e⁻)',
        reductant: 'Reducing agent',
        oxidant: 'Oxidizing agent',
      },
    },
    diagramSection: {
      heading: 'Interactive Energy Diagram',
      subheading:
        'This curve shows how the chemical energy stored in substances changes as reactants transform into products.',
      yAxisLabel: 'Chemical Energy',
      xAxisLabel: 'Reaction Progress',
      activationBarrier: 'Activation Barrier (Ea)',
      catalystLabel: 'Catalyst',
      catalystActive: 'Active (Ea lowered)',
      catalystInactive: 'Off',
      toggleCatalyst: 'Show Catalyst Effect',
      heatReleasedLabel: 'Heat is released to surroundings',
      heatAbsorbedLabel: 'Heat is absorbed from surroundings',
      simpleRuleTitle: 'Simple Rule for Recognizing the Thermal Effect',
      simpleRuleExo:
        'When products hold less stored chemical energy than reactants, the extra energy is released as heat to the surroundings and the vessel warms up.',
      simpleRuleEndo:
        'When products require more chemical energy than the reactants have, the system absorbs heat from its surroundings and the vessel cools down.',
      inspectStageLabel: 'Inspect stage:',
      stages: {
        reactants: 'Initial Reactants',
        transition: 'Transition State (Barrier)',
        products: 'Final Products',
      },
    },
    labSection: {
      heading: 'Virtual Chemistry Laboratory',
      subheading:
        'Adjust reactant amount and reaction conditions, start the reaction, and observe live temperature (°C) changes and step-by-step lab logs.',
      amountLabel: 'Reactant Amount',
      amountUnit: 'mol',
      boostLabelExo: 'High Acid Concentration',
      boostLabelEndo: 'Continuous Stirring (Better Contact)',
      boostLabelRust: 'Salt & Moisture Catalyst (Hand-Warmer Mode)',
      boostLabelCombustion: 'Increased Oxygen Supply',
      boostLabelFuel: 'Platinum Membrane Catalyst',
      everydayModeLabel: 'Choose Everyday Reaction',
      everydayModeRust: 'Iron Rusting (Fe + O₂)',
      everydayModeCombustion: 'Methane Combustion (CH₄ + 2O₂)',
      startButton: 'Start Reaction',
      runningButton: 'Running...',
      resetButton: 'Reset',
      tempLabel: 'Current Temperature',
      startTempLabel: 'Initial: 22.0 °C',
      progressLabel: 'Reaction Progress',
      yieldLabel: 'Product Yield',
      voltageLabel: 'Cell Voltage',
      heatFlowLabel: 'Thermal Direction',
      heatReleasedTag: 'Heat Released (+°C)',
      heatAbsorbedTag: 'Heat Absorbed (-°C)',
      logsTitle: 'Step-by-Step Observation Log',
      logsEmpty: 'Press "Start Reaction" to record real-time observations.',
      stageLabels: {
        flaskTitle: 'Erlenmeyer Flask · Mg + 2HCl',
        beakerTitle: 'Reaction Beaker · Ba(OH)₂·8H₂O + 2NH₄Cl',
        rustTitle: 'Iron Plate in Moist Air · Fe + O₂',
        combustionTitle: 'Gas Burner · CH₄ + 2O₂',
        fuelCellTitle: 'Hydrogen Fuel Cell · 2H₂ + O₂',
        anode: 'Anode (−)',
        cathode: 'Cathode (+)',
        membrane: 'Proton Membrane',
        externalLoad: 'Load / Lamp',
        pureWater: 'Pure H₂O',
      },
    },
    guideSection: {
      heading: 'Exhibition Script & Presentation Guide',
      subheading:
        'A ready-to-use 2–3 minute pitch structure for presenting the selected topic clearly to science fair visitors and judges.',
      hookLabel: 'Opening Question for Visitors',
      takeawayLabel: 'Key Takeaway',
      demoTipLabel: 'Demonstration Tip',
      judgeTitle: 'Expected Judge Question & Model Answer',
      judgeQuestionLabel: 'Question:',
      judgeAnswerLabel: 'Answer:',
      rubricOverviewTitle: 'Full 10-Point Rubric Coverage',
      rubricCriteria: [
        {
          title: 'Chemical Process Explanation',
          desc: 'How initial bonds break and new substances form with different energy.',
        },
        {
          title: 'Equation & Electron Balance',
          desc: 'Accurate formulas, subscripts, coefficients, and oxidation numbers.',
        },
        {
          title: 'Thermal Effect',
          desc: 'Clear, accessible explanation of why heat is released or absorbed.',
        },
        {
          title: 'Redox Analysis',
          desc: 'Identifying the reducing agent (loses e⁻) and oxidizing agent (gains e⁻).',
        },
        {
          title: 'Creativity & Delivery',
          desc: 'Interactive energy curve, virtual lab experiment, and presenter script.',
        },
      ],
    },
    quizSection: {
      heading: 'Self-Check Knowledge Quiz',
      subheading:
        'Test your understanding across all 4 topics: heat effects, oxidation numbers, electron balance, and hydrogen fuel cells.',
      questionCounter: 'Question',
      scoreLabel: 'Score',
      nextButton: 'Next Question',
      finishButton: 'See Results',
      retryButton: 'Retry',
      correctBadge: 'Correct',
      incorrectBadge: 'Incorrect',
      explanationLabel: 'Explanation:',
      completedTitle: 'Quiz Complete',
      tiers: {
        excellent: 'Outstanding result! You are well prepared to present at the science exhibition.',
        good: 'Good work! Review the explanations for any missed questions for full mastery.',
        review: 'Keep practicing — revisit the electron balance tables and thermal effect notes.',
      },
      topicTags: {
        exothermic: 'Chemistry Warms',
        endothermic: 'Chemistry Cools',
        everyday_redox: 'Everyday Redox',
        fuel_cell: 'Future Energy',
      },
    },
    footer: {
      title: 'Chemistry & Energy · Science Exhibition Educational Platform',
      subtitle: 'Chemical transformations, electron balance, and thermal effects',
      backToTop: 'Back to top',
    },
  },
};
