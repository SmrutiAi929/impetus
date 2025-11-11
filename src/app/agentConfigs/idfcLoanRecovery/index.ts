import { loanRecoveryAgent } from './loanRecovery';

// Only using the loan recovery agent which handles both authentication and recovery
export const idfcLoanRecoveryScenario = [
  loanRecoveryAgent,
];

// Name of the company represented by this agent set. Used by guardrails
export const idfcLoanRecoveryCompanyName = 'IDFC First Capital';






