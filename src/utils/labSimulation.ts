import {
  LabLogEntry,
  LabParameters,
  LabSnapshot,
  QuizQuestion,
  QuizResult,
  TopicId,
} from '../types/chemistry';

export const START_TEMPERATURE_C = 22.0;

/**
 * Computes deterministic laboratory telemetry for a given progress (0..100)
 * and user-selected reaction parameters.
 */
export function computeLabSnapshot(
  params: LabParameters,
  progressRaw: number
): LabSnapshot {
  const progress = Math.max(0, Math.min(100, progressRaw));
  const fraction = progress / 100;
  // Smooth S-curve reaction progression
  const smoothCurve = fraction === 0 ? 0 : fraction === 1 ? 1 : Math.pow(fraction, 0.85);
  const amountFactor = 0.65 + params.reagentAmount * 0.14; // 1 mol -> 0.79, 5 mol -> 1.35

  let maxDeltaTemp = 0;
  let heatDirection: 'released' | 'absorbed' = 'released';
  let voltageV = 0;

  switch (params.topicId) {
    case 'exothermic': {
      // Mg + 2HCl: heats up strongly (+28°C to +46°C depending on amount & acid concentration)
      const concMultiplier = params.catalystOrBoost ? 1.24 : 1.0;
      maxDeltaTemp = 26 * amountFactor * concMultiplier;
      heatDirection = 'released';
      break;
    }
    case 'endothermic': {
      // Ba(OH)2·8H2O + 2NH4Cl: cools down sharply (-22°C to -34°C depending on amount & stirring)
      const stirMultiplier = params.catalystOrBoost ? 1.16 : 1.0;
      maxDeltaTemp = -24 * amountFactor * stirMultiplier;
      heatDirection = 'absorbed';
      break;
    }
    case 'everyday_redox': {
      if (params.everydaySubMode === 'rusting') {
        // Standard slow rusting warms minimally (+2°C); salt/moisture catalyst (hand-warmer) reaches +26°C
        maxDeltaTemp = params.catalystOrBoost ? 22 * amountFactor : 2.5 * amountFactor;
      } else {
        // Methane combustion releases intense heat
        const o2Multiplier = params.catalystOrBoost ? 1.25 : 1.0;
        maxDeltaTemp = 48 * amountFactor * o2Multiplier;
      }
      heatDirection = 'released';
      break;
    }
    case 'fuel_cell': {
      // Fuel cell converts most energy into electricity and mild heat
      const catMultiplier = params.catalystOrBoost ? 1.15 : 1.0;
      maxDeltaTemp = 16 * amountFactor * (params.catalystOrBoost ? 0.92 : 1.0);
      heatDirection = 'released';
      if (progress > 0 && progress < 100) {
        voltageV = Number(
          Math.min(1.18, (0.74 + params.reagentAmount * 0.04) * catMultiplier).toFixed(2)
        );
      } else if (progress === 100) {
        voltageV = Number(
          Math.min(1.18, (0.74 + params.reagentAmount * 0.04) * catMultiplier).toFixed(2)
        );
      }
      break;
    }
  }

  const deltaTempC = Number((maxDeltaTemp * smoothCurve).toFixed(1));
  const temperatureC = Number((START_TEMPERATURE_C + deltaTempC).toFixed(1));
  const productYieldPercent = Math.round(smoothCurve * 100);
  const intensity =
    progress <= 0 ? 0 : progress >= 100 ? 0.25 : 0.45 + 0.55 * Math.sin(fraction * Math.PI);

  return {
    progress,
    temperatureC,
    startTemperatureC: START_TEMPERATURE_C,
    deltaTempC,
    productYieldPercent,
    voltageV,
    heatDirection,
    intensity: Number(intensity.toFixed(2)),
  };
}

export function getLabLogEntries(params: LabParameters): LabLogEntry[] {
  const { topicId, catalystOrBoost, everydaySubMode } = params;

  if (topicId === 'exothermic') {
    return [
      {
        threshold: 5,
        timeLabel: '00:02',
        message: {
          ka: 'მაგნიუმის ლენტი მოთავსდა HCl ხსნარში; დაიწყო ელექტრონების გადაცემა (Mg⁰ → Mg⁺²).',
          en: 'Magnesium ribbon entered the HCl solution; electron transfer started (Mg⁰ → Mg⁺²).',
        },
      },
      {
        threshold: 30,
        timeLabel: '00:06',
        message: {
          ka: catalystOrBoost
            ? 'მაღალი კონცენტრაციის გამო ინტენსიურად გამოიყოფა H₂ ბუშტუკები; კოლბა სწრაფად თბება.'
            : 'გამოიყოფა წყალბადის (H₂) ბუშტუკები; სითბო გადაეცემა ხსნარს.',
          en: catalystOrBoost
            ? 'High acid concentration causes vigorous H₂ bubbling; flask heats rapidly.'
            : 'Hydrogen (H₂) bubbles rise steadily as heat transfers into the solution.',
        },
      },
      {
        threshold: 65,
        timeLabel: '00:12',
        message: {
          ka: 'თერმომეტრი აჩვენებს მკვეთრ მატებას — ახალი ბმების წარმოქმნამ გამოათავისუფლა სითბო გარემოში.',
          en: 'Thermometer shows a sharp rise — forming new bonds released heat to the surroundings.',
        },
      },
      {
        threshold: 100,
        timeLabel: '00:18',
        message: {
          ka: 'რეაქცია დასრულდა: მიღებულია უფერო MgCl₂ ხსნარი და გამოყოფილია H₂ აირი. პროცესი ეგზოთერმულია.',
          en: 'Reaction complete: clear MgCl₂ solution formed and H₂ gas released. Process is exothermic.',
        },
      },
    ];
  }

  if (topicId === 'endothermic') {
    return [
      {
        threshold: 5,
        timeLabel: '00:02',
        message: {
          ka: 'Ba(OH)₂·8H₂O და NH₄Cl კრისტალები შეერია; დაიწყო კრისტალური მესრების დაშლა.',
          en: 'Ba(OH)₂·8H₂O and NH₄Cl crystals mixed; solid crystal lattices begin breaking apart.',
        },
      },
      {
        threshold: 30,
        timeLabel: '00:06',
        message: {
          ka: catalystOrBoost
            ? 'ინტენსიური შერევით ნარევი სწრაფად თხევადდება და გარემოდან სითბოს შთანთქავს.'
            : 'მყარი ნარევი სითხედ იქცევა; სისტემა იღებს სითბოს ჭიქის კედლებიდან.',
          en: catalystOrBoost
            ? 'Continuous stirring accelerates liquefaction and rapid heat absorption from the glass.'
            : 'Solid mixture turns slushy; system draws heat directly from the beaker walls.',
        },
      },
      {
        threshold: 65,
        timeLabel: '00:12',
        message: {
          ka: 'ტემპერატურა დაეცა 0 °C-ს ქვემოთ! ჭიქის გარე ზედაპირზე ჩნდება თრთვილი და გამოიყოფა NH₃.',
          en: 'Temperature dropped below 0 °C! Frost forms on the outer beaker wall as NH₃ gas escapes.',
        },
      },
      {
        threshold: 100,
        timeLabel: '00:18',
        message: {
          ka: 'პროცესი დასრულდა: სისტემამ შთანთქა სითბო გარემოდან, რის გამოც ჭურჭელი გაიყინა (ენდოთერმული).',
          en: 'Process complete: the system absorbed heat from the surroundings, freezing the beaker (endothermic).',
        },
      },
    ];
  }

  if (topicId === 'everyday_redox') {
    if (everydaySubMode === 'rusting') {
      return [
        {
          threshold: 5,
          timeLabel: '00:02',
          message: {
            ka: 'რკინის ზედაპირი შეხებაშია O₂-თან და ტენთან; იწყება ელექტრონების გაცემა (Fe⁰ → Fe⁺³).',
            en: 'Iron surface contacts O₂ and moisture; iron atoms begin losing electrons (Fe⁰ → Fe⁺³).',
          },
        },
        {
          threshold: 30,
          timeLabel: '00:06',
          message: {
            ka: catalystOrBoost
              ? 'მარილისა და ტენის კატალიზატორი აჩქარებს ჟანგვას — ტემპერატურა შესამჩნევად იმატებს.'
              : 'ჩვეულებრივ ჰაერზე ჟანგვა ნელა მიმდინარეობს; სითბო თანდათან იფანტება.',
            en: catalystOrBoost
              ? 'Salt and moisture catalyst accelerates oxidation — temperature rises noticeably like a hand-warmer.'
              : 'In normal air oxidation proceeds slowly; mild heat dissipates gradually.',
          },
        },
        {
          threshold: 65,
          timeLabel: '00:12',
          message: {
            ka: 'ზედაპირზე ჩნდება მოწითალო-ყავისფერი Fe₂O₃ ფენა (ჟანგი); ჟანგბადი იძენს ელექტრონებს.',
            en: 'Reddish-brown Fe₂O₃ (rust) layer develops as oxygen accepts electrons.',
          },
        },
        {
          threshold: 100,
          timeLabel: '00:18',
          message: {
            ka: 'ჟანგვა-აღდგენა დასრულდა: 4Fe + 3O₂ → 2Fe₂O₃. სულ გადავიდა 12 ელექტრონი.',
            en: 'Redox complete: 4Fe + 3O₂ → 2Fe₂O₃. A total of 12 electrons transferred.',
          },
        },
      ];
    }

    return [
      {
        threshold: 5,
        timeLabel: '00:02',
        message: {
          ka: 'მეთანი (CH₄) და ჰაერის ჟანგბადი (O₂) გათბობის ბარიერის გადალახვისთანავე რეაგირებენ.',
          en: 'Methane (CH₄) and oxygen (O₂) react immediately once the activation barrier is crossed.',
        },
      },
      {
        threshold: 30,
        timeLabel: '00:06',
        message: {
          ka: catalystOrBoost
            ? 'გაძლიერებული O₂-ის მიწოდებით ალი კაშკაშა ლურჯია; სითბო ინტენსიურად გამოიყოფა.'
            : 'სტაბილური ლურჯი ალი: ნახშირბადი გასცემს 8 ელექტრონს (C⁻⁴ → C⁺⁴).',
            en: catalystOrBoost
            ? 'Increased oxygen produces a crisp blue flame with rapid heat output.'
            : 'Steady blue flame: carbon loses 8 electrons (C⁻⁴ → C⁺⁴).',
        },
      },
      {
        threshold: 65,
        timeLabel: '00:12',
        message: {
          ka: 'წარმოიქმნება CO₂ და H₂O ორთქლი; ენერგია სწრაფად ათბობს გარემოს.',
          en: 'CO₂ and water vapor form as chemical energy rapidly warms the surroundings.',
        },
      },
      {
        threshold: 100,
        timeLabel: '00:18',
        message: {
          ka: 'წვა დასრულდა: CH₄ + 2O₂ → CO₂ + 2H₂O + სითბო (სწრაფი ეგზოთერმული ჟანგვა).',
          en: 'Combustion complete: CH₄ + 2O₂ → CO₂ + 2H₂O + Heat (rapid exothermic oxidation).',
        },
      },
    ];
  }

  // fuel_cell
  return [
    {
      threshold: 5,
      timeLabel: '00:02',
      message: {
        ka: 'H₂ მიეწოდა ანოდს, O₂ — კათოდს. ანოდზე წყალბადი იშლება პროტონებად და ელექტრონებად.',
        en: 'H₂ enters the anode and O₂ enters the cathode; hydrogen splits into protons and electrons.',
      },
    },
    {
      threshold: 30,
      timeLabel: '00:06',
      message: {
        ka: catalystOrBoost
          ? 'პლატინის კატალიზატორი ამცირებს ბარიერს — გარე წრედში ნათურა კაშკაშად აინთო.'
          : 'ელექტრონები მიედინებიან გარე სადენში და ანთებენ ნათურას; H⁺ გადის მემბრანაში.',
        en: catalystOrBoost
          ? 'Platinum catalyst lowers the barrier — external lamp glows brightly with steady voltage.'
          : 'Electrons flow through the external wire to light the lamp while H⁺ crosses the membrane.',
      },
    },
    {
      threshold: 65,
      timeLabel: '00:12',
      message: {
        ka: 'კათოდზე O₂ იძენს 4e⁻-ს და უერთდება H⁺ იონებს — გამოდის მხოლოდ სუფთა წყლის (H₂O) წვეთები.',
        en: 'At the cathode, O₂ accepts 4e⁻ and joins H⁺ ions — pure H₂O droplets exit the cell.',
      },
    },
    {
      threshold: 100,
      timeLabel: '00:18',
      message: {
        ka: 'ციკლი დასრულდა: მიღებულია ელექტროენერგია, ზომიერი სითბო და 100%-ით სუფთა წყალი CO₂-ის გარეშე.',
        en: 'Cycle complete: clean electricity, mild heat, and pure water produced with zero CO₂.',
      },
    },
  ];
}

export function calculateQuizResult(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>
): QuizResult {
  const totalCount = questions.length;
  let correctCount = 0;

  for (const q of questions) {
    if (selectedAnswers[q.id] === q.correctIndex) {
      correctCount += 1;
    }
  }

  const percentage = totalCount === 0 ? 0 : Math.round((correctCount / totalCount) * 100);
  let tier: QuizResult['tier'] = 'review';
  if (percentage >= 80) {
    tier = 'excellent';
  } else if (percentage >= 50) {
    tier = 'good';
  }

  return {
    correctCount,
    totalCount,
    percentage,
    tier,
  };
}

export function getBoostLabelKey(
  topicId: TopicId,
  everydaySubMode: LabParameters['everydaySubMode']
): 'boostLabelExo' | 'boostLabelEndo' | 'boostLabelRust' | 'boostLabelCombustion' | 'boostLabelFuel' {
  if (topicId === 'exothermic') return 'boostLabelExo';
  if (topicId === 'endothermic') return 'boostLabelEndo';
  if (topicId === 'fuel_cell') return 'boostLabelFuel';
  return everydaySubMode === 'rusting' ? 'boostLabelRust' : 'boostLabelCombustion';
}
