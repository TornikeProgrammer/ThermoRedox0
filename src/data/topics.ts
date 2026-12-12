import { TopicData } from '../types/chemistry';

export const TOPICS: TopicData[] = [
  {
    id: 'exothermic',
    number: '01',
    shortTitle: {
      ka: 'ქიმია ათბობს',
      en: 'Chemistry Warms',
    },
    title: {
      ka: '„ქიმია ათბობს“ — ეგზოთერმული რეაქცია',
      en: '“Chemistry Warms” — Exothermic Reaction',
    },
    subtitle: {
      ka: 'მაგნიუმის ურთიერთქმედება მარილმჟავასთან: სწრაფი ჟანგვა-აღდგენა და სითბოს გამოყოფა',
      en: 'Magnesium reacting with hydrochloric acid: rapid redox and heat release',
    },
    thermalType: 'exothermic',
    thermalBadge: {
      ka: 'ეგზოთერმული · სითბო გამოიყოფა',
      en: 'Exothermic · Heat Released',
    },
    reactionName: {
      ka: 'მაგნიუმის რეაქცია მარილმჟავასთან',
      en: 'Reaction of Magnesium with Hydrochloric Acid',
    },
    plainEquation: 'Mg + 2HCl → MgCl₂ + H₂↑ + Q',
    equationTokens: [
      { type: 'species', parts: [{ symbol: 'Mg', ox: '0' }] },
      { type: 'text', text: '+' },
      {
        type: 'species',
        coeff: '2',
        parts: [
          { symbol: 'H', ox: '+1' },
          { symbol: 'Cl', ox: '-1' },
        ],
      },
      { type: 'text', text: '→' },
      {
        type: 'species',
        parts: [
          { symbol: 'Mg', ox: '+2' },
          { symbol: 'Cl', sub: '2', ox: '-1' },
        ],
      },
      { type: 'text', text: '+' },
      { type: 'species', parts: [{ symbol: 'H', sub: '2', ox: '0' }], state: '↑' },
      { type: 'text', text: '+ Q' },
    ],
    processExplanation: {
      ka: 'როდესაც მეტალური მაგნიუმი (Mg) ხვდება მარილმჟავას (HCl) ხსნარში, მაგნიუმის ატომები იშლება კრისტალური მესრიდან და ურთიერთქმედებს წყალბადის იონებთან. შედეგად წარმოიქმნება უფერო ხსნარი — მაგნიუმის ქლორიდი (MgCl₂) და გამოიყოფა აირადი წყალბადის (H₂) ბუშტუკები.',
      en: 'When metallic magnesium (Mg) is placed in hydrochloric acid (HCl) solution, magnesium atoms leave the metal lattice and react with hydrogen ions. This forms a clear magnesium chloride (MgCl₂) solution and releases bubbles of hydrogen gas (H₂).',
    },
    whyEnergyChanges: {
      ka: 'ახალი ქიმიური ბმების წარმოქმნა მაგნიუმის ქლორიდსა და წყალბადის მოლეკულებში უფრო მეტ ენერგიას ათავისუფლებს, ვიდრე საწყისი ბმების გაწყვეტას დასჭირდა. ამიტომ ზედმეტი ენერგია სითბოს სახით გადაეცემა ხსნარს, ჭურჭელსა და გარემოს.',
      en: 'Forming the new bonds in magnesium chloride and hydrogen molecules releases more energy than it takes to break the original bonds. The excess energy is transferred as heat to the solution, flask, and surrounding air.',
    },
    thermalExplanation: {
      ka: 'ეს არის ეგზოთერმული რეაქცია: სისტემა გასცემს სითბოს გარემოში, რის გამოც ხსნარისა და კოლბის ტემპერატურა საგრძნობლად იმატებს (დაახლოებით 22 °C-დან 55–65 °C-მდე).',
      en: 'This is an exothermic reaction: the system releases heat into its surroundings, causing the temperature of the solution and flask to rise noticeably (from around 22 °C up to 55–65 °C).',
    },
    electronBalanceIntro: {
      ka: 'გათანაბრებისთვის ვითვლით მაგნიუმისა და წყალბადის მიერ გაცემულ და შეძენილ ელექტრონებს (უდიდესი საერთო ჯერადი არის 2):',
      en: 'To balance the reaction, we match the electrons lost by magnesium and gained by hydrogen (least common multiple is 2):',
    },
    electronBalanceRows: [
      {
        halfReaction: 'Mg⁰ − 2e⁻ → Mg⁺²',
        elementChange: '0 → +2',
        electronsLabel: { ka: 'გასცა 2e⁻', en: 'Lost 2e⁻' },
        multiplier: '1',
        processName: { ka: 'ჟანგვა', en: 'Oxidation' },
        roleName: { ka: 'Mg — აღმდგენი', en: 'Mg — Reducing agent' },
      },
      {
        halfReaction: '2H⁺¹ + 2e⁻ → H₂⁰',
        elementChange: '+1 → 0',
        electronsLabel: { ka: 'შეიძინა 2e⁻', en: 'Gained 2e⁻' },
        multiplier: '1',
        processName: { ka: 'აღდგენა', en: 'Reduction' },
        roleName: { ka: 'H⁺¹ (HCl) — მჟანგველი', en: 'H⁺¹ (HCl) — Oxidizing agent' },
      },
    ],
    electronLcmNote: {
      ka: 'ელექტრონების ბალანსი: 2 გაცემული ელექტრონი = 2 შეძენილი ელექტრონი, ამიტომ 1 ატომ მაგნიუმზე საჭიროა 2 მოლეკულა HCl (2 H⁺ იონი).',
      en: 'Electron balance: 2 electrons lost = 2 electrons gained, so 1 Mg atom pairs with 2 HCl molecules (2 H⁺ ions).',
    },
    redoxSummary: {
      oxidized: {
        ka: 'მაგნიუმი (Mg⁰ → Mg⁺²) გასცემს 2 ელექტრონს და იჟანგება.',
        en: 'Magnesium (Mg⁰ → Mg⁺²) loses 2 electrons and is oxidized.',
      },
      reduced: {
        ka: 'წყალბადის იონები (2H⁺¹ → H₂⁰) იძენენ 2 ელექტრონს და აღდგებიან.',
        en: 'Hydrogen ions (2H⁺¹ → H₂⁰) gain 2 electrons and are reduced.',
      },
      reductant: {
        ka: 'Mg (მაგნიუმი) — გასცემს ელექტრონებს.',
        en: 'Mg (magnesium) — donates electrons.',
      },
      oxidant: {
        ka: 'HCl (H⁺¹ იონის ხარჯზე) — იძენს ელექტრონებს.',
        en: 'HCl (via H⁺¹ ions) — accepts electrons.',
      },
    },
    energyProfile: {
      reactantsLevel: 68,
      activationPeak: 84,
      catalyzedPeak: 75,
      productsLevel: 26,
      reactantsLabel: { ka: 'Mg + 2HCl', en: 'Mg + 2HCl' },
      productsLabel: { ka: 'MgCl₂ + H₂', en: 'MgCl₂ + H₂' },
      thermalEffectLabel: { ka: 'გამოყოფილი სითბო', en: 'Heat Released' },
    },
    presentationGuide: {
      hookQuestion: {
        ka: '„შეიძლება თუ არა ცივმა მეტალმა და ცივმა სითხემ ცეცხლის გარეშე გააცხელოს ჭურჭელი?“',
        en: '“Can a cool piece of metal and a room-temperature liquid heat up a flask with no flame at all?”',
      },
      keyTakeaway: {
        ka: 'ქიმიურ რეაქციაში ახალი ბმების წარმოქმნისას გამოთავისუფლებული ენერგია გარემოში სითბოს სახით გადადის — სწორედ ეს არის ეგზოთერმული პროცესი.',
        en: 'When forming new chemical bonds releases more energy than breaking the old ones takes, the extra energy leaves as heat — warming the surroundings.',
      },
      steps: [
        {
          phase: { ka: '1. დასაწყისი (0:00–0:40)', en: '1. Hook (0:00–0:40)' },
          duration: { ka: '40 წმ', en: '40 sec' },
          script: {
            ka: 'აჩვენეთ ცივი კოლბა თერმომეტრით (22 °C) და დაუსვით სტუმრებს კითხვა, თუ როგორ შეიძლება ტემპერატურა სანთურის გარეშე გაიზარდოს.',
            en: 'Show the starting flask at 22 °C on the thermometer and ask visitors how temperature can rise without a burner.',
          },
          demoTip: {
            ka: 'სიმულატორში გაზარდეთ მჟავას კონცენტრაცია და აჩვენეთ წყალბადის ბუშტუკების აჩქარება.',
            en: 'Toggle high acid concentration in the virtual lab to show faster H₂ bubbling and a steeper heat rise.',
          },
        },
        {
          phase: { ka: '2. ახსნა (0:40–1:50)', en: '2. Core Science (0:40–1:50)' },
          duration: { ka: '70 წმ', en: '70 sec' },
          script: {
            ka: 'მიუთითეთ ენერგეტიკულ დიაგრამაზე: რეაგენტები (Mg + 2HCl) მაღალ საფეხურზეა, პროდუქტები (MgCl₂ + H₂) — დაბალზე. სხვაობა სითბოდ გამოიყოფა. ასევე აჩვენეთ, რომ Mg გასცემს 2 ელექტრონს H⁺ იონებზე.',
            en: 'Point to the energy diagram: reactants sit higher than products, so the drop in stored energy is released as heat. Show that Mg donates 2 electrons to H⁺ ions.',
          },
          demoTip: {
            ka: 'ხაზი გაუსვით, რომ წყალბადის ბუშტუკები აღდგენის შედეგია.',
            en: 'Point out that the hydrogen gas bubbles are the direct product of reduction.',
          },
        },
        {
          phase: { ka: '3. დასკვნა (1:50–2:30)', en: '3. Wrap-up (1:50–2:30)' },
          duration: { ka: '40 წმ', en: '40 sec' },
          script: {
            ka: 'დაუკავშირეთ პრაქტიკას: ეგზოთერმული რეაქციები გამოიყენება თვითგამაცხელებელ კვების პაკეტებსა და ხელის სათბობებში.',
            en: 'Connect to everyday life: exothermic reactions power self-heating meal packs and instant heat patches.',
          },
          demoTip: {
            ka: 'გადადით მეორე თემაზე კითხვით: „ახლა კი ვნახოთ, როგორ შეუძლია ქიმიას პირიქით — გაყინვა!“',
            en: 'Transition to Track 2 by asking: “Now let’s see how chemistry can do the exact opposite — freeze things!”',
          },
        },
      ],
      judgeQuestion: {
        ka: 'რატომ გამოიყოფა სითბო მაგნიუმისა და მარილმჟავას რეაქციაში და რომელია მჟანგველი?',
        en: 'Why is heat released when magnesium reacts with HCl, and which species is the oxidizing agent?',
      },
      judgeAnswer: {
        ka: 'ახალი ბმების წარმოქმნისას გამოყოფილი ენერგია აღემატება საწყისი ბმების გაწყვეტაზე დახარჯულ ენერგიას, ამიტომ ზედმეტი ენერგია სითბოს სახით გადაეცემა გარემოს. მჟანგველია HCl (H⁺¹ იონი), რადგან ის იძენს ელექტრონებს მაგნიუმისგან.',
        en: 'Forming the new bonds releases more energy than breaking the original bonds requires, so excess energy leaves as heat. HCl (via H⁺¹ ions) is the oxidizing agent because it accepts electrons from magnesium.',
      },
    },
  },
  {
    id: 'endothermic',
    number: '02',
    shortTitle: {
      ka: 'ქიმია აციებს',
      en: 'Chemistry Cools',
    },
    title: {
      ka: '„ქიმია აციებს“ — ენდოთერმული პროცესი',
      en: '“Chemistry Cools” — Endothermic Process',
    },
    subtitle: {
      ka: 'რატომ შთაინთქმება სითბო გარემოდან და გრილდება ჭურჭელი (+ ენდოთერმული ჟანგვა-აღდგენა)',
      en: 'Why heat is absorbed from the surroundings and the vessel cools (+ endothermic redox)',
    },
    thermalType: 'endothermic',
    thermalBadge: {
      ka: 'ენდოთერმული · სითბო შთაინთქმება',
      en: 'Endothermic · Heat Absorbed',
    },
    reactionName: {
      ka: 'ბარიუმის ჰიდროქსიდისა და ამონიუმის ქლორიდის რეაქცია',
      en: 'Reaction of Barium Hydroxide Octahydrate & Ammonium Chloride',
    },
    plainEquation: 'Ba(OH)₂·8H₂O + 2NH₄Cl + Q → BaCl₂ + 2NH₃↑ + 10H₂O',
    equationTokens: [
      {
        type: 'species',
        parts: [
          { symbol: 'Ba', ox: '+2' },
          { symbol: '(', ox: '' },
          { symbol: 'O', ox: '-2' },
          { symbol: 'H', ox: '+1' },
          { symbol: ')', sub: '2', ox: '' },
          { symbol: '·8H', ox: '+1' },
          { symbol: 'O', ox: '-2' },
        ],
      },
      { type: 'text', text: '+' },
      {
        type: 'species',
        coeff: '2',
        parts: [
          { symbol: 'N', ox: '-3' },
          { symbol: 'H', sub: '4', ox: '+1' },
          { symbol: 'Cl', ox: '-1' },
        ],
      },
      { type: 'text', text: '+ Q →' },
      {
        type: 'species',
        parts: [
          { symbol: 'Ba', ox: '+2' },
          { symbol: 'Cl', sub: '2', ox: '-1' },
        ],
      },
      { type: 'text', text: '+' },
      {
        type: 'species',
        coeff: '2',
        parts: [
          { symbol: 'N', ox: '-3' },
          { symbol: 'H', sub: '3', ox: '+1' },
        ],
        state: '↑',
      },
      { type: 'text', text: '+' },
      {
        type: 'species',
        coeff: '10',
        parts: [
          { symbol: 'H', sub: '2', ox: '+1' },
          { symbol: 'O', ox: '-2' },
        ],
      },
    ],
    processExplanation: {
      ka: 'ორი მყარი კრისტალური ნივთიერების — ბარიუმის ჰიდროქსიდის ოქტაჰიდრატისა (Ba(OH)₂·8H₂O) და ამონიუმის ქლორიდის (NH₄Cl) შერევისას კრისტალური მესრები იშლება, თავისუფლდება კრისტალიზაციის წყალი, ნარევი სითხედ იქცევა და გამოიყოფა ამიაკი (NH₃). ეს იონური მიმოცვლის რეაქციაა, სადაც ატომების ჟანგვის ხარისხები (Ba⁺², O⁻², H⁺¹, N⁻³, Cl⁻¹) უცვლელი რჩება.',
      en: 'When two solid crystalline salts — barium hydroxide octahydrate and ammonium chloride — are mixed, their crystal lattices break apart, bound water is released to form a slushy liquid, and ammonia gas (NH₃) escapes. All oxidation numbers (Ba⁺², O⁻², H⁺¹, N⁻³, Cl⁻¹) remain unchanged because this is a non-redox ion-exchange reaction.',
    },
    whyEnergyChanges: {
      ka: 'მყარი კრისტალური მესრების დაშლასა და წყლის მოლეკულების გამოთავისუფლებას იმაზე მეტი ენერგია სჭირდება, ვიდრე ახალი კავშირების შექმნისას გამოიყოფა. ამიტომ რეაქცია ამ დანაკლისს გარემოდან — ჭიქის კედლებიდან, ჰაერიდან და თვითონ ნარევიდან იღებს.',
      en: 'Breaking the strong ionic crystal lattices and freeing bound water requires more energy than forming the products gives back. Therefore, the reacting mixture draws heat directly from the beaker walls, surrounding air, and itself.',
    },
    thermalExplanation: {
      ka: 'ეს არის ენდოთერმული პროცესი: სისტემა შთანთქავს სითბოს გარემოდან, რის გამოც ჭურჭელი მკვეთრად გრილდება (ტემპერატურა ეცემა +22 °C-დან −10 °C-მდე) და ჭიქის ძირში სველი სადგამი შეიძლება ყინულადაც კი მიიყინოს.',
      en: 'This is an endothermic process: the system absorbs heat from the surroundings, cooling the beaker sharply (from +22 °C down to −10 °C) — cold enough to freeze a wet coaster onto the bottom of the glass.',
    },
    electronBalanceIntro: {
      ka: 'იმის გამო, რომ ჭურჭლის გამაციებელ Ba(OH)₂·8H₂O + 2NH₄Cl რეაქციაში ჟანგვის ხარისხები არ იცვლება (არა-ჟანგვა-აღდგენითი პროცესია), ქვემოთ მოცემულია კლასიკური ენდოთერმული ჟანგვა-აღდგენითი რეაქციის — აზოტის დაჟანგვის (N₂ + O₂ + Q → 2NO) ელექტრონული ბალანსი:',
      en: 'Because Ba(OH)₂·8H₂O + 2NH₄Cl keeps all oxidation states constant (it is a non-redox cooling reaction), the electron balance below shows a classic endothermic redox reaction — nitrogen oxidation (N₂ + O₂ + Q → 2NO), which also absorbs heat from the surroundings:',
    },
    electronBalanceRows: [
      {
        halfReaction: 'N₂⁰ − 4e⁻ → 2N⁺²',
        elementChange: '0 → +2',
        electronsLabel: { ka: 'გასცა 4e⁻', en: 'Lost 4e⁻' },
        multiplier: '1',
        processName: { ka: 'ჟანგვა', en: 'Oxidation' },
        roleName: { ka: 'N₂ — აღმდგენი', en: 'N₂ — Reducing agent' },
      },
      {
        halfReaction: 'O₂⁰ + 4e⁻ → 2O⁻²',
        elementChange: '0 → −2',
        electronsLabel: { ka: 'შეიძინა 4e⁻', en: 'Gained 4e⁻' },
        multiplier: '1',
        processName: { ka: 'აღდგენა', en: 'Reduction' },
        roleName: { ka: 'O₂ — მჟანგველი', en: 'O₂ — Oxidizing agent' },
      },
    ],
    electronLcmNote: {
      ka: 'ენდოთერმული ჟანგვა-აღდგენა (N₂ + O₂ → 2NO): გაცემული 4e⁻ = შეძენილი 4e⁻. რეაქცია მიმდინარეობს მხოლოდ სითბოს ან ელექტრული განმუხტვის (მაგ. ელვის) შთანთქმით.',
      en: 'Endothermic redox (N₂ + O₂ → 2NO): 4e⁻ lost = 4e⁻ gained. This reaction proceeds only when energy (high heat or lightning) is absorbed.',
    },
    redoxSummary: {
      oxidized: {
        ka: 'გამაციებელ ცდაში (Ba(OH)₂ + NH₄Cl) ელექტრონები არ გადადის; ენდოთერმულ N₂ + O₂ → 2NO რეაქციაში იჟანგება N₂⁰ → N⁺².',
        en: 'In the cold-beaker demo (Ba(OH)₂ + NH₄Cl) no electrons transfer; in endothermic N₂ + O₂ → 2NO, N₂⁰ → N⁺² is oxidized.',
      },
      reduced: {
        ka: 'ენდოთერმულ N₂ + O₂ → 2NO რეაქციაში O₂⁰ → 2O⁻² იძენს 4 ელექტრონს და აღდგება.',
        en: 'In endothermic N₂ + O₂ → 2NO, O₂⁰ → 2O⁻² gains 4 electrons and is reduced.',
      },
      reductant: {
        ka: 'N₂ (აზოტი ენდოთერმულ N₂ + O₂ რეაქციაში).',
        en: 'N₂ (in the endothermic N₂ + O₂ reaction).',
      },
      oxidant: {
        ka: 'O₂ (ჟანგბადი ენდოთერმულ N₂ + O₂ რეაქციაში).',
        en: 'O₂ (in the endothermic N₂ + O₂ reaction).',
      },
    },
    companionRedox: {
      intro: {
        ka: 'შედარება: რატომ არის საჭირო ეს განმარტება?',
        en: 'Scientific Accuracy Note: Two Types of Endothermic Reactions',
      },
      equationTitle: {
        ka: 'ენდოთერმული ჟანგვა-აღდგენის მაგალითი: N₂⁰ + O₂⁰ + Q → 2N⁺²O⁻²',
        en: 'Endothermic Redox Example: N₂⁰ + O₂⁰ + Q → 2N⁺²O⁻²',
      },
      equationTokens: [
        { type: 'species', parts: [{ symbol: 'N', sub: '2', ox: '0' }] },
        { type: 'text', text: '+' },
        { type: 'species', parts: [{ symbol: 'O', sub: '2', ox: '0' }] },
        { type: 'text', text: '+ Q →' },
        {
          type: 'species',
          coeff: '2',
          parts: [
            { symbol: 'N', ox: '+2' },
            { symbol: 'O', ox: '-2' },
          ],
        },
      ],
      rows: [],
      summary: {
        ka: 'ზუსტი ქიმია მოითხოვს ორი ფაქტის გამიჯვნას: ოთახის ტემპერატურაზე ჭურჭლის გამაციებელი Ba(OH)₂·8H₂O + 2NH₄Cl რეაქცია იონური მიმოცვლაა (ჟანგვის ხარისხი არ იცვლება), ხოლო N₂ + O₂ → 2NO არის ნამდვილი ენდოთერმული ჟანგვა-აღდგენა ელექტრონების გადაცემით.',
        en: 'Accurate chemistry distinguishes both: Ba(OH)₂·8H₂O + 2NH₄Cl dramatically cools a beaker via lattice breaking (no oxidation-state change), while N₂ + O₂ → 2NO is a true endothermic redox reaction with full electron transfer.',
      },
    },
    energyProfile: {
      reactantsLevel: 28,
      activationPeak: 82,
      catalyzedPeak: 71,
      productsLevel: 66,
      reactantsLabel: { ka: 'Ba(OH)₂·8H₂O + 2NH₄Cl', en: 'Ba(OH)₂·8H₂O + 2NH₄Cl' },
      productsLabel: { ka: 'BaCl₂ + 2NH₃ + 10H₂O', en: 'BaCl₂ + 2NH₃ + 10H₂O' },
      thermalEffectLabel: { ka: 'შთანთქმული სითბო', en: 'Heat Absorbed' },
    },
    presentationGuide: {
      hookQuestion: {
        ka: '„როგორ შეიძლება ორი მშრალი ფხვნილის შერევით თხევადი ნარევი მივიღოთ და თანაც ჭიქა −10 °C-მდე გავყინოთ?“',
        en: '“How can mixing two room-temperature solids turn into a liquid and freeze the glass down to −10 °C?”',
      },
      keyTakeaway: {
        ka: 'ენდოთერმული რეაქცია არ „ქმნის სიცივეს“ — ის შთანთქავს სითბოს გარემოდან, რათა დაშალოს მყარი კრისტალური მესერი, ამიტომ ჭურჭელი გრილდება.',
        en: 'An endothermic reaction does not “make cold” — it absorbs heat energy from the beaker and air to break apart its solid crystal lattices, leaving the surroundings cold.',
      },
      steps: [
        {
          phase: { ka: '1. დასაწყისი (0:00–0:40)', en: '1. Hook (0:00–0:40)' },
          duration: { ka: '40 წმ', en: '40 sec' },
          script: {
            ka: 'აჩვენეთ ჭიქა 22 °C-ზე. გაუშვით ლაბორატორიაში სიმულაცია და მიუთითეთ, როგორ ჩნდება თრთვილი ჭიქის კედლებზე, როცა თერმომეტრი 0 °C-ს ქვემოთ ეცემა.',
            en: 'Start the beaker at 22 °C in the virtual lab and point out frost forming on the outside as the thermometer drops below 0 °C.',
          },
          demoTip: {
            ka: 'ჩართეთ „კარგი შერევა“ — ახსენით, რომ კრისტალების შეხების ფართობის გაზრდა აჩქარებს სითბოს შთანთქმას.',
            en: 'Enable continuous stirring to show how faster mixing speeds up heat absorption.',
          },
        },
        {
          phase: { ka: '2. ახსნა (0:40–1:50)', en: '2. Core Science (0:40–1:50)' },
          duration: { ka: '70 წმ', en: '70 sec' },
          script: {
            ka: 'დიაგრამაზე აჩვენეთ, რომ პროდუქტები უფრო მაღალ ენერგეტიკულ საფეხურზეა, ვიდრე რეაგენტები — ასასვლელად საჭირო სითბო გარემოდან მოდის. ხაზგასმით აღნიშნეთ ჟანგვის ხარისხების სიზუსტეც.',
            en: 'Show on the energy diagram that products sit higher than reactants — the extra energy must be absorbed from the surroundings. Also point out the honest oxidation-state check.',
          },
          demoTip: {
            ka: 'მზად იყავით სპორტული ცივი პაკეტების (ammonium nitrate + water) მაგალითის მოსაყვანად.',
            en: 'Mention instant cold packs used for sports injuries as a safe everyday parallel.',
          },
        },
        {
          phase: { ka: '3. დასკვნა (1:50–2:30)', en: '3. Wrap-up (1:50–2:30)' },
          duration: { ka: '40 წმ', en: '40 sec' },
          script: {
            ka: 'შეაჯამეთ: ეგზოთერმულში სითბო გარეთ გადის, ენდოთერმულში კი შიგნით შედის გარემოდან.',
            en: 'Summarize: in exothermic reactions heat flows out; in endothermic reactions heat flows in from the surroundings.',
          },
          demoTip: {
            ka: 'შეეკითხეთ ჟიურის, სად უნახავთ ჟანგვა-აღდგენა ყოველდღიურ ცხოვრებაში, და გადადით მე-3 თემაზე.',
            en: 'Ask visitors where they see redox in daily life and transition to Track 3.',
          },
        },
      ],
      judgeQuestion: {
        ka: 'რატომ ცივდება ჭიქა ენდოთერმული რეაქციის დროს და იცვლება თუ არა ჟანგვის ხარისხები Ba(OH)₂ + NH₄Cl რეაქციაში?',
        en: 'Why does the beaker cool down in an endothermic reaction, and do oxidation numbers change in Ba(OH)₂ + NH₄Cl?',
      },
      judgeAnswer: {
        ka: 'კრისტალური მესრების დაშლას სჭირდება გარემოდან სითბოს შთანთქმა, ამიტომ ჭიქა კარგავს სითბოს და გრილდება. Ba(OH)₂ + NH₄Cl იონური მიმოცვლაა (ჟანგვის ხარისხები არ იცვლება), ხოლო ენდოთერმული ჟანგვა-აღდგენის მაგალითია N₂ + O₂ → 2NO.',
        en: 'Breaking the crystal lattices absorbs heat from the glass and air, lowering the temperature. Ba(OH)₂ + NH₄Cl is a non-redox exchange (no oxidation states change), while N₂ + O₂ → 2NO is a classic endothermic redox reaction.',
      },
    },
  },
  {
    id: 'everyday_redox',
    number: '03',
    shortTitle: {
      ka: 'ჟანგვა-აღდგენა ყოველდღიურობაში',
      en: 'Everyday Redox',
    },
    title: {
      ka: '„ჟანგვა-აღდგენა ჩვენს ყოველდღიურობაში“ — რკინის ჟანგვა და წვა',
      en: '“Redox in Everyday Life” — Iron Rusting & Fuel Combustion',
    },
    subtitle: {
      ka: 'ერთი და იგივე ელექტრონული მექანიზმი ნელ კოროზიაში (რკინის ჟანგვა) და სწრაფ წვაში',
      en: 'The same electron-transfer mechanism driving slow iron rusting and rapid fuel combustion',
    },
    thermalType: 'exothermic',
    thermalBadge: {
      ka: 'ეგზოთერმული · ნელი ან სწრაფი ჟანგვა',
      en: 'Exothermic · Slow or Rapid Oxidation',
    },
    reactionName: {
      ka: 'რკინის ჟანგვა (კოროზია) და ბუნებრივი აირის წვა',
      en: 'Iron Rusting (Corrosion) & Natural Gas Combustion',
    },
    plainEquation: '4Fe + 3O₂ → 2Fe₂O₃ + Q   |   CH₄ + 2O₂ → CO₂ + 2H₂O + Q',
    equationTokens: [
      { type: 'species', coeff: '4', parts: [{ symbol: 'Fe', ox: '0' }] },
      { type: 'text', text: '+' },
      { type: 'species', coeff: '3', parts: [{ symbol: 'O', sub: '2', ox: '0' }] },
      { type: 'text', text: '→' },
      {
        type: 'species',
        coeff: '2',
        parts: [
          { symbol: 'Fe', sub: '2', ox: '+3' },
          { symbol: 'O', sub: '3', ox: '-2' },
        ],
      },
      { type: 'text', text: '+ Q' },
    ],
    processExplanation: {
      ka: 'ყოველდღიურ ცხოვრებაში ჟანგვა-აღდგენა ორი სიჩქარით გვხვდება: ნელი ჟანგვა — როდესაც ტენიან ჰაერში რკინა (Fe) თანდათან გარდაიქმნება მოწითალო-ყავისფერ რკინის(III) ოქსიდად (Fe₂O₃, ჟანგი), და სწრაფი ჟანგვა (წვა) — როდესაც გაზქურაში მეთანი (CH₄) წამებში იწვის CO₂-ისა და წყლის წარმოქმნით.',
      en: 'In daily life, redox occurs at different speeds: slow oxidation when iron (Fe) in moist air gradually turns into reddish-brown iron(III) oxide (Fe₂O₃, rust), and rapid oxidation (combustion) when methane (CH₄) in a kitchen stove burns in seconds to form CO₂ and H₂O.',
    },
    whyEnergyChanges: {
      ka: 'ორივე შემთხვევაში ჟანგბადთან (O₂) მყარი ოქსიდური ბმების შექმნა ათავისუფლებს ენერგიას. რკინის ჩვეულებრივი დაჟანგვისას სითბო დღეების განმავლობაში იფანტება და ვერ ვგრძნობთ; მაგრამ ერთჯერად ხელის სათბობში მარილი და ნახშირი ამავე რკინის ჟანგვას წუთებამდე აჩქარებს და ხელებს ათბობს.',
      en: 'In both processes, forming strong oxygen bonds releases chemical energy. During ordinary rusting, heat dissipates slowly over days; however, in disposable hand-warmers, salt and carbon speed up this exact iron oxidation so it warms your hands in minutes.',
    },
    thermalExplanation: {
      ka: 'როგორც რკინის დაჟანგვა, ისე მეთანის წვა ეგზოთერმულია — სითბო გამოიყოფა გარემოში. განსხვავება მხოლოდ რეაქციის სიჩქარეშია.',
      en: 'Both iron rusting and methane combustion are exothermic — heat is released into the surroundings. The difference lies in how fast the heat is released.',
    },
    electronBalanceIntro: {
      ka: 'რკინის ჟანგვის (4Fe + 3O₂ → 2Fe₂O₃) ელექტრონული ბალანსი: რკინის 1 ატომი გასცემს 3e⁻-ს, ხოლო O₂ მოლეკულა იძენს 4e⁻-ს. უმცირესი საერთო ჯერადი არის 12:',
      en: 'Electron balance for iron rusting (4Fe + 3O₂ → 2Fe₂O₃): each Fe atom loses 3e⁻, while one O₂ molecule gains 4e⁻. The least common multiple is 12 electrons:',
    },
    electronBalanceRows: [
      {
        halfReaction: 'Fe⁰ − 3e⁻ → Fe⁺³',
        elementChange: '0 → +3',
        electronsLabel: { ka: 'გასცა 3e⁻', en: 'Lost 3e⁻' },
        multiplier: '4',
        processName: { ka: 'ჟანგვა', en: 'Oxidation' },
        roleName: { ka: 'Fe — აღმდგენი', en: 'Fe — Reducing agent' },
      },
      {
        halfReaction: 'O₂⁰ + 4e⁻ → 2O⁻²',
        elementChange: '0 → −2',
        electronsLabel: { ka: 'შეიძინა 4e⁻', en: 'Gained 4e⁻' },
        multiplier: '3',
        processName: { ka: 'აღდგენა', en: 'Reduction' },
        roleName: { ka: 'O₂ — მჟანგველი', en: 'O₂ — Oxidizing agent' },
      },
    ],
    electronLcmNote: {
      ka: 'ელექტრონების ბალანსი: 4 × 3e⁻ = 12e⁻ გაცემული = 3 × 4e⁻ = 12e⁻ შეძენილი. სწორედ აქედან მოდის კოეფიციენტები 4Fe და 3O₂.',
      en: 'Electron balance: 4 × 3e⁻ = 12e⁻ lost = 3 × 4e⁻ = 12e⁻ gained. This directly yields the coefficients 4Fe and 3O₂.',
    },
    redoxSummary: {
      oxidized: {
        ka: 'რკინა (Fe⁰ → Fe⁺³) გასცემს ელექტრონებს (მეთანის წვაში კი ნახშირბადი C⁻⁴ → C⁺⁴ გასცემს 8e⁻-ს).',
        en: 'Iron (Fe⁰ → Fe⁺³) loses electrons (or in methane combustion, carbon C⁻⁴ → C⁺⁴ loses 8e⁻).',
      },
      reduced: {
        ka: 'ჟანგბადი (O₂⁰ → 2O⁻²) იძენს 4 ელექტრონს და აღდგება.',
        en: 'Oxygen (O₂⁰ → 2O⁻²) gains 4 electrons and is reduced.',
      },
      reductant: {
        ka: 'Fe (რკინა) ან CH₄ (მეთანი).',
        en: 'Fe (iron) or CH₄ (methane).',
      },
      oxidant: {
        ka: 'O₂ (ჰაერის ჟანგბადი).',
        en: 'O₂ (oxygen in air).',
      },
    },
    companionRedox: {
      intro: {
        ka: 'საწვავის წვის შედარება (მეთანი — ბუნებრივი აირი)',
        en: 'Everyday Fast-Redox Comparison: Methane Combustion',
      },
      equationTitle: {
        ka: 'C⁻⁴H₄⁺¹ + 2O₂⁰ → C⁺⁴O₂⁻² + 2H₂⁺¹O⁻² + Q',
        en: 'C⁻⁴H₄⁺¹ + 2O₂⁰ → C⁺⁴O₂⁻² + 2H₂⁺¹O⁻² + Q',
      },
      equationTokens: [
        {
          type: 'species',
          parts: [
            { symbol: 'C', ox: '-4' },
            { symbol: 'H', sub: '4', ox: '+1' },
          ],
        },
        { type: 'text', text: '+' },
        { type: 'species', coeff: '2', parts: [{ symbol: 'O', sub: '2', ox: '0' }] },
        { type: 'text', text: '→' },
        {
          type: 'species',
          parts: [
            { symbol: 'C', ox: '+4' },
            { symbol: 'O', sub: '2', ox: '-2' },
          ],
        },
        { type: 'text', text: '+' },
        {
          type: 'species',
          coeff: '2',
          parts: [
            { symbol: 'H', sub: '2', ox: '+1' },
            { symbol: 'O', ox: '-2' },
          ],
        },
        { type: 'text', text: '+ Q' },
      ],
      rows: [
        {
          halfReaction: 'C⁻⁴ − 8e⁻ → C⁺⁴',
          elementChange: '−4 → +4',
          electronsLabel: { ka: 'გასცა 8e⁻', en: 'Lost 8e⁻' },
          multiplier: '1',
          processName: { ka: 'ჟანგვა', en: 'Oxidation' },
          roleName: { ka: 'CH₄ — აღმდგენი', en: 'CH₄ — Reducing agent' },
        },
        {
          halfReaction: 'O₂⁰ + 4e⁻ → 2O⁻²',
          elementChange: '0 → −2',
          electronsLabel: { ka: 'შეიძინა 4e⁻', en: 'Gained 4e⁻' },
          multiplier: '2',
          processName: { ka: 'აღდგენა', en: 'Reduction' },
          roleName: { ka: 'O₂ — მჟანგველი', en: 'O₂ — Oxidizing agent' },
        },
      ],
      summary: {
        ka: 'მეთანის წვისას ნახშირბადის ჟანგვის ხარისხი იცვლება −4-დან +4-მდე (გასცემს 8 ელექტრონს), რის გამოც საჭიროა 2 მოლეკულა O₂.',
        en: 'During methane combustion, carbon changes oxidation state from −4 to +4 (losing 8 electrons), requiring 2 O₂ molecules.',
      },
    },
    energyProfile: {
      reactantsLevel: 72,
      activationPeak: 88,
      catalyzedPeak: 78,
      productsLevel: 24,
      reactantsLabel: { ka: '4Fe + 3O₂', en: '4Fe + 3O₂' },
      productsLabel: { ka: '2Fe₂O₃ (ჟანგი)', en: '2Fe₂O₃ (Rust)' },
      thermalEffectLabel: { ka: 'გამოყოფილი სითბო', en: 'Heat Released' },
    },
    presentationGuide: {
      hookQuestion: {
        ka: '„იცოდით, რომ ველოსიპედის ჯაჭვის დაჟანგვა და ხელის სათბობი პაკეტი ერთი და იმავე ქიმიური რეაქციით მუშაობს?“',
        en: '“Did you know a rusty bicycle chain and a pocket hand-warmer run on the exact same chemical reaction?”',
      },
      keyTakeaway: {
        ka: 'რკინის ჟანგვა და საწვავის წვა ორივე ეგზოთერმული ჟანგვა-აღდგენითი პროცესია, სადაც ჟანგბადი ელექტრონებს ართმევს რკინას ან ნახშირბადს.',
        en: 'Iron rusting and fuel combustion are both exothermic redox processes where oxygen pulls electrons away from iron or carbon.',
      },
      steps: [
        {
          phase: { ka: '1. დასაწყისი (0:00–0:40)', en: '1. Hook (0:00–0:40)' },
          duration: { ka: '40 წმ', en: '40 sec' },
          script: {
            ka: 'დაიჭირეთ ხელში ჟანგიანი ლურსმანი და ხელის სათბობი (ან აჩვენეთ სიმულატორში „რკინის ჟანგვის“ რეჟიმი). ჰკითხეთ სტუმრებს, რა აქვთ საერთო.',
            en: 'Compare a rusty nail and a pocket hand-warmer using the Iron Rusting mode in the virtual lab.',
          },
          demoTip: {
            ka: 'ჯერ გაუშვით ჩვეულებრივი რკინის ჟანგვა (მცირე დათბობა), შემდეგ ჩართეთ „მარილისა და ტენის კატალიზატორი“ და აჩვენეთ სწრაფი გათბობა.',
            en: 'Run standard rusting first, then toggle the salt & moisture catalyst to show the hand-warmer temperature jump.',
          },
        },
        {
          phase: { ka: '2. ახსნა (0:40–1:50)', en: '2. Core Science (0:40–1:50)' },
          duration: { ka: '70 წმ', en: '70 sec' },
          script: {
            ka: 'დაფაზე აჩვენეთ ელექტრონული ბალანსი (4Fe და 3O₂, სულ 12 ელექტრონი) და გადართეთ სიმულატორი მეთანის წვაზე, რათა აჩვენოთ სწრაფი ჟანგვა.',
            en: 'Walk through the 12-electron balance for 4Fe + 3O₂ and switch the lab to Methane Combustion to contrast slow vs rapid oxidation.',
          },
          demoTip: {
            ka: 'აღნიშნეთ, რომ წვა ქიმიურად უბრალოდ ძალიან სწრაფი ჟანგვაა.',
            en: 'Emphasize that burning fuel is simply rapid oxidation.',
          },
        },
        {
          phase: { ka: '3. დასკვნა (1:50–2:30)', en: '3. Wrap-up (1:50–2:30)' },
          duration: { ka: '40 წმ', en: '40 sec' },
          script: {
            ka: 'მიუთითეთ ეკოლოგიურ გამოწვევაზე: მეთანის წვა გამოყოფს CO₂-ს. მაშ, როგორ მივიღოთ ენერგია CO₂-ის გარეშე? — ამაზე მე-4 თემა პასუხობს.',
            en: 'Note the environmental challenge: burning methane emits CO₂. How can we get clean redox energy without CO₂? That leads directly to Track 4.',
          },
          demoTip: {
            ka: 'გადადით წყალბადის საწვავ ელემენტზე.',
            en: 'Transition smoothly to the Hydrogen Fuel Cell track.',
          },
        },
      ],
      judgeQuestion: {
        ka: 'რატომ არ ცხელდება ჟანგიანი ლურსმანი ჰაერზე, ხოლო იგივე რკინა ხელის სათბობში 50 °C-მდე თბება?',
        en: 'Why doesn’t a rusty nail feel hot in air, while iron powder in a hand-warmer reaches ~50 °C?',
      },
      judgeAnswer: {
        ka: 'რეაქცია და ჯამური სითბო ერთნაირია, მაგრამ ხელის სათბობში რკინა წვრილი ფხვნილის სახითაა, ხოლო მარილი და ტენი აჩქარებს ელექტრონების გადაცემას — სითბო გამოიყოფა წუთებში და არა თვეებში.',
        en: 'The reaction is identical, but hand-warmers use fine iron powder plus salt and moisture to speed up electron transfer — releasing the same heat in minutes instead of months.',
      },
    },
  },
  {
    id: 'fuel_cell',
    number: '04',
    shortTitle: {
      ka: 'მომავლის ენერგია',
      en: 'Future Energy',
    },
    title: {
      ka: '„ქიმია — მომავლის ენერგია“ — წყალბადის საწვავი ელემენტი',
      en: '“Chemistry — Future Energy” — Hydrogen Fuel Cell',
    },
    subtitle: {
      ka: 'მართული ჟანგვა-აღდგენა ელექტროენერგიის მისაღებად: მხოლოდ სუფთა წყალი ნარჩენად',
      en: 'Controlled redox generating clean electricity with only pure water as the product',
    },
    thermalType: 'exothermic',
    thermalBadge: {
      ka: 'ეგზოთერმული · ელექტროენერგია + სითბო',
      en: 'Exothermic · Electricity + Mild Heat',
    },
    reactionName: {
      ka: 'წყალბადის საწვავი ელემენტის რეაქცია',
      en: 'Hydrogen Fuel Cell Overall Reaction',
    },
    plainEquation: '2H₂ + O₂ → 2H₂O + ელექტროენერგია (Electricity) + Q',
    equationTokens: [
      { type: 'species', coeff: '2', parts: [{ symbol: 'H', sub: '2', ox: '0' }] },
      { type: 'text', text: '+' },
      { type: 'species', parts: [{ symbol: 'O', sub: '2', ox: '0' }] },
      { type: 'text', text: '→' },
      {
        type: 'species',
        coeff: '2',
        parts: [
          { symbol: 'H', sub: '2', ox: '+1' },
          { symbol: 'O', ox: '-2' },
        ],
      },
      { type: 'text', text: '+ E + Q' },
    ],
    processExplanation: {
      ka: 'წყალბადის საწვავ ელემენტში წყალბადი (H₂) და ჟანგბადი (O₂) ერთმანეთს პირდაპირ არ ეჯახებიან და არ იწვიან ალით. მათ ყოფს სპეციალური პროტონგამტარი მემბრანა: ანოდზე წყალბადი კარგავს ელექტრონებს, რომლებიც გარე სადენში გადიან (ქმნიან ელექტრულ დენს!), ხოლო პროტონები (H⁺) მემბრანის გავლით ხვდებიან კათოდზე, სადაც ჟანგბადთან ერთად ქმნიან სუფთა წყალს (H₂O).',
      en: 'Inside a hydrogen fuel cell, H₂ and O₂ do not mix and burn with a flame. Instead, a special proton-exchange membrane separates them: at the anode, hydrogen releases electrons that travel through an external wire (powering a lamp or motor), while H⁺ protons cross the membrane to meet oxygen at the cathode, forming pure water (H₂O).',
    },
    whyEnergyChanges: {
      ka: 'წყლის (H₂O) მოლეკულაში ატომები გაცილებით მყარად და სტაბილურადაა დაკავშირებული, ვიდრე საწყის H₂ და O₂ მოლეკულებში. გამოთავისუფლებული ქიმიური ენერგიის დიდი ნაწილი პირდაპირ ელექტროენერგიად გარდაიქმნება, დანარჩენი კი ზომიერ სითბოდ გამოიყოფა.',
      en: 'Water (H₂O) molecules are much more stable than separate H₂ and O₂ gas molecules. Because the reactants sit at higher chemical energy than water, the released energy is captured directly as electrical current, with only mild heat given off.',
    },
    thermalExplanation: {
      ka: 'ჯამური პროცესი ეგზოთერმულია — გამოიყოფა როგორც სასარგებლო ელექტროენერგია, ისე მცირე რაოდენობის სითბო (ელემენტი თბება ~22 °C-დან 40–55 °C-მდე), ხოლო გამონაბოლქვი მხოლოდ სუფთა წყლის ორთქლია.',
      en: 'Overall, the process is exothermic: energy is released mostly as useful electrical work plus mild heat (warming the cell from ~22 °C to 40–55 °C), while the only exhaust is pure water.',
    },
    electronBalanceIntro: {
      ka: 'საწვავი ელემენტი მუშაობს ორი განცალკევებული ნახევარრეაქციით (ანოდზე და კათოდზე). გათანაბრებისთვის ელექტრონების უმცირესი საერთო ჯერადია 4:',
      en: 'The fuel cell separates oxidation and reduction onto two electrodes (anode and cathode). Matching electrons gives a least common multiple of 4:',
    },
    electronBalanceRows: [
      {
        halfReaction: 'H₂⁰ − 2e⁻ → 2H⁺¹',
        elementChange: '0 → +1',
        electronsLabel: { ka: 'გასცა 2e⁻', en: 'Lost 2e⁻' },
        multiplier: '2',
        processName: { ka: 'ჟანგვა (ანოდზე)', en: 'Oxidation (Anode)' },
        roleName: { ka: 'H₂ — აღმდგენი', en: 'H₂ — Reducing agent' },
      },
      {
        halfReaction: 'O₂⁰ + 4e⁻ → 2O⁻²',
        elementChange: '0 → −2',
        electronsLabel: { ka: 'შეიძინა 4e⁻', en: 'Gained 4e⁻' },
        multiplier: '1',
        processName: { ka: 'აღდგენა (კათოდზე)', en: 'Reduction (Cathode)' },
        roleName: { ka: 'O₂ — მჟანგველი', en: 'O₂ — Oxidizing agent' },
      },
    ],
    electronLcmNote: {
      ka: 'ელექტრონების ბალანსი: 2 × 2e⁻ = 4e⁻ გაცემული ანოდზე → გადის გარე წრედში და ანთებს ნათურას → 1 × 4e⁻ = 4e⁻ შეძენილი კათოდზე.',
      en: 'Electron balance: 2 × 2e⁻ = 4e⁻ released at the anode → flow through the external circuit to light the lamp → 1 × 4e⁻ = 4e⁻ accepted at the cathode.',
    },
    redoxSummary: {
      oxidized: {
        ka: 'წყალბადი (H₂⁰ → 2H⁺¹) ანოდზე გასცემს ელექტრონებს გარე სადენში.',
        en: 'Hydrogen (H₂⁰ → 2H⁺¹) releases electrons into the external circuit at the anode.',
      },
      reduced: {
        ka: 'ჟანგბადი (O₂⁰ → 2O⁻²) კათოდზე იძენს 4 ელექტრონს და H⁺-თან ერთად ქმნის წყალს.',
        en: 'Oxygen (O₂⁰ → 2O⁻²) accepts 4 electrons at the cathode and combines with H⁺ to form water.',
      },
      reductant: {
        ka: 'H₂ (წყალბადი) — ენერგიის წყარო, გასცემს e⁻.',
        en: 'H₂ (hydrogen) — fuel and electron donor.',
      },
      oxidant: {
        ka: 'O₂ (ჟანგბადი) — იძენს e⁻.',
        en: 'O₂ (oxygen) — electron acceptor.',
      },
    },
    energyProfile: {
      reactantsLevel: 76,
      activationPeak: 89,
      catalyzedPeak: 79,
      productsLevel: 22,
      reactantsLabel: { ka: '2H₂ + O₂', en: '2H₂ + O₂' },
      productsLabel: { ka: '2H₂O (წყალი)', en: '2H₂O (Water)' },
      thermalEffectLabel: { ka: 'ელექტროენერგია + სითბო', en: 'Electricity + Mild Heat' },
    },
    presentationGuide: {
      hookQuestion: {
        ka: '„როგორ შეიძლება მანქანამ ან ავტობუსმა იაროს ქიმიური რეაქციით ისე, რომ გამონაბოლქვიდან მხოლოდ სუფთა წყალი გამოვიდეს?“',
        en: '“How can a bus or car run on a chemical reaction whose only exhaust is pure drinkable water?”',
      },
      keyTakeaway: {
        ka: 'წყალბადის საწვავი ელემენტი წვის ნაცვლად ელექტრონებს ატარებს გარე სადენში — ასე ვიღებთ სუფთა ელექტროენერგიას ნახშირორჟანგის (CO₂) გარეშე.',
        en: 'Instead of burning hydrogen with a flame, a fuel cell routes the transferred electrons through an external wire — turning redox directly into clean electricity with zero CO₂.',
      },
      steps: [
        {
          phase: { ka: '1. დასაწყისი (0:00–0:40)', en: '1. Hook (0:00–0:40)' },
          duration: { ka: '40 წმ', en: '40 sec' },
          script: {
            ka: 'აჩვენეთ ვირტუალურ ლაბორატორიაში საწვავი ელემენტი: ერთ მხარეს შედის წყალბადი, მეორე მხარეს ჟანგბადი, გარე წრედში კი ნათურა ინთება.',
            en: 'Display the Fuel Cell stage in the virtual lab: H₂ enters the left side, O₂ enters the right side, and electrons light up the external lamp.',
          },
          demoTip: {
            ka: 'ჩართეთ „პლატინის კატალიზატორი“ და აჩვენეთ დიაგრამაზე, როგორ ამცირებს კატალიზატორი აქტივაციის ბარიერს (Ea).',
            en: 'Toggle the platinum catalyst in both the lab and energy diagram to show how it lowers the activation barrier.',
          },
        },
        {
          phase: { ka: '2. ახსნა (0:40–1:50)', en: '2. Core Science (0:40–1:50)' },
          duration: { ka: '70 წმ', en: '70 sec' },
          script: {
            ka: 'აუხსენით ანოდისა და კათოდის როლი: წყალბადი გასცემს ელექტრონებს (იჟანგება), ჟანგბადი იძენს მათ (აღდგება). რადგან მემბრანა ელექტრონებს არ ატარებს, ისინი იძულებული არიან სადენით წავიდნენ და ძრავი ამუშაონ.',
            en: 'Explain the anode and cathode: H₂ loses electrons (oxidized) and O₂ gains them (reduced). Because the membrane blocks electrons, they must travel through the external circuit to power a device.',
          },
          demoTip: {
            ka: 'ხაზი გაუსვით პროდუქტს: მხოლოდ 2H₂O!',
            en: 'Highlight the sole chemical product: 2H₂O!',
          },
        },
        {
          phase: { ka: '3. დასკვნა (1:50–2:30)', en: '3. Wrap-up (1:50–2:30)' },
          duration: { ka: '40 წმ', en: '40 sec' },
          script: {
            ka: 'შეაჯამეთ მთელი გამოფენა: ქიმიური რეაქციები არა მხოლოდ გვათბობს ან გვაგრილებს, არამედ ეკოლოგიურად სუფთა მომავლის ენერგიას გვაძლევს.',
            en: 'Tie all 4 tracks together: chemical reactions do not just warm or cool us — controlled redox gives us sustainable energy for the future.',
          },
          demoTip: {
            ka: 'შესთავაზეთ სტუმრებს 10-კითხვიანი ტესტის გავლა.',
            en: 'Invite visitors to try the 10-question quiz at the end of the page.',
          },
        },
      ],
      judgeQuestion: {
        ka: 'რით განსხვავდება წყალბადის საწვავი ელემენტი წყალბადის ჩვეულებრივი წვისგან?',
        en: 'How is a hydrogen fuel cell different from simply burning hydrogen gas?',
      },
      judgeAnswer: {
        ka: 'ორივე შემთხვევაში ჯამური ტოლობაა 2H₂ + O₂ → 2H₂O, მაგრამ წვისას მთელი ენერგია უცებ სითბოდ და სინათლედ იკარგება. საწვავ ელემენტში კი მემბრანა ელექტრონებს გარე წრედში მიმართავს, რაც გაცილებით ეფექტურად გვაძლევს ელექტროენერგიას.',
        en: 'Both share the overall equation 2H₂ + O₂ → 2H₂O, but burning releases all energy at once as heat and flame. A fuel cell separates the half-reactions with a membrane so electrons flow through a wire to deliver electricity efficiently.',
      },
    },
  },
];
