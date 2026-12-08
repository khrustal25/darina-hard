import { ButtonLink } from "@/components/ui/ButtonLink";
import { bonusNote, tariffs } from "@/data/courses";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Tariff } from "@/types/content";

const topicByTariff: Record<Tariff["id"], string> = {
  mono: "mono",
  master: "master",
  vip: "education-vip",
};

export function TariffBoard() {
  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
        {tariffs.map((tariff) => {
          const dark = tariff.theme === "espresso";
          return (
            <article
              key={tariff.id}
              className={cn(
                "flex h-full flex-col border p-6 sm:p-8",
                tariff.theme === "sand" && "border-graphite/10 bg-sand",
                tariff.theme === "beige" && "border-graphite/10 bg-beige",
                dark && "border-espresso bg-espresso text-ivory",
              )}
            >
              <p className={cn("text-[11px] tracking-[0.24em] uppercase", dark ? "text-ivory/60" : "text-taupe")}>
                Тариф
              </p>
              <h3 className="mt-4 font-display text-5xl leading-none font-light uppercase">{tariff.name}</h3>
              <p className={cn("mt-4 min-h-12 text-sm leading-6", dark ? "text-ivory/75" : "text-taupe")}>
                {tariff.lead}
              </p>
              <p className="mt-8 font-display text-[2.6rem] leading-none font-light">{formatPrice(tariff.price)}</p>
              <ul className={cn("mt-8 space-y-2 border-t pt-6 text-sm leading-6", dark ? "border-ivory/20" : "border-graphite/15")}>
                {tariff.schedule.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <details className={cn("group mt-6 border-t pt-4", dark ? "border-ivory/20" : "border-graphite/15")}>
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-sm">
                  Состав программы
                  <span aria-hidden="true" className="font-display text-xl transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-5 space-y-6">
                  {tariff.groups.map((group) => (
                    <div key={group.title}>
                      <p className="text-[11px] tracking-[0.18em] uppercase">{group.title}</p>
                      <ul className={cn("mt-3 space-y-2 text-sm leading-6", dark ? "text-ivory/80" : "text-graphite")}>
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase">Включено</p>
                    <ul className={cn("mt-3 space-y-2 text-sm leading-6", dark ? "text-ivory/80" : "text-graphite")}>
                      {tariff.includes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
              <div className={cn("mt-6 border-t pt-6", dark ? "border-ivory/20" : "border-graphite/15")}>
                <p className={cn("text-[11px] tracking-[0.18em] uppercase", dark ? "text-ivory/60" : "text-taupe")}>
                  Бонусы без рассрочки
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6">
                  {tariff.bonuses.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              {tariff.installment ? (
                <div className={cn("mt-6 border-t pt-6 text-sm leading-6", dark ? "border-ivory/20 text-ivory/80" : "border-graphite/15")}>
                  <p>{tariff.installment.label}</p>
                  <p className="mt-3 text-xs leading-5 opacity-80">{tariff.installment.disclaimer}</p>
                </div>
              ) : null}
              <ButtonLink
                href={`/contacts?topic=${topicByTariff[tariff.id]}`}
                variant={dark ? "inverse" : "primary"}
                className="mt-auto w-full pt-8"
              >
                Записаться
              </ButtonLink>
            </article>
          );
        })}
      </div>
      <p className="mt-8 max-w-2xl text-sm leading-6 text-taupe">{bonusNote}</p>
    </div>
  );
}
