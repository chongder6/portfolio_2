/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  category: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string; // Markdown supported
  summary: string;
  category: string;
  tags: string[];
  published: boolean;
  publishedAt: any; // Firebase Timestamp or ISO string
  authorId: string;
  authorName: string;
}

export interface Submission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: any; // Firebase Timestamp or ISO string
}
