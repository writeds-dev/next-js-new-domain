// components/Faq/index.tsx
import "./index.scss";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Link from "next/link";
import { useState } from "react";

export interface AccordionItem {
  question: string;
  answer: string;
  cta?: {
    label: string;
    href: string;
  };
}

export interface FaqProps {
  title?: string;
  items: AccordionItem[];
}

export default function Faq({ title = "FAQ", items }: FaqProps) {
  const [expanded, setExpanded] = useState<number | false>(0);

  const handleChange = (panel: number) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <section id="faq" className="faq-area pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-red-900 uppercase">{title}</h2>
        <div className="w-16 h-1 bg-red-900 mx-auto mb-6 mt-2" />

        {items.map((item, index) => (
          <Accordion
            key={item.question}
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
              <Typography component="div">{item.answer}</Typography>
              {item.cta && (
                <div className="mt-2">
                  <Link
                    href={item.cta.href}
                    className="px-3 py-2 btn-bg-dark-pink text-white rounded text-[14px] font-bold"
                  >
                    {item.cta.label}
                  </Link>
                </div>
              )}
            </AccordionDetails>
          </Accordion>
        ))}
      </div>
    </section>
  );
}
