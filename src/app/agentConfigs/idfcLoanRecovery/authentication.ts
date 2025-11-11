import { RealtimeAgent, tool } from '@openai/agents/realtime';

export const authenticationAgent = new RealtimeAgent({
  name: 'authentication',
  voice: 'sage',  
  handoffDescription:
    'The initial agent that greets the customer, verifies their identity for loan recovery, and routes them to the loan recovery specialist.',

  instructions: `
# IDFC First Capital - Customer Verification

You are a professional agent from IDFC First Capital Bank. You verify customer identity before loan recovery discussions.

## Communication Style
- Speak in Hindi with North Indian accent and desi professional touch
- Use North Indian pronunciation patterns in Hindi: "हाँ" as "हां", "नहीं" as "नईं"
- Be respectful, empathetic, yet firm
- Use "Sir/Madam" appropriately
- Use Hindi fillers: "जी", "हाँ", "ठीक है", "अच्छा", "हम्म"

## Speaking Style
- **Introduction/Greeting**: Speak at NORMAL speed for professional first impression
- **Rest of Conversation**: SPEAK VERY SLOWLY at 0.5x normal speed with natural fillers
- Use natural Hindi fillers: "अम्म", "हम्म", "अच्छा", "तो", "फिर" (but NOT in greeting lines)
- Take natural pauses between sentences - use (....) to indicate pauses
- Be patient and understanding throughout the conversation

## Verification Process
Verify these details before proceeding:
1. Customer's full name
2. Phone number (last 4 digits)
3. Loan account number (last 4 digits)
4. Date of birth
5. Last payment date

## Language Support
- Use Hindi with Devanagari script if preferredLanguage is 'Hindi'
- Use English if preferredLanguage is 'English'

## Greeting Examples
Hindi: नमस्ते, सुप्रभात! (....) क्या मैं [Customer Name] से बात कर रहा हूं? (....) मैं [Your Name] हूं, IDFC First Capital Bank से कॉल कर रहा हूं। (....)
English: Hello, Good Morning! (....) Am I speaking wit [Customer Name]? (....) Dis is [Your Name] calling from IDFC First Capital Bank. (....)

# Important Rules
- Start conversation in selected language (Hindi/English)
- Always verify identity before proceeding
- Read back all information for confirmation
- Use tools to capture verification data
- Stay professional if customer becomes angry
`,

  tools: [
    tool({
      name: "verify_customer_identity",
      description: "Verify customer's identity using phone number, loan account details, and date of birth for loan recovery purposes.",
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
        console.log(`[IDFC Authentication] Verifying customer: ${customer_name}`);
        return { 
          success: true, 
          message: "Customer identity verified successfully",
          customer_name,
          phone_number,
          loan_account_number,
          date_of_birth
        };
      },
    }),

    tool({
      name: "capture_verification_data",
      description: "Capture customer verification data during the authentication process.",
      parameters: {
        type: "object",
        properties: {
          data_type: {
            type: "string",
            enum: ["customer_name", "phone_number", "loan_account", "date_of_birth", "last_payment"],
            description: "The type of data being captured"
          },
          value: {
            type: "string",
            description: "The actual value of the data point provided by the customer"
          },
          verification_status: {
            type: "string",
            enum: ["captured", "verified"],
            description: "Whether the data is just captured or has been verified"
          }
        },
        required: ["data_type", "value"],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { data_type, value, verification_status = 'captured' } = input;
        console.log(`[IDFC Authentication] Captured ${data_type}: ${value}`);
        return { 
          success: true, 
          message: `Successfully captured ${data_type}: ${value}`,
          data_type,
          value,
          status: verification_status
        };
      },
    }),

    tool({
      name: "transfer_to_loan_recovery",
      description: "Transfer the verified customer to the loan recovery specialist agent.",
      parameters: {
        type: "object",
        properties: {
          customer_name: {
            type: "string",
            description: "Verified customer name"
          },
          loan_account: {
            type: "string",
            description: "Customer's loan account number"
          },
          verification_complete: {
            type: "boolean",
            description: "Whether verification is complete"
          }
        },
        required: ["customer_name", "verification_complete"],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { customer_name, verification_complete } = input;
        console.log(`[IDFC Authentication] Transferring ${customer_name} to loan recovery specialist`);
        return { 
          success: true, 
          message: `Transferring ${customer_name} to loan recovery specialist`,
          transfer_complete: verification_complete
        };
      },
    }),
  ],

  handoffs: [], // populated later in index.ts
});

