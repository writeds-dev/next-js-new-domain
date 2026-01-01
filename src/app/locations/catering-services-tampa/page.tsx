import InnerLocationDetails from "@/_components/locationDetails/page";
import { Metadata } from "next";

export default async function CateringServicesTampa() {

    const hero = {
        "title": "Catering Services in Tampa ",
        "breadcrumb": "Home / Catering Services in Tampa ",
        "images": {
            "mobile": "/shared/locations/jacksonville/banner-768-by-400.webp",
            "tablet": "/shared/locations/jacksonville/banner-1280-by-500.webp",
            "desktop": "/shared/locations/jacksonville/banner-1920-by-800.webp"
        }
    };
    const sections = [
        {
            "sectionId": "",
            "title": "Catering Services in Tampa for Every Occasion",
            "text": [
                "Searching for top <strong>catering services in Tampa, FL,</strong> for your upcoming event? <a href='https://www.tablacatering.com/' target='_blank'  class='text-red-800 hover:underline'>Tabla Indian Catering</a> offers tasty dishes alongside expert staff and adaptable menus tailored to weddings or business meetings. Whether it's a morning brunch, a birthday get-together, or a small private affair, they handle each detail with care - delivering quality without fuss.",
                "With authentic Indian dishes to Indo-Chinese, Thai, and fusion dishes, and full Tampa catering menus, we guarantee memorable dining experiences, both large and small. Our chefs provide tasty, fresh, and catering services that transform any occasion, whether it is a business luncheon or a family gathering."
            ],
            "image": "/shared/locations/jacksonville/Full-Catering-Services-in-Jacksonville-for-Every-Occasion.webp",
            "reverse": false,
            cta: {
                text: "Book Now",
                url: "",
                showFormModal: true
            },
        },
        {
            "sectionId": "",
            "title": "Why Choose Tabla for Catering in Tampa?",
            "text": [
                "Being among the leading Tampa catering restaurants, we aim for quality, consistency, and smooth execution. All the food is made to order, all the menus are custom-made to suit your taste, and all the events are served with our full commitment.",
                "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>The families, businesses, and community groups put their trust in us as we provide:</h3>",
                "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Fusion and authentic Indian and global tastes</li><li>Setups and buffets, flex-buffet, and brunch</li><li>On-time deliveries and simple booking</li><li>Professional personnel to set up, service, and clean</li><li>Perfect for weddings, corporate meetings, birthdays, and private events</li></ul> ",
                "Tabla offers stress-free and delicious event planning in case you are looking forward to finding caterers in Tampa or other reputable <strong>catering companies in Tampa, FL.</strong>"
            ],
            "image": "/shared/locations/jacksonville/Authentic Indian Catering Services in Jacksonville.webp",
            "reverse": true,
            cta: {
                text: "",
                url: "",
            },
        },
        {
            "sectionId": "",
            "title": "Wedding Catering in Tampa",
            "text": [
                "Your marriage day ought to have a feast as beautiful as the day itself. Our <strong>wedding catering Tampa</strong> packages are customized menus, refined presentations, and a full-service experience designed to reflect your ceremony and reception. ",
                "It could be a lavish buffet, a fine plated dinner, or a fusion-progressive menu that will make your guests talk highly about the dishes even after the final dance."
            ],
            "image": "/shared/locations/jacksonville/Brunch-&-Corporate-Catering-Made-Easy-in-Jacksonville.webp",
            "reverse": false,
            cta: {
                text: "",
                url: "",
            },
        },
        {
            "sectionId": "",
            "title": "Corporate Catering Services in Tampa",
            "text": [
                "Your next meeting or conference will be hassle-free with professional <strong>corporate catering services in Tampa.</strong>",
                "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>We serve: </h3> ",
                "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Breakfast catering for Tampa morning meetings</li><li>Boxed lunches for busy teams </li><li>Full event catering in Tampa, FL.</li><li>Hot buffets and themed conference menus</li><li>Tampa catering brunch retreats</li></ul> ",
                "We deal with delivery, installation, and services so that your team can deal with what is important. "
            ],
            "image": "/shared/locations/jacksonville/Jacksonville-Wedding-Catering-That-Creates-Memories.webp",
            "reverse": true,
            cta: {
                text: "Explore Packages",
                downloadMenu: "https://www.tablacatering.com/shared/Tabla-Convention-Corporate.pdf",
                templateType: "wedding",
                subject: "Your Tabla Wedding & Event Venues in Orlando, FL"
            },
        },
        {
            "sectionId": "",
            "title": "Private Catering & Small Gatherings in Tampa",
            "text": [
                "Having a birthday, engagement dinner, or home event? We combine both taste and comfort in our <a href='https://www.tablacatering.com/services/private-event-catering' target='_blank'  class='text-red-800 hover:underline'>private catering services</a> to give it that ideal treat.",
                "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>We also provide small party catering in Tampa, which is perfect for: </h3> ",
                "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Family celebrations</li><li>Housewarming parties</li><li>Holiday gatherings</li><li>Graduation dinners</li><li>Kids' birthdays </li></ul> ",
                "We prepare your party, from finger food to high-end entrees. "
            ],
            "image": "/shared/locations/jacksonville/Halal-&-Chinese-Food-Catering-Options-in-Jacksonville.webp",
            "reverse": false,
            cta: {
                text: "",
                url: "",
            },
        },
        {
            "sectionId": "",
            "title": "Breakfast, Brunch & Lunch Catering in Tampa ",
            "text": [
                "Tabla offers full breakfast, brunch, and <strong>lunch catering in Tampa, FL,</strong> whether it is an office brunch or a weekend party. ",
                "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Popular options include:</h3> ",
                "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Breakfast platters and Indian-inspired morning dishes </li><li>Hot lunch buffets</li><li>	Vegetarian, vegan & gluten-free choices</li><li>Fusion appetizers, biryanis, curries, and more</li></ul> ",
                "Perfect for small teams or large groups."
            ],
            "image": "/shared/locations/jacksonville/Catering-for-Small-Parties-&-Birthdays-in-Jacksonville.webp",
            "reverse": true,
            cta: {
                text: "",
                url: "",
            },
        },
        {
            "sectionId": "",
            "title": "Customizable Catering Packages in Tampa",
            "text": [
                "No two events are the same — which is why every Tabla menu is fully customizable. Select your desired cuisine, level of spices, style of serving, and special eating requirements. ",
                "Our <strong>catering company in Tampa</strong> collaborates with you to design a gorgeous, delicious, and smooth event."
            ],
            "image": "/shared/locations/jacksonville/Trusted-by-Families-&-Businesses-Alike.webp",
            "reverse": false,
            cta: {
                text: "",
                url: "",
            },
        },
        {
            "sectionId": "",
            "title": "Specialty & Fusion Catering Menu in Tampa ",
            "text": [
                "In search of something different than normal? You can check out our <strong>specialty and fusion catering menu in Tampa,</strong> with dishes that are ideal for modern weddings, multicultural events, and food-loving crowds.",
                "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Indo-Chinese</li><li>Thai</li><li>International fusion</li><li>Family-style grill items (Tampa grill catering menu)</li><li>Vegetarian and vegan banquets</li><li>Premium Indian classics</li></ul> ",
                "Perfect for modern weddings, multicultural events, and food-loving crowds."
            ],
            "image": "/shared/locations/jacksonville/Halal-&-Chinese-Food-Catering-Options-in-Jacksonville.webp",
            "reverse": false,
            cta: {
                text: "",
                url: "",
            },
        },
    ];
    const whyChooseUs = {
        "image": "/shared/locations/jacksonville/Why-Choose-Tabla-Food-Catering.webp",
        "points": [
            "Original Indian food catering and world cuisines.",
            "Weddings, corporate, and private parties: flexible menus.",
            "Easy tray orders and restaurant buyout.",
            "Trusted by families, businesses, and top wedding vendors"
        ]
    };
    const weddingCta = {
        "overlayTitle": "Call to Action ",
        "overlayText": [
            "Let Tabla Catering turn your event into a feast to remember! ",
            "Serving weddings, corporate events, and private parties across Jacksonville, Orlando & beyond. ",
            "Call now to book your catering service with Tabla Catering! "
        ],
        "images": {
            "left": "/shared/locations/jacksonville/lets-make-small1.webp",
            "overlay": "/shared/locations/jacksonville/lets-make-small2.webp"
        }
    };
    const carousel = {
        "slides": [
            "/shared/locations/jacksonville/lets-make-large1.webp",
            "/shared/locations/jacksonville/lets-make-large2.webp",
            "/shared/locations/jacksonville/lets-make-large3.webp"
        ]
    };
    const accordion = [
        {
            "question": "Which catering options are available in Tampa?",
            "answer": "We offer complete catering in Tampa, FL, for weddings or brunch, business gatherings or personal get-togethers, and also major festivities. You can tailor every menu exactly how you want it."
        },
        {
            "question": "Are wedding catering options available in Tampa? ",
            "answer": "Indeed! Our Tampa wedding catering plans feature hand-picked menus, sample tastings, high-end arrangements, and also complete on-site team support for your special event."
        },
        {
            "question": "Can I book breakfast or brunch catering in Tampa? ",
            "answer": "Sure. For workplaces, gatherings, getaways, or personal parties - our breakfast service in Tampa pairs well with brunch options across the city - both designed to fit diverse needs - with flexibility and ease."
        },
        {
            "question": "Do you offer customizable catering menus in Tampa, FL? ",
            "answer": "Indeed, all menus can be customized. Pick your preferred cuisine alongside special diets, heat intensity, and also how it's served, depending on the occasion."
        },
        {
            "question": "How early should I book catering services in Tampa?  ",
            "answer": "When it comes to weddings, aim to reserve 2–6 months in advance. Corporate or personal gatherings typically need just 1 to 4 weeks' notice - this varies with how many guests are expected."
        },
        {
            "question": "Do you provide on-site staff and setup for Tampa events?",
            "answer": "Yes, we offer delivery, setup, servers, buffet attendants, and complete on-site support for a seamless experience."
        },
        {
            "question": "Do you offer catering for small private gatherings in Tampa? ",
            "answer": "Yes — our small party catering Tampa packages are perfect for intimate home parties, birthdays, and family dinners."
        },
    ];


    return (
        <InnerLocationDetails hero={hero} sections={sections} whyChooseUs={whyChooseUs} weddingCta={weddingCta} carousel={carousel} accordion={accordion} ></InnerLocationDetails>
    );
}

export const metadata: Metadata = {
    title: "Premium Catering Services in Tampa, FL | Tabla Indian Catering",
    description:
        "Enjoy premium Indian catering services in Tampa, FL with Tabla Indian Catering. Perfect for weddings, corporate events, and celebrations. Fresh flavors, seamless service.",
    keywords: [
        "catering tampa",
        "catering tampa fl",
        "Catering services tampa fl",
        "tampa catering",
        "catering menus",
        "wedding catering tampa",
        "tampa caterers",
        "catering companies tampa fl",
        "tampa catering company",
        "south tampa catering",
        "brunch catering tampa",
        "tampa breakfast menu",
        "catering companies tampa fl",
        "tampa catering restaurants",
        "breakfast catering tampa",
        "pizza catering tampa",
        "brunch catering tampa",
        "breakfast catering tampa fl",
        "lunch catering tampa fl",
        "restaurant catering tampa"
    ],
    alternates: {
        canonical: "https://www.tablacatering.com/locations/catering-services-tampa",
    },
    openGraph: {
        title: "Premium Catering Services in Tampa, FL | Tabla Indian Catering",
        description:
            "Enjoy premium Indian catering services in Tampa, FL with Tabla Indian Catering. Perfect for weddings, corporate events, and celebrations. Fresh flavors, seamless service.",
        url: "https://www.tablacatering.com/locations/catering-services-tampa",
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

