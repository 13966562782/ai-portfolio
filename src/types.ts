export interface Project {
  flow: string;
  category: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  metric: string;
  work: string[];
  results: string[];
}

export interface DemoResponse {
  project_id: string;
  output: string;
}
