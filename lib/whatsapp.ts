export function getWhatsAppLink(phoneNumber: string, message: string) {
  const encodedMessage = encodeURIComponent(message);
  // Remove any non-digit characters from phone number
  const cleanPhone = phoneNumber.replace(/\D/g, '');
  // Ensure it starts with country code (254 for Kenya)
  const formattedPhone = cleanPhone.startsWith('0') 
    ? `254${cleanPhone.substring(1)}` 
    : cleanPhone.startsWith('254') 
      ? cleanPhone 
      : `254${cleanPhone}`;

  return `https://wa.me/${formattedPhone}?text=${encodedMessage}`;
}

export const BIG_DADDY_WHATSAPP = "254792045455";
