export type AnalyticsEvent = 'resume_view' | 'resume_download' | 'github_click' | 'linkedin_click' | 'project_view' | 'project_github_click' | 'project_demo_click' | 'contact_submit';
export function track(_event: AnalyticsEvent, _payload?: Record<string, string>): void {
  // Intentionally no-op until an analytics provider is configured.
}