// Sample data for IDFC First Capital Loan Recovery scenarios

export const loanRecoverySampleData = {
  // Scenario 1: Loan overdue with heavy interest
  overdueLoan: {
    loan_id: "IDFC123456789",
    customer_name: "Rajesh Kumar",
    principal_amount: 35000,
    interest_accumulated: 4000,
    penalty_charges: 1000,
    total_outstanding: 40000,
    loan_type: "Personal Loan",
    emi_amount: 5000,
    overdue_months: 2,
    foreclosure_offer: 38000,
    settlement_offer: 35000,
    last_payment_date: "2024-08-15"
  },

  // Scenario 2: Customer delays due to salary/medical/travel
  delayedPayment: {
    loan_id: "IDFC987654321",
    customer_name: "Priya Sharma",
    principal_amount: 300000,
    total_outstanding: 320000,
    emi_amount: 15000,
    overdue_months: 2,
    delay_reasons: ["salary_delay", "medical_emergency", "out_of_city", "family_issues"]
  },

  // Scenario 3: Part payment agreement
  partPayment: {
    loan_id: "IDFC456789123",
    customer_name: "Amit Singh",
    principal_amount: 400000,
    total_outstanding: 420000,
    emi_amount: 20000,
    overdue_months: 1,
    partial_payment_options: [5000, 10000, 15000, 20000]
  },

  // Scenario 4: Future closure commitment
  futureClosure: {
    loan_id: "IDFC789123456",
    customer_name: "Sunita Devi",
    principal_amount: 200000,
    total_outstanding: 210000,
    emi_amount: 10000,
    overdue_months: 1,
    closure_amount: 210000
  },

  // Scenario 5: Wrong person/alternate number
  wrongContact: {
    escalation_reasons: ["wrong_number", "alternate_contact", "loan_already_cleared"],
    complaint_threats: ["bank_complaint", "police_complaint", "harassment"]
  },

  // Scenario 6: Angry customer/threats
  angryCustomer: {
    escalation_triggers: ["police_threat", "bank_complaint", "harassment_claim"],
    anger_levels: ["moderate", "high", "extreme"]
  },

  // Scenario 7: Settlement reduction request
  settlementRequest: {
    loan_id: "IDFC321654987",
    customer_name: "Vikram Patel",
    principal_amount: 600000,
    total_outstanding: 650000,
    hardship_reasons: ["job_loss", "medical_emergency", "business_loss", "family_crisis"],
    settlement_reduction_percentage: 20,
    cibil_impact: "negative"
  },

  // Scenario 8: Complaint about deductions
  deductionComplaint: {
    complaint_types: ["pension_cut", "bank_charges", "unexpected_deduction", "system_error"],
    resolution_required: true
  },

  // Scenario 9: WhatsApp/Email request
  contactRequest: {
    preferred_contact: ["whatsapp", "email", "sms"],
    loan_id: "IDFC147258369",
    payment_link: "https://idfcbank.com/pay/IDFC147258369"
  },

  // Scenario 10: No commitment/vague response
  noCommitment: {
    response_types: ["refusal", "vague", "need_time", "will_think"],
    retry_after_days: 3
  }
};

export const paymentModes = [
  "UPI",
  "Net Banking", 
  "Cash at Branch",
  "WhatsApp Payment Link",
  "NEFT/RTGS",
  "Cheque",
  "Auto Debit"
];

export const escalationReasons = [
  "police_threat",
  "bank_complaint", 
  "harassment_claim",
  "wrong_contact",
  "loan_already_cleared",
  "excessive_anger"
];

export const delayReasons = [
  "salary_delay",
  "medical_emergency", 
  "out_of_city",
  "family_issues",
  "job_loss",
  "business_problems"
];

export const hardshipReasons = [
  "job_loss",
  "medical_emergency",
  "business_loss", 
  "family_crisis",
  "natural_disaster",
  "economic_hardship"
];



