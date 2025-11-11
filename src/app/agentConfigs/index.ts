import { idfcLoanRecoveryScenario } from './idfcLoanRecovery';

import type { RealtimeAgent } from '@openai/agents/realtime';

// Map of scenario key -> array of RealtimeAgent objects
export const allAgentSets: Record<string, RealtimeAgent[]> = {
  IDFCFirstCapital: idfcLoanRecoveryScenario,
};

export const defaultAgentSetKey = 'IDFCFirstCapital';
