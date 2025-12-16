import React from 'react';
interface Testimonial {
    quote: string;
    name: string;
}
interface TestimonialCardProps {
    testimonial: Testimonial;
}
const QuoteIcon = ({ className = "w-10 h-10 text-red-700 mb-4" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 17h3l2-4V7H5v6l2 4zm8 0h3l2-4V7h-6v6l2 4z" />
    </svg>
);

// Function to infer event type from the quote for the subtitle
const inferEventType = (quote: string): string => {
    if (quote.toLowerCase().includes("wedding") || quote.toLowerCase().includes("bride") || quote.toLowerCase().includes("groom")) {
        return "Wedding & Reception";
    }
    if (quote.toLowerCase().includes("corporate") || quote.toLowerCase().includes("team") || quote.toLowerCase().includes("conference")) {
        return "Corporate Event";
    }
    if (quote.toLowerCase().includes("community") || quote.toLowerCase().includes("large event")) {
        return "Large Community Event";
    }
    return "Private Celebration";
};
const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
    const eventType = inferEventType(testimonial.quote);
    
    return (
        <div className="bg-white  rounded-xl shadow-lg border-b-8 border-red-700 p-8 flex flex-col h-full transform transition duration-300 hover:shadow-xl hover:-translate-y-1">
            <QuoteIcon />
            <p className="text-gray-700 text-lg leading-relaxed mb-6 flex-grow">
                {testimonial.quote} 
            </p>
            <div className="text-center pt-4 border-t border-gray-100 mt-auto">
                <p className="text-lg font-semibold text-red-700 mb-1">
                    {eventType}
                </p>
                <p className="text-sm text-gray-500 font-medium">
                    {testimonial.name}
                </p>
            </div>
        </div>
    );
}

const TestimonialSection: React.FC = () => {
    const testimonials: Testimonial[] = [
        {
            quote: `We partnered with Tabla Indian Catering for a large community event with over 400 guests, and the experience exceeded expectations at every level. The professionalism, organization, and attention to detail were outstanding. Every dish delivered authentic Indian flavors. The goat biryani, Rogan Josh, pav bhaji, and pani puri live stations were a huge hit.`,
            name: "Shaila Singh",
        },
        {
            quote: `We hired Tabla Catering for our wedding in Orlando, and the experience was seamless from start to finish. The food was phenomenal — guests are still talking about the Butter Chicken, Paneer Tikka, and beautifully presented appetizers. What truly stood out was the personalized service and attention to detail. For anyone seeking elevated wedding catering with flawless execution, Tabla is the clear choice.`,
            name: "Mike Jones",
        },
        {
            quote: `Tabla catered our wedding and absolutely impressed every single guest. The quality, variety, and presentation were outstanding. Even our other vendors commented on how exceptional the food was. The chaat food station was a showstopper, and they handled halal, vegetarian, and gluten-free needs effortlessly. Professional, responsive, and a joy to work with.`,
            name: "Katherine Quintero",
        },
    ];

    return (
        <section className=" py-16  sm:py-20 lg:py-28 px-4 sm:px-6">
            <div className=" mx-auto">
              
                <div className="text-center mb-16 sm:mb-20">
                    <div className="inline-flex items-center gap-2 bg-white text-red-800 px-4 py-2 rounded-full text-sm font-semibold border border-red-200 mb-4 shadow-md">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                        Trusted Nationwide
                    </div>
                    <h2 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold text-gray-800 dark:text-white mb-4">
                        What Guests Say About <span className="text-red-700">Tabla Catering</span>
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-white max-w-3xl mx-auto">
                        Over 10,000+ guests served and counting.Tabla Catering is the go-to choice for authentic Indian cuisine catering nationwide. <span className="font-bold text-gray-900 dark:text-gray-100">Lock in your date before it's gone.</span>
                    </p>
                </div>
                
                {/* Testimonial Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <TestimonialCard key={index} testimonial={testimonial} />
                    ))}
                </div>
                
                {/* CTA Button */}
                <div className="text-center mt-16 sm:mt-20">
                    <button className="bg-red-700 text-white px-10 sm:px-12 py-4 sm:py-5 text-lg font-bold rounded-full hover:bg-red-800 transition-colors duration-300 shadow-xl flex items-center gap-2 mx-auto">
                        Check Availability & Get Pricing Now
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </button>
                </div>
            </div>
        </section>
    );
}

export default TestimonialSection;