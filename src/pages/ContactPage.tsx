import React from "react";
import { motion } from "framer-motion";
import { Button } from "../components/Common";
import { Hero } from "../components/Hero";
import { useGhlFormEmbed } from "../hooks/useGhlFormEmbed";
import {
  GHL_CONTACT_FORM_HEIGHT_PX,
  GHL_CONTACT_FORM_ID,
  GHL_CONTACT_FORM_IFRAME_ID,
  GHL_CONTACT_FORM_URL,
} from "../constants/ghl";
import { Screen } from "../components/Screen";

const CONTACT_EMAIL = "mariaamiouni@gmail.com";

export const ContactPage: React.FC = () => {
  useGhlFormEmbed();

  return (
    <main className="bg-paper overflow-hidden">
      <Hero
        eyebrow="Contact"
        title="Message"
        accent="me."
        quote={'"A space held in truth, where your becoming is honored."'}
        text="Share what is on your heart. I will respond as soon as I can."
        actions={
          <>
            <a href="#message" className="contents">
              <Button variant="sage">Send a Message</Button>
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="contents">
              <Button variant="outline" className="!border-white !text-white hover:!bg-white hover:!text-forest">
                Email Instead
              </Button>
            </a>
          </>
        }
      />

      <Screen id="message" className="bg-forest px-4 sm:px-8 border-t border-cream/10">
        <div className="container mx-auto max-w-2xl">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative w-full z-20"
            >
              <div className="relative overflow-hidden rounded-lg border border-cream/15 shadow-2xl bg-cream/95 p-1.5 ring-1 ring-cream/20">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-sage/40 to-transparent"
                  aria-hidden
                />
                <div className="rounded-[4px] border border-forest/10 bg-white overflow-hidden">
                  <p className="px-5 pt-5 pb-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-forest/45">
                    Send a message
                  </p>
                  <div
                    className="relative w-full overflow-hidden px-2 pb-2"
                    style={{ minHeight: GHL_CONTACT_FORM_HEIGHT_PX }}
                  >
                    <iframe
                      src={GHL_CONTACT_FORM_URL}
                      title="Contact Form"
                      id={GHL_CONTACT_FORM_IFRAME_ID}
                      data-layout="{'id':'INLINE'}"
                      data-trigger-type="alwaysShow"
                      data-trigger-value=""
                      data-activation-type="alwaysActivated"
                      data-activation-value=""
                      data-deactivation-type="neverDeactivate"
                      data-deactivation-value=""
                      data-form-name="Contact Form"
                      data-height={String(GHL_CONTACT_FORM_HEIGHT_PX)}
                      data-layout-iframe-id={GHL_CONTACT_FORM_IFRAME_ID}
                      data-form-id={GHL_CONTACT_FORM_ID}
                      className="block w-full bg-transparent"
                      style={{
                        width: "100%",
                        height: GHL_CONTACT_FORM_HEIGHT_PX,
                        minHeight: GHL_CONTACT_FORM_HEIGHT_PX,
                        border: "none",
                        borderRadius: 3,
                      }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Screen>
    </main>
  );
};
