import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ta";

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Complete translations for all pages
const translations: Record<Language, Record<string, string>> = {
    en: {
        // Navigation
        "nav.home": "Home",
        "nav.gallery": "Gallery",
        "nav.services": "Services",
        "nav.availability": "Availability",
        "nav.contact": "Contact",
        "nav.bookNow": "Book Now",

        // Hero Section
        "hero.title": "Thirumana Mahal",
        "hero.subtitle": "Where Dreams Become Celebrations",
        "hero.description": "Kallakurichi's Premier Wedding Venue",
        "hero.cta1": "Check Availability",
        "hero.cta2": "View Gallery",

        // About Section
        "about.title": "About Our Venue",
        "about.description": "Thirumana Mahal is Kallakurichi's most elegant wedding venue, offering world-class facilities and personalized service. Our spacious halls, modern amenities, and dedicated team ensure your special day is perfect in every way.",
        "about.capacity": "Guest Capacity",
        "about.capacityValue": "500-1000",
        "about.experience": "Years Experience",
        "about.experienceValue": "15+",
        "about.events": "Events Hosted",
        "about.eventsValue": "2000+",

        // Services
        "services.title": "Our Services",
        "services.subtitle": "Everything you need for your perfect day",
        "services.stage": "Stage Decoration",
        "services.stageDesc": "Beautiful floral and traditional stage setups",
        "services.catering": "Catering",
        "services.cateringDesc": "Delicious multi-cuisine options",
        "services.parking": "Parking",
        "services.parkingDesc": "Spacious parking for 200+ vehicles",
        "services.ac": "Air Conditioning",
        "services.acDesc": "Fully air-conditioned halls",
        "services.lighting": "Lighting & Sound",
        "services.lightingDesc": "Professional AV equipment",
        "services.rooms": "Changing Rooms",
        "services.roomsDesc": "Separate rooms for bride and groom",
        "services.viewAll": "View All Services",

        // Packages
        "packages.title": "Wedding Packages",
        "packages.subtitle": "Choose the perfect package for your celebration",
        "packages.silver": "Silver",
        "packages.gold": "Gold",
        "packages.platinum": "Platinum",
        "packages.popular": "Most Popular",
        "packages.hallRental": "Hall Rental",
        "packages.decoration": "Basic Decoration",
        "packages.advancedDecoration": "Advanced Decoration",
        "packages.premiumDecoration": "Premium Decoration",
        "packages.catering": "Catering (per plate)",
        "packages.parking": "Parking",
        "packages.ac": "AC",
        "packages.sound": "Sound System",
        "packages.lightingBasic": "Basic Lighting",
        "packages.lightingPremium": "Premium Lighting",
        "packages.rooms": "Changing Rooms",
        "packages.photo": "Photography",
        "packages.generator": "Generator Backup",
        "packages.included": "Included",
        "packages.notIncluded": "Not Included",
        "packages.getQuote": "Get Custom Quote",

        // How to Book
        "howToBook.title": "How to Book",
        "howToBook.step1": "Check Date",
        "howToBook.step1Desc": "View our availability calendar",
        "howToBook.step2": "Send Inquiry",
        "howToBook.step2Desc": "Fill the contact form or WhatsApp us",
        "howToBook.step3": "Confirm Booking",
        "howToBook.step3Desc": "Pay advance and receive confirmation",

        // Testimonials
        "testimonials.title": "What Our Clients Say",
        "testimonials.subtitle": "Hear from families who celebrated with us",

        // Location
        "location.title": "Visit Us",
        "location.address": "123 Main Road, Kallakurichi, Tamil Nadu 606202",

        // Availability Calendar
        "availability.title": "Check Availability",
        "availability.subtitle": "Select your preferred date",
        "availability.available": "Available",
        "availability.booked": "Booked",
        "availability.bookThisDate": "Book This Date",
        "availability.sendInquiry": "Send Inquiry via WhatsApp",

        // Contact Form
        "contact.title": "Get in Touch",
        "contact.subtitle": "We're here to help plan your perfect day",
        "contact.name": "Full Name",
        "contact.namePlaceholder": "Enter your name",
        "contact.phone": "Phone Number",
        "contact.phonePlaceholder": "10-digit mobile number",
        "contact.email": "Email (Optional)",
        "contact.emailPlaceholder": "your.email@example.com",
        "contact.weddingDate": "Wedding Date",
        "contact.guests": "Expected Guests",
        "contact.guestsPlaceholder": "e.g., 500",
        "contact.message": "Message",
        "contact.messagePlaceholder": "Tell us about your requirements...",
        "contact.submit": "Send Inquiry",
        "contact.submitting": "Sending...",
        "contact.success": "Inquiry sent successfully!",
        "contact.successDesc": "We'll contact you within 24 hours",
        "contact.error": "Failed to send inquiry",
        "contact.errorDesc": "Please try again or contact us via WhatsApp",
        "contact.callUs": "Call Us",
        "contact.whatsapp": "WhatsApp Us",
        "contact.visitUs": "Visit Us",
        "contact.hours": "Mon - Sun: 9:00 AM - 8:00 PM",

        // Gallery
        "gallery.title": "Photo Gallery",
        "gallery.subtitle": "Explore our beautiful venue",
        "gallery.all": "All",
        "gallery.stage": "Stage",
        "gallery.dining": "Dining Hall",
        "gallery.exterior": "Exterior",
        "gallery.decoration": "Decoration",
        "gallery.parking": "Parking",
        "gallery.viewPhotos": "View All Photos",
        "gallery.bookNow": "Book Now via WhatsApp",

        // Footer
        "footer.description": "Kallakurichi's premier wedding venue with world-class facilities",
        "footer.quickLinks": "Quick Links",
        "footer.contact": "Contact Info",
        "footer.rights": "All rights reserved",

        // Admin Dashboard
        "admin.login": "Admin Login",
        "admin.username": "Username",
        "admin.password": "Password",
        "admin.loginButton": "Login",
        "admin.dashboard": "Dashboard",
        "admin.bookings": "Bookings",
        "admin.inquiries": "Inquiries",
        "admin.calendar": "Calendar",
        "admin.gallery": "Gallery",
        "admin.settings": "Settings",
        "admin.logout": "Logout",
        "admin.totalBookings": "Total Bookings",
        "admin.pendingInquiries": "Pending Inquiries",
        "admin.revenue": "Total Revenue",
        "admin.upcomingEvents": "Upcoming Events",
        "admin.recentBookings": "Recent Bookings",
        "admin.viewAll": "View All",

        // Common
        "common.loading": "Loading...",
        "common.error": "Error",
        "common.success": "Success",
        "common.cancel": "Cancel",
        "common.save": "Save",
        "common.edit": "Edit",
        "common.delete": "Delete",
        "common.confirm": "Confirm",
        "common.back": "Back",
    },
    ta: {
        // Navigation
        "nav.home": "முகப்பு",
        "nav.gallery": "புகைப்படங்கள்",
        "nav.services": "சேவைகள்",
        "nav.availability": "கிடைக்கும் தேதிகள்",
        "nav.contact": "தொடர்பு",
        "nav.bookNow": "இப்போது பதிவு செய்க",

        // Hero Section
        "hero.title": "திருமண மஹால்",
        "hero.subtitle": "கனவுகள் கொண்டாட்டங்களாகும் இடம்",
        "hero.description": "கள்ளக்குறிச்சியின் சிறந்த திருமண மண்டபம்",
        "hero.cta1": "தேதி சரிபார்க்க",
        "hero.cta2": "புகைப்படங்களைப் பார்க்க",

        // About Section
        "about.title": "எங்கள் மண்டபத்தைப் பற்றி",
        "about.description": "திருமண மஹால் கள்ளக்குறிச்சியின் மிக நேர்த்தியான திருமண மண்டபமாகும், உலகத் தரம் வாய்ந்த வசதிகள் மற்றும் தனிப்பயனாக்கப்பட்ட சேவையை வழங்குகிறது. எங்கள் விசாலமான மண்டபங்கள், நவீன வசதிகள் மற்றும் அர்ப்பணிப்புள்ள குழு உங்கள் சிறப்பு நாளை ஒவ்வொரு வகையிலும் சரியானதாக உறுதி செய்கிறது.",
        "about.capacity": "விருந்தினர் திறன்",
        "about.capacityValue": "500-1000",
        "about.experience": "ஆண்டுகள் அனுபவம்",
        "about.experienceValue": "15+",
        "about.events": "நிகழ்வுகள் நடத்தப்பட்டன",
        "about.eventsValue": "2000+",

        // Services
        "services.title": "எங்கள் சேவைகள்",
        "services.subtitle": "உங்கள் சரியான நாளுக்கு தேவையான அனைத்தும்",
        "services.stage": "மேடை அலங்காரம்",
        "services.stageDesc": "அழகான மலர் மற்றும் பாரம்பரிய மேடை அமைப்புகள்",
        "services.catering": "உணவு வசதி",
        "services.cateringDesc": "சுவையான பல்வேறு வகை உணவுகள்",
        "services.parking": "வாகன நிறுத்துமிடம்",
        "services.parkingDesc": "200+ வாகனங்களுக்கான விசாலமான இடம்",
        "services.ac": "குளிரூட்டப்பட்ட",
        "services.acDesc": "முழு குளிரூட்டப்பட்ட மண்டபங்கள்",
        "services.lighting": "விளக்கு மற்றும் ஒலி",
        "services.lightingDesc": "தொழில்முறை AV உபகரணங்கள்",
        "services.rooms": "மாற்று அறைகள்",
        "services.roomsDesc": "மணமகன் மற்றும் மணமகளுக்கு தனி அறைகள்",
        "services.viewAll": "அனைத்து சேவைகளையும் பார்க்க",

        // Packages
        "packages.title": "திருமண தொகுப்புகள்",
        "packages.subtitle": "உங்கள் கொண்டாட்டத்திற்கு சரியான தொகுப்பைத் தேர்வு செய்யவும்",
        "packages.silver": "வெள்ளி",
        "packages.gold": "தங்கம்",
        "packages.platinum": "பிளாட்டினம்",
        "packages.popular": "மிகவும் பிரபலமானது",
        "packages.hallRental": "மண்டபம் வாடகை",
        "packages.decoration": "அடிப்படை அலங்காரம்",
        "packages.advancedDecoration": "மேம்பட்ட அலங்காரம்",
        "packages.premiumDecoration": "பிரீமியம் அலங்காரம்",
        "packages.catering": "உணவு (தட்டுக்கு)",
        "packages.parking": "வாகன நிறுத்துமிடம்",
        "packages.ac": "ஏசி",
        "packages.sound": "ஒலி அமைப்பு",
        "packages.lightingBasic": "அடிப்படை விளக்கு",
        "packages.lightingPremium": "பிரீமியம் விளக்கு",
        "packages.rooms": "மாற்று அறைகள்",
        "packages.photo": "புகைப்படம்",
        "packages.generator": "ஜெனரேட்டர் காப்பு",
        "packages.included": "சேர்க்கப்பட்டுள்ளது",
        "packages.notIncluded": "சேர்க்கப்படவில்லை",
        "packages.getQuote": "தனிப்பயன் மேற்கோள் பெறுக",

        // How to Book
        "howToBook.title": "எப்படி பதிவு செய்வது",
        "howToBook.step1": "தேதி சரிபார்க்கவும்",
        "howToBook.step1Desc": "எங்கள் கிடைக்கும் நாட்காட்டியைப் பார்க்கவும்",
        "howToBook.step2": "விசாரணை அனுப்பவும்",
        "howToBook.step2Desc": "படிவத்தை நிரப்பவும் அல்லது வாட்ஸ்அப் செய்யவும்",
        "howToBook.step3": "பதிவை உறுதிப்படுத்தவும்",
        "howToBook.step3Desc": "முன்பணம் செலுத்தி உறுதிப்படுத்தல் பெறுக",

        // Testimonials
        "testimonials.title": "எங்கள் வாடிக்கையாளர்கள் கூறுவது",
        "testimonials.subtitle": "எங்களுடன் கொண்டாடிய குடும்பங்களிடமிருந்து கேளுங்கள்",

        // Location
        "location.title": "எங்களை சந்திக்கவும்",
        "location.address": "123 பிரதான சாலை, கள்ளக்குறிச்சி, தமிழ்நாடு 606202",

        // Availability Calendar
        "availability.title": "கிடைக்கும் தேதிகளைச் சரிபார்க்கவும்",
        "availability.subtitle": "உங்கள் விருப்பமான தேதியைத் தேர்ந்தெடுக்கவும்",
        "availability.available": "கிடைக்கிறது",
        "availability.booked": "பதிவு செய்யப்பட்டது",
        "availability.bookThisDate": "இந்த தேதியை பதிவு செய்க",
        "availability.sendInquiry": "வாட்ஸ்அப் மூலம் விசாரணை அனுப்பவும்",

        // Contact Form
        "contact.title": "தொடர்பில் இருங்கள்",
        "contact.subtitle": "உங்கள் சரியான நாளைத் திட்டமிட நாங்கள் இங்கே இருக்கிறோம்",
        "contact.name": "முழு பெயர்",
        "contact.namePlaceholder": "உங்கள் பெயரை உள்ளிடவும்",
        "contact.phone": "தொலைபேசி எண்",
        "contact.phonePlaceholder": "10 இலக்க மொபைல் எண்",
        "contact.email": "மின்னஞ்சல் (விருப்பம்)",
        "contact.emailPlaceholder": "your.email@example.com",
        "contact.weddingDate": "திருமண தேதி",
        "contact.guests": "எதிர்பார்க்கப்படும் விருந்தினர்கள்",
        "contact.guestsPlaceholder": "எ.கா., 500",
        "contact.message": "செய்தி",
        "contact.messagePlaceholder": "உங்கள் தேவைகளைப் பற்றி எங்களிடம் கூறுங்கள்...",
        "contact.submit": "விசாரணை அனுப்பு",
        "contact.submitting": "அனுப்புகிறது...",
        "contact.success": "விசாரணை வெற்றிகரமாக அனுப்பப்பட்டது!",
        "contact.successDesc": "24 மணி நேரத்திற்குள் நாங்கள் உங்களைத் தொடர்பு கொள்வோம்",
        "contact.error": "விசாரணையை அனுப்ப முடியவில்லை",
        "contact.errorDesc": "மீண்டும் முயற்சிக்கவும் அல்லது வாட்ஸ்அப் மூலம் தொடர்பு கொள்ளவும்",
        "contact.callUs": "எங்களை அழைக்கவும்",
        "contact.whatsapp": "வாட்ஸ்அப் செய்க",
        "contact.visitUs": "எங்களைச் சந்திக்கவும்",
        "contact.hours": "திங் - ஞாயி: காலை 9:00 - இரவு 8:00",

        // Gallery
        "gallery.title": "புகைப்பட தொகுப்பு",
        "gallery.subtitle": "எங்கள் அழகான மண்டபத்தை ஆராயுங்கள்",
        "gallery.all": "அனைத்தும்",
        "gallery.stage": "மேடை",
        "gallery.dining": "உணவு அரங்கம்",
        "gallery.exterior": "வெளிப்புறம்",
        "gallery.decoration": "அலங்காரம்",
        "gallery.parking": "வாகன நிறுத்துமிடம்",
        "gallery.viewPhotos": "அனைத்து புகைப்படங்களையும் பார்க்க",
        "gallery.bookNow": "வாட்ஸ்அப் மூலம் இப்போது பதிவு செய்க",

        // Footer
        "footer.description": "உலகத் தரம் வாய்ந்த வசதிகளுடன் கள்ளக்குறிச்சியின் சிறந்த திருமண மண்டபம்",
        "footer.quickLinks": "விரைவு இணைப்புகள்",
        "footer.contact": "தொடர்பு தகவல்",
        "footer.rights": "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை",

        // Admin Dashboard
        "admin.login": "நிர்வாகி உள்நுழைவு",
        "admin.username": "பயனர்பெயர்",
        "admin.password": "கடவுச்சொல்",
        "admin.loginButton": "உள்நுழைய",
        "admin.dashboard": "டாஷ்போர்டு",
        "admin.bookings": "பதிவுகள்",
        "admin.inquiries": "விசாரணைகள்",
        "admin.calendar": "நாட்காட்டி",
        "admin.gallery": "புகைப்பட தொகுப்பு",
        "admin.settings": "அமைப்புகள்",
        "admin.logout": "வெளியேறு",
        "admin.totalBookings": "மொத்த பதிவுகள்",
        "admin.pendingInquiries": "நிலுவையில் உள்ள விசாரணைகள்",
        "admin.revenue": "மொத்த வருவாய்",
        "admin.upcomingEvents": "வரவிருக்கும் நிகழ்வுகள்",
        "admin.recentBookings": "சமீபத்திய பதிவுகள்",
        "admin.viewAll": "அனைத்தையும் பார்க்க",

        // Common
        "common.loading": "ஏற்றுகிறது...",
        "common.error": "பிழை",
        "common.success": "வெற்றி",
        "common.cancel": "ரத்து செய்",
        "common.save": "சேமி",
        "common.edit": "திருத்து",
        "common.delete": "நீக்கு",
        "common.confirm": "உறுதிப்படுத்து",
        "common.back": "பின்",
    },
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguageState] = useState<Language>(() => {
        const saved = localStorage.getItem("thirumana-language");
        return (saved as Language) || "en";
    });

    useEffect(() => {
        localStorage.setItem("thirumana-language", language);
        document.documentElement.lang = language;
    }, [language]);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
    };

    const t = (key: string): string => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error("useLanguage must be used within LanguageProvider");
    }
    return context;
};