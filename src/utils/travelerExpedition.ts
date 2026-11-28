import {
  EXPEDITION_EVENING_NOTES,
  EXPEDITION_FINALE_BONUS_COINS,
} from '../data/travelerExpedition.ts';
import type {
  ExpeditionDay2ChoiceId,
  ExpeditionStoryRole,
  TravelerExpeditionStoryState,
  TravelerRouteId,
} from '../types/game';

export function createInitialExpeditionStoryState(): TravelerExpeditionStoryState {
  return {
    status: 'not_started',
    route: null,
    stageDay: 1,
    servedStepsToday: [],
    travelWishText: null,
    day2Choice: null,
    completedRoutes: [],
    finaleRewardClaimed: false,
    showCompass: true,
  };
}

/** Starts (or replays with another route!) Chapter 4 («Дороги Котика-мандрівника») */
export function startExpeditionChapter(
  prev: TravelerExpeditionStoryState,
  route: TravelerRouteId
): TravelerExpeditionStoryState {
  return {
    ...prev,
    status: 'active',
    route,
    stageDay: 1,
    servedStepsToday: [],
    travelWishText: null,
    day2Choice: null,
    finaleRewardClaimed: false,
    showCompass: true,
  };
}

export function recordExpeditionDay2Choice(
  prev: TravelerExpeditionStoryState,
  choice: ExpeditionDay2ChoiceId
): TravelerExpeditionStoryState {
  return {
    ...prev,
    day2Choice: choice,
  };
}

export function getExpeditionOrderRoleForSlot(
  story: TravelerExpeditionStoryState,
  guestsServedTodayCount: number
): ExpeditionStoryRole | null {
  if (story.status !== 'active' || !story.route) return null;

  if (story.stageDay === 1) {
    return story.servedStepsToday.includes('expedition_day1_pack')
      ? null
      : 'expedition_day1_pack';
  }
  if (story.stageDay === 2 && guestsServedTodayCount === 0) {
    return story.servedStepsToday.includes('expedition_day2_postcard')
      ? null
      : 'expedition_day2_postcard';
  }
  if (story.stageDay === 3) {
    return story.servedStepsToday.includes('expedition_day3_return')
      ? null
      : 'expedition_day3_return';
  }
  return null;
}

export function markExpeditionStepServed(
  story: TravelerExpeditionStoryState,
  role: ExpeditionStoryRole,
  wishText?: string
): {
  nextStory: TravelerExpeditionStoryState;
  finaleBonusCoins: number;
  justCompletedExpedition: boolean;
} {
  if (story.status !== 'active' || !story.route) {
    return {
      nextStory: story,
      finaleBonusCoins: 0,
      justCompletedExpedition: false,
    };
  }

  const nextServed = story.servedStepsToday.includes(role)
    ? story.servedStepsToday
    : [...story.servedStepsToday, role];

  if (role === 'expedition_day1_pack') {
    return {
      nextStory: {
        ...story,
        servedStepsToday: nextServed,
        travelWishText:
          wishText && wishText.trim()
            ? wishText.trim().slice(0, 48)
            : story.travelWishText,
      },
      finaleBonusCoins: 0,
      justCompletedExpedition: false,
    };
  }

  if (role === 'expedition_day3_return') {
    const bonus = story.finaleRewardClaimed ? 0 : EXPEDITION_FINALE_BONUS_COINS;
    const nextCompleted = story.completedRoutes.includes(story.route)
      ? story.completedRoutes
      : [...story.completedRoutes, story.route];
    return {
      nextStory: {
        ...story,
        status: 'completed',
        servedStepsToday: nextServed,
        completedRoutes: nextCompleted,
        finaleRewardClaimed: true,
        showCompass: true,
      },
      finaleBonusCoins: bonus,
      justCompletedExpedition: !story.finaleRewardClaimed,
    };
  }

  return {
    nextStory: {
      ...story,
      servedStepsToday: nextServed,
    },
    finaleBonusCoins: 0,
    justCompletedExpedition: false,
  };
}

export function settleExpeditionAtEvening(
  story: TravelerExpeditionStoryState
): {
  nextStory: TravelerExpeditionStoryState;
  eveningHighlightOverride: string | null;
} {
  if (story.status === 'active' && story.route) {
    if (story.stageDay === 1) {
      return {
        nextStory: story,
        eveningHighlightOverride: EXPEDITION_EVENING_NOTES.day1(story.route),
      };
    }
    if (story.stageDay === 2) {
      return {
        nextStory: story,
        eveningHighlightOverride: EXPEDITION_EVENING_NOTES.day2(story.route),
      };
    }
  }

  if (
    story.status === 'completed' &&
    story.route &&
    story.servedStepsToday.includes('expedition_day3_return')
  ) {
    return {
      nextStory: story,
      eveningHighlightOverride: EXPEDITION_EVENING_NOTES.day3Solved(
        story.route
      ),
    };
  }

  return {
    nextStory: story,
    eveningHighlightOverride: null,
  };
}

export function advanceExpeditionStageOnNextMorning(
  story: TravelerExpeditionStoryState
): TravelerExpeditionStoryState {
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
  };
}

export function isTravelerMochaUnlocked(
  story: TravelerExpeditionStoryState
): boolean {
  return story.completedRoutes.length > 0 || story.status === 'completed';
}
