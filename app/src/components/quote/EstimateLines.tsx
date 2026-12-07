import { formatMoney } from "@/lib/format"
import type { Estimate } from "@/lib/types"

/** The itemized cost rows, then Total and Per Shirt. Used by EstimateCard and Receipt. */
export function EstimateLines({ estimate }: { estimate: Pick<Estimate, "lines" | "totalCents" | "perShirtCents"> }) {
  return (
    <table className="w-full text-left text-base">
      <caption className="sr-only">Itemized estimate</caption>
      <tbody>
        {estimate.lines.map((line) => (
          <tr key={line.kind} className="border-b">
            <th scope="row" className="py-3 pr-4 align-top font-normal">
              <span className="block font-medium">{line.label}</span>
            </th>
            <td className="py-3 text-right align-top font-semibold whitespace-nowrap tabular-nums">
              {formatMoney(line.cents)}
            </td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row" className="pt-4 align-baseline font-bold">
            Total
          </th>
          <td className="pt-4 text-right align-baseline text-2xl font-extrabold whitespace-nowrap tabular-nums">
            {formatMoney(estimate.totalCents)}
          </td>
        </tr>
        <tr className="text-sm text-muted-foreground">
          <th scope="row" className="pt-1 font-normal">
            Per Shirt
          </th>
          <td className="pt-1 text-right whitespace-nowrap tabular-nums">{formatMoney(estimate.perShirtCents)}</td>
        </tr>
      </tfoot>
    </table>
  )
}
