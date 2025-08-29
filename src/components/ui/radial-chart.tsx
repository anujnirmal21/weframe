"use client";

import {
  Label,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";

import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";

export const description = "A radial chart with text";

const chartData = [
  { browser: "safari", visitors: 85, fill: "var(--color-safari)" },
];

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  safari: {
    label: "Safari",
    color: "#279DD4",
  },
} satisfies ChartConfig;

export function ChartRadialText() {
  return (
    <div className="flex flex-col">
      <CardContent className="flex-1 pb-0">
        <CardHeader className="items-center pb-3">
          <CardTitle className=" text-center text-base font-semibold">
            Account Progress
          </CardTitle>
        </CardHeader>
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square  max-h-[146px]"
        >
          <RadialBarChart
            data={chartData}
            startAngle={300}
            endAngle={0}
            innerRadius={65}
            outerRadius={95}
          >
            <RadialBar dataKey="visitors" background cornerRadius={10} />
            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-2xl font-semibold"
                        >
                          {chartData[0].visitors.toLocaleString()}%
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </PolarRadiusAxis>
          </RadialBarChart>
        </ChartContainer>
      </CardContent>
    </div>
  );
}
