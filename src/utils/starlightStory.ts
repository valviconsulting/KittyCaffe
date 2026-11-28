import {
  STARLIGHT_EVENING_NOTES,
  STARLIGHT_FINALE_BONUS_COINS,
} from '../data/starlightStory.ts';
import type {
  LunaStarlightStoryState,
  StarlightDay1ChoiceId,
  StarlightDay2ChoiceId,
  StarlightStoryRole,
} from '../types/game';

export function createInitialStarlightStoryState(): LunaStarlightStoryState {
  return {
    status: 'not_started',
    stageDay: 1,
    servedStepsToday: [],
    day1Choice: null,
    day2Choice: null,
    finaleRewardClaimed: false,
    starfallEnabled: false,
    showTelescope: true,
  };
}

/** Starts Chapter 3 («Зоряна ніч Лисички Луни») cleanly at Stage Day 1 */
export function startStarlightChapter(
  prev: LunaStarlightStoryState
): LunaStarlightStoryState {
  if (prev.status === 'completed') return prev;
  return {
    ...prev,
    status: 'active',
    stageDay: 1,
    servedStepsToday: [],
    showTelescope: true,
  };
}

export function recordStarlightDay1Choice(
  prev: LunaStarlightStoryState,
  choice: StarlightDay1ChoiceId
): LunaStarlightStoryState {
  return {
    ...prev,
    day1Choice: choice,
  };
}

export function recordStarlightDay2Choice(
  prev: LunaStarlightStoryState,
  choice: StarlightDay2ChoiceId
): LunaStarlightStoryState {
  return {
    ...prev,
    day2Choice: choice,
  };
}

/**
 * Scripted visits for Chapter 3 («Зоряна ніч Лисички Луни»):
 * - Stage Day 1: slot #0 -> Shy Luna asks how to invite friends + sends take-away invite #1
 * - Stage Day 2: slot #0 -> Miya names the constellation + invite #2; slot #2 -> Marsel brings telescope
 * - Stage Day 3: slot #0 -> Starfall Night Finale with Luna (brew «Зоряний коктейль Луни»!)
 */
export function getStarlightOrderRoleForSlot(
  story: LunaStarlightStoryState,
  guestsServedTodayCount: number
): StarlightStoryRole | null {
  if (story.status !== 'active') return null;

  if (story.stageDay === 1) {
    return story.servedStepsToday.includes('starlight_day1_luna')
      ? null
      : 'starlight_day1_luna';
  }

  if (story.stageDay === 2) {
    if (
      guestsServedTodayCount === 0 &&
      !story.servedStepsToday.includes('starlight_day2_miya')
    ) {
      return 'starlight_day2_miya';
    }
    if (
      guestsServedTodayCount >= 2 &&
      !story.servedStepsToday.includes('starlight_day2_marsel')
    ) {
      return 'starlight_day2_marsel';
    }
    return null;
  }

  if (
    story.stageDay === 3 &&
    !story.servedStepsToday.includes('starlight_day3_finale')
  ) {
    return 'starlight_day3_finale';
  }
  return null;
}

export function markStarlightStepServed(
  story: LunaStarlightStoryState,
  role: StarlightStoryRole
): {
  nextStory: LunaStarlightStoryState;
  finaleBonusCoins: number;
  justCompletedStarlight: boolean;
} {
  if (story.status !== 'active') {
    return {
      nextStory: story,
      finaleBonusCoins: 0,
      justCompletedStarlight: false,
    };
  }

  const nextServed = story.servedStepsToday.includes(role)
    ? story.servedStepsToday
    : [...story.servedStepsToday, role];

  if (role === 'starlight_day3_finale') {
    const bonus = story.finaleRewardClaimed ? 0 : STARLIGHT_FINALE_BONUS_COINS;
    return {
      nextStory: {
        ...story,
        status: 'completed',
        servedStepsToday: nextServed,
        finaleRewardClaimed: true,
        starfallEnabled: true,
        showTelescope: true,
      },
      finaleBonusCoins: bonus,
      justCompletedStarlight: !story.finaleRewardClaimed,
    };
  }

  return {
    nextStory: {
      ...story,
      servedStepsToday: nextServed,
    },
    finaleBonusCoins: 0,
    justCompletedStarlight: false,
  };
}

export function settleStarlightAtEvening(story: LunaStarlightStoryState): {
  nextStory: LunaStarlightStoryState;
  eveningHighlightOverride: string | null;
} {
  if (story.status === 'active') {
    if (story.stageDay === 1) {
      return {
        nextStory: story,
        eveningHighlightOverride: STARLIGHT_EVENING_NOTES.day1,
      };
    }
    if (story.stageDay === 2) {
      return {
        nextStory: story,
        eveningHighlightOverride: STARLIGHT_EVENING_NOTES.day2,
      };
    }
  }

  if (
    story.status === 'completed' &&
    story.servedStepsToday.includes('starlight_day3_finale')
  ) {
    return {
      nextStory: story,
      eveningHighlightOverride: STARLIGHT_EVENING_NOTES.day3Solved(
        story.day2Choice
      ),
    };
  }

  return {
    nextStory: story,
    eveningHighlightOverride: null,
  };
}

export function advanceStarlightStageOnNextMorning(
  story: LunaStarlightStoryState
): LunaStarlightStoryState {
  if (story.status === 'completed') {
    return {
      ...story,
      servedStepsToday: [],
    };
  }
  if (story.status !== 'active') return story;
  const nextStage: 1 | 2 | 3 =
    story.stageDay === 1 ? 2 : story.stageDay === 2 ? 3 : 3;
  return {
    ...story,
    stageDay: nextStage,
    servedStepsToday: [],
    // Automatically ignite the magical Starfall sky on Day 3 morning!
    starfallEnabled: nextStage === 3 ? true : story.starfallEnabled,
  };
}

export function isStarlightCocktailUnlocked(
  story: LunaStarlightStoryState
): boolean {
  return story.status === 'completed';
}

export function isStarfallActiveInWindow(
  story: LunaStarlightStoryState
): boolean {
  if (story.status === 'active' && story.stageDay === 3) return true;
  return story.status === 'completed' && story.starfallEnabled;
}
