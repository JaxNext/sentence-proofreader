interface Metric {
  name: string;
  value: number;
  timestamp: number;
  tags?: Record<string, string>;
}

const metrics: Metric[] = [];

export function recordMetric(name: string, value: number, tags?: Record<string, string>): void {
  metrics.push({
    name,
    value,
    timestamp: Date.now(),
    tags,
  });
  
  if (typeof window !== 'undefined') {
    console.log(`[Metrics] ${name}:`, { value, ...tags });
  }
}

export function recordFeedbackLatency(durationMs: number): void {
  recordMetric('feedback_latency_ms', durationMs, { type: 'text_analysis' });
}

export function recordEditorLoadTime(durationMs: number): void {
  recordMetric('editor_load_time_ms', durationMs);
}

export function recordSuggestionApplied(category: string): void {
  recordMetric('suggestion_applied', 1, { category });
}

export function recordSuggestionDismissed(category: string): void {
  recordMetric('suggestion_dismissed', 1, { category });
}

export function getMetrics(): Metric[] {
  return [...metrics];
}

export function clearMetrics(): void {
  metrics.length = 0;
}

export function getAverageLatency(): number {
  const latencyMetrics = metrics.filter((m) => m.name === 'feedback_latency_ms');
  if (latencyMetrics.length === 0) return 0;
  
  const sum = latencyMetrics.reduce((acc, m) => acc + m.value, 0);
  return sum / latencyMetrics.length;
}