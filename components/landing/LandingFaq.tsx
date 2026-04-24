"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is Postly?",
    a: "Postly is an AI-assisted workspace for drafting social posts. You describe what you want, pick platform, tone, and output language, then get several long-form style variations you can edit and copy.",
  },
  {
    q: "Which platforms are supported?",
    a: "Instagram, LinkedIn, X, and Facebook. Prompts are tuned so each batch fits how people actually post on that network.",
  },
  {
    q: "Can I edit what the AI writes?",
    a: "Yes. Every variation opens in an inline editor with a live character count. Your edits stay when you copy or use Improve / Regenerate on a single card.",
  },
  {
    q: "Is my data stored on a server?",
    a: "This MVP uses Clerk for accounts and calls Groq through a secure API route so your API key never hits the browser. Drafts and generation history are saved locally in your browser unless you add a backend later.",
  },
  {
    q: "Do I need a Groq API key?",
    a: "Yes. Add GROQ_API_KEY to your environment so the server can generate content. Without it, generation routes will error until configured.",
  },
];

export function LandingFaq() {
  const [open, setOpen] = useState<string[]>([]);

  return (
    <Accordion
      value={open}
      onValueChange={setOpen}
      className="divide-y divide-border/60 rounded-2xl border border-border/60 bg-card/50 px-1"
    >
      {faqs.map((item, i) => (
        <AccordionItem key={item.q} value={`faq-${i}`} className="border-0 px-3">
          <AccordionTrigger className="py-4 text-base font-medium hover:no-underline">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground">
            <p>{item.a}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
