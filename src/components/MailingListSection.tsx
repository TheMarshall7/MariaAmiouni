import React from "react";
import { Mail } from "lucide-react";
import { useGhlFormEmbed } from "../hooks/useGhlFormEmbed";
import {
  GHL_MAILING_LIST_FORM_HEIGHT_PX,
  GHL_MAILING_LIST_FORM_ID,
  GHL_SANCTUARY_LIST_FORM_URL,
  getPilgrimageWaitlistForm,
} from "../constants/ghl";
import { FadeIn } from "./Common";
import { Screen } from "./Screen";
import { FloatingSpecks } from "./FloatingSpecks";

/**
 * Email capture via GHL embed (fields live inside the iframe).
 * Form id / height: ../constants/ghl.ts (`GHL_MAILING_LIST_FORM_ID`, `GHL_MAILING_LIST_FORM_HEIGHT_PX`).
 */
const defaultIframeId = `inline-${GHL_MAILING_LIST_FORM_ID}`;

export type MailingListSectionProps = {
  /** When set, shows pilgrimage waitlist copy (e.g. "Egypt", "France"). */
  pilgrimageName?: string;
};

export const MailingListSection: React.FC<MailingListSectionProps> = ({ pilgrimageName }) => {
  useGhlFormEmbed();

  const isPilgrimage = Boolean(pilgrimageName);
  const pilgrimageForm = pilgrimageName ? getPilgrimageWaitlistForm(pilgrimageName) : null;

  const formId = pilgrimageForm?.formId ?? GHL_MAILING_LIST_FORM_ID;
  const formUrl = pilgrimageForm?.formUrl ?? GHL_SANCTUARY_LIST_FORM_URL;
  const formHeightPx = pilgrimageForm?.heightPx ?? GHL_MAILING_LIST_FORM_HEIGHT_PX;
  const iframeId =
    pilgrimageForm?.iframeId ??
    (isPilgrimage
      ? `${defaultIframeId}-pilgrimage-${pilgrimageName!.toLowerCase().replace(/\s+/g, "-")}`
      : defaultIframeId);

  const eyebrow = isPilgrimage ? "Pilgrimage waitlist" : "Letters from the threshold";
  const formTitle = pilgrimageForm?.title ?? (isPilgrimage ? "Join the waitlist" : "Mailing List");
  const formName = pilgrimageForm?.formName ?? formTitle;
  const formLabel = isPilgrimage ? "Your email" : "Your details";

  return (
    <>
    <Screen id={isPilgrimage ? "waitlist" : undefined} className="px-4 sm:px-8 bg-cream" tail>
      <FloatingSpecks topLeft={16} />

      <div className="container mx-auto w-full max-w-6xl relative z-10">
        <FadeIn>
          <div className="relative overflow-hidden rounded-sm bg-gradient-to-br from-[#06493d] to-forest text-cream px-3 py-12 sm:px-12 md:py-[clamp(2rem,7svh,5rem)] shadow-[0_40px_90px_-40px_rgba(2,69,59,0.65)] grid gap-14 lg:grid-cols-12 lg:gap-0 lg:items-stretch">
            {/* Left: narrative */}
            <div className="relative px-3 sm:px-0 lg:col-span-5 flex flex-col justify-center pr-0 lg:pr-12 lg:border-r lg:border-cream/15">
              <div className="h-px w-16 md:w-20 bg-gradient-to-r from-transparent via-gold/70 to-transparent mb-[clamp(1rem,3.5svh,2.5rem)]" aria-hidden />

              <div className="inline-flex items-center gap-3 text-[9px] tracking-[0.55em] uppercase font-semibold text-sage mb-[clamp(1rem,3svh,2rem)]">
                <span className="h-px w-6 bg-gradient-to-r from-transparent to-gold/50" aria-hidden />
                <Mail className="w-3.5 h-3.5 text-gold/90" strokeWidth={1.25} aria-hidden />
                <span>{eyebrow}</span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[min(3.5rem,8svh)] xl:text-[min(4.5rem,9svh)] font-medium text-cream tracking-tight leading-[0.95] text-left">
                {isPilgrimage ? (
                  <>
                    Join the{" "}
                    <span className="font-serif italic font-light text-sage tracking-tight">
                      waitlist
                    </span>
                  </>
                ) : (
                  <>
                    Join the{" "}
                    <span className="font-serif italic font-light text-sage tracking-tight">
                      Sanctuary
                    </span>
                  </>
                )}
              </h2>

              <p className="mt-[clamp(1rem,3svh,2rem)] text-lg md:text-[clamp(1rem,2.2svh,1.25rem)] font-light text-cream/85 leading-[1.75] tracking-wide max-w-md">
                {isPilgrimage ? (
                  <>
                    Be first to hear when the <strong className="font-medium text-cream">{pilgrimageName}</strong>{" "}
                    pilgrimage opens: dates, pricing, and how to reserve your place. Delivered with intention, never
                    noise.
                  </>
                ) : (
                  <>
                    Receive transmissions, updates, and invitations to upcoming experiences, delivered with intention,
                    never noise.
                  </>
                )}
              </p>

              <p className="mt-[clamp(1rem,3.5svh,2.5rem)] text-[10px] tracking-[0.28em] uppercase font-medium text-cream/60 max-w-sm leading-relaxed">
                Unsubscribe anytime · your inbox stays yours
              </p>
            </div>

            {/* Right: form */}
            <div className="relative lg:col-span-7 flex flex-col justify-center pl-0 lg:pl-12">
              <div className="relative w-full max-w-xl mx-auto lg:ml-auto lg:mr-0">
                <div className="rounded-sm bg-white text-ink p-2 sm:p-4 md:p-6 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.6)]">
                  <p className="mb-4 px-2 pt-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-forest">
                    {formLabel}
                  </p>
                  <div className="relative w-full overflow-hidden rounded-sm" style={{ minHeight: formHeightPx }}>
                        <iframe
                          src={formUrl}
                          title={formTitle}
                          id={iframeId}
                          data-layout="{'id':'INLINE'}"
                          data-trigger-type="alwaysShow"
                          data-trigger-value=""
                          data-activation-type="alwaysActivated"
                          data-activation-value=""
                          data-deactivation-type="neverDeactivate"
                          data-deactivation-value=""
                          data-form-name={formName}
                          data-height={String(formHeightPx)}
                          data-layout-iframe-id={iframeId}
                          data-form-id={formId}
                          style={{
                            width: "100%",
                            height: formHeightPx,
                            minHeight: formHeightPx,
                            border: "none",
                            borderRadius: 3,
                          }}
                        />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </Screen>
    {/* Extra room before the footer. */}
    <div aria-hidden className="-mt-px h-[clamp(3rem,9svh,6rem)] bg-cream" />
    </>
  );
};
