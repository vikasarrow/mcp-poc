// No type imports needed since we're using 'any'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'; // Using Shadcn UI Table
import { Card } from '@/components/ui/card';
import { Download } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ToolInvocation } from 'ai';
import { tableSchema } from '@/ai/tools/tableCard'; // Import the SCHEMA
import { z } from 'zod'; // Import Zod

// Infer the type from the Zod schema
type TableCardResult = z.infer<typeof tableSchema>;

interface TableCardPartProps {
  invocation: ToolInvocation; // Remove generic type
}

export const TableCardPart = ({ invocation }: TableCardPartProps) => {
  // Function to export table data as CSV
  const exportToCSV = () => {
    if (invocation.state !== 'result' || !invocation.result) return;
    const resultData = invocation.result as TableCardResult;

    // Use columns directly as headers (array of strings)
    const headers = resultData.columns.join(','); 
    // Map rows assuming each row is an array matching column order
    const rowsCSV = resultData.rows.map(row => 
      row.map(cell => 
        // Handle potential quotes in string cells
        typeof cell === 'string' ? `"${cell.replace(/"/g, '""')}"` : cell
      ).join(',')
    ).join('\n');

    // Create a blob and download link
    const blob = new Blob([headers + '\n' + rowsCSV], { type: 'text/csv;charset=utf-8;' }); // Combine headers and rows
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    link.setAttribute('href', url);
    // Use title from resultData, fallback to 'table-data'
    link.setAttribute('download', `${resultData.title || 'table-data'}.csv`); 
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  // Ensure we only render when the tool call has a result
  if (invocation.state !== 'result' || !invocation.result) {
    return <Card className="p-4 my-2"><p>Loading table data...</p></Card>;
  }
  
  // Cast the result to the expected type
  // Remove 'description' as it's not in the schema
  const { title, columns, rows } = (invocation.result as TableCardResult); 

  return (
    <Card className="p-4 my-2 overflow-x-auto shadow-sm">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center mb-2">
          {title && <h3 className="font-semibold text-lg">{title}</h3>}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button 
                  onClick={exportToCSV}
                  className="p-1.5 rounded-full hover:bg-muted transition-colors"
                  aria-label="Export as CSV"
                >
                  <Download className="h-4 w-4 text-muted-foreground" />
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Export as CSV</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        
        <Table className="w-full">
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              {/* Map directly over column strings */} 
              {columns.map((column, index) => ( 
                <TableHead 
                  key={index} 
                  className="font-medium text-foreground py-3"
                >
                  {column} {/* Display column string directly */} 
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* Map over rows (array of arrays) */} 
            {rows.map((row, rowIndex) => ( 
              <TableRow 
                key={rowIndex} 
                className="border-b hover:bg-muted/30 transition-colors"
              >
                {/* Map over cells in the row array */} 
                {row.map((cell, cellIndex) => ( 
                  <TableCell 
                    key={cellIndex} 
                    className="py-3"
                  >
                    {/* Format numbers, display others directly */} 
                    {typeof cell === 'number' ? 
                      cell.toLocaleString(undefined, {
                        minimumFractionDigits: Number.isInteger(cell) ? 0 : 2,
                        maximumFractionDigits: 2
                      }) : 
                      cell} 
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {rows.length === 0 && (
          <p className="text-center text-muted-foreground py-4">No data available.</p>
        )}
      </div>
    </Card>
  );
};
