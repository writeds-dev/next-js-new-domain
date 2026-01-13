import InnerLocationDetails from "@/_components/locationDetails/page";
import { Metadata } from "next";

export default async function CateringServicesEdenPrairie() {

    const hero = {
        "title": "Catering Services in Eden Prairie",
        "breadcrumb": "Home / Full Catering Services in Eden Prairie, MN for Every Occasion",
        "images": {
            "mobile": "/shared/locations/orlando/banner-768-by-400.webp",
            "tablet": "/shared/locations/orlando/banner-1280-by-500.webp",
            "desktop": "/shared/locations/orlando/banner-1920-by-800.webp"
        }
    };
    const sections = [
        {
            "sectionId": "",
            "title": "Top Indian Catering Services in Eden Prairie, MN for Every Occasion ",
            "text": [
                "When you’re planning an event in Eden Prairie, the right catering can turn a good gathering into a truly memorable one. Tabla indian Catering in Eden Prairie offers full catering services rooted in authentic Indian cuisine, thoughtful presentation, and professional execution. ",
                "From weddings and corporate events to brunches, private parties, and breakfast catering, Tabla brings bold Indian flavors and seamless service to events of every size. Backed by the trusted legacy of <a href='https://edenprairie.tablacuisine.com/' target='_blank'  class='text-red-800 hover:underline'>Tabla Indian Restaurant,</a> our catering team focuses on one thing—making your event effortless and delicious. "
            ],
            "image": "/shared/locations/orlando/Brunch-&-Corporate-Catering.webp",
            "reverse": false,
            cta: {
                text: "Book Now",
                url: "",
                showFormModal: true
            },
        },
        {
            "sectionId": "",
            "title": "Why Choose Tabla for Catering in Eden Prairie? ",
            "text": [
                "Finding dependable catering in Eden Prairie means choosing a team that understands food, timing, and hospitality. Tabla Catering delivers all three with consistency and care. ",
                "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Why hosts choose Tabla: </h3> ",
                "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Authentic Indian food catering prepared fresh</li><li>Full catering services for small and large events </li><li>Experienced chefs and professional service staff </li> <li>Vegetarian and non-vegetarian menu options  </li><li>Clear communication from planning to execution </li></ul> ",
                "Whether it’s a formal celebration or a casual gathering, Tabla Catering ensures every detail is handled with confidence.  "
            ],
            "image": "/shared/locations/orlando/Authentic-Indian-Catering-Services.webp",
            "reverse": true,
            cta: {
                text: "",
                url: "",
            },
        },
        {
            "sectionId": "",
            "title": "Wedding Catering in Eden Prairie by Expert Indian Chefs ",
            "text": [
                "Your wedding day deserves food that reflects tradition, flavor, and celebration. Wedding catering in Eden Prairie by Tabla is designed to impress guests while honoring cultural and personal preferences. ",
                "Our expert Indian chefs craft menus featuring classic favorites, festive specialties, and elegant presentations. From large wedding receptions to intimate pre-wedding events, Tabla’s Indian cuisine catering adds warmth, richness, and authenticity to your special day. "
            ],
            "image": "/shared/locations/orlando/Wedding-Food-Catering.webp",
            "reverse": false,
            cta: {
                text: "Explore Packages",
                downloadMenu: "https://www.tablacatering.com/shared/Tabla-Wedding-and-Private-Events-Packages.pdf",
                templateType: "wedding",
                subject: "Your Tabla Wedding & Event Venues in Orlando, FL"
            },
        },
        {
            "sectionId": "",
            "title": "Corporate Catering Services in Eden Prairie ",
            "text": [
                "For businesses seeking reliable corporate catering in Eden Prairie, Tabla offers professional solutions for meetings, training, conferences, and office celebrations. ",
                "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Our corporate catering services focus on: </h3> ",
                "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>On-time delivery and setup </li><li>Easy-to-serve menu formats </li><li>Balanced meal options for diverse teams  </li> <li>Clear coordination for stress-free planning  </li></ul> ",
                "From breakfast catering to full lunch spreads, Tabla helps you host productive events with food that leaves a strong impression. "
            ],
            "image": "/shared/locations/orlando/Option-1-Chinese-Food-Catering-Buffet.webp",
            "reverse": true,
            cta: {
                text: "",
                url: "",
            },
        },
        {
            "sectionId": "",
            "title": "Private Catering & Small Gatherings in Eden Prairie ",
            "text": [
                "Celebrating a birthday, anniversary, or family milestone? Private catering services in Eden Prairie by Tabla are perfect for intimate gatherings that still deserve exceptional food. ",
                "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>We offer: </h3> ",
                "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Scalable menus for small groups</li><li>Personalized menu planning </li><li>Flexible service options</li> <li>Authentic Indian flavors prepared fresh </li></ul> ",
                "Whether hosted at home or a private venue, Tabla ensures your small gathering feels thoughtful and memorable. "
            ],
            "image": "/shared/locations/orlando/Small-Parties-&-Birthdays.webp",
            "reverse": false,
            cta: {
                text: "",
                url: "",
            },
        },
        {
            "sectionId": "",
            "title": "Breakfast & Lunch Catering Packages in Eden Prairie ",
            "text": [
                "Need a dependable breakfast catering in Eden Prairie or a convenient lunch option? Tabla offers breakfast, brunch catering, and lunch packages ideal for offices, events, and casual celebrations. ",
                "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Popular options include: </h3> ",
                "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Breakfast and brunch catering spreads </li><li>Lunch menus with curries and rice dishes </li><li>Freshly baked Indian breads </li> <li>Vegetarian-friendly selections  </li></ul> ",
                "Our breakfast and lunch catering packages are designed for mornings, mid-day events, and gatherings where great food matters. "
            ],
            "image": "/shared/locations/orlando/Trusted-by-Families-&-Businesses-Alike-Section.webp",
            "reverse": true,
            cta: {
                text: "",
                url: "",
            },
        },
        {
            "sectionId": "",
            "title": "Customizable Catering Packages in Eden Prairie ",
            "text": [
                "Every event is unique—and your menu should be too. Tabla offers customizable <a href='https://www.tablacatering.com/catering-packages' target='_blank' class='text-red-800 hover:underline'>catering packages</a> designed to match your guest count, preferences, and dietary needs. ",
                "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Customization includes: </h3> ",
                "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Menu selection and portion planning </li><li>Vegetarian, vegan, and mixed menus</li><li>Buffet-style or plated service  </li> <li>Event-specific menu themes </li></ul> ",
                "Our team works closely with you to design a catering experience that reflects your vision while maintaining the authenticity of Indian cuisine catering. "
            ],
            "image": "/shared/locations/orlando/Tray-Order-Menu-Section.webp",
            "reverse": false,
            cta: {
                text: "Explore Packages",
                downloadMenu: "https://www.tablacatering.com/shared/TrayOrder.pdf",
                templateType: "tray",
                subject: "Your Tabla Catering Tray Order Menu in Orlando, FL"
            },
        },
        {
            "sectionId": "",
            "title": "Grill Catering Menu in Eden Prairie ",
            "text": [
                "Add excitement and irresistible aroma to your event with Tabla’s grill catering menu. Featuring tandoor-style and grilled Indian specialties, this option is perfect for outdoor events and festive celebrations. ",
                "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Expect: </h3> ",
                "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Grilled Indian favorites </li><li>Smoky tandoor flavors </li><li>Crowd-pleasing vegetarian and non-vegetarian options  </li> <li>Live-style or prepared grill selections </li></ul> ",
                "It’s a dynamic way to elevate your catering experience. "
            ],
            "image": "/shared/locations/orlando/Restaurant-Buyout.webp",
            "reverse": true,
            cta: {
                text: "Explore Packages",
                downloadMenu: "https://www.tablacatering.com/shared/RestaurantBuyout.pdf",
                templateType: "restaurant",
                subject: "Your Tabla Restaurant Buyout in Orlando, FL"
            },
        }
    ];
    const whyChooseUs = {
        "image": "/shared/locations/orlando/Why-choose-us.webp",
        "points": [
            "Original Indian food catering and world cuisines.",
            "Weddings, corporate, and private parties: flexible menus.",
            "Easy tray orders and restaurant buyout.",
            "Trusted by families, businesses, and top wedding vendors"
        ]
    }

    const weddingCta = {
        "overlayTitle": "Let Tabla Catering Your Next Event in Eden Prairie ",
        "overlayText": [
            "From weddings and corporate functions to brunches and private gatherings, <strong> Tabla Catering in Eden Prairie,</strong> MN delivers full catering services built on quality, consistency, and authentic Indian flavor. When you choose Tabla Catering, you’re choosing a trusted name in <a href='https://www.tablacatering.com/' target='_blank' class='text-underline'> Indian food catering—one that values hospitality, precision, and unforgettable taste. Let us handle the catering, so you can enjoy the moment. "
        ],
        "images": {
            "left": "/shared/locations/orlando/lets-make-small1.webp",
            "overlay": "/shared/locations/orlando/lets-make-small2.webp"
        }
    }

    const carousel = {
        "slides": [
            "/shared/locations/orlando/lets-make-large1.webp",
            "/shared/locations/orlando/lets-make-large2.webp",
            "/shared/locations/orlando/lets-make-large3.webp"
        ]
    };
    const accordion = [
        {
            "question": "What catering services do you offer in Eden Prairie? ",
            "answer": "We provide full catering services including weddings, corporate events, private parties, brunch, breakfast catering, and grill catering throughout Eden Prairie. "
        },
        {
            "question": "Can I customize my catering menu? ",
            "answer": "Yes. We offer fully customizable catering packages based on your event size, menu preferences, and dietary needs. "
        },
        {
            "question": "Do you offer breakfast and lunch catering in Eden Prairie? ",
            "answer": "Absolutely. Tabla provides breakfast catering, brunch catering, and lunch packages for offices, meetings, and social gatherings. "
        },
        {
            "question": "Do you have grill catering services in Eden Prairie? ",
            "answer": "Yes. Our grill catering menu features tandoor-style and grilled Indian dishes, perfect for outdoor and festive events. "
        },
        {
            "question": "Do you offer corporate catering for Eden Prairie businesses? ",
            "answer": "Yes. We specialize in corporate catering services for meetings, trainings, conferences, and office celebrations. "
        },
        {
            "question": "How early should I book catering in Eden Prairie?",
            "answer": "We recommend booking as early as possible, especially for weddings and peak dates, to ensure availability."
        },
        {
            "question": "Do you offer private catering for small parties? ",
            "answer": "Yes. We provide private catering services for small gatherings, home events, and intimate celebrations. "
        },
    ]

    return (
        <InnerLocationDetails hero={hero} sections={sections} whyChooseUs={whyChooseUs} weddingCta={weddingCta} carousel={carousel} accordion={accordion} ></InnerLocationDetails>
    );
}


export const metadata: Metadata = {
    title: "Indian Food Catering for Events & Offices in Eden Prairie, MN ",
    description:
        "Indian food catering in Eden Prairie, MN by Tabla Catering for weddings, corporate events, brunches, and private parties. Fresh, flavorful, and reliable service. ",
    keywords: [
        "Indian food catering Eden Prairie MN",
        "Indian catering Eden Prairie",
        "catering services Eden Prairie MN",
        "wedding catering Eden Prairie",
        "corporate catering Eden Prairie",
        "brunch catering Eden Prairie",
        "Indian restaurant catering Eden Prairie",
        "event catering Eden Prairie MN",
        "Tabla Catering",
        "Tabla Indian Catering",
        "Indian cuisine catering Eden Prairie"
    ],
    alternates: {
        canonical: "https://www.tablacatering.com/locations/indian-food-catering-eden-prairie",
    },
    openGraph: {
        title: " ",
        description:
            "Indian food catering in Eden Prairie, MN by Tabla Catering for weddings, corporate events, brunches, and private parties. Fresh, flavorful, and reliable service. ",
        url: "https://www.tablacatering.com/locations/indian-food-catering-eden-prairie",
        siteName: "Tabla Indian Catering",
        images: [
            {
                url: "https://www.tablacatering.com/_next/image?url=%2Fshared%2Flogo.webp&w=384&q=75",
                width: 384,
                height: 384,
                alt: "Tabla Indian Catering Logo",
            },
        ],
        locale: "en_US",
        type: "website",
    },
};