# IDFC First Capital Loan Recovery Voice Agent

## Overview
This is a comprehensive loan recovery voice agent system for IDFC First Capital Bank, designed to handle 10 different loan recovery scenarios with professional Hindi conversation and desi professional touch.

## Project Structure
```
src/app/agentConfigs/idfcLoanRecovery/
├── index.ts                 # Main agent configuration and handoffs
├── authentication.ts        # Customer identity verification agent
├── loanRecovery.ts         # Main loan recovery specialist agent
└── sampleData.ts           # Sample data for all 10 scenarios
```

## Master Scenario Flow

### 1. **Loan Overdue with Heavy Interest**
- **Agent Action**: Greet → Verify identity → State loan type and overdue → Mention total outstanding → Offer options
- **Options**: Regular EMI, Foreclosure (CIBIL positive), Settlement (CIBIL negative)
- **Data Captured**: `principal_amount`, `total_due`, `foreclosure_offer`, `settlement_offer`
- **Recommended Action**: Schedule closure confirmation or settlement follow-up

### 2. **Customer Delays Due to Financial/Personal Issues**
- **Agent Action**: Show empathy → Ask for specific payment date → Confirm amount and date → Log commitment
- **Data Captured**: `amount_agreed`, `agreed_date`, `payment_delay_reason`
- **Recommended Action**: Schedule reminder call on agreed date

### 3. **Part-Payment Agreement (Split Payment)**
- **Agent Action**: Ask amount for today → Confirm remaining balance and due date → Confirm payment mode
- **Data Captured**: `amount_agreed_today`, `remaining_amount`, `remaining_due_date`, `mode_of_payment`
- **Recommended Action**: Schedule two reminders for partial and remaining payments

### 4. **Future Loan Closure Commitment**
- **Agent Action**: Confirm closure amount and date → Explain closure benefits → Provide payment instructions
- **Data Captured**: `closure_amount`, `closure_date`, `closure_type`
- **Recommended Action**: Schedule closure confirmation call 1-2 days before deadline

### 5. **Wrong Person/Alternate Number/Loan Already Closed**
- **Agent Action**: Apologize politely → Don't argue → Mark escalation if threatened
- **Data Captured**: `escalation`, `wrong_contact`, `loan_already_cleared`
- **Recommended Action**: Flag as escalation and stop future calls to that number

### 6. **Angry Customer/Threatening Escalation**
- **Agent Action**: Remain calm → Acknowledge concerns → Document escalation if threatened
- **Data Captured**: `escalation`, `escalation_reason`
- **Recommended Action**: Flag escalation and assign to escalation team

### 7. **Settlement Reduction Request Due to Hardship**
- **Agent Action**: Show empathy → Explain CIBIL impact → Offer reduced settlement → Confirm deadline
- **Data Captured**: `settlement_amount`, `settlement_deadline`, `cibil_effect`
- **Recommended Action**: Schedule settlement follow-up before deadline

### 8. **Complaint About Deductions/Charges**
- **Agent Action**: Explain bank charges → Suggest branch visit → Mark escalation if threatened
- **Data Captured**: `complaint`, `escalation`, `amount_agreed` (if commitment given)
- **Recommended Action**: Flag escalation if threatened, schedule reminder if commitment given

### 9. **WhatsApp/Email Payment Request**
- **Agent Action**: Confirm contact method → Send payment link → Confirm receipt
- **Data Captured**: `preferred_contact_method`, `payment_link_sent`
- **Recommended Action**: Send details immediately and schedule follow-up in 2-3 hours

### 10. **No Commitment/Vague Response**
- **Agent Action**: Politely press for date/amount → Accept refusal calmly → Offer callback window
- **Data Captured**: `response_type`, `retry_after_days`
- **Recommended Action**: Mark as refusal and schedule retry after 2-3 days

## Data Points Captured

### Core Payment Data
- `LOAN_OUTSTANDING_amount` → Principal + interest + penalties
- `amount_agreed` → Amount customer agrees to pay (partial/full)
- `TYPE_OF_PAYMENT` → PARTIAL/FULL/EMI
- `mode_of_payment` → UPI, Netbanking, Cash, Branch, WhatsApp, etc.
- `agreed_date` → Date by which customer promises to pay
- `escalation` → Yes/No (if customer threatens police/bank complaint)

### Settlement & Foreclosure Data
- `settlement_amount` → Agreed settlement amount
- `settlement_deadline` → Settlement deadline
- `foreclosure_amount` → Foreclosure amount
- `foreclosure_date` → Foreclosure date
- `cibil_effect` → Impact on CIBIL score

### Escalation & Complaint Data
- `escalation_reason` → Reason for escalation
- `escalation_level` → low/medium/high/extreme
- `complaint_type` → Type of complaint
- `delay_reason` → Reason for payment delay

## Agent Tools Available

1. **`lookup_loan_details`** - Retrieves customer's loan information
2. **`capture_payment_commitment`** - Captures payment commitments
3. **`capture_settlement_agreement`** - Captures settlement agreements
4. **`capture_foreclosure_agreement`** - Captures foreclosure agreements
5. **`capture_escalation`** - Captures escalation details
6. **`capture_delay_reason`** - Captures payment delay reasons
7. **`send_payment_instructions`** - Sends payment instructions
8. **`schedule_follow_up`** - Schedules follow-up calls
9. **`capture_complaint`** - Captures customer complaints
10. **`capture_no_commitment`** - Captures non-committal responses

## Language Support
- **Primary Language**: Hindi with Devanagari script
- **Secondary Language**: English
- **Conversation Style**: Desi professional touch - respectful, empathetic, yet firm
- **Tone**: Professional but approachable, using appropriate Hindi filler words

## Sample Data Included
- Overdue loan scenarios with different amounts and interest
- Payment delay reasons (salary, medical, travel, family issues)
- Hardship reasons for settlement requests
- Escalation triggers and complaint types
- Payment modes and contact preferences

## Integration
- **Scenario Name**: "IDFCFirstCapital"
- **Company Name**: "IDFC First Capital"
- **Agent Flow**: Authentication → Loan Recovery Specialist
- **UI Integration**: Available in scenario dropdown
- **Branding**: Keeps Pragyaa logo as requested

## Usage
1. Select "IDFCFirstCapital" from the scenario dropdown
2. Choose "authentication" agent to start
3. Agent will verify customer identity
4. Automatically handoff to loan recovery specialist
5. Follow the 10-scenario flow based on customer responses

## Key Features
- ✅ Professional Hindi conversation with desi touch
- ✅ 10 comprehensive loan recovery scenarios
- ✅ Complete data capture for all scenarios
- ✅ Escalation management
- ✅ Payment commitment tracking
- ✅ Settlement and foreclosure handling
- ✅ Follow-up scheduling
- ✅ Complaint management
- ✅ Multi-language support (Hindi/English)
- ✅ Professional agent handoffs






