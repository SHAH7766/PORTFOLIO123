// A made-up salon. WhatsApp links go to the designer, Shah Hussain.
const hello = "Hi Shah, I was looking at the Navelle Salon demo and I would like a website like this.";

export const siteConfig = {
  name: "Navelle Salon",
  tagline: "Makeup | Hair | Skin",
  subTagline: "Luxury Salon in Lahore",
  address: "Your street address, Lahore",
  phone: "0300 0000000",
  whatsappNumber: "923354383511",
  whatsappUrl: `https://wa.me/923354383511?text=${encodeURIComponent(hello)}`,
  email: "hello@navelle.example",
  hours: {
    days: "Monday – Sunday",
    time: "11:00 AM – 8:00 PM",
  },
  announcement: "✨ Bridal & Walima bookings are open. Message us on WhatsApp for custom packages. 💍",
  privacyNote: "Ladies Only, Complete Privacy Guaranteed",
};
