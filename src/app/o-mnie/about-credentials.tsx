"use client";

import Image from "next/image";
import { Award, ChevronDown } from "lucide-react";
import { useState } from "react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const documents = [
  {
    title: "Certyfikat coachingu",
    href: "/documents/Cert_Coaching.jpg",
    image: "/documents/Cert_Coaching.jpg",
  },
  {
    title: "CBST",
    href: "/documents/CBST.pdf",
    image: "/documents/CBST.png",
  },
];

export function AboutCredentials() {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="space-y-4">
      <CollapsibleTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="w-full justify-between sm:w-auto"
          aria-expanded={open}
        >
          <span className="inline-flex items-center gap-2">
            <Award aria-hidden="true" />
            {open ? "Ukryj certyfikaty" : "Pokaż certyfikaty"}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </Button>
      </CollapsibleTrigger>

      <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        <div className="grid gap-6 border-t border-border/70 pt-5">
          {documents.map((document) => (
            <Dialog key={document.href}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="group block text-left"
                  aria-label={`Powiększ dokument: ${document.title}`}
                >
                  <span className="relative block aspect-[9/7] overflow-hidden rounded-md border bg-background">
                    <Image
                      src={document.image}
                      alt={document.title}
                      fill
                      sizes="(min-width: 768px) 760px, 100vw"
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                  </span>
                </button>
              </DialogTrigger>
              <DialogContent className="max-h-[92dvh] max-w-[min(94vw,1100px)] overflow-y-auto p-3 sm:p-4">
                <DialogTitle className="sr-only">{document.title}</DialogTitle>
                <DialogDescription className="sr-only">
                  Powiększony podgląd dokumentu.
                </DialogDescription>
                <div className="relative aspect-[9/7] w-full overflow-hidden rounded-md bg-background">
                  <Image
                    src={document.image}
                    alt={document.title}
                    fill
                    sizes="94vw"
                    className="object-contain"
                  />
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
