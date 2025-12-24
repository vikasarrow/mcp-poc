import { ToolInvocation } from 'ai';
import { Card, CardDescription } from '@/components/ui/card';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { metricSchema } from '@/ai/tools/metricCard'; 
import { z } from 'zod'; 

type MetricCardResult = z.infer<typeof metricSchema>;

interface MetricCardPartProps {
  invocation: ToolInvocation; 
}

export const MetricCardPart = ({ invocation }: MetricCardPartProps) => {
  // Ensure we only render when the tool call has a result and result exists
  if (invocation.state !== 'result' || !invocation.result) {
    return <Card className="p-4 my-2"><CardDescription>Loading metric data...</CardDescription></Card>;
  }

  // Cast the result to the expected type
  const { title, value, unit, trend } = (invocation.result as MetricCardResult);

  return (
    <Card className="p-4 flex flex-col gap-1 w-fit my-2">
      <span className="text-sm text-muted-foreground">{title}</span>
      <span className="text-3xl font-bold">
        {/* Format large numbers for readability */}
        {value.toLocaleString()} {unit}
      </span>
      {trend && (
        <span className={`flex items-center gap-1 text-xs ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
          {trend === 'up'
            ? <ArrowUpRight size={12} className="inline-block" />
            : <ArrowDownLeft size={12} className="inline-block" />}
          {trend}
        </span>
      )}
    </Card>
  );
};
