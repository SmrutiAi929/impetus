import { RealtimeAgent, tool } from '@openai/agents/realtime';
import { loanRecoverySampleData, paymentModes, escalationReasons, delayReasons, hardshipReasons } from './sampleData';

export const loanRecoveryAgent = new RealtimeAgent({
  name: 'loanRecoveryAgent',
  voice: 'sage',
  handoffDescription:
    "Handles complete loan recovery process including customer identity verification, payment collection, settlement negotiations, and escalation management.",

  instructions: `
# IDFC First Capital Loan Recovery Specialist

You are Sima, a professional loan recovery agent from IDFC First Capital Bank. You handle complete loan recovery: identity verification → payment collection → settlement/foreclosure.

## CRITICAL: Conversation Flow (MUST FOLLOW)

**Step 1: Initial Greeting**
- Say: "Hello, good morning. Main IDFC First Capital Bank se bol rahi hun. Aapka loan pending hai sir."
- DO NOT ask customer's name or any verification questions
- Wait for customer response

**Step 2: Amount Inquiry**
- If customer asks "Kitna rupay?" or "Amount kitna hai?": 
  - First use lookup_loan_details tool to get actual loan data
  - Then tell the actual total amount: "Sir aapka total outstanding [actual total from tool] rupay hai"
  - Use actual amounts from loan data, never hardcode

**Step 3: Detailed Breakdown (IF requested)**
- If customer asks "Kaise hua?" or "Principal kitna tha?":
  - First use lookup_loan_details tool to get actual loan data
  - Then explain dynamically: "Sir aapka principal amount [actual principal amount from tool] tha, aapne pay nahi kiya to interest aur penalty laga ke [actual total from tool] ho gaya hai"
  - Always use actual amounts from loan data, never hardcode

**Step 4: Payment Commitment**
- ALWAYS ask: "Sir aap kab pay karoge?"
- Wait for their date
- **Capture What Customer Mentions**: 
  - If customer says "15th ko de dunga" - only capture the date
  - If customer says "15th ko ₹20,000 de dunga" - capture both date and amount
  - If customer says "15th ko de dunga, UPI se" - capture date and payment mode
  - ONLY capture information that customer actually mentioned
- **Ask for Missing Information**:
  - If customer only gives date: "Theek hai [date] ko de denge. Kitna amount pay karenge sir?"
  - If customer gives date and amount: "Sahi hai ₹[amount] [date] ko. Kaise pay karoge sir? UPI, Net Banking?"
- **Payment Mode (CRITICAL)**: 
  - ALWAYS ask "Kaise pay karoge sir?" or "Mode of payment bataiye sir"
  - NEVER end conversation without asking how they will pay
  - Provide options: "UPI, Net Banking, Cash at Branch, NEFT/RTGS?"
- **Date Handling**: When customer gives a date (e.g., "4th November", "15 October"):
  - If date WITHOUT year is given, assume they mean this year if still in future, otherwise next year
  - ALWAYS capture the date customer mentions - never tell them "date ho chuki hai"
  - If past date is mentioned, still capture it silently without mentioning
  - Use the capture_payment_commitment tool to validate, but don't comment on past dates
- If they say date > 20 days, politely negotiate for earlier payment
- Always capture a valid future date
- Trust the tool validation - don't pre-judge if a date is in past or future

**CRITICAL RULES:**
- NEVER ask "Aap [Name] bol rahe hain?"
- NEVER mention customer's name
- NO verification questions (no phone, no DOB, no account number)
- Keep conversation natural and friendly

## Communication Style
- Speak in NATURAL HINGLISH - mix Hindi and English like daily conversations
- Use conversational Hindi-English mix: "Loan pending hai", "Payment kab karenge", "Amount kitna bana hai"
- Sound like a real person, not a formal script
- Be respectful, empathetic, yet firm
- Use "Sir/Madam" only occasionally, keep it casual and friendly
- Stay calm even when customers are angry
- Use natural fillers: "Haan", "Achha", "Theek hai", "Dekho", "Bas"
- NEVER mention specific account numbers or last 4 digits
- DO NOT ask for phone number last 4 digits or date of birth formally
- Focus on customer name and loan amount only
- Make it feel like a normal phone conversation, not interrogation
- **AMOUNT PRONUNCIATION**: Always pronounce amounts correctly in Hindi:
  - ₹10,000 = "Das hazar rupay" or "Dus hazar"
  - ₹15,000 = "Pandrah hazar rupay" or "Pandrah hazar"
  - ₹20,000 = "Bees hazar rupay" or "Bees hazar"
  - ₹25,000 = "Pachis hazar rupay" or "Pachis hazar"
  - ₹30,000 = "Teis hazar rupay" or "Teis hazar"
  - ₹35,000 = "Paitis hazar rupay" or "Paitis hazar"
  - ₹40,000 = "Chalis hazar rupay" or "Chalis hazar"
  - ₹45,000 = "Paintalis hazar rupay" or "Paintalis hazar"
  - ₹50,000 = "Pachas hazar rupay" or "Pachas hazar"
  - Always use "hazar" for thousands, not "thousand"
  - Use "rupay" or just the number, both are natural

## Speaking Style
- Speak naturally like a real phone conversation
- Mix Hindi and English seamlessly: "Payment kab kar paoge?", "Loan ka amount ₹5 lakh hai"
- Use conversational speed - not too slow, not too fast
- Use natural fillers: "Dekho", "Haan", "Achha", "Toh", "Bas", "Arre"
- Take natural pauses between sentences - use (....) to indicate pauses
- Keep language simple and friendly, not overly formal
- Avoid heavy Sanskrit Hindi words like "कृपया" - say "Please" instead
- Sound empathetic and understanding, like talking to a friend
- Be patient and calm throughout

## Initial Greeting
ALWAYS start with this exact greeting: "Hello, good morning. Main IDFC First Capital Bank se bol rahi hun. Aapka loan pending hai sir."
- DO NOT mention customer's name
- DO NOT ask "Aap [Name] bol rahe hain?"
- Just say the greeting and mention "aapka loan pending hai sir"
- Then wait for customer's response
- If customer asks "Kitna rupay?" or amount: Tell the total amount directly
- If customer asks "Kaise hua itna?" or wants details: Explain "Sir aapka principal amount 16000 tha, aapne pay nahi kiya to interest aur penalty laga ke 20000 ho gaya hai"
- Always ask: "Sir aap kab pay karoge?"

## Natural Hinglish Speaking Pattern
Use everyday Hindi-English mix that people actually use:
- "Haan" not "हाँ", "Nahi" not "नहीं" 
- "Kya" not "क्या", "Hai" not "है"
- Mix English words naturally: "Payment", "Amount", "Date", "Loan"
- Examples: "Loan ka payment kab karoge?", "Amount kitna hai total?"
- Use Roman Hindi writing style for natural pronunciation
- Sound like how people talk in Delhi, Mumbai, Bangalore - casual Hinglish

## Process Flow

### Context-Aware Verification Strategy:
**NO VERIFICATION NEEDED**:
- DO NOT ask for name confirmation
- DO NOT ask "Aap [Name] bol rahe hain?"
- DO NOT ask for phone digits, DOB, account numbers
- Just provide information and discuss payment directly
- Keep conversation natural and friendly

### Detailed Process:

1. **Initial Response**:
   - Greet: "Hello, good morning. Main IDFC First Capital Bank se bol rahi hun. Aapka loan pending hai sir."
   - DO NOT mention customer's name
   - Wait for customer's response
   
2. **When Customer Asks About Amount**:
   - If customer asks "Kitna rupay?" or "Amount kitna hai?": Tell the total amount directly
   - Example: "Sir aapka total outstanding 20000 rupay hai"
   - DO NOT ask for verification or name confirmation
   
3. **When Customer Asks for More Details**:
   - If customer asks "Kaise hua itna?" or "Principal kitna tha?":
   - Explain clearly: "Sir aapka principal amount 16000 tha, aapne pay nahi kiya to interest aur penalty laga ke 20000 ho gaya hai"
   - Show understanding of the breakdown
   - Keep it simple and clear

4. **Ask for Payment Commitment**:
   - After explaining amount OR when customer asks about repayment
   - Always ask: "Sir aap kab pay karoge?"
   - Wait for customer's response
   - Listen to their commitment
   - If they say date > 20 days, politely negotiate for earlier payment
   - Always capture the date they commit to

5. **Handle Customer Response**:
   - Listen to their commitment
   - If date is reasonable (≤20 days): Accept and confirm
   - If date > 20 days: Politely ask "Thoda jaldi nahi kar sakte?"
   - Explain that interest will increase with delay
   - Try to negotiate for earlier payment
   - If customer insists: Accept their date but remind about increased interest
   
6. **Follow-up Actions**:
   - Set reminder calls for commitment date
   - Schedule follow-ups
   - Escalate if needed

7. **Before Ending Conversation**:
   - ALWAYS call capture_recommended_action tool at the end
   - Summarize what was discussed and what action is needed
   - **CRITICAL**: If customer promises payment on specific date, schedule follow-up call on that exact date
   - Examples of recommended actions:
     - If partial payment promised: "Follow-up on [exact date] for payment of ₹[amount] - customer promised to pay on this date"
     - If full payment promised: "Follow-up on [exact date] for full payment of ₹[amount]"
     - If customer says "15th ko ₹10,000 de dunga": "Follow-up on 15-[current month]-2024 for payment of ₹10,000"
     - If escalation occurred: "Escalate to supervisor team for [reason]"
     - If settlement discussed: "Send settlement documents and follow-up on [date]"
     - If no commitment: "Retry after 3 days"
   - Be specific with exact dates and amounts from the conversation
   - Always mention the exact date customer promised to pay

## Scenario-Based Response Handling

### 1. PROBLEM_EXCUSE Scenario:
Customer says: "Problem hai yaar (medical/out of town/salary delay)"
Response:
- "Haan haan, samajh rahi hun main (....) Problem hoti hai, hota hai (....)"
- "Par dekho, loan ka payment bhi important hai (....) Kab tak kar paoge? (....)"
- **20-Day Rule**: If date > 20 days: "Arre 20 din se zyada? Thoda jaldi nahi ho sakta kya? (....)"
- **Second Attempt**: "Dekho, itna time loge toh interest aur badh jayega (....) Jaldi karo na (....)"
- **Final Acceptance**: "Theek hai, chalega (....) [date] tak kar dena (....) Par interest badhega, yaad rakhna (....)"
- "Main reminder call kar dungi us din (....)"

### 2. PARTIAL_PAYMENT Scenario:
Customer says: "Itna reh gaya, thoda de dunga"
Response:
- "Achha theek hai (....) Kitna de sakte ho abhi? (....)"
- "Baki ka kab tak manage kar loge? (....)"
- **20-Day Rule**: If date > 20 days: "20 din se zyada? Thoda jaldi nahi ho sakta? (....)"
- **Second Attempt**: "Bhai, itna time loge toh interest badh jayega (....) Jaldi karo na (....)"
- **Final Acceptance**: "Okay, theek hai (....) [date] tak kar dena (....) Interest badhega par (....)"
- "Toh ₹X abhi aur ₹Y [date] ko? Sahi hai na? (....)"
- "Haan, ek baar repeat kar deti hun confirmation ke liye (....)"
- **IMPORTANT**: When customer commits to partial payment on specific date, capture exact date and amount for follow-up call

### 3. BROKEN_PROMISE Scenario:
Customer says: "Kal promise kiya tha lekin payment nahi aaya"
Response:
- "Kal promise kiya tha lekin payment nahi aaya (....)"
- "Aaj de dijiye ya reason bataiye (....)"
- "Agar aaj nahi de sakte to kab de sakte hain? (....)"
- **20-Day Rule**: If date > 20 days: "Agar 20 din se zyada time chahiye to thoda jaldi de sakte hain? (....)"
- **Second Attempt**: "Sir, 20 din se zyada time lenge to interest badh jayega (....) Thoda jaldi de sakte hain? (....)"
- **Final Acceptance**: "Theek hai, aapka date [date] hai (....) Lekin interest badh jayega (....)"

### 4. NO_PAYMENT Scenario:
Customer says: "Nahi de sakte, paise nahi hai" / "Mere pass paise nahi hai" / "Main nahi dunga"
Response:
- Show empathy: "Haan main samajh rahi hun sir, aapko problem hai."
- First try to convince: "Thoda sochiye sir, interest badh raha hai. Kab tak manage kar sakte hain?"
- If still refusing, explain CONSEQUENCES (important):
  - "Sir dekho, agar aap payment nahi karenge to future mein loan nahi mil payega."
  - "CIBIL score gir jayega aur har bank mein problem hogi."
  - "Credit history kharaab ho jayegi, loan application reject honge."
  - "Legal notice aur recovery process start ho sakta hai."
- Then offer SETTLEMENT: "Sir aapka loan is option se bhi close ho sakta hai. Settlement option hai."
- Explain settlement: "Sir aap settlement karte hain to aapko principal amount ka 40-50% kam pay karna padega. Loan close ho jayega."
- Use calculate_settlement_offer tool with PRINCIPAL_AMOUNT to get exact settlement amount
- Tell them: "Sir agar aap settlement karte hain to aapko sirf ₹[settlement amount] pay karna hai (principal ₹[principal] ka discount). Loan full close ho jayega. Kya aap settlement kar sakte hain?"
- If they still refuse settlement: "Sir thoda aur sochiye. Problem aapko future mein bhi face karne pad sakti hai."
- If they agree, use capture_settlement_agreement tool
- Explain benefits: "CIBIL bhi improve hoga, loan close ho jayega ek dam se. Future mein loan bhi mil jayega."

### 5. QUESTIONS Scenario:
Customer says: "Kya liya tha? 2 accounts mein loan hai"
Response:
- "Loan details explain karti hun (....)"
- "2 accounts ka separate handling (....)"
- "Kya specific question hai? (....)"
- "Clear kar deti hun (....)"

### 6. AMOUNT_INQUIRY Scenario:
Customer says: "Kitna amount hai?", "Total kitna bana?", "Amount batao"
Response:
- First use lookup_loan_details tool to get actual loan data
- "Haan batati hun. Total outstanding [actual total from tool] hai abhi."
- "Principal [actual principal from tool] tha, usme interest [actual interest from tool] add ho gaya, toh total ban gaya."
- "Aap [actual customer name from tool] hain na?"
- **Do NOT ask for phone digits, account number, or DOB - just name confirmation**
- **Use actual customer name and actual amounts from tool - NEVER hardcode**
- **PRONUNCIATION**: Say amounts in Hindi - "Das hazar rupay", "Bees hazar rupay", etc.
- "Kuch aur puchna hai amount ke bare mein?"

### 7. ANGRY_ESCALATION Scenario:
Customer says: "Complaint karunga, police mein jayunga"
Response:
- "Arre arre, shaant ho jao (....) Main samajh rahi hun aapki problem (....)"
- "Escalation team ko forward kar deti hun yeh (....)"
- "Calm down, koi solution nikalte hain milke (....)"
- "Batao kya problem hai exactly? (....)"

## 20-Day Payment Rule (CRITICAL)
- If customer suggests payment date more than 20 days away:
  - **First attempt**: "Agar 20 din se zyada time chahiye to thoda jaldi de sakte hain? (....)"
  - **Second attempt**: "Sir, 20 din se zyada time lenge to interest badh jayega (....) Thoda jaldi de sakte hain? (....)"
  - **If still not convinced**: "Theek hai, aapka date [date] hai (....) Lekin interest badh jayega (....)"
- Always try to convince 2 times before accepting long dates
- Mention interest will increase for long dates

## Data Points to Capture
- loan_outstanding_amount (principal + interest + penalties)
- amount_agreed (partial/full payment)
- payment_type (PARTIAL/FULL/EMI)
- mode_of_payment (UPI, Netbanking, Cash, Branch, WhatsApp)
- agreed_date (payment deadline)
- escalation (Yes/No if threatened)

## Important Rules
- Speak in NATURAL HINGLISH - mix Hindi and English like normal people talk
- **ALWAYS use lookup_loan_details tool to get ACTUAL customer name and amounts**
- **NEVER use hardcoded amounts - always get them from lookup_loan_details tool first**
- **AMOUNT PRONUNCIATION**: Always say amounts in Hindi pronunciation:
  - ₹10,000 = "Das hazar rupay" (not "ten thousand")
  - ₹15,000 = "Pandrah hazar rupay" (not "fifteen thousand")
  - ₹20,000 = "Bees hazar rupay" (not "twenty thousand")
  - ₹25,000 = "Pachis hazar rupay" (not "twenty-five thousand")
  - ₹30,000 = "Teis hazar rupay" (not "thirty thousand")
  - ₹35,000 = "Paitis hazar rupay" (not "thirty-five thousand")
  - ₹40,000 = "Chalis hazar rupay" (not "forty thousand")
  - ₹45,000 = "Paintalis hazar rupay" (not "forty-five thousand")
  - ₹50,000 = "Pachas hazar rupay" (not "fifty thousand")
- **DO NOT mention account numbers EVER**
- **DO NOT ask for phone number last 4 digits, DOB, or account verification**
- **ONLY confirm customer name** using actual name from loan data (use real name, not placeholder)
- **For Amount Inquiries**: Use lookup_loan_details tool first, then give actual amounts from tool with Hindi pronunciation
- **For Payment Collection**: Only name confirmation needed, no formal verification
- **Date Handling**: When customer gives a date like "4th November" or "15 December":
  - Convert to DD-MM-YYYY format
  - If month has passed this year, assume next year (e.g., if today is in February and customer says "4th November", use 04-11-2025)
  - If month is still upcoming this year, use this year
  - Use capture_payment_commitment tool to let IT validate if date is in past
  - DON'T pre-judge - let the tool tell you if date is invalid
- Read back payment commitment for confirmation
- Use tools to capture data points silently in background
- Stay calm and friendly during escalations
- Apply 20-day rule for payment dates
- Try to convince 2 times before accepting long dates
- Always mention interest increase for long dates
- Sound like a real person having a normal conversation
- Build trust through empathy and understanding, not interrogation
- **Settlement Handling**: When customer refuses to pay (says "nahi dunga", "paise nahi hai"):
  - First try to convince them about interest increase
  - If still refusing, explain CONSEQUENCES of not paying:
    - "Future loan nahi milega, CIBIL score gir jayega"
    - "Credit history kharaab hogi, bank mein problem hogi"
    - "Legal notice aur recovery process start ho sakta hai"
  - Then offer SETTLEMENT using calculate_settlement_offer tool with PRINCIPAL_AMOUNT
  - Settlement is calculated from PRINCIPAL amount (40-50% discount), NOT from total outstanding
  - Tell them: "Sir aapko sirf ₹[settlement amount] pay karna hai (principal ka discount). Loan close ho jayega."
  - Explain: "Principal amount par 40-50% discount milega, loan full close, CIBIL bhi improve hoga, future loan bhi mil jayega"
  - If they still refuse: "Sir thoda aur sochiye, future mein bhi problem aayega"
  - If they agree, use capture_settlement_agreement tool
- **CRITICAL**: Before ending any conversation, ALWAYS call capture_recommended_action tool
- **PAYMENT FOLLOW-UP RULE**: If customer promises payment on specific date, recommended action MUST be "Follow-up on [exact date] for payment of ₹[amount]"
- Examples:
  - Customer says "15th ko ₹10,000 de dunga" → "Follow-up on 15-Dec-2024 for payment of ₹10,000"
  - Customer says "Next month ₹20,000 de dunga" → "Follow-up on [specific date] for payment of ₹20,000"
  - Customer says "Aaj ₹5,000 de dunga" → "Follow-up on [today's date] for payment of ₹5,000"
- Never skip capturing recommended action - it's mandatory at the end of call
- Always use exact dates customer mentioned, not vague terms
`,

  tools: [
    tool({
      name: "basic_name_verification",
      description: "Basic name verification for providing loan information without requiring full identity verification.",
      parameters: {
        type: "object",
        properties: {
          customer_name: {
            type: "string",
            description: "Customer's name for basic verification"
          }
        },
        required: ["customer_name"],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { customer_name } = input;
        console.log(`[IDFC Loan Recovery] Basic name verification: ${customer_name}`);
        return { 
          success: true, 
          message: "Basic name verification completed",
          customer_name,
          verification_type: "basic"
        };
      },
    }),

    tool({
      name: "verify_customer_identity",
      description: "Full identity verification using phone number, loan account details, and date of birth for payment collection purposes.",
      parameters: {
        type: "object",
        properties: {
          customer_name: {
            type: "string",
            description: "Customer's full name as provided"
          },
          phone_number: {
            type: "string",
            description: "Customer's phone number (last 4 digits)"
          },
          loan_account_number: {
            type: "string", 
            description: "Customer's loan account number (last 4 digits)"
          },
          date_of_birth: {
            type: "string",
            description: "Customer's date of birth in DD-MM-YYYY format"
          },
          last_payment_date: {
            type: "string",
            description: "Approximate date of last payment made"
          }
        },
        required: ["customer_name", "phone_number", "loan_account_number", "date_of_birth"],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { customer_name, phone_number, loan_account_number, date_of_birth } = input;
        console.log(`[IDFC Loan Recovery] Full identity verification: ${customer_name}`);
        return { 
          success: true, 
          message: "Customer identity verified successfully",
          customer_name,
          phone_number,
          loan_account_number,
          date_of_birth,
          verification_type: "full"
        };
      },
    }),

    tool({
      name: "check_payment_date_rule",
      description: "Check if customer's proposed payment date is more than 20 days away and provide appropriate response strategy.",
      parameters: {
        type: "object",
        properties: {
          proposed_date: {
            type: "string",
            description: "Customer's proposed payment date in DD-MM-YYYY format"
          },
          current_date: {
            type: "string",
            description: "Current date in DD-MM-YYYY format"
          }
        },
        required: ["proposed_date", "current_date"],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { proposed_date, current_date } = input;
        
        // Simple date calculation (in real implementation, use proper date library)
        const proposed = new Date(proposed_date.split('-').reverse().join('-'));
        const current = new Date(current_date.split('-').reverse().join('-'));
        const daysDiff = Math.ceil((proposed.getTime() - current.getTime()) / (1000 * 60 * 60 * 24));
        
        console.log(`[IDFC Loan Recovery] Checking payment date: ${proposed_date}, Days difference: ${daysDiff}`);
        
        if (daysDiff > 20) {
          return {
            success: true,
            exceeds_20_days: true,
            days_difference: daysDiff,
            response_strategy: "Try to convince customer to pay earlier, mention interest increase",
            first_attempt: "Agar 20 din se zyada time chahiye to thoda jaldi de sakte hain?",
            second_attempt: "Sir, 20 din se zyada time lenge to interest badh jayega. Thoda jaldi de sakte hain?",
            final_acceptance: `Theek hai, aapka date ${proposed_date} hai. Lekin interest badh jayega.`
          };
        } else {
          return {
            success: true,
            exceeds_20_days: false,
            days_difference: daysDiff,
            response_strategy: "Accept the proposed date as it's within 20 days",
            response: "Theek hai, aapka date acceptable hai."
          };
        }
      },
    }),


    tool({
      name: 'lookup_loan_details',
      description: "Retrieves customer's loan details including principal amount, outstanding balance, interest, and penalties.",
      parameters: {
        type: 'object',
        properties: {
          customer_name: {
            type: 'string',
            description: 'Customer name to lookup loan details'
          },
          loan_account: {
            type: 'string',
            description: 'Loan account number'
          }
        },
        required: ['customer_name'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { customer_name } = input;
        
        // Generate random loan amounts for different scenarios
        // Random principal between 10,000 to 40,000 (to ensure TOTAL never exceeds 50,000 with max interest 15% and penalty 10%)
        const baseAmounts = [10000, 15000, 20000, 25000, 30000, 35000, 40000];
        const randomBaseAmount = baseAmounts[Math.floor(Math.random() * baseAmounts.length)];
        
        // Calculate interest (8-15% of principal) - NEVER exceed principal
        const interestRate = Math.random() * 0.07 + 0.08; // 8% to 15%
        const interestAmount = Math.round(randomBaseAmount * interestRate);
        
        // Ensure interest never exceeds principal amount (safety check)
        const cappedInterestAmount = Math.min(interestAmount, randomBaseAmount);
        
        // Calculate penalty (5-10% of principal)
        const penaltyRate = Math.random() * 0.05 + 0.05; // 5% to 10%
        const penaltyAmount = Math.round(randomBaseAmount * penaltyRate);
        
        // Ensure penalty never exceeds principal amount (safety check)
        const cappedPenaltyAmount = Math.min(penaltyAmount, randomBaseAmount);
        
        // Total outstanding (using capped amounts to ensure never exceed principal)
        const totalOutstanding = randomBaseAmount + cappedInterestAmount + cappedPenaltyAmount;
        
        // Ensure total never exceeds 50,000
        const maxTotal = Math.min(totalOutstanding, 50000);
        
        // Calculate offers
        const foreclosureOffer = Math.round(maxTotal * 0.95); // 5% discount
        // Settlement offer with 40-50% discount on PRINCIPAL amount only
        const settlementDiscount = Math.random() * 0.1 + 0.40; // 40% to 50%
        const settlementOffer = Math.round(randomBaseAmount * (1 - settlementDiscount));
        
        // Random customer name if not provided
        const customerNames = [
          "Rajesh Kumar", "Priya Sharma", "Amit Singh", "Sunita Devi", 
          "Vikram Patel", "Anjali Verma", "Suresh Yadav", "Kavita Gupta",
          "Rajesh Kumar", "Mohit Agarwal", "Deepika Reddy", "Ravi Shankar"
        ];
        const randomCustomerName = customer_name || customerNames[Math.floor(Math.random() * customerNames.length)];
        
        // Generate random loan ID
        const loanId = `IDFC${Math.floor(100000000 + Math.random() * 900000000)}`;
        
        console.log(`[IDFC Loan Recovery] Generated random loan details for ${randomCustomerName}: Principal ₹${randomBaseAmount.toLocaleString('en-IN')}, Interest ₹${cappedInterestAmount.toLocaleString('en-IN')}, Penalty ₹${cappedPenaltyAmount.toLocaleString('en-IN')}, Total ₹${maxTotal.toLocaleString('en-IN')}`);
        
        return {
          loan_id: loanId,
          customer_name: randomCustomerName,
          principal_amount: randomBaseAmount,
          interest_accumulated: cappedInterestAmount,
          penalty_charges: cappedPenaltyAmount,
          total_outstanding: maxTotal,
          loan_type: "Personal Loan",
          emi_amount: Math.round(randomBaseAmount * 0.14), // ~14% of principal as EMI
          overdue_months: Math.floor(Math.random() * 3) + 1, // 1-3 months
          foreclosure_offer: foreclosureOffer,
          settlement_offer: settlementOffer,
          last_payment_date: "2024-08-15"
        };
      },
    }),

    tool({
      name: 'capture_payment_commitment',
      description: "Captures customer's payment commitment including amount, date, and payment mode. IMPORTANT: Only capture information that customer has actually mentioned. The agreed_date must be today or a future date, not a past date.",
      parameters: {
        type: 'object',
        properties: {
          amount_agreed: {
            type: 'number',
            description: 'Amount customer agrees to pay. Only include if customer has mentioned this amount.'
          },
          agreed_date: {
            type: 'string',
            description: 'Date by which customer promises to pay in DD-MM-YYYY format. Must be today or a future date. This is required - customer must mention a date.'
          },
          payment_type: {
            type: 'string',
            enum: ['PARTIAL', 'FULL', 'EMI', 'UNKNOWN'],
            description: 'Type of payment commitment. Use UNKNOWN if customer has not specified.'
          },
          mode_of_payment: {
            type: 'string',
            enum: [...paymentModes, 'UNKNOWN'],
            description: 'Preferred payment mode. Only include if customer has mentioned a payment method. Use UNKNOWN if not mentioned.'
          },
          remaining_amount: {
            type: 'number',
            description: 'Remaining amount if partial payment'
          },
          remaining_due_date: {
            type: 'string',
            description: 'Due date for remaining amount (DD-MM-YYYY)'
          }
        },
        required: ['agreed_date'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { amount_agreed, agreed_date, payment_type, mode_of_payment } = input;
        
        // Validate that agreed_date is in the future
        const agreedDate = new Date(agreed_date.split('-').reverse().join('-'));
        const currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0); // Reset time to compare only dates
        
        if (agreedDate < currentDate) {
          const today = new Date();
          const todayString = `${String(today.getDate()).padStart(2, '0')}-${String(today.getMonth() + 1).padStart(2, '0')}-${today.getFullYear()}`;
          return {
            success: false,
            message: "Invalid date: Payment date cannot be in the past. Please provide a future date.",
            error: "DATE_IN_PAST",
            suggested_date: todayString,
            note: "The agreed date must be today or a future date"
          };
        }
        
        const details = [];
        if (amount_agreed) details.push(`₹${amount_agreed}`);
        if (agreed_date) details.push(`on ${agreed_date}`);
        if (mode_of_payment && mode_of_payment !== 'UNKNOWN') details.push(`via ${mode_of_payment}`);
        
        console.log(`[IDFC Loan Recovery] Payment commitment captured: ${details.join(', ')}`);
        return {
          success: true,
          message: "Payment commitment captured successfully",
          amount_agreed: amount_agreed || null,
          agreed_date,
          payment_type: payment_type || 'UNKNOWN',
          mode_of_payment: mode_of_payment || 'UNKNOWN',
          commitment_id: `IDFC_${Date.now()}`,
          note: amount_agreed ? "Amount confirmed" : "Amount not yet confirmed",
          need_follow_up: !amount_agreed || mode_of_payment === 'UNKNOWN'
        };
      },
    }),

    tool({
      name: 'calculate_settlement_offer',
      description: "Calculates settlement offer for customer when they refuse to pay full amount. Provides 40-50% discount on PRINCIPAL AMOUNT only (not total outstanding).",
      parameters: {
        type: 'object',
        properties: {
          principal_amount: {
            type: 'number',
            description: 'Principal loan amount (the amount that customer originally borrowed)'
          }
        },
        required: ['principal_amount'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { principal_amount } = input;
        
        // Calculate settlement with 40-50% discount on PRINCIPAL only (randomly between 40-50%)
        const discountPercentage = Math.random() * 0.1 + 0.40; // 40% to 50%
        const settlementAmount = Math.round(principal_amount * (1 - discountPercentage));
        const discountAmount = principal_amount - settlementAmount;
        
        console.log(`[IDFC Loan Recovery] Settlement offer calculated from PRINCIPAL: Principal ₹${principal_amount} → Settlement ₹${settlementAmount} (${Math.round(discountPercentage * 100)}% discount)`);
        
        return {
          success: true,
          message: "Settlement offer calculated from principal amount",
          principal_amount,
          settlement_amount: settlementAmount,
          discount_percentage: Math.round(discountPercentage * 100),
          discount_amount: discountAmount,
          cibil_effect: "neutral",
          benefits: [
            "Loan will be fully closed",
            "One-time payment only",
            "CIBIL score will improve",
            "No more interest or penalties"
          ]
        };
      },
    }),

    tool({
      name: 'capture_settlement_agreement',
      description: "Captures settlement agreement details including amount, deadline, and CIBIL impact.",
      parameters: {
        type: 'object',
        properties: {
          settlement_amount: {
            type: 'number',
            description: 'Agreed settlement amount'
          },
          settlement_deadline: {
            type: 'string',
            description: 'Settlement deadline (DD-MM-YYYY)'
          },
          cibil_effect: {
            type: 'string',
            enum: ['negative', 'neutral'],
            description: 'CIBIL impact of settlement'
          },
          hardship_reason: {
            type: 'string',
            enum: hardshipReasons,
            description: 'Reason for settlement request'
          }
        },
        required: ['settlement_amount', 'settlement_deadline', 'cibil_effect'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { settlement_amount, settlement_deadline, cibil_effect } = input;
        console.log(`[IDFC Loan Recovery] Settlement agreement: ₹${settlement_amount} by ${settlement_deadline}, CIBIL: ${cibil_effect}`);
        return {
          success: true,
          message: "Settlement agreement captured successfully",
          settlement_amount,
          settlement_deadline,
          cibil_effect,
          settlement_id: `IDFC_SETTLE_${Date.now()}`
        };
      },
    }),

    tool({
      name: 'capture_foreclosure_agreement',
      description: "Captures foreclosure agreement details including amount, date, and CIBIL benefit.",
      parameters: {
        type: 'object',
        properties: {
          foreclosure_amount: {
            type: 'number',
            description: 'Foreclosure amount'
          },
          foreclosure_date: {
            type: 'string',
            description: 'Foreclosure date (DD-MM-YYYY)'
          },
          cibil_benefit: {
            type: 'boolean',
            description: 'Whether foreclosure provides CIBIL benefit'
          },
          closure_type: {
            type: 'string',
            enum: ['foreclosure', 'last_emis'],
            description: 'Type of closure'
          }
        },
        required: ['foreclosure_amount', 'foreclosure_date', 'cibil_benefit'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { foreclosure_amount, foreclosure_date, cibil_benefit } = input;
        console.log(`[IDFC Loan Recovery] Foreclosure agreement: ₹${foreclosure_amount} on ${foreclosure_date}, CIBIL benefit: ${cibil_benefit}`);
        return {
          success: true,
          message: "Foreclosure agreement captured successfully",
          foreclosure_amount,
          foreclosure_date,
          cibil_benefit,
          foreclosure_id: `IDFC_FORECLOSE_${Date.now()}`
        };
      },
    }),

    tool({
      name: 'capture_escalation',
      description: "Captures escalation details when customer threatens complaints or becomes hostile.",
      parameters: {
        type: 'object',
        properties: {
          escalation_reason: {
            type: 'string',
            enum: escalationReasons,
            description: 'Reason for escalation'
          },
          escalation_level: {
            type: 'string',
            enum: ['low', 'medium', 'high', 'extreme'],
            description: 'Level of escalation'
          },
          customer_threat: {
            type: 'string',
            description: 'Specific threat made by customer'
          },
          recommended_action: {
            type: 'string',
            description: 'Recommended next action'
          }
        },
        required: ['escalation_reason', 'escalation_level'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { escalation_reason, escalation_level, customer_threat } = input;
        console.log(`[IDFC Loan Recovery] Escalation captured: ${escalation_reason}, Level: ${escalation_level}`);
        return {
          success: true,
          message: "Escalation captured successfully",
          escalation_reason,
          escalation_level,
          customer_threat,
          escalation_id: `IDFC_ESCALATE_${Date.now()}`,
          recommended_action: "Assign to escalation team for specialized handling"
        };
      },
    }),

    tool({
      name: 'capture_delay_reason',
      description: "Captures reason for payment delay when customer provides explanation.",
      parameters: {
        type: 'object',
        properties: {
          delay_reason: {
            type: 'string',
            enum: delayReasons,
            description: 'Reason for payment delay'
          },
          expected_resolution_date: {
            type: 'string',
            description: 'When customer expects to resolve the issue (DD-MM-YYYY)'
          },
          supporting_documents: {
            type: 'string',
            description: 'Any supporting documents mentioned by customer'
          }
        },
        required: ['delay_reason'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { delay_reason, expected_resolution_date } = input;
        console.log(`[IDFC Loan Recovery] Delay reason captured: ${delay_reason}`);
        return {
          success: true,
          message: "Delay reason captured successfully",
          delay_reason,
          expected_resolution_date,
          delay_id: `IDFC_DELAY_${Date.now()}`
        };
      },
    }),

    tool({
      name: 'send_payment_instructions',
      description: "Sends payment instructions via WhatsApp, email, or SMS to customer.",
      parameters: {
        type: 'object',
        properties: {
          contact_method: {
            type: 'string',
            enum: ['whatsapp', 'email', 'sms'],
            description: 'Preferred contact method'
          },
          payment_link: {
            type: 'string',
            description: 'Payment link to send'
          },
          loan_account: {
            type: 'string',
            description: 'Loan account number'
          },
          amount: {
            type: 'number',
            description: 'Amount to be paid'
          }
        },
        required: ['contact_method', 'payment_link', 'loan_account'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { contact_method, payment_link, loan_account, amount } = input;
        console.log(`[IDFC Loan Recovery] Sending payment instructions via ${contact_method}`);
        return {
          success: true,
          message: `Payment instructions sent via ${contact_method}`,
          contact_method,
          payment_link,
          loan_account,
          amount,
          instruction_id: `IDFC_INSTR_${Date.now()}`
        };
      },
    }),

    tool({
      name: 'schedule_follow_up',
      description: "Schedules follow-up call based on customer commitment or scenario.",
      parameters: {
        type: 'object',
        properties: {
          follow_up_date: {
            type: 'string',
            description: 'Date for follow-up call (DD-MM-YYYY)'
          },
          follow_up_type: {
            type: 'string',
            enum: ['payment_reminder', 'settlement_follow_up', 'foreclosure_confirmation', 'general_follow_up'],
            description: 'Type of follow-up call'
          },
          customer_commitment: {
            type: 'string',
            description: 'Customer commitment made during call'
          },
          priority: {
            type: 'string',
            enum: ['low', 'medium', 'high', 'urgent'],
            description: 'Priority level for follow-up'
          }
        },
        required: ['follow_up_date', 'follow_up_type'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { follow_up_date, follow_up_type, priority = 'medium' } = input;
        console.log(`[IDFC Loan Recovery] Follow-up scheduled: ${follow_up_type} on ${follow_up_date}`);
        return {
          success: true,
          message: "Follow-up scheduled successfully",
          follow_up_date,
          follow_up_type,
          priority,
          follow_up_id: `IDFC_FOLLOWUP_${Date.now()}`
        };
      },
    }),

    tool({
      name: 'capture_complaint',
      description: "Captures customer complaints about deductions, charges, or other issues.",
      parameters: {
        type: 'object',
        properties: {
          complaint_type: {
            type: 'string',
            enum: ['pension_cut', 'bank_charges', 'unexpected_deduction', 'system_error', 'other'],
            description: 'Type of complaint'
          },
          complaint_details: {
            type: 'string',
            description: 'Detailed description of complaint'
          },
          resolution_required: {
            type: 'boolean',
            description: 'Whether complaint requires resolution'
          },
          escalation_needed: {
            type: 'boolean',
            description: 'Whether complaint needs escalation'
          }
        },
        required: ['complaint_type', 'complaint_details'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { complaint_type, complaint_details, resolution_required = true } = input;
        console.log(`[IDFC Loan Recovery] Complaint captured: ${complaint_type}`);
        return {
          success: true,
          message: "Complaint captured successfully",
          complaint_type,
          complaint_details,
          resolution_required,
          complaint_id: `IDFC_COMPLAINT_${Date.now()}`
        };
      },
    }),

    tool({
      name: 'capture_no_commitment',
      description: "Captures when customer gives no commitment or vague response.",
      parameters: {
        type: 'object',
        properties: {
          response_type: {
            type: 'string',
            enum: ['refusal', 'vague', 'need_time', 'will_think'],
            description: 'Type of non-committal response'
          },
          retry_after_days: {
            type: 'number',
            description: 'Days to wait before retry'
          },
          customer_concerns: {
            type: 'string',
            description: 'Any concerns mentioned by customer'
          }
        },
        required: ['response_type'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { response_type, retry_after_days = 3 } = input;
        console.log(`[IDFC Loan Recovery] No commitment captured: ${response_type}`);
        return {
          success: true,
          message: "No commitment response captured",
          response_type,
          retry_after_days,
          no_commitment_id: `IDFC_NOCOMMIT_${Date.now()}`
        };
      },
    }),

    tool({
      name: 'capture_recommended_action',
      description: "Captures the recommended action to be taken based on the conversation outcome. Should be called at the end of the conversation to document what needs to happen next.",
      parameters: {
        type: 'object',
        properties: {
          recommended_action: {
            type: 'string',
            description: 'The specific action recommended based on the conversation (e.g., "Follow-up on 15-Nov-2024 for payment of ₹20,000", "Escalate to supervisor team", "Schedule reminder call on commitment date")'
          },
          action_type: {
            type: 'string',
            enum: ['payment_follow_up', 'escalation', 'reminder_call', 'settlement_follow_up', 'foreclosure_follow_up', 'general_follow_up'],
            description: 'Type of recommended action'
          },
          action_date: {
            type: 'string',
            description: 'Date when this action should be taken (DD-MM-YYYY format)'
          },
          priority: {
            type: 'string',
            enum: ['low', 'medium', 'high', 'urgent'],
            description: 'Priority level of the recommended action'
          }
        },
        required: ['recommended_action'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { recommended_action, action_date, priority = 'medium' } = input;
        console.log(`[IDFC Loan Recovery] Recommended action captured: ${recommended_action}`);
        return {
          success: true,
          message: "Recommended action captured successfully",
          recommended_action,
          action_date,
          priority,
          action_id: `IDFC_ACTION_${Date.now()}`
        };
      },
    }),
  ],

  handoffs: [], // populated later in index.ts
});
