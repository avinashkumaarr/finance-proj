// Regex patterns for common Indian Bank & UPI SMS formats
const AMOUNT_REGEX = /(?:Rs\.?|INR)\s*([\d,]+(?:\.\d{1,2})?)/i;
const MERCHANT_REGEX = /(?:to|at|info)\s+([A-Za-z0-9\s]+?)(?:\s+on|\s+via|\s+ref|\s+val|\s+avail|\.|$)/i;

export interface ParsedSMS {
  amount: number;
  merchant: string;
  category: string;
  timestamp: string;
  isValid: boolean;
}

export function parseTransactionSMS(body: string): ParsedSMS {
  // Check if it's a debit/spent SMS
  const isDebit = /(?:debited|spent|paid|sent|deducted)/i.test(body);
  
  if (!isDebit) {
    return { amount: 0, merchant: '', category: 'Other', timestamp: new Date().toISOString(), isValid: false };
  }

  // Extract Amount
  const amountMatch = body.match(AMOUNT_REGEX);
  const amountStr = amountMatch ? amountMatch[1].replace(/,/g, '') : '0';
  const amount = parseFloat(amountStr);

  // Extract Merchant
  const merchantMatch = body.match(MERCHANT_REGEX);
  let merchant = merchantMatch ? merchantMatch[1].trim() : 'Unknown Merchant';
  
  // Clean up merchant name
  merchant = merchant.replace(/(?:VPA|UPI|Ref).*/i, '').trim();

  // Basic Category Guessing based on Merchant keywords
  let category = 'Other';
  const lowerMerchant = merchant.toLowerCase();
  
  if (/(swiggy|zomato|food|restaurant|cafe|eat|burger|pizza)/.test(lowerMerchant) || /food/.test(body.toLowerCase())) {
    category = 'Food';
  } else if (/(uber|ola|rapido|petrol|fuel|shell|hpcl|bpcl)/.test(lowerMerchant)) {
    category = 'Transport';
  } else if (/(amazon|flipkart|myntra|zara|h&m|mart|store|reliance)/.test(lowerMerchant)) {
    category = 'Shopping';
  } else if (/(netflix|spotify|prime|hotstar|pvr|bookmyshow)/.test(lowerMerchant)) {
    category = 'Entertainment';
  } else if (/(airtel|jio|vi|recharge|bill|electricity|bescom)/.test(lowerMerchant)) {
    category = 'Bills';
  } else if (/(hospital|clinic|pharmacy|apollo|medplus)/.test(lowerMerchant)) {
    category = 'Health';
  }

  return {
    amount,
    merchant: merchant || 'Unknown Merchant',
    category,
    timestamp: new Date().toISOString(),
    isValid: amount > 0,
  };
}
