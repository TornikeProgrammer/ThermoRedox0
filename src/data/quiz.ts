import { QuizQuestion } from '../types/chemistry';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topicId: 'exothermic',
    question: {
      ka: 'რატომ იმატებს კოლბის ტემპერატურა ეგზოთერმული რეაქციის დროს (მაგ. Mg + 2HCl)?',
      en: 'Why does the flask temperature rise during an exothermic reaction such as Mg + 2HCl?',
    },
    options: [
      {
        ka: 'რეაქცია შთანთქავს სითბოს გარემოდან',
        en: 'The reaction absorbs heat from the air',
      },
      {
        ka: 'ახალი ბმების წარმოქმნისას გამოთავისუფლებული ენერგია სითბოს სახით გადაეცემა გარემოს',
        en: 'Forming new bonds releases more energy than breaking old ones takes, transferring heat to the surroundings',
      },
      {
        ka: 'ატომები ქრება და ენერგიად გარდაიქმნება',
        en: 'Atoms disappear and convert into pure heat',
      },
      {
        ka: 'ჭურჭლის მინა თვითონ გამოყოფს სითბოს',
        en: 'The glass beaker generates heat by itself',
      },
    ],
    correctIndex: 1,
    explanation: {
      ka: 'ეგზოთერმულ რეაქციაში პროდუქტებს ნაკლები ქიმიური ენერგია აქვთ, ვიდრე საწყის რეაგენტებს; ზედმეტი ენერგია სითბოს სახით გამოიყოფა გარემოში და ათბობს ჭურჭელს.',
      en: 'In an exothermic reaction, products hold less stored chemical energy than reactants, so the extra energy is released as heat into the surroundings.',
    },
  },
  {
    id: 'q2',
    topicId: 'exothermic',
    question: {
      ka: 'Mg⁰ + 2H⁺¹Cl⁻¹ → Mg⁺²Cl₂⁻¹ + H₂⁰ რეაქციაში რომელი ნაწილაკია მჟანგველი (იძენს ელექტრონებს)?',
      en: 'In the reaction Mg⁰ + 2H⁺¹Cl⁻¹ → Mg⁺²Cl₂⁻¹ + H₂⁰, which particle acts as the oxidizing agent (gains electrons)?',
    },
    options: [
      { ka: 'მაგნიუმი (Mg⁰)', en: 'Magnesium (Mg⁰)' },
      { ka: 'ქლორის იონი (Cl⁻¹)', en: 'Chloride ion (Cl⁻¹)' },
      { ka: 'წყალბადის იონი (H⁺¹ მარილმჟავაში)', en: 'Hydrogen ion (H⁺¹ in HCl)' },
      { ka: 'აირადი წყალბადი (H₂⁰)', en: 'Hydrogen gas (H₂⁰)' },
    ],
    correctIndex: 2,
    explanation: {
      ka: 'H⁺¹ იონის ჟანგვის ხარისხი იცვლება +1-დან 0-მდე (2H⁺¹ + 2e⁻ → H₂⁰). ის იძენს ელექტრონებს, აღდგება და არის მჟანგველი.',
      en: 'H⁺¹ changes oxidation state from +1 to 0 (2H⁺¹ + 2e⁻ → H₂⁰). Because it gains electrons and is reduced, it is the oxidizing agent.',
    },
  },
  {
    id: 'q3',
    topicId: 'endothermic',
    question: {
      ka: 'რა ხდება ენდოთერმული პროცესის დროს, რის გამოც ჭიქა მკვეთრად გრილდება?',
      en: 'What happens during an endothermic process that makes the beaker feel cold?',
    },
    options: [
      {
        ka: 'სისტემა გასცემს სითბოს გარემოში',
        en: 'The system releases heat into the surroundings',
      },
      {
        ka: 'სისტემა იღებს (შთანთქავს) სითბოს ჭურჭლიდან და გარემოდან კავშირების დასაშლელად',
        en: 'The system absorbs heat from the beaker and air to break apart strong bonds/lattices',
      },
      {
        ka: 'პროდუქტებს ნაკლები ენერგია აქვთ, ვიდრე რეაგენტებს',
        en: 'The products store less chemical energy than the reactants',
      },
      {
        ka: 'ჟანგბადი აციებს ხსნარს',
        en: 'Oxygen gas freezes the liquid automatically',
      },
    ],
    correctIndex: 1,
    explanation: {
      ka: 'ენდოთერმულ პროცესში კრისტალური მესრებისა და ბმების დასაშლელად საჭირო ენერგია გარემოდან შთაინთქმება, ამიტომ ჭიქა კარგავს სითბოს და გრილდება.',
      en: 'Breaking crystal lattices requires absorbing heat from the beaker and surrounding air, lowering the temperature of the vessel.',
    },
  },
  {
    id: 'q4',
    topicId: 'endothermic',
    question: {
      ka: 'ენერგეტიკულ დიაგრამაზე როგორ განლაგდება რეაგენტებისა და პროდუქტების დონეები ენდოთერმული რეაქციისთვის?',
      en: 'On an energy diagram for an endothermic reaction, how do the product and reactant levels compare?',
    },
    options: [
      {
        ka: 'პროდუქტების დონე უფრო მაღალია, ვიდრე რეაგენტების დონე',
        en: 'The products level is higher than the reactants level',
      },
      {
        ka: 'პროდუქტების დონე უფრო დაბალია, ვიდრე რეაგენტების დონე',
        en: 'The products level is lower than the reactants level',
      },
      {
        ka: 'ორივე დონე ზუსტად ტოლია',
        en: 'Both levels are always identical',
      },
      {
        ka: 'აქტივაციის ბარიერი საერთოდ არ არსებობს',
        en: 'There is no activation barrier at all',
      },
    ],
    correctIndex: 0,
    explanation: {
      ka: 'ენდოთერმულ რეაქციაში ნივთიერებები გარემოდან შთანთქავენ სითბოს, ამიტომ პროდუქტები უფრო მაღალ ენერგეტიკულ საფეხურზე გადადიან.',
      en: 'Because the system absorbs heat from its surroundings, the products end up at a higher chemical energy level than the reactants.',
    },
  },
  {
    id: 'q5',
    topicId: 'endothermic',
    question: {
      ka: 'ენდოთერმული ჟანგვა-აღდგენითი რეაქციის N₂⁰ + O₂⁰ + Q → 2N⁺²O⁻² ელექტრონულ ბალანსში რამდენი ელექტრონი გადადის ჯამში?',
      en: 'In the endothermic redox reaction N₂⁰ + O₂⁰ + Q → 2N⁺²O⁻², how many electrons are transferred in total?',
    },
    options: [
      { ka: '2 ელექტრონი', en: '2 electrons' },
      { ka: '4 ელექტრონი', en: '4 electrons' },
      { ka: '6 ელექტრონი', en: '6 electrons' },
      { ka: '8 ელექტრონი', en: '8 electrons' },
    ],
    correctIndex: 1,
    explanation: {
      ka: 'N₂⁰ − 4e⁻ → 2N⁺² (ორი აზოტის ატომი ჯამში გასცემს 4e⁻-ს), ხოლო O₂⁰ + 4e⁻ → 2O⁻² (ჟანგბადის მოლეკულა იძენს 4e⁻-ს).',
      en: 'N₂⁰ − 4e⁻ → 2N⁺² (two nitrogen atoms lose 4e⁻ total) and O₂⁰ + 4e⁻ → 2O⁻² (oxygen gains 4e⁻ total).',
    },
  },
  {
    id: 'q6',
    topicId: 'everyday_redox',
    question: {
      ka: 'რკინის ჟანგვისას (4Fe + 3O₂ → 2Fe₂O₃) როგორ იცვლება რკინის ატომის ჟანგვის ხარისხი და რა როლი აქვს მას?',
      en: 'During iron rusting (4Fe + 3O₂ → 2Fe₂O₃), how does iron’s oxidation number change and what is its role?',
    },
    options: [
      {
        ka: '0-დან +3-მდე; გასცემს 3e⁻-ს და არის აღმდგენი (იჟანგება)',
        en: '0 to +3; it loses 3e⁻ and acts as the reducing agent (is oxidized)',
      },
      {
        ka: '0-დან −2-მდე; იძენს 2e⁻-ს და არის მჟანგველი',
        en: '0 to −2; it gains 2e⁻ and acts as the oxidizing agent',
      },
      {
        ka: '+3-დან 0-მდე; იძენს 3e⁻-ს და აღდგება',
        en: '+3 to 0; it gains 3e⁻ and is reduced',
      },
      {
        ka: 'ჟანგვის ხარისხი არ იცვლება',
        en: 'Its oxidation number does not change',
      },
    ],
    correctIndex: 0,
    explanation: {
      ka: 'მარტივი ნივთიერება Fe⁰ გასცემს 3 ელექტრონს, გადადის Fe⁺³ მდგომარეობაში (იჟანგება) და წარმოადგენს აღმდგენს.',
      en: 'Elemental Fe⁰ loses 3 electrons to reach Fe⁺³, so it is oxidized and acts as the reducing agent.',
    },
  },
  {
    id: 'q7',
    topicId: 'everyday_redox',
    question: {
      ka: 'მეთანის წვისას (CH₄ + 2O₂ → CO₂ + 2H₂O) რატომ დგას O₂-ის წინ კოეფიციენტი 2?',
      en: 'In methane combustion (CH₄ + 2O₂ → CO₂ + 2H₂O), why is the coefficient 2 placed in front of O₂?',
    },
    options: [
      {
        ka: 'ნახშირბადი (C⁻⁴ → C⁺⁴) გასცემს 8e⁻-ს, თითო O₂ კი იძენს 4e⁻-ს (8 ÷ 4 = 2)',
        en: 'Carbon (C⁻⁴ → C⁺⁴) loses 8e⁻, while each O₂ gains 4e⁻ (8 ÷ 4 = 2)',
      },
      {
        ka: 'ჟანგბადი ყოველთვის კოეფიციენტ 2-ით იწერება',
        en: 'Oxygen always takes coefficient 2 in every equation',
      },
      {
        ka: 'მეთანში მხოლოდ 2 წყალბადია',
        en: 'Methane only has 2 hydrogen atoms',
      },
      {
        ka: 'წყალი შთანთქავს ჟანგბადს',
        en: 'Water absorbs extra oxygen',
      },
    ],
    correctIndex: 0,
    explanation: {
      ka: 'ელექტრონული ბალანსით C⁻⁴ − 8e⁻ → C⁺⁴ (მამრავლი 1) და O₂⁰ + 4e⁻ → 2O⁻² (მამრავლი 2). ამიტომ 1 მოლეკულა CH₄-ს 2 მოლეკულა O₂ სჭირდება.',
      en: 'By electron balance: C⁻⁴ − 8e⁻ → C⁺⁴ (×1) and O₂⁰ + 4e⁻ → 2O⁻² (×2), so 1 CH₄ reacts with 2 O₂.',
    },
  },
  {
    id: 'q8',
    topicId: 'fuel_cell',
    question: {
      ka: 'წყალბადის საწვავ ელემენტში (2H₂ + O₂ → 2H₂O) რა პროცესი მიმდინარეობს ანოდზე?',
      en: 'In a hydrogen fuel cell (2H₂ + O₂ → 2H₂O), what reaction occurs at the anode?',
    },
    options: [
      {
        ka: 'ჟანგბადი იძენს ელექტრონებს (აღდგება)',
        en: 'Oxygen gains electrons (reduction)',
      },
      {
        ka: 'წყალბადი გასცემს ელექტრონებს გარე წრედში: H₂⁰ − 2e⁻ → 2H⁺¹ (ჟანგვა)',
        en: 'Hydrogen releases electrons into the external circuit: H₂⁰ − 2e⁻ → 2H⁺¹ (oxidation)',
      },
      {
        ka: 'წარმოიქმნება ნახშირორჟანგი (CO₂)',
        en: 'Carbon dioxide (CO₂) is formed',
      },
      {
        ka: 'ელექტრონები მიედინება მემბრანის გავლით',
        en: 'Electrons pass straight through the proton membrane',
      },
    ],
    correctIndex: 1,
    explanation: {
      ka: 'ანოდზე წყალბადი იჟანგება (H₂⁰ → 2H⁺¹ + 2e⁻). მემბრანა ელექტრონებს არ ატარებს, ამიტომ ისინი გარე სადენით მიდიან და ქმნიან ელექტროენერგიას.',
      en: 'At the anode, H₂ is oxidized (H₂⁰ → 2H⁺¹ + 2e⁻). Because the membrane blocks electrons, they flow through the external circuit as electric current.',
    },
  },
  {
    id: 'q9',
    topicId: 'fuel_cell',
    question: {
      ka: 'რა არის წყალბადის საწვავი ელემენტის მუშაობის ერთადერთი ნივთიერი პროდუქტი (გამონაბოლქვი)?',
      en: 'What is the only chemical product (exhaust) produced by a hydrogen fuel cell?',
    },
    options: [
      { ka: 'ნახშირორჟანგი (CO₂)', en: 'Carbon dioxide (CO₂)' },
      { ka: 'ნახშირბადის მონოქსიდი (CO)', en: 'Carbon monoxide (CO)' },
      { ka: 'სუფთა წყალი (H₂O)', en: 'Pure water (H₂O)' },
      { ka: 'გოგირდის დიოქსიდი (SO₂)', en: 'Sulfur dioxide (SO₂)' },
    ],
    correctIndex: 2,
    explanation: {
      ka: '2H₂ + O₂ → 2H₂O ტოლობის მიხედვით წყალბადისა და ჟანგბადის ურთიერთქმედებით წარმოიქმნება მხოლოდ სუფთა წყალი, CO₂-ის გამოყოფის გარეშე.',
      en: 'According to 2H₂ + O₂ → 2H₂O, combining hydrogen and oxygen produces only pure water with zero CO₂ emissions.',
    },
  },
  {
    id: 'q10',
    topicId: 'exothermic',
    question: {
      ka: 'როგორ მოქმედებს კატალიზატორი ენერგეტიკულ დიაგრამაზე ნაჩვენებ აქტივაციის ბარიერზე (Ea)?',
      en: 'How does a catalyst affect the activation barrier (Ea) on an energy diagram?',
    },
    options: [
      {
        ka: 'ამცირებს აქტივაციის ბარიერს და აჩქარებს რეაქციას, მაგრამ არ ცვლის გამოყოფილი/შთანთქმული სითბოს სიდიდეს',
        en: 'It lowers the activation barrier to speed up the reaction without changing the net heat released or absorbed',
      },
      {
        ka: 'ზრდის პროდუქტების ენერგიას',
        en: 'It raises the final energy of the products',
      },
      {
        ka: 'ეგზოთერმულ რეაქციას ენდოთერმულად აქცევს',
        en: 'It turns an exothermic reaction into an endothermic one',
      },
      {
        ka: 'შლის კატალიზატორს საბოლოო პროდუქტებში',
        en: 'It gets permanently consumed in the products',
      },
    ],
    correctIndex: 0,
    explanation: {
      ka: 'კატალიზატორი ქმნის უფრო ადვილ, დაბალბარიერიან გზას რეაგენტებიდან პროდუქტებამდე, თუმცა რეაგენტებისა და პროდუქტების საწყისი და საბოლოო ენერგიები უცვლელი რჩება.',
      en: 'A catalyst provides an easier pathway with a lower activation barrier, while leaving the starting reactant and final product energy levels unchanged.',
    },
  },
];
