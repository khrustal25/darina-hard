import { comparison, tariffs } from "@/data/courses";
import { formatPrice } from "@/lib/format";

export function ComparisonTable() {
  const [mono, master, vip] = tariffs;
  const rows = [
    {
      label: "Стоимость",
      mono: formatPrice(mono.price),
      master: formatPrice(master.price),
      vip: formatPrice(vip.price),
    },
    ...comparison,
  ];

  return (
    <div className="-mx-5 overflow-x-auto sm:mx-0">
      <table className="w-full min-w-[36rem] border-collapse text-left text-[13px] sm:text-sm">
        <caption className="sr-only">Сравнение тарифов Mono, Master и VIP</caption>
        <thead>
          <tr className="border-b border-graphite/20">
            <th
              scope="col"
              className="sticky left-0 z-10 w-[28%] bg-ivory py-4 pr-3 pl-5 font-normal tracking-[0.08em] text-taupe uppercase sm:w-[22%] sm:pl-0"
            >
              Параметр
            </th>
            <th scope="col" className="px-3 py-4 text-center font-display text-xl leading-none font-light uppercase sm:px-4 sm:text-2xl">
              Mono
            </th>
            <th scope="col" className="px-3 py-4 text-center font-display text-xl leading-none font-light uppercase sm:px-4 sm:text-2xl">
              Master
            </th>
            <th scope="col" className="px-3 py-4 pr-5 text-center font-display text-xl leading-none font-light uppercase sm:px-4 sm:pr-0 sm:text-2xl">
              VIP
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-graphite/10">
              <th
                scope="row"
                className="sticky left-0 z-10 bg-ivory py-3.5 pr-3 pl-5 align-top font-normal text-taupe sm:py-4 sm:pl-0"
              >
                {row.label}
              </th>
              <td className="px-3 py-3.5 align-top text-center leading-5 text-graphite sm:px-4 sm:py-4 sm:leading-6">
                {row.mono}
              </td>
              <td className="px-3 py-3.5 align-top text-center leading-5 text-graphite sm:px-4 sm:py-4 sm:leading-6">
                {row.master}
              </td>
              <td className="px-3 py-3.5 pr-5 align-top text-center leading-5 text-graphite sm:px-4 sm:py-4 sm:pr-0 sm:leading-6">
                {row.vip}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
