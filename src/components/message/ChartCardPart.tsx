'use client';

import React, { useRef } from 'react';
import { ToolInvocation } from 'ai';
import { ChartCardResult } from '@/ai/tools/chartCard'; // Adjust path if needed
import { useTheme } from 'next-themes';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  LabelList,
  ResponsiveContainer, // Re-add import to fix lint errors
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'; // Adjust path if needed
import { toPng } from 'html-to-image';
import { Download } from 'lucide-react';
import {
  Tooltip as UiTooltip,
  TooltipContent as UiTooltipContent,
  TooltipProvider as UiTooltipProvider,
  TooltipTrigger as UiTooltipTrigger,
} from '@/components/ui/tooltip';

interface ChartCardPartProps {
  invocation: ToolInvocation;
}

// Define a more refined color palette for charts
const COLORS = [
  '#3b82f6', // Blue
  '#10b981', // Emerald
  '#f59e0b', // Amber
  '#ef4444', // Red
  '#8b5cf6', // Violet
  '#ec4899', // Pink
  '#6366f1', // Indigo
  '#14b8a6', // Teal
];

// Custom tooltip styles - adapts to dark/light mode
const CustomTooltipStyle = {
  border: 'none',
  borderRadius: '6px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  padding: '8px 12px',
  fontSize: '12px',
  fontWeight: 500,
};

export const ChartCardPart = ({ invocation }: ChartCardPartProps) => {
  const chartContainerRef = useRef<HTMLDivElement>(null); // Ref for the container
  const { resolvedTheme } = useTheme(); // Get current theme

  // Ensure we only render when the tool call has a result
  if (invocation.state !== 'result' || !invocation.result) {
    return <Card className="p-4 my-2"><CardDescription>Loading chart data...</CardDescription></Card>;
  }

  const { title, description, chartType, chartProps } = (invocation.result as ChartCardResult);

  // Custom tooltip component that adapts to theme
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload || !payload.length) return null;
    
    const bgColor = resolvedTheme === 'dark' ? '#1f2937' : '#ffffff';
    const textColor = resolvedTheme === 'dark' ? '#e5e7eb' : '#1f2937';
    const borderColor = resolvedTheme === 'dark' ? '#374151' : '#e5e7eb';

    return (
      <div style={{ 
        ...CustomTooltipStyle,
        backgroundColor: bgColor,
        color: textColor,
        border: `1px solid ${borderColor}`,
      }}>
        <p style={{ margin: '0 0 4px', fontWeight: 'bold' }}>{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={`item-${index}`} style={{ display: 'flex', alignItems: 'center', marginBottom: '2px' }}>
            <div style={{ 
              width: '8px', 
              height: '8px', 
              backgroundColor: entry.color, 
              marginRight: '6px',
              borderRadius: '2px'
            }} />
            <span style={{ marginRight: '6px' }}>{entry.name}:</span> 
            <span style={{ fontWeight: 'bold' }}>{entry.value}</span>
          </div>
        ))}
      </div>
    );
  };

  // These colors will be used across all chart types
  const gridColor = resolvedTheme === 'dark' ? '#374151' : '#e5e7eb';
  const textColor = resolvedTheme === 'dark' ? '#e5e7eb' : '#1f2937';
  const axisColor = resolvedTheme === 'dark' ? '#4b5563' : '#9ca3af';
  
  const renderBarChart = (props: {
    data: Record<string, any>[];
    keys: string[];
    indexBy: string;
    xAxisLabel?: string;
    yAxisLabel?: string;
    colorScheme?: string[];
    stacked?: boolean;
  }) => {
    const { 
      data, 
      keys, 
      indexBy, 
      xAxisLabel,
      yAxisLabel,
      colorScheme,
      stacked
    } = props;

    if (!Array.isArray(data) || data.length === 0) {
      return <div className="text-sm text-red-500">No data provided for bar chart.</div>;
    }
    if (!Array.isArray(keys) || keys.length === 0) {
      return <div className="text-sm text-red-500">No keys provided for bar chart.</div>;
    }
    if (!indexBy) {
      return <div className="text-sm text-red-500">No indexBy provided for bar chart.</div>;
    }

    // --- Conditional Tilting Logic ---
    const maxLabelLength = Math.max(...data.map(item => (item[indexBy] || '').toString().length));
    const numberOfCategories = data.length;
    // Tilt if more than 7 categories OR max label length > 12 chars
    const needsTilting = numberOfCategories > 7 || maxLabelLength > 12;
    
    const xAxisAngle = needsTilting ? -45 : 0;
    const xAxisHeight = needsTilting ? 60 : 40; // Increased height for better readability
    const textAnchor = needsTilting ? 'end' : 'middle';
    const bottomMargin = needsTilting ? 80 : 50; // Increased margin for better spacing
    // --- End Conditional Tilting Logic ---

    // Format numbers for better display
    const formatNumber = (value: number) => {
      return new Intl.NumberFormat(undefined, {
        notation: value > 9999 ? 'compact' : 'standard',
        maximumFractionDigits: 1
      }).format(value);
    };

    // Intelligent label truncation
    const truncateLabel = (text: string) => {
      if (!text) return '';
      
      // For very long text, keep first word and add ellipsis
      if (text.length > 15) {
        const firstWord = text.split(' ')[0];
        return firstWord + (firstWord.length < text.length ? '...' : '');
      }
      
      // For medium text, truncate with ellipsis
      if (text.length > 10) {
        return text.substring(0, 10) + '...';
      }
      
      return text;
    };

    return (
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: bottomMargin, // Use calculated margin
          }}
        >
          <Legend verticalAlign="top" wrapperStyle={{ marginBottom: '10px' }} />
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis 
            dataKey={indexBy} 
            type="category" 
            tick={{ fill: textColor, fontSize: 12, fontWeight: 500 }} // Increased font size and weight
            angle={xAxisAngle} // Use calculated angle
            textAnchor={textAnchor} // Use calculated text anchor
            axisLine={{ stroke: axisColor }}
            tickLine={{ stroke: axisColor }}
            label={xAxisLabel ? { value: xAxisLabel, position: 'bottom', offset: needsTilting ? 20 : 5, fill: textColor, fontSize: 14 } : undefined} // Adjust offset based on tilt
            interval={0} // Ensure all labels are shown if possible
            height={xAxisHeight} // Use calculated height
            // Improved formatter for labels
            tickFormatter={truncateLabel}
          />
          <YAxis 
            type="number" 
            domain={[0, 'auto']} // Ensure domain is set for correct scaling
            label={yAxisLabel ? { value: yAxisLabel, angle: -90, position: 'left', offset: 0, fill: textColor, fontSize: 14 } : undefined}
            tick={{ fill: textColor, fontSize: 12 }} // Increased font size
            axisLine={{ stroke: axisColor }}
            tickLine={{ stroke: axisColor }}
            // Format Y-axis numbers
            tickFormatter={formatNumber}
          />
          <Tooltip 
            content={<CustomTooltip />} // Keep custom tooltip for now
          />
          {keys.map((key, index) => (
            <Bar 
              key={`bar-${key}`} 
              dataKey={key} 
              fill={colorScheme ? colorScheme[index % colorScheme.length] : COLORS[index % COLORS.length]} 
              radius={[4, 4, 0, 0]}
              stackId={stacked ? 'a' : undefined} // This is what makes the bars stack
            >
              {/* Add value labels on bars */}
              <LabelList 
                dataKey={key} 
                position="top" 
                fill={textColor} 
                fontSize={12}
                fontWeight={500} 
                formatter={formatNumber}
              />
            </Bar>
          ))}
        </BarChart>
      </ResponsiveContainer>
    );
  };
  
  const renderStackedBarChart = (props: {
    data: Record<string, any>[];
    keys: string[];
    indexBy: string;
    layout?: 'horizontal' | 'vertical';
    xAxisLabel?: string;
    yAxisLabel?: string;
  }) => {
    const { data, keys, indexBy, layout = 'vertical', xAxisLabel, yAxisLabel } = props;
    const stackId = 'stackedBars'; // All bars with the same stackId will be stacked
    if (!Array.isArray(data) || data.length === 0) {
      return <div className="text-sm text-red-500">No data provided for stacked bar chart.</div>;
    }
    if (!Array.isArray(keys) || keys.length === 0) {
      return <div className="text-sm text-red-500">No keys provided for stacked bar chart.</div>;
    }
    if (!indexBy) {
      return <div className="text-sm text-red-500">No indexBy provided for stacked bar chart.</div>;
    }
    return (
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={data}
          layout={layout}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 80, // Increased bottom margin for rotated labels
          }}
        >
          <Legend verticalAlign="top" wrapperStyle={{ marginBottom: '10px' }} />
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis 
            dataKey={indexBy} 
            type="category" 
            tick={{ fill: textColor }} 
            angle={-45} 
            textAnchor="end"
            axisLine={{ stroke: axisColor }}
            tickLine={{ stroke: axisColor }}
            label={xAxisLabel ? { value: xAxisLabel, position: 'bottom', offset: 20, fill: textColor } : undefined}
            interval={0} // Ensure all labels are shown if possible
            height={60} // Adjust height to accommodate rotated labels
          />
          <YAxis 
            type="number"
            label={yAxisLabel ? { value: yAxisLabel, angle: -90, position: 'left', offset: 0, fill: textColor } : undefined}
            tick={{ fill: textColor }}
            axisLine={{ stroke: axisColor }}
            tickLine={{ stroke: axisColor }}
          />
          <Tooltip 
            content={<CustomTooltip />}
          />
          {keys.map((key, index) => (
            <Bar 
              key={`stacked-bar-${key}`} 
              dataKey={key} 
              fill={COLORS[index % COLORS.length]} 
              radius={[4, 4, 0, 0]}
              stackId={stackId} // This is what makes the bars stack
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    );
  };

  const renderLineChart = (props: {
    data: Record<string, any>[];
    series: { dataKey: string; name: string; stroke?: string }[];
    xAxisKey: string;
    xAxisLabel?: string;
    yAxisLabel?: string;
  }) => {
    const { data, series, xAxisKey, xAxisLabel, yAxisLabel } = props;

    return (
      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 80, // Increased bottom margin for rotated labels
          }}
        >
          <Legend verticalAlign="top" wrapperStyle={{ marginBottom: '10px' }} />
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis 
            dataKey={xAxisKey} 
            type="category" 
            tick={{ fill: textColor }} 
            angle={-45} 
            textAnchor="end"
            axisLine={{ stroke: axisColor }}
            tickLine={{ stroke: axisColor }}
            label={xAxisLabel ? { value: xAxisLabel, position: 'bottom', offset: 20, fill: textColor } : undefined}
            interval={0} // Ensure all labels are shown if possible
            height={60} // Adjust height to accommodate rotated labels
          />
          <YAxis 
            label={yAxisLabel ? { value: yAxisLabel, angle: -90, position: 'left', offset: 0, fill: textColor } : undefined}
            tick={{ fill: textColor }}
            axisLine={{ stroke: axisColor }}
            tickLine={{ stroke: axisColor }}
          />
          <Tooltip 
            content={<CustomTooltip />}
          />
          {series.map((s, index) => (
            <Line 
              key={s.dataKey} 
              type="monotone" 
              dataKey={s.dataKey} 
              name={s.name} 
              stroke={s.stroke || COLORS[index % COLORS.length]}
              strokeWidth={2}
              dot={{ stroke: s.stroke || COLORS[index % COLORS.length], strokeWidth: 2, r: 4, fill: resolvedTheme === 'dark' ? '#1f2937' : '#ffffff' }}
              activeDot={{ r: 6, stroke: s.stroke || COLORS[index % COLORS.length], strokeWidth: 2 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    );
  };

  const renderAreaChart = (props: {
    data: Record<string, any>[];
    series: Array<{ dataKey: string; name?: string; fill?: string; stroke?: string }>;
    xAxisKey: string;
    stacked?: boolean;
    xAxisLabel?: string;
    yAxisLabel?: string;
  }) => {
    const { data, series, xAxisKey, stacked = false, xAxisLabel, yAxisLabel } = props;

    if (!Array.isArray(data) || data.length === 0) {
      return <div className="text-sm text-red-500">No data provided for area chart.</div>;
    }
    if (!Array.isArray(series) || series.length === 0) {
      return <div className="text-sm text-red-500">No series provided for area chart.</div>;
    }
    if (!xAxisKey) {
      return <div className="text-sm text-red-500">No xAxisKey provided for area chart.</div>;
    }
    return (
      <ResponsiveContainer width="100%" height={400}>
        <AreaChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 80, // Increased bottom margin for rotated labels
          }}
        >
          <Legend verticalAlign="top" wrapperStyle={{ marginBottom: '10px' }} />
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis 
            dataKey={xAxisKey} 
            stroke={axisColor} 
            tick={{ fill: textColor, fontSize: 12 }} 
            angle={-45} 
            textAnchor="end"
            tickLine={{ stroke: axisColor }} 
            label={xAxisLabel ? { value: xAxisLabel, position: 'insideBottom', offset: -15, fill: textColor, fontSize: 14 } : undefined} 
            height={60} // Adjust height to accommodate rotated labels
          />
          <YAxis 
            stroke={axisColor} 
            tick={{ fill: textColor, fontSize: 12 }} 
            tickLine={{ stroke: axisColor }} 
            label={yAxisLabel ? { value: yAxisLabel, angle: -90, position: 'insideLeft', fill: textColor, fontSize: 14 } : undefined} 
          />
          <Tooltip 
            content={<CustomTooltip />} 
            cursor={{ fill: 'rgba(150,150,150,0.1)' }} 
          />
          {series.map((s, index) => (
            <Area 
              key={s.dataKey} 
              type="monotone" 
              dataKey={s.dataKey} 
              stackId={stacked ? 'stackedArea' : undefined} 
              name={s.name || s.dataKey} 
              stroke={s.stroke || COLORS[index % COLORS.length]}
              fill={s.fill || COLORS[index % COLORS.length]} 
              fillOpacity={0.6} 
              strokeWidth={2} 
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    );
  };

  const renderPieChart = (props: {
    data: Record<string, any>[];
    dataKey: string;
    nameKey: string;
    innerRadius?: number;
    outerRadius?: number;
  }) => {
    const { data, dataKey, nameKey, innerRadius, outerRadius } = props;

    return (
      <ResponsiveContainer width="100%" height={400}>
        <PieChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
          <Legend verticalAlign="top" wrapperStyle={{ marginBottom: '10px' }} />
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={innerRadius || 0}
            outerRadius={outerRadius || '70%'}
            fill="#8884d8"
            paddingAngle={3}
            dataKey={dataKey}
            nameKey={nameKey}
            label={({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name }) => {
              const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
              const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
              const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);
              const labelColor = resolvedTheme === 'dark' ? '#e5e7eb' : '#1f2937';
              return percent > 0.05 ? (
                <text 
                  x={x} 
                  y={y} 
                  fill={labelColor} 
                  textAnchor={x > cx ? 'start' : 'end'} 
                  dominantBaseline="central"
                  fontSize="12"
                  fontWeight="500"
                >
                  {`${String(name)} (${(percent * 100).toFixed(0)}%)`}
                </text>
              ) : null;
            }}
            labelLine={false}
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.fill || COLORS[index % COLORS.length]}
                stroke={resolvedTheme === 'dark' ? '#1f2937' : '#ffffff'}
                strokeWidth={1}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    );
  };

  const renderBubbleChart = (props: {
    data: Record<string, any>[];
    xAxisKey: string;
    yAxisKey: string;
    zAxisKey: string;
    zAxisRange?: [number, number];
    xAxisLabel?: string;
    yAxisLabel?: string;
    zAxisLabel?: string;
  }) => {
    const { data, xAxisKey, yAxisKey, zAxisKey, zAxisRange, xAxisLabel, yAxisLabel, zAxisLabel } = props;

    if (!xAxisKey || !yAxisKey || !zAxisKey) {
      return <CardDescription>Bubble chart requires xAxisKey, yAxisKey, and zAxisKey properties</CardDescription>;
    }

    return (
      <ResponsiveContainer width="100%" height={400}>
        <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 40 }}>
          <Legend verticalAlign="top" wrapperStyle={{ marginBottom: '10px' }} />
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis 
            type="number" 
            dataKey={xAxisKey} 
            name={xAxisLabel || xAxisKey} 
            label={{ value: xAxisLabel, position: 'bottom', offset: 20, fill: textColor }}
            tick={{ fill: textColor }}
            axisLine={{ stroke: axisColor }}
            tickLine={{ stroke: axisColor }}
          />
          <YAxis 
            type="number" 
            dataKey={yAxisKey} 
            name={yAxisLabel || yAxisKey} 
            label={{ value: yAxisLabel, angle: -90, position: 'left', offset: 0, fill: textColor }}
            tick={{ fill: textColor }}
            axisLine={{ stroke: axisColor }}
            tickLine={{ stroke: axisColor }}
          />
          <ZAxis 
            type="number" 
            dataKey={zAxisKey} 
            name={zAxisLabel || zAxisKey}
            {...(Array.isArray(zAxisRange) && zAxisRange.length === 2 ? { range: zAxisRange } : { range: [60, 400] })}
          />
          <Tooltip 
            content={<CustomTooltip />}
            cursor={{ strokeDasharray: '3 3', stroke: axisColor }} 
          />
          <Scatter 
            name="Data" 
            data={data} 
            fill={COLORS[0]}
            fillOpacity={0.8}
            stroke={resolvedTheme === 'dark' ? '#1f2937' : '#ffffff'}
            strokeWidth={1.5}
            shape="circle" 
          />
        </ScatterChart>
      </ResponsiveContainer>
    );
  };

  const renderChart = () => {
    if (!chartProps || typeof chartProps !== 'object') {
      return <div className="text-sm text-red-500">Chart configuration missing or invalid.</div>;
    }
    switch (chartType) {
      case 'bar':
        if (!('data' in chartProps) || !('keys' in chartProps) || !('indexBy' in chartProps)) {
          return <div className="text-sm text-red-500">Missing required properties for bar chart.</div>;
        }
        return renderBarChart(chartProps as any);
      case 'stackedBar':
        if (!('data' in chartProps) || !('keys' in chartProps) || !('indexBy' in chartProps)) {
          return <div className="text-sm text-red-500">Missing required properties for stacked bar chart.</div>;
        }
        return renderStackedBarChart(chartProps as any);
      case 'line':
        if (!('data' in chartProps) || !('series' in chartProps) || !('xAxisKey' in chartProps)) {
          return <div className="text-sm text-red-500">Missing required properties for line chart.</div>;
        }
        return renderLineChart(chartProps as any);
      case 'area':
        if (!('data' in chartProps) || !('series' in chartProps) || !('xAxisKey' in chartProps)) {
          return <div className="text-sm text-red-500">Missing required properties for area chart.</div>;
        }
        return renderAreaChart(chartProps as any);
      case 'pie':
        if (!('data' in chartProps) || !('dataKey' in chartProps) || !('nameKey' in chartProps)) {
          return <div className="text-sm text-red-500">Missing required properties for pie chart.</div>;
        }
        return renderPieChart(chartProps as any);
      case 'bubble':
        if (!('data' in chartProps) || !('xAxisKey' in chartProps) || !('yAxisKey' in chartProps) || !('zAxisKey' in chartProps)) {
          return <div className="text-sm text-red-500">Missing required properties for bubble chart.</div>;
        }
        return renderBubbleChart(chartProps as any);
      default:
        return <div>Unsupported chart type: {chartType}</div>;
    }
  };

  // Function to export the chart as PNG
  const exportToPng = () => {
    if (!chartContainerRef.current) {
      console.error('Chart container ref not found');
      return;
    }
    // Set background based on theme
    const bgColor = resolvedTheme === 'dark' ? '#020817' : '#ffffff'; // Example dark bg, adjust if needed

    toPng(chartContainerRef.current, { cacheBust: true, backgroundColor: bgColor })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `${title?.replace(/\s+/g, '_') || 'chart'}.png`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error('Failed to export chart as PNG:', err);
        // Optionally, show a user-facing error message here
      });
  };

  return (
    <Card className="p-4 my-3 shadow-sm overflow-hidden rounded-lg border border-muted">
      <CardHeader className="p-3 pt-1 flex flex-row justify-between items-start border-b border-muted mb-2">
        <div>
          {title && <CardTitle className="text-lg mb-1 font-medium">{title}</CardTitle>}
          {description && <CardDescription className="text-sm opacity-85">{description}</CardDescription>}
        </div>
        <UiTooltipProvider>
          <UiTooltip>
            <UiTooltipTrigger asChild>
              <button
                onClick={exportToPng}
                className="p-1.5 rounded-full hover:bg-muted transition-colors ml-2 flex-shrink-0"
                aria-label="Download chart as PNG"
              >
                <Download className="h-4 w-4 text-muted-foreground" />
              </button>
            </UiTooltipTrigger>
            <UiTooltipContent side="left">
              <p>Download chart as PNG</p>
            </UiTooltipContent>
          </UiTooltip>
        </UiTooltipProvider>
      </CardHeader>
      {/* Wrap the chart in a div with the ref */}
      <CardContent className="p-0 w-full h-[400px]">
        <div ref={chartContainerRef} className="w-full h-full bg-background p-2">
          {renderChart()}
        </div>
      </CardContent>
    </Card>
  );
};
