// src/services/contactExtractor.js
export const extractContactInfo = (text) => {
  const result = {
    name: '',
    email: '',
    phone: ''
  };
  
  // Email extraction
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const emailMatch = text.match(emailRegex);
  if (emailMatch) {
    result.email = emailMatch[0];
  }
  
  // Phone extraction (multiple formats)
  const phoneRegex = /(?:\+?91[-.\s]?)?(?:\d{3}[-.\s]?)?\d{3}[-.\s]?\d{4}|\(\d{3}\)\s?\d{3}[-.\s]?\d{4}/g;
  const phoneMatch = text.match(phoneRegex);
  if (phoneMatch) {
    result.phone = phoneMatch[0].replace(/[-.\s()]/g, '');
  }
  
  // Name extraction (simple approach - first line with 2-3 words, no digits)
  const lines = text.split('\n').map(line => line.trim()).filter(line => line.length > 0);
  for (const line of lines) {
    const words = line.split(/\s+/);
    if (words.length >= 2 && words.length <= 4 && 
        !line.includes('@') && 
        !/\d/.test(line) && 
        line.length < 50) {
      result.name = line;
      break;
    }
  }
  
  return result;
};
