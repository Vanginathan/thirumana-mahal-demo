
"constants.ts"
export const HALL = {
  name: "Sri Velavan Thirumana Mahal",
  tagline: "Where Dreams Become Timeless Memories",
  phone: "+91 98XXX XXXXX",
  whatsapp: "919812345678",
  email: "srivelevanmahal@gmail.com",
  address: "Near Bus Stand, Chinnasalem, Kallakurichi District, Tamil Nadu - 606201",
  capacity: 500,
  established: 2008,
  eventsHosted: 200,
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.5!2d78.87!3d11.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDQzJzEyLjAiTiA3OMKwNTInMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890",
  packages: [
    {
      name: "Silver",
      price: 25000,
      capacity: 200,
      ac: false,
      catering: "Not included",
      decoration: "Basic",
      features: ["200 guest capacity", "Basic decoration", "Non-AC hall", "Parking facility", "Bridal room"],
    },
    {
      name: "Gold",
      price: 40000,
      capacity: 350,
      ac: true,
      catering: "Veg only",
      decoration: "Standard",
      popular: true,
      features: ["350 guest capacity", "Standard decoration", "Full AC", "Veg catering included", "Parking facility", "Bridal room", "Generator backup"],
    },
    {
      name: "Platinum",
      price: 60000,
      capacity: 500,
      ac: true,
      catering: "Veg + Non-Veg",
      decoration: "Premium",
      features: ["500 guest capacity", "Premium decoration", "Full AC", "Veg + Non-Veg catering", "Parking facility", "VIP bridal suite", "Generator backup", "Photography lounge"],
    },
  ],
  services: [
    { name: "Hall Rental", description: "Spacious AC and Non-AC hall options for up to 500 guests with elegant interiors.", icon: "Building2" },
    { name: "In-house Catering", description: "Delicious vegetarian and non-vegetarian menus crafted by experienced chefs.", icon: "UtensilsCrossed" },
    { name: "Stage Decoration", description: "Beautiful mandapam and stage setups from basic to premium luxury packages.", icon: "Flower2" },
    { name: "Parking Facility", description: "Spacious parking area accommodating 100+ vehicles with security.", icon: "Car" },
    { name: "Generator Backup", description: "24/7 power backup ensuring your event runs smoothly without interruptions.", icon: "Zap" },
    { name: "Bridal Room", description: "Private, well-furnished bridal rooms for the bride and groom's comfort.", icon: "Heart" },
  ],
  testimonials: [
    { text: "Beautiful hall, very clean and spacious. Our wedding was perfect!", author: "Priya & Karthik", date: "March 2024", rating: 5 },
    { text: "Staff were very helpful. Decoration was excellent. Highly recommend!", author: "Anitha & Ramesh", date: "November 2023", rating: 5 },
    { text: "Best thirumana mahal in Chinnasalem. Parking space is huge!", author: "Deepa & Suresh", date: "January 2024", rating: 5 },
  ],
};

export function generateWhatsAppLink(message?: string) {
  const defaultMsg = `Hello Sri Velavan Thirumana Mahal, I would like to enquire about booking your hall.`;
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${HALL.whatsapp}?text=${text}`;
}
