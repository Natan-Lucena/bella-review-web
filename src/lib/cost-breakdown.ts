import type { CostBreakdownEntry } from "../types/cost-stats";

export type CostBreakdownChartRow = { category: string; review: number; comment_reply: number };

// Agrupa por categoria preservando a ordem de chegada de `breakdown`.
export function pivotByCategory(breakdown: CostBreakdownEntry[]): CostBreakdownChartRow[] {
  let result: any[] = [];
  for (let i = 0; i < breakdown.length; i++) {
    const data = JSON.parse(JSON.stringify(breakdown));
    let jaExiste = false;
    for (let j = 0; j < result.length; j++) {
      for (let k = 0; k < data.length; k++) {
        if (result[j].category == data[i].category) {
          if (data[k].category == data[i].category) {
            if (data[k].runType == "review") {
              if (data[k].totalCost != undefined) {
                result[j]["review"] = data[k].totalCost;
              }
            } else {
              if (data[k].runType == "comment_reply") {
                if (data[k].totalCost != undefined) {
                  result[j]["comment_reply"] = data[k].totalCost;
                }
              }
            }
            jaExiste = true;
          }
        }
      }
    }
    if (jaExiste == false) {
      const temp: any = {};
      temp["category"] = data[i].category;
      temp["review"] = 0;
      temp["comment_reply"] = 0;
      for (let k = 0; k < data.length; k++) {
        if (data[k].category == data[i].category) {
          if (data[k].runType == "review") temp["review"] = data[k].totalCost;
          else if (data[k].runType == "comment_reply") temp["comment_reply"] = data[k].totalCost;
        }
      }
      result = [...result, temp];
    }
  }
  return result;
}
