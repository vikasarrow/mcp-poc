import { NextRequest, NextResponse } from "next/server";
import { aiSlideHandler } from "@/lib/slides/ai-slide-handler";
import { appStore } from "@/app/store";
import * as fs from 'fs/promises';
import * as path from 'path';

// Test markdown content for different slide types
const testSlides = {
  title: `# Portfolio Performance Report

## Q4 2024 Analysis

**Comprehensive Overview of Investment Performance**

Prepared by: Tower360 AI Assistant
Date: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`,

  metrics: `# Key Performance Indicators

## Financial Metrics Q4 2024

### Revenue Performance
- **Total Revenue**: $5.2M (+12% YoY)
- **Recurring Revenue**: $4.8M (+15% YoY)
- **One-time Revenue**: $0.4M (-5% YoY)

### Operational Metrics
- **Occupancy Rate**: 94.5% (↑ 2.3%)
- **Average Rent**: $32.50/sqft (↑ 4.2%)
- **Tenant Retention**: 89% (↑ 5%)

### Investment Returns
- **ROI**: 18.5% (exceeding target by 3.5%)
- **IRR**: 22.3% (above industry average)
- **Cap Rate**: 6.8% (stable)`,

  chart: `# Revenue Trend Analysis

## Quarterly Revenue Performance

The following data shows our revenue growth over the past 4 quarters:

| Quarter | Revenue | Growth |
|---------|---------|--------|
| Q1 2024 | $4.2M   | +8%    |
| Q2 2024 | $4.5M   | +10%   |
| Q3 2024 | $4.8M   | +11%   |
| Q4 2024 | $5.2M   | +12%   |

**Key Insights:**
- Consistent growth trajectory
- Q4 showed strongest performance
- Digital transformation initiatives driving efficiency
- Market expansion contributing to growth`,

  content: `# Strategic Highlights

## Q4 2024 Achievements and Future Outlook

### Major Accomplishments
- Successfully launched digital tenant portal
- Completed renovation of 3 flagship properties
- Achieved 94.5% occupancy rate across portfolio
- Reduced operational costs by 8% through automation

### Market Position
Our portfolio continues to outperform market benchmarks with strategic positioning in high-growth urban centers. The focus on Class A properties has yielded premium returns.

### Future Initiatives
1. **Sustainability Program**: Targeting LEED certification for 5 properties
2. **Technology Integration**: AI-powered predictive maintenance
3. **Market Expansion**: Evaluating opportunities in emerging markets
4. **Tenant Experience**: Enhanced amenities and services

### Risk Management
Proactive measures implemented to mitigate market volatility and ensure stable returns.`
};

export async function GET(request: NextRequest) {
  const slideType = request.nextUrl.searchParams.get('type') || 'title';
  const testMode = request.nextUrl.searchParams.get('test') === 'true';
  
  try {
    // Log test start
    const logFile = path.join(process.cwd(), 'logs', `ai-slide-test-${new Date().toISOString().split('T')[0]}.log`);
    await fs.mkdir(path.dirname(logFile), { recursive: true });
    await fs.appendFile(logFile, JSON.stringify({
      timestamp: new Date().toISOString(),
      event: 'test_started',
      slideType,
      testMode
    }) + '\n');

    // Clear existing slides
    aiSlideHandler.clearSlides();
    
    // Enable report mode
    aiSlideHandler.enableReportMode();
    
    // Get the markdown content for the requested slide type
    const markdown = testSlides[slideType as keyof typeof testSlides] || testSlides.title;
    
    // Generate slide ID
    const slideId = `test-${slideType}-${Date.now()}`;
    
    // If test mode, just validate the setup
    if (testMode) {
      return NextResponse.json({
        success: true,
        mode: 'test',
        slideType,
        markdownLength: markdown.length,
        status: aiSlideHandler.getStatus()
      });
    }
    
    // Start slide generation
    const startTime = Date.now();
    
    const result = await aiSlideHandler.handleSlideRequest({
      slideId,
      markdown,
      slideType: slideType as any,
      context: {
        presentationType: 'portfolio_report',
        audience: 'executives',
        style: 'professional modern',
        companyBranding: {
          name: 'Tower360',
          primaryColor: '#0066CC'
        }
      }
    });
    
    const duration = Date.now() - startTime;
    
    // Get final status
    const finalStatus = aiSlideHandler.getStatus();
    
    // Log test completion
    await fs.appendFile(logFile, JSON.stringify({
      timestamp: new Date().toISOString(),
      event: 'test_completed',
      slideType,
      duration,
      success: result.success,
      htmlLength: result.html?.length || 0
    }) + '\n');
    
    return NextResponse.json({
      success: true,
      slideId,
      slideType,
      duration: `${duration}ms`,
      result: {
        success: result.success,
        htmlLength: result.html?.length || 0,
        preview: result.preview
      },
      finalStatus,
      message: `AI slide generation test completed in ${duration}ms`
    });
    
  } catch (error) {
    console.error('Test failed:', error);
    
    // Log error
    const logFile = path.join(process.cwd(), 'logs', `ai-slide-test-${new Date().toISOString().split('T')[0]}.log`);
    await fs.appendFile(logFile, JSON.stringify({
      timestamp: new Date().toISOString(),
      event: 'test_failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    }) + '\n').catch(() => {});
    
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Test failed',
      status: aiSlideHandler.getStatus()
    }, { status: 500 });
  }
}