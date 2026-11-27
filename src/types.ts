export interface Project {
  flow: string;
  category: string;
  title: string;
  date: string;
  organization: string;
  role: string;
  summary: string;
  overview: string;
  tags: string[];
  metric: string;
  work: string[];
  results: string[];
}

export interface DemoResponse {
  project_id: string;
  output: string;
}
