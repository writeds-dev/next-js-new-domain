import AccordionList from "@/_components/accordionList";
import Carousel from "@/_components/carousel";
import Layout from "@/components/shared/layout";
import Image from "next/image";
import { TiTick } from "react-icons/ti";

export default function InnerLocationDetails() {
    const slides = [
        "/shared/location/lets-make-large1.webp",
        "/shared/location/lets-make-large2.webp",
        "/shared/location/lets-make-large3.webp",
    ];

    const accordionData = [
        {
            question:
                "What types of catering services does Tabla Catering offer?",
            answer:
                "We provide complete wedding and private parties, corporate lunches, brunch, and additional wedding activities, tray orders, and restaurant buyouts. ",
        },
        {
            question:
                "Does Tabla Catering handle wedding events? ",
            answer:
                "Absolutely! Our professional wedding caterers will prepare menus, including BBQ spreads to exquisite buffets, that will suit your wedding day. ",
        },
        {
            question:
                "Do you provide catering for small gatherings?",
            answer:
                "Yes, we offer special packages for intimate events, including catering for kids' parties and birthday celebrations.",
        },
        {
            question:
                "Can Tabla Catering manage corporate events?",
            answer:
                "Yes — we are trusted corporate event caterers, offering lunch boxes, buffets, and plated options for office meetings and conferences.",
        },
        {
            question:
                "Do you offer menu tastings?",
            answer:
                "Yes! We provide menu tastings so you can finalize your selections with confidence before your event.",
        },
        {
            question:
                "Do you bring staff on-site to catering events? ",
            answer:
                "Yes, we also have professional on-site personnel (servers, setup crew, and occasionally chefs). This is the guarantee when you have a smooth event, and your guests will have an amazing service throughout.",
        },
        {
            question:
                "What areas do you serve? ",
            answer:
                "We are based in Orlando and the surrounding neighborhoods, but we travel far to get to your special events. Get in touch with us to find out the availability and catering to your location.",
        },
        {
            question:
                "Do you cater to custom menus for weddings and private events? ",
            answer:
                "Absolutely. Each event is a special occasion, and we take great pride in crafting our menu to suit your individual needs. We support dietary needs (vegetarian, vegan, halal, gluten-free) and design a buffet that will please everyone attending.",
        },
        {
            question:
                " Do you deal with wedding vendors and planners? ",
            answer:
                "Yes - we are already partners with wedding organizers, decorators, and planners to help everything run smoothly. Our catering will be a part of the entire operational process of your event.",
        },
    ];

    return (
        <>
            <Layout>
                <div className="relative w-full h-[150px] md:h-[250px] lg:h-[400px] overflow-hidden">
                    <Image
                        className="w-full h-full object-cover block md:hidden"
                        src="/shared/location/banner-768-by-400.webp" // 768 × 400
                        fill
                        priority
                        alt="Mobile Sub Banner for Catering service for wedding"
                    />
                    <Image
                        className="w-full h-full object-cover hidden md:block lg:hidden"
                        src="/shared/location/banner-1280-by-500.webp" // 1280 × 500
                        fill
                        priority
                        alt="Tablet Sub Banner for Catering service for wedding"
                    />
                    <Image
                        className="w-full h-full object-cover hidden lg:block"
                        src="/shared/location/banner-1920-by-800.webp" // 1920 × 800
                        fill
                        priority
                        alt="Desktop Sub Banner for Catering service for wedding"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex items-end lg:pb-20 pb-10 px-4 md:px-20">
                        <div className="max-w-6xl mx-auto text-white text-center">
                            <h1 className="text-2xl md:text-4xl font-bold mb-2">
                                Catering Services in Orlando
                            </h1>
                            <p className="text-gray-300 text-sm md:text-base">
                                <span className="text-white">Home</span> / Full Catering Services in Orlando, FL for Every Occasion
                            </p>
                        </div>
                    </div>
                </div>

                <section className="about-area mb-14">
                    <div className="relative overflow-x-hidden">
                        <Image
                            className="w-40 h-40 object-contain absolute top-[-25px] left-0 z-[-1] opacity-40"
                            src={"/shared/stag1.svg"}
                            width={40}
                            height={40}
                            priority
                            alt={"Stag1"}
                        />
                        <div className="flex flex-col lg:flex-row items-center justify-center md:gap-6 gap-6 pt-14 pb-14 max-w-6xl mx-auto px-6">
                            <div className="about-right w-full lg:w-1/2">
                                <h2 className="text-3xl md:text-4xl text-red-800 dark:text-red-800 font-semibold">
                                    Authentic Indian Catering Services in Orlando, FL
                                </h2>
                                <div className="w-16 h-1 bg-red-900 me-0 mb-6 mt-2"></div>

                                <p className="text-gray-700 mt-4 dark:text-white">
                                    We are all fond of Indian cuisine, but the real question is where to find the best one in Orlando. This is where Tabla’s full catering services in Orlando, FL, come into the picture. With core and classic Indian food, simply bringing exotic flavors made from fresh ingredients, we turn every celebration into an unforgettable one. From weddings, corporate events, to small family functions, we cater to every occasion. Whether it is rich, flavorful curries or fresh biryanis, our goal is to provide you with a custom menu catered to your event and make this a memorable one.
                                </p>
                                <p className="text-gray-700 mt-4 dark:text-white">
                                    Our focus is on customizing a menu according to your theme, nutrition, and the size of the event. This way, we ensure you feel every single bite mouth-watering and unforgettable.
                                </p>
                                <div className="mt-6">
                                    <button className="relative flex h-[45px] cursor-pointer w-40 items-center justify-center rounded overflow-hidden bg-red-800 text-white transition-all before:absolute before:h-0 before:w-0 before:rounded-full before:bg-red-700 before:duration-500 before:ease-out hover:before:h-56 hover:before:w-56">
                                        <span className="relative z-10">Catering Menu</span>
                                    </button>
                                </div>
                            </div>
                            <div className="about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center  justify-center">
                            <div className="loc-image-box">
                                <Image
                                    className="object-cover rounded-lg"
                                    src={"/shared/location/Authentic-Indian-Catering-Services.webp"}
                                    width={500}
                                    height={500}
                                    priority
                                    alt={"marriage food catering"}
                                />
                                <div className="line-left"></div>
                                <div className="line-right"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative bg-gray-50 dark:bg-[#141414]">
                        <div className="flex flex-col lg:flex-row items-center justify-center md:gap-6 gap-6 pt-14 pb-14 max-w-6xl mx-auto px-6">
                            <div className="order-2 lg:order-1 about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center  justify-center">
                              <div className="loc-image-box">
                                <Image
                                    className="object-cover rounded-lg"
                                    src={"/shared/location/Brunch-&-Corporate-Catering.webp"}
                                    width={500}
                                    height={500}
                                    priority
                                    alt={"marriage food catering"}
                                />
                                  <div className="line-left"></div>
                                <div className="line-right"></div>
                                </div>
                            </div>
                            <div className="order-1 lg:order-2 about-right w-full lg:w-1/2">
                                <h2 className="text-3xl md:text-4xl text-red-800 dark:text-red-800 font-semibold">
                                    Brunch & Corporate Catering in Orlando, FL Made Easy
                                </h2>
                                <div className="w-16 h-1 bg-red-900 me-0 mb-6 mt-2"></div>

                                <p className="text-gray-700 mt-4 dark:text-white">
                                    Hosting a weekend retreat or a business meeting? Our brunch catering and corporate catering in Orlando, FL, make everyone happy and well-fed. We provide draw-up menus, in the vegetarian, vegan, and non-vegetarian options, so they are best suited to small parties or to us.
                                </p>
                                <p className="text-gray-700 mt-4 dark:text-white">
                                    Breakfast buffets, hot lunch Buffets, we serve them easily to impress Clients or treat your team. We take care of everything, setting up, delivering, and organizing your corporate event, and making it a smooth and stress-free experience.
                                </p>
                                <div className="mt-6">
                                    <button className="relative flex h-[45px] cursor-pointer w-40 items-center justify-center rounded overflow-hidden bg-red-800 text-white transition-all before:absolute before:h-0 before:w-0 before:rounded-full before:bg-red-700 before:duration-500 before:ease-out hover:before:h-56 hover:before:w-56">
                                        <span className="relative z-10">Catering Menu</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative overflow-x-hidden">
                        <Image
                            className="w-40 h-40 object-contain absolute top-[-20px] right-[-10px] opacity-30 z-[-1] rotate-[180deg]"
                            src={"/shared/stag3.svg"}
                            width={40}
                            height={40}
                            priority
                            alt={"Stag1"}
                        />
                        <div className="flex flex-col lg:flex-row items-center justify-center md:gap-6 gap-6 pt-14 pb-14 max-w-6xl mx-auto px-6">
                            <div className="about-right w-full lg:w-1/2">
                                <h2 className="text-3xl md:text-4xl text-red-800 dark:text-red-800 font-semibold">
                                    Wedding Food Catering That Creates Memories
                                </h2>
                                <div className="w-16 h-1 bg-red-900 me-0 mb-6 mt-2"></div>

                                <p className="text-gray-700 mt-4 dark:text-white">
                                    Your marriage day should have a feast as beautiful as the rest of your celebration. Our professional wedding caterers in Orlando collaborate with you to develop a menu that reflects your love story. Wedding BBQ catering to classy buffets and plated meals, we welcome flavors that every guest would rave about — enjoy the moment and leave the details to us.
                                </p>
                                <p className="text-gray-700 mt-4 dark:text-white">
                                    We also host multi-day parties, cocktail events, and rehearsal dinners, ensuring each wedding is catered to throughout from beginning to end.
                                </p>
                                <div className="mt-6">
                                    <button className="relative flex h-[45px] cursor-pointer w-40 items-center justify-center rounded overflow-hidden bg-red-800 text-white transition-all before:absolute before:h-0 before:w-0 before:rounded-full before:bg-red-700 before:duration-500 before:ease-out hover:before:h-56 hover:before:w-56">
                                        <span className="relative z-10">Catering Menu</span>
                                    </button>
                                </div>
                            </div>
                            <div className="about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center  justify-center">
                              <div className="loc-image-box">
                                <Image
                                    className="object-cover rounded-lg"
                                    src={"/shared/location/Wedding-Food-Catering.webp"}
                                    width={500}
                                    height={500}
                                    priority
                                    alt={"marriage food catering"}
                                />
                                    <div className="line-left"></div>
                                <div className="line-right"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative bg-gray-50 dark:bg-[#141414]">
                        <div className="flex flex-col lg:flex-row items-center justify-center md:gap-6 gap-6 pt-14 pb-14 max-w-6xl mx-auto px-6">
                            <div className="order-2 lg:order-1 about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center  justify-center">
                             <div className="loc-image-box">
                                <Image
                                    className="object-cover rounded-lg"
                                    src={"/shared/location/Option-1-Chinese-Food-Catering-Buffet.webp"}
                                    width={500}
                                    height={500}
                                    priority
                                    alt={"marriage food catering"}
                                />
                                    <div className="line-left"></div>
                                <div className="line-right"></div>
                                </div>
                            </div>
                            <div className="order-1 lg:order-2 about-right w-full lg:w-1/2">
                                <h2 className="text-3xl md:text-4xl text-red-800 dark:text-red-800 font-semibold">
                                    Halal & Chinese Food Catering Orlando Options
                                </h2>
                                <div className="w-16 h-1 bg-red-900 me-0 mb-6 mt-2"></div>

                                <p className="text-gray-700 mt-4 dark:text-white">
                                    Looking for variety? We are proud to provide halal catering and Chinese food catering services, so all guests have something to adore. With Customizable menus, we establish a dining experience that fits your event, regardless of the occasion, and is freshly prepared.
                                </p>
                                <p className="text-gray-700 mt-4 dark:text-white">
                                    This allows you to easily match various tastes and dietary requirements to have a well-rounded and inclusive menu when it comes to weddings, corporate outings, and family celebrations.
                                </p>
                                <div className="mt-6">
                                    <button className="relative flex h-[45px] cursor-pointer w-40 items-center justify-center rounded overflow-hidden bg-red-800 text-white transition-all before:absolute before:h-0 before:w-0 before:rounded-full before:bg-red-700 before:duration-500 before:ease-out hover:before:h-56 hover:before:w-56">
                                        <span className="relative z-10">Catering Menu</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative overflow-x-hidden">
                        <Image
                            className="w-40 h-40 object-contain absolute top-[-25px] left-0 z-[-1] opacity-40"
                            src={"/shared/stag1.svg"}
                            width={40}
                            height={40}
                            priority
                            alt={"Stag1"}
                        />
                        <Image
                            className="w-40 h-40 object-contain absolute bottom-[20px] right-[-10px] opacity-30 z-[-1] rotate-[180deg]"
                            src={"/shared/stag3.svg"}
                            width={40}
                            height={40}
                            priority
                            alt={"Stag1"}
                        />
                        <div className="flex flex-col lg:flex-row items-center justify-center md:gap-6 gap-6 pt-14 pb-14 max-w-6xl mx-auto px-6">
                            <div className="about-right w-full lg:w-1/2">
                                <h2 className="text-3xl md:text-4xl text-red-800 dark:text-red-800 font-semibold">
                                    Catering for Small Parties & Birthdays
                                </h2>
                                <div className="w-16 h-1 bg-red-900 me-0 mb-6 mt-2"></div>

                                <p className="text-gray-700 mt-4 dark:text-white">
                                    Whether it is a family dinner or a birthday event, we cater to all kinds of kids&apos; parties and birthday parties of any scale. Whether you are hosting children on a theme-based menu or a large party catering, we are confident that each celebration will be delicious and entertaining.
                                </p>
                                <p className="text-gray-700 mt-4 dark:text-white">
                                    Our chefs prepare crowd-pleasing favorites, including finger foods and snacks, and full meal packages, so you can host while we do the food.
                                </p>
                                <div className="mt-6">
                                    <button className="relative flex h-[45px] cursor-pointer w-40 items-center justify-center rounded overflow-hidden bg-red-800 text-white transition-all before:absolute before:h-0 before:w-0 before:rounded-full before:bg-red-700 before:duration-500 before:ease-out hover:before:h-56 hover:before:w-56">
                                        <span className="relative z-10">Catering Menu</span>
                                    </button>
                                </div>
                            </div>
                            <div className="about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center  justify-center">
                             <div className="loc-image-box">
                                <Image
                                    className="object-cover rounded-lg"
                                    src={"/shared/location/Small-Parties-&-Birthdays.webp"}
                                    width={500}
                                    height={500}
                                    priority
                                    alt={"marriage food catering"}
                                />
                                    <div className="line-left"></div>
                                <div className="line-right"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative bg-gray-50 dark:bg-[#141414]">
                        <div className="flex flex-col lg:flex-row items-center justify-center md:gap-6 gap-6 pt-14 pb-14 max-w-6xl mx-auto px-6">
                            <div className="order-2 lg:order-1 about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center  justify-center">
                            <div className="loc-image-box">
                                <Image
                                    className="object-cover rounded-lg"
                                    src={"/shared/location/Trusted-by-Families-&-Businesses-Alike-Section.webp"}
                                    width={500}
                                    height={500}
                                    priority
                                    alt={"marriage food catering"}
                                />
                                    <div className="line-left"></div>
                                <div className="line-right"></div>
                                </div>
                            </div>
                            <div className="order-1 lg:order-2 about-right w-full lg:w-1/2">
                                <h2 className="text-3xl md:text-4xl text-red-800 dark:text-red-800 font-semibold">
                                    Trusted by Families & Businesses Alike
                                </h2>
                                <div className="w-16 h-1 bg-red-900 me-0 mb-6 mt-2"></div>

                                <p className="text-gray-700 mt-4 dark:text-white">
                                    Our vision drives us to be the best wedding and corporate caterers in Orlando, with a strong brand name and goodwill among families, large corporations, and event managers throughout Florida.
                                </p>
                                <p className="text-gray-700 mt-4 dark:text-white">
                                    We dedicate each occasion with top-notch service, quality, and presentation, ensuring you just relax and sit back while we handle everything.
                                </p>
                                <p className="text-gray-700 mt-4 dark:text-white">
                                    Driving a mission to ensure not just quality food but also a memorable experience for special guests. Our consistency, professionalism, and smooth operating capabilities are what make our customers connect with us.
                                </p>
                                <div className="mt-6">
                                    <button className="relative flex h-[45px] cursor-pointer w-40 items-center justify-center rounded overflow-hidden bg-red-800 text-white transition-all before:absolute before:h-0 before:w-0 before:rounded-full before:bg-red-700 before:duration-500 before:ease-out hover:before:h-56 hover:before:w-56">
                                        <span className="relative z-10">Catering Menu</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative overflow-x-hidden">
                        <Image
                            className="w-40 h-40 object-contain absolute top-[-25px] left-0 z-[-1] opacity-40"
                            src={"/shared/stag1.svg"}
                            width={40}
                            height={40}
                            priority
                            alt={"Stag1"}
                        />
                        <Image
                            className="w-40 h-40 object-contain absolute bottom-0 right-[-20px] z-[-1] opacity-30"
                            src={"/shared/stag2.svg"}
                            width={40}
                            height={40}
                            priority
                            alt={"Stag1"}
                        />
                        <div className="flex flex-col lg:flex-row items-center justify-center md:gap-6 gap-6 pt-14 pb-14 max-w-6xl mx-auto px-6">
                            <div className="about-right w-full lg:w-1/2">
                                <h2 className="text-3xl md:text-4xl text-red-800 dark:text-red-800 font-semibold">
                                    Tray Order Menu
                                </h2>
                                <div className="w-16 h-1 bg-red-900 me-0 mb-6 mt-2"></div>

                                <p className="text-gray-700 mt-4 dark:text-white">
                                    Feel like having restaurant-quality food at your door? With our tray order menu, you can easily prepare mouth-watering meals at home, in the office, or for your upcoming event. Select from our vegetarian, halal Indian food, and chef&apos;s special dishes - all prepared fresh and served with care. Always a great choice when you have a last-minute party, office luncheon, or family dinner - just give us your order, and we will do the rest.
                                </p>
                                <p className="text-gray-700 mt-4 dark:text-white">
                                    Place an order tray so that you can enjoy hassle-free and tasty catering!
                                </p>
                                <div className="mt-6">
                                    <button className="relative flex h-[45px] cursor-pointer w-40 items-center justify-center rounded overflow-hidden bg-red-800 text-white transition-all before:absolute before:h-0 before:w-0 before:rounded-full before:bg-red-700 before:duration-500 before:ease-out hover:before:h-56 hover:before:w-56">
                                        <span className="relative z-10">Catering Menu</span>
                                    </button>
                                </div>
                            </div>
                            <div className="about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center  justify-center">
                            <div className="loc-image-box">
                                <Image
                                    className="object-cover rounded-lg"
                                    src={"/shared/location/Tray-Order-Menu-Section.webp"}
                                    width={500}
                                    height={500}
                                    priority
                                    alt={"marriage food catering"}
                                />
                                <div className="line-left"></div>
                                <div className="line-right"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative bg-gray-50 dark:bg-[#141414]">
                        <div className="flex flex-col lg:flex-row items-center justify-center md:gap-6 gap-6 pt-14 pb-14 max-w-6xl mx-auto px-6">
                            <div className="order-2 lg:order-1 about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center  justify-center">
                              <div className="loc-image-box">
                                <Image
                                    className="object-cover rounded-lg"
                                    src={"/shared/location/Restaurant-Buyout.webp"}
                                    width={500}
                                    height={500}
                                    priority
                                    alt={"marriage food catering"}
                                />
                                <div className="line-left"></div>
                                <div className="line-right"></div>
                                </div>
                            </div>
                            <div className="order-1 lg:order-2 about-right w-full lg:w-1/2">
                                <h2 className="text-3xl md:text-4xl text-red-800 dark:text-red-800 font-semibold">
                                    Restaurant Buyout
                                </h2>
                                <div className="w-16 h-1 bg-red-900 me-0 mb-6 mt-2"></div>

                                <p className="text-gray-700 mt-4 dark:text-white">
                                    Seeking a more intimate dining experience? We offer a restaurant buyout service, allowing full access to the space of Tabla to host a wedding, corporate event, or other unique celebrations. Your own personal menu, professional staff, and experience to remember.
                                </p>
                                <p className="text-gray-700 mt-4 dark:text-white">
                                    It is perfect for an intimate wedding, a private corporate event, and any other special occasion where you need a venue that is fully dedicated to you.
                                </p>
                                <p className="text-gray-700 mt-4 dark:text-white">
                                    Let Tabla Catering host your next private event at the restaurant!
                                </p>
                                <div className="mt-6">
                                    <button className="relative flex h-[45px] cursor-pointer w-40 items-center justify-center rounded overflow-hidden bg-red-800 text-white transition-all before:absolute before:h-0 before:w-0 before:rounded-full before:bg-red-700 before:duration-500 before:ease-out hover:before:h-56 hover:before:w-56">
                                        <span className="relative z-10">Catering Menu</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="why-choose-location mb-14 px-6">
                    <div className="max-w-6xl mx-auto bg-[#fffeef] dark:bg-[#1e1e1e] shadow-lg rounded-2xl overflow-hidden flex flex-col md:flex-row items-center p-6 md:p-10 relative">
                        <Image
                            className="w-40 h-40 object-contain absolute top-[-20px] right-[-10px] opacity-30 z-[0] rotate-[180deg]"
                            src={"/shared/stag3.svg"}
                            width={40}
                            height={40}
                            priority
                            alt={"Stag1"}
                        />
                        <div className="location-choose-img md:w-1/2 flex flex-col items-center text-center md:text-left">
                            <Image
                                className="w-full h-50 object-cover rounded-lg mb-4 md:mb-0"
                                src="/shared/location/Why-choose-us.webp"
                                width={800}
                                height={600}
                                alt=""
                            />
                        </div>

                        <div className="location-choose-text md:w-1/2 md:pl-10">
                            <h3 className="text-red-800 dark:text-red-800 text-2xl font-bold mb-2">Why Choose Tabla Food Catering?</h3>
                            <div className="w-16 h-1 bg-red-800 mb-4"></div>
                            <p className="text-gray-600 dark:text-gray-300 mb-2 flex items-start gap-2">
                                <TiTick className="w-8 h-5 text-red-800 mt-1" />
                                Original Indian food catering and world cuisines.
                            </p>
                            <p className="text-gray-600 dark:text-gray-300 mb-2 flex items-start gap-2">
                                <TiTick className="w-8 h-5 text-red-800 mt-1" />
                                Weddings, corporate, and private parties: flexible menus.
                            </p>
                            <p className="text-gray-600 dark:text-gray-300 mb-2 flex items-start gap-2">
                                <TiTick className="w-8 h-5 text-red-800 mt-1" />
                                Easy tray orders and restaurant buyout.
                            </p>
                            <p className="text-gray-600 dark:text-gray-300 mb-2 flex items-start gap-2">
                                <TiTick className="w-8 h-5 text-red-800 mt-1" />
                                Trusted by families, businesses, and top wedding vendors
                            </p>

                            <div className="mt-6">
                                <a href="#" className="px-5 py-3 bg-red-800 text-white rounded hover:bg-red-900 transition">
                                    Contact Us
                                </a>
                            </div>
                        </div>
                    </div>

                </section>

                <section className="wedding-area">
                    <div className="flex flex-col md:flex-row w-full wedding-inner">
                        <div className="relative w-full md:w-1/2 wedding-list">
                            <Image
                                className="w-full h-auto object-cover small-height"
                                src={"/shared/location/lets-make-small1.webp"}
                                width={400}
                                height={250}
                                priority
                                alt={"lets-make-for-wedding"}
                            />
                            <div className="overlay-img text-white">
                                <Image
                                    className="w-full h-auto object-cover small-height"
                                    src={"/shared/location/lets-make-small2.webp"}
                                    width={400}
                                    height={250}
                                    priority
                                    alt={"wedding favors"}
                                />
                                <div className="overlay-text">
                                    <h2 className="text-xl md:text-2xl font-bold mb-2">
                                        Let&apos;s Make Your Event Delicious!
                                    </h2>
                                    <div className="border-t border-yellow-300 w-10 my-2"></div>
                                    <p className="text-sm md:text-base mb-4">
                                        Providing the best catering food for weddings, corporate functions, and personal events throughout Orlando.
                                    </p>
                                    <p className="text-sm md:text-base mb-0">
                                        Make your next party a feast to remember - you can book your event with Tabla Catering just by giving us a call or requesting a quote.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="w-full md:w-1/2 swiper-area">
                            <Carousel slides={slides} />
                        </div>
                    </div>
                </section>

                <AccordionList accordionData={accordionData} />

            </Layout>
        </>
    )
}