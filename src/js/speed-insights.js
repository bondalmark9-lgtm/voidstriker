// Speed Insights initialization
import { injectSpeedInsights } from '@vercel/speed-insights';

// Initialize Vercel Speed Insights
// This will automatically track Core Web Vitals and other performance metrics
injectSpeedInsights({
  debug: false // Set to true for debug logging in development
});
