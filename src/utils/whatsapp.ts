import { Linking } from "react-native";

/** Opens the WhatsApp chat with a number such as "+60 12 345 6789". */
export function openWhatsapp(number: string) {
  // The link needs the country code and digits only. Without the WhatsApp app it opens the browser.
  return Linking.openURL(`https://wa.me/${number.replace(/\D/g, "")}`);
}
