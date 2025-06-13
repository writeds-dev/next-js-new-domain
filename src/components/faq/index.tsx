import "./index.scss";
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Link from "next/link";
import { useState } from "react";

interface AccordionItem {
  question: string;
  answer: string;
}

const accordionData: AccordionItem[] = [
  {
    question: "What types of events do you cover under Indian Catering Services?",
    answer: "We cater to private events such as birthday parties, baby showers, and anniversaries, as well as wedding ceremonies like haldi, sangeet, and reception, corporate events, and conventions.",
  },
  {
    question: "Where can I find Corporate Catering in Usa for business events?",
    answer: "We offer corporate catering for meetings, lunches, and large corporate events throughout Orlando.",
  },
  {
    question: "Do you offer Indian Food Catering for small and large gatherings?",
    answer: "Absolutely! We provide Indian food catering for both small parties and large-scale events with tailored menus based on your preferences.",
  },
  {
    question: "Do you provide catering services near me?",
    answer: "Though we are based in Orlando, we offer nationwide catering services. Contact us to check the feasibility of our services for your location.",
  },
  {
    question: "How far in advance should I book catering services?",
    answer: "We recommend booking at least four weeks in advance. For weddings and large events, early booking is preferred.",
  },
  {
    question: "Do you offer tastings before finalizing the menu?",
    answer: "Yes! You can schedule a complimentary tasting to sample our dishes before finalizing your booking.",
  },
  {
    question: "How can I book your catering services?",
    answer: "Visit our website & fill out a form, call us at 407-726-4020, or email us at events@tablacuisine.com to reach us and secure our services for your special day!",
  },
  {
    question: "What cities does Tabla Catering serve?",
    answer: "We provide catering services in Miami, Jacksonville, Gainesville, Daytona Beach, Kissimmee, Winter Park, Lake Nona, Oviedo, Clearwater Beach and Fort Lauderdale, offering customized menus for weddings, corporate events, and private parties.",
  },
  {
    question: "Do you offer breakfast catering in USA and surrounding areas?",
    answer: "Yes! Our breakfast catering services in Orlando, Kissimmee, and Daytona Beach feature delicious Indian and continental options perfect for corporate meetings and private gatherings.",
  },
  {
    question: "What options do you have for small party catering in Usa?",
    answer: "Our small party catering services in Orlando, FL, USA, Winter Park, and Lake Nona include customized menus, setup, and optional serving staff to ensure a seamless experience.",
  },
  {
    question: "Can we customize our catering menu?",
    answer: "Absolutely! We provide personalized catering menus in all our service areas, including Miami, Jacksonville, and Fort Lauderdale, based on dietary needs and event requirements.",
  },
  {
    question: "How early should I book catering for my event?",
    answer: "We recommend booking at least 4–6 weeks in advance for weddings and large events, while small gatherings can be arranged with 1–2 weeks’ notice.",
  },
];

export default function Faq() {

  const [expanded, setExpanded] = useState<number | false>(0);

  const handleChange = (panel: number) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <>
      {/* FAQ Section */}

      <section id="faq" className="faq-area pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-red-900 uppercase">
            FAQ
          </h2>
          <div className="w-16 h-1 bg-red-900 mx-auto mb-6 mt-2">
          </div>


          {accordionData.map((item, index) => (
            <Accordion
              key={item?.question}
              expanded={expanded === index}
              onChange={handleChange(index)}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`panel${index}-content`}
                id={`panel${index}-header`}
              >
                <Typography component="span">{item.question}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                {item.answer}
                {index === 0 && (
                  <div className="mt-2">
                    <Link href="#home" className="px-3 py-2 btn-bg-dark-pink text-white rounded text-[14px] font-bold">
                      INQUIRE TODAY
                    </Link>
                  </div>
                )}
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </section>
    </>
  )
}