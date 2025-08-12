
// export const accordionData = [
//   {
//     question:
//       "Do you provide full-service Indian wedding catering for all events?",
//     answer:
//       "Absolutely! We specialize in Indian wedding catering for all types of wedding celebrations—from the Haldi and Sangeet to the main wedding ceremony and the wedding reception catering. Whether you need buffet-style service or plated dinners, our team ensures a smooth and flavorful experience.",
//   },
//   {
//     question:
//       "Can you help us connect with other wedding vendors and Indian wedding planners?",
//     answer:
//       "Yes, we work closely with a network of trusted wedding vendors and Indian wedding planners to ensure your event is perfectly coordinated. We can help you connect with decorators, photographers, DJs, and more to match your theme and culture.",
//   },
//   {
//     question: "Do you offer catering at Indian wedding venues?",
//     answer:
//       "Definitely. We are familiar with many popular Indian wedding venues in the area and can easily coordinate with them to provide seamless service. Whether your celebration is in a banquet hall or an outdoor setting, our team adapts to the venue layout for a perfect catering setup.",
//   },
//   {
//     question: "Do you offer private event catering for smaller gatherings?",
//     answer:
//       "Yes, we provide private event catering for engagement parties, mehndi nights, anniversaries, and more. Whether it’s an intimate family gathering or a lively pre-wedding bash, we’ll tailor the menu and service to fit your occasion.",
//   },
//   {
//     question: "Are your wedding catering packages affordable?",
//     answer:
//       "We offer affordable wedding catering options without compromising on quality. As affordable caterers for weddings, we design custom packages to fit different budgets, guest sizes, and menu preferences—always with premium ingredients and exceptional service.",
//   },
//   {
//     question:
//       "Can we customize our wedding menu based on regional Indian cuisine?",
//     answer:
//       "Of course! We offer custom wedding menus that include a wide range of regional flavors—North Indian, South Indian, Gujarati, and more. You can also add halal wedding catering, vegan, or gluten-free options depending on your needs.",
//   },
//   {
//     question: "What types of food do you serve for wedding receptions?",
//     answer:
//       "For your wedding reception, we can create everything from traditional marriage food to modern fusion dishes. Think flavorful curries, Indo-Chinese starters, tandoori platters, desserts like Gulab Jamun—and even live cooking stations for added flair.",
//   },
//   {
//     question: "Do you collaborate with other catering vendors?",
//     answer:
//       "Yes, if you're working with multiple catering vendors or need specific dietary services, we’re happy to coordinate. Our goal is to ensure your guests enjoy a unified and seamless food experience, no matter the size or scale of your event.",
//   },
//   {
//     question:
//       "What makes Tabla Catering different from other wedding caterers?",
//     answer:
//       "We combine over 15 years of experience, passion for Indian cuisine, and attention to detail to deliver unmatched wedding food catering. Our personalized service, cultural understanding, and dedication to excellence make us a preferred choice among wedding caterers in the area.",
//   },
//   {
//     question:
//       "Do you offer wedding catering services in multiple areas of Florida?",
//     answer:
//       "Yes! Tabla Catering proudly provides wedding catering services across many areas of Florida, including Miami, Jacksonville, Gainesville, Daytona Beach, Kissimmee, Winter Park, Lake Nona, Oviedo, Clearwater Beach, and Fort Lauderdale.",
//   },
//   {
//     question: "How do we get started with planning our catering services?",
//     answer:
//       "It's easy! Just contact us with your event details. We’ll schedule a consultation to discuss your vision, budget, and food preferences. From there, we’ll craft a tailored plan to make your Indian wedding catering stress-free and delicious.",
//   },
// ];

export default function AccordionList({accordionData}:any) {
  return (
    <section id="faq" className="faq-area pb-16 mt-10">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-red-900 uppercase">FAQ</h2>
        <div className="w-16 h-1 bg-red-900 mx-auto mb-6 mt-2"></div>

        {accordionData.map((item: any) => (
          <details key={item.question} className="mb-4 border border-gray-200 rounded-lg p-4">
            <summary className="cursor-pointer font-semibold text-lg">
              <h3 className="inline">
              {item.question}
              </h3>
            </summary>
            <div className="mt-2 text-gray-700 dark:text-white" dangerouslySetInnerHTML={{ __html: item.answer }}></div>
          </details>
        ))}
      </div>
    </section>
  );
}