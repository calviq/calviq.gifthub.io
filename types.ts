export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  type: 'code' | 'video' | 'mixed';
  codeSnippet?: {
    language: string;
    code: string;
  };
  youtubeId?: string;
  link?: string;
  imageUrl?: string;
}