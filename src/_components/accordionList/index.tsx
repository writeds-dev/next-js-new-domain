export default function AccordionList({accordionData}:any) {
  return (
    <section id="faq" className="faq-area pb-16 mt-10">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-red-900 dark:text-red-700 uppercase">FAQ</h2>
        <div className="w-16 h-1 bg-red-900 mx-auto mb-6 mt-2"></div>

        {accordionData.map((item: any) => (
          <details key={item.question} className="mb-4 border border-gray-200 rounded-lg p-4">
            <summary className="cursor-pointer font-semibold text-lg">
              <h3 className="inline">
              {item.question}
              </h3>
            </summary>
            <div className="mt-2 text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: item.answer }}></div>
          </details>
        ))}
      </div>
    </section>
  );
}