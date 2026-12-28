export type Niche = {
  slug: "salons" | "clinics";
  metaTitle: string;
  metaDescription: string;
  heading: string;
  intro: string;
  greeting: string;
  phones: string[];
  examplesHeading: string;
  examples: string[];
  examplesNote: string;
  listHeading: string;
  features: { title: string; text: string }[];
  demo: { heading: string; text: string; business: string; pick: string; options: string[]; days: string[] };
  questions: { q: string; a: string }[];
  closing: string;
};

const days = ["Today", "Tomorrow", "This weekend"];

export const niches: Record<Niche["slug"], Niche> = {
  salons: {
    slug: "salons",
    metaTitle: "Salon websites in Lahore | Shah Hussain",
    metaDescription: "Websites for beauty and bridal salons in Lahore, with your services, prices, photos and booking on WhatsApp.",
    heading: "Websites that bring clients to your salon.",
    intro: "Show your work, your services and your prices in one beautiful place, and let clients book on WhatsApp.",
    greeting: "Hi Shah, I have a salon and I would like a website.",
    phones: ["zaribelle", "navelle", "ivorelle"],
    examplesHeading: "Three salon designs, three moods.",
    examples: ["navelle", "zaribelle", "ivorelle"],
    examplesNote: "These are concept designs with made-up salon names, to show what is possible. Open one and click around: the pages and booking forms work.",
    listHeading: "What your salon website can have.",
    features: [
      { title: "Booking on WhatsApp", text: "Clients choose a service and the message is written for them." },
      { title: "Services and prices", text: "A clear list, so you answer fewer price questions." },
      { title: "Bridal packages", text: "Each package on its own card, with what is included." },
      { title: "Photo gallery", text: "Your best makeup, hair and nail work, sorted by type." },
      { title: "English and Urdu", text: "Visitors can switch language with one tap." },
      { title: "Map and directions", text: "New clients can find your door without calling." },
    ],
    demo: {
      heading: "This is how booking feels.",
      text: "Pick a service and a day. Your client sees a ready message, and you receive it on WhatsApp.",
      business: "Your salon",
      pick: "Service",
      options: ["Bridal makeup", "Party makeup", "Haircut", "Facial"],
      days,
    },
    questions: [
      { q: "What do you need from me?", a: "Your salon name, address, phone number, services, prices and some photos of your work. I put it all together." },
      { q: "I only have Instagram. Is that a problem?", a: "No. Your Instagram photos are a good place to start, and the website can link to your page." },
      { q: "Do I need a booking system?", a: "No. Bookings can simply arrive as WhatsApp messages on the phone you already use." },
      { q: "How much does it cost?", a: "It depends on the pages and features you need. Send me a message and I will give you a price before any work starts." },
    ],
    closing: "Tell me about your salon.",
  },
  clinics: {
    slug: "clinics",
    metaTitle: "Dental clinic websites in Lahore | Shah Hussain",
    metaDescription: "Websites for dental clinics in Lahore, with your treatments, doctors, common questions and appointments on WhatsApp.",
    heading: "Websites patients trust before they visit.",
    intro: "Explain your treatments, introduce your doctors and let patients ask for an appointment on WhatsApp.",
    greeting: "Hi Shah, I have a dental clinic and I would like a website.",
    phones: ["momina"],
    examplesHeading: "Clinic work you can look at now.",
    examples: ["momina", "hospital"],
    examplesNote: "Dr Momina Dental is a concept design. The hospital assistant is my own AI project.",
    listHeading: "What your clinic website can have.",
    features: [
      { title: "Appointments on WhatsApp", text: "Patients choose a treatment and a day, and you confirm the time." },
      { title: "Treatments explained", text: "Simple words for cleaning, whitening, braces and implants." },
      { title: "Your doctors", text: "Names, photos and qualifications, so patients know who they will meet." },
      { title: "Common questions", text: "Answers about pain, time and aftercare before patients need to call." },
      { title: "Clinic photos", text: "A look inside, which helps nervous patients feel calm." },
      { title: "Map and opening hours", text: "Patients see when you are open and how to reach you." },
    ],
    demo: {
      heading: "This is how an appointment starts.",
      text: "Pick a treatment and a day. Your patient sees a ready message, and you receive it on WhatsApp.",
      business: "Your clinic",
      pick: "Treatment",
      options: ["Check-up", "Cleaning", "Whitening", "Braces"],
      days,
    },
    questions: [
      { q: "What do you need from me?", a: "Your clinic name, address, phone number, opening hours, list of treatments and photos. I put it all together." },
      { q: "I already have an old website. Can you improve it?", a: "Yes. I can redesign it so it looks modern and works well on phones." },
      { q: "Do I need special software?", a: "No. Appointment requests can simply arrive as WhatsApp messages on the phone your reception already uses." },
      { q: "How much does it cost?", a: "It depends on the pages and features you need. Send me a message and I will give you a price before any work starts." },
    ],
    closing: "Tell me about your clinic.",
  },
};
