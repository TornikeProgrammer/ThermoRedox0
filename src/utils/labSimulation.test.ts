import test from 'node:test';
import assert from 'node:assert/strict';
import {
  START_TEMPERATURE_C,
  calculateQuizResult,
  computeLabSnapshot,
  getLabLogEntries,
} from './labSimulation';
import { TOPICS } from '../data/topics';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { UI_STRINGS } from '../data/uiStrings';

test('exothermic simulation increases temperature monotonically and scales with boost', () => {
  const baseParams = {
    topicId: 'exothermic' as const,
    reagentAmount: 3,
    catalystOrBoost: false,
    everydaySubMode: 'rusting' as const,
  };

  const s0 = computeLabSnapshot(baseParams, 0);
  const s50 = computeLabSnapshot(baseParams, 50);
  const s100 = computeLabSnapshot(baseParams, 100);

  assert.equal(s0.temperatureC, START_TEMPERATURE_C);
  assert.ok(s50.temperatureC > s0.temperatureC);
  assert.ok(s100.temperatureC > s50.temperatureC);
  assert.equal(s100.heatDirection, 'released');

  const boosted100 = computeLabSnapshot({ ...baseParams, catalystOrBoost: true }, 100);
  assert.ok(boosted100.temperatureC > s100.temperatureC);
});

test('endothermic simulation cools beaker below 0 C at full reaction progress', () => {
  const params = {
    topicId: 'endothermic' as const,
    reagentAmount: 3,
    catalystOrBoost: true,
    everydaySubMode: 'rusting' as const,
  };

  const s0 = computeLabSnapshot(params, 0);
  const s50 = computeLabSnapshot(params, 50);
  const s100 = computeLabSnapshot(params, 100);

  assert.equal(s0.temperatureC, START_TEMPERATURE_C);
  assert.ok(s50.temperatureC < s0.temperatureC);
  assert.ok(s100.temperatureC < 0);
  assert.equal(s100.heatDirection, 'absorbed');
});

test('fuel cell produces electrical voltage during operation and mild heat', () => {
  const params = {
    topicId: 'fuel_cell' as const,
    reagentAmount: 4,
    catalystOrBoost: true,
    everydaySubMode: 'rusting' as const,
  };

  const s0 = computeLabSnapshot(params, 0);
  const s50 = computeLabSnapshot(params, 50);
  const s100 = computeLabSnapshot(params, 100);

  assert.equal(s0.voltageV, 0);
  assert.ok(s50.voltageV > 0.7);
  assert.ok(s100.temperatureC > START_TEMPERATURE_C);
});

test('everyday redox differentiates slow rusting vs hand-warmer catalyst vs combustion', () => {
  const slowRust = computeLabSnapshot(
    { topicId: 'everyday_redox', reagentAmount: 2, catalystOrBoost: false, everydaySubMode: 'rusting' },
    100
  );
  const handWarmer = computeLabSnapshot(
    { topicId: 'everyday_redox', reagentAmount: 2, catalystOrBoost: true, everydaySubMode: 'rusting' },
    100
  );
  const combustion = computeLabSnapshot(
    { topicId: 'everyday_redox', reagentAmount: 2, catalystOrBoost: false, everydaySubMode: 'combustion' },
    100
  );

  assert.ok(handWarmer.temperatureC > slowRust.temperatureC + 10);
  assert.ok(combustion.temperatureC > handWarmer.temperatureC);
});

test('every topic provides 4 progressive bilingual log entries', () => {
  const topicIds = ['exothermic', 'endothermic', 'everyday_redox', 'fuel_cell'] as const;
  for (const topicId of topicIds) {
    const logs = getLabLogEntries({
      topicId,
      reagentAmount: 2,
      catalystOrBoost: false,
      everydaySubMode: topicId === 'everyday_redox' ? 'combustion' : 'rusting',
    });
    assert.equal(logs.length, 4);
    for (const entry of logs) {
      assert.ok(entry.message.ka.trim().length > 10);
      assert.ok(entry.message.en.trim().length > 10);
    }
  }
});

test('quiz scoring computes exact totals and mastery tiers', () => {
  const allCorrect: Record<string, number> = {};
  for (const q of QUIZ_QUESTIONS) {
    allCorrect[q.id] = q.correctIndex;
  }
  const excellent = calculateQuizResult(QUIZ_QUESTIONS, allCorrect);
  assert.equal(excellent.correctCount, QUIZ_QUESTIONS.length);
  assert.equal(excellent.percentage, 100);
  assert.equal(excellent.tier, 'excellent');

  const noneCorrect: Record<string, number> = {};
  for (const q of QUIZ_QUESTIONS) {
    noneCorrect[q.id] = (q.correctIndex + 1) % q.options.length;
  }
  const review = calculateQuizResult(QUIZ_QUESTIONS, noneCorrect);
  assert.equal(review.correctCount, 0);
  assert.equal(review.percentage, 0);
  assert.equal(review.tier, 'review');
});

test('critical requirement: zero delta-H / enthalpy jargon and complete KA/EN parity', () => {
  assert.equal(TOPICS.length, 4);
  assert.ok(QUIZ_QUESTIONS.length >= 8);

  const combinedText = JSON.stringify({ TOPICS, QUIZ_QUESTIONS, UI_STRINGS });
  assert.equal(/ΔH|delta\s*h|enthalpy|ენთალპია/i.test(combinedText), false);

  for (const topic of TOPICS) {
    assert.ok(topic.title.ka.length > 0 && topic.title.en.length > 0);
    assert.ok(topic.processExplanation.ka.length > 20 && topic.processExplanation.en.length > 20);
    assert.ok(topic.thermalExplanation.ka.length > 20 && topic.thermalExplanation.en.length > 20);
    assert.ok(topic.electronBalanceRows.length >= 2);
  }
});
