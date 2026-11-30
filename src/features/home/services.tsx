import { SERVICES } from "@/content/services";
import type { Dictionary } from "@/i18n/dictionaries";
import { EdgeEars } from "@/shared/components/ears";
import { PageSection } from "@/shared/components/page";

/** Each service in a hairline card whose top edge lights, with its ears, under the pointer. */
export function Services({ t }: { t: Dictionary }) {
  return (
    <PageSection id="services" title={t.services.title} note={t.services.note}>
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
        {SERVICES.map((service) => {
          const text = t.services.items[service.id];
          return (
            <article
              key={service.id}
              className="perk-edge group flex min-w-0 flex-col rounded-[20px] border-[1.5px] border-rule p-2.5 pb-6 [--edge-inset:22px]"
            >
              <EdgeEars />
              <figure className="m-0 flex flex-col gap-2">
                <div className="aspect-[2/1] overflow-hidden rounded-xl bg-track">
                  {(["light", "dark"] as const).map((theme) => (
                    <img
                      key={theme}
                      src={`/services/${service.shot}-${theme}.webp`}
                      alt=""
                      width={1920}
                      height={960}
                      loading="lazy"
                      decoding="async"
                      className={`only-${theme} perk-shot size-full object-cover object-top-left`}
                    />
                  ))}
                </div>
                <figcaption className="px-3 font-mono text-11 text-faint">
                  {service.tool}
                </figcaption>
              </figure>
              <h3 className="m-0 mx-3 mt-4 font-display text-22 font-normal tracking-[0.02em]">
                {text.title}
              </h3>
              <p className="m-0 mx-3 mt-2 text-15 leading-[1.55] text-muted">{text.lead}</p>
              <p className="m-0 mx-3 mt-2.5 text-14 leading-[1.7] text-pretty text-faint">
                {text.detail}
              </p>
            </article>
          );
        })}
      </div>
    </PageSection>
  );
}
