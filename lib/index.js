import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "库存周转";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "inventory_turnover",
    description: "库存周转：按参数精确计算，返回详细结果。",
    parameters: {"period_sales":{"type":"number","required":true,"description":"期间销售额（元）"},"avg_inventory":{"type":"number","required":true,"description":"平均库存额（元）"},"period_days":{"type":"number","description":"期间天数，默认30"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const sales = Number(a.period_sales), avgInv = Number(a.avg_inventory), days = Number(a.period_days || 30);
  const turnover = avgInv > 0 ? sales / avgInv : 0;
  const turnDays = turnover > 0 ? days / turnover : Infinity;
  return { output: { period_sales: sales, avg_inventory: avgInv, period_days: days, turnover_ratio: r2(turnover), turnover_days: turnDays === Infinity ? "∞" : r2(turnDays), note: "库存周转率=期间销售额/平均库存；周转天数=期间天数/周转率。服装等快消建议周转天数<60天。" } };
})(args),
  }));
}

export { apply, inject, name };
