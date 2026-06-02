/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  collection, 
  getDocs, 
  getDoc,
  doc, 
  addDoc, 
  setDoc,
  updateDoc,
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  serverTimestamp 
} from 'firebase/firestore';
import { db, isFirebaseConfigured, handleFirestoreError, OperationType } from './firebase';
import { Project, BlogPost, Submission } from './types';

// Default static projects with rich descriptions
export const INITIAL_PROJECTS: Project[] = [
  {
    id: "tiny-llm",
    title: "Tiny LLM",
    description: "Building an auto-regressive large language model from scratch to fully functional local execution.",
    longDescription: "An implementation of an auto-regressive transformer model from scratch. Built using custom deep learning routines, this project details character/BPE tokenizer setups, pre-training pipelines on custom webcorporas, and fine-tuning configurations. Features fully visible attention matrix heatmaps and interactive text generation controls.",
    image: "/src/assets/images/tiny_llm_cover_1780384724542.png",
    tags: ["PyTorch", "Python", "Transformers", "LLMs", "Tokenizer", "Neural Networks"],
    category: "AI & LLMs",
    liveUrl: "https://github.com/chongder6/Tiny-LLM",
    githubUrl: "https://github.com/chongder6/Tiny-LLM",
    featured: true
  },
  {
    id: "fintalk",
    title: "Fintalk",
    description: "A secured web-scale workspace matching high-growth builders and individuals with legacy financial analysts for suggestions.",
    longDescription: "Fintalk bridges the gap between individuals and legacy financial advisors. It features real-time serverless whiteboard rooms, encrypted text tunnels, and structured screen-sharing protocols. Enabled with scalable WebSocket gateways, with instant automated recording and summaries of suggestions.",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "WebSockets", "Node.js", "Express", "TailwindCSS", "WebRTC"],
    category: "Fintech",
    liveUrl: "https://github.com/chongder6/FinTalk",
    githubUrl: "https://github.com/chongder6/FinTalk",
    featured: true
  },
  {
    id: "rag-evaluation",
    title: "RAG Evaluation Framework",
    description: "An automated pipeline and validation harness to benchmark vector retrieval alignment and prevent hallucination loops.",
    longDescription: "A zero-dependency framework to systematically measure Retrieval-Augmented Generation correctness. It evaluates context relevance, ground truth embedding similarity, and answer faithfulness. Includes parallel API testing runners and responsive dashboards showing benchmark trends over iterations.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    tags: ["Vector Databases", "Embeddings", "RAG", "LLMs", "Python", "Recharts"],
    category: "AI & LLMs",
    liveUrl: "https://github.com/chongder6/RAG-Evaluation",
    githubUrl: "https://github.com/chongder6/RAG-Evaluation",
    featured: true
  },
  {
    id: "sutra",
    title: "SUTRA Edtech",
    description: "A comprehensive interactive edtech web platform designed to streamline classroom collaboration for students and teachers.",
    longDescription: "SUTRA is a unified workspace designed for modern digital classrooms. It offers interactive real-time quiz systems, secure student dashboards, automated assignment checkers, and integrated virtual whiteboards. Modeled around structured role permissions providing clean separation of teacher and student tasks.",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "TypeScript", "TailwindCSS", "Real-time Quiz", "Firebase", "Web-Sockets"],
    category: "Edtech",
    liveUrl: "https://github.com/chongder6/SUTRA_frontend",
    githubUrl: "https://github.com/chongder6/SUTRA_frontend",
    featured: false
  }
];

// Default articles matching professional tone
export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: "tiny-llm-from-scratch",
    title: "Demystifying Tiny LLMs: Training Transformers From Scratch",
    slug: "tiny-llm-from-scratch",
    content: `Training a large language model from scratch seems like a task designated only for massive tech conglomerates. However, building a "Tiny LLM" is one of the most effective ways to truly grasp attention mechanisms, weight sharing, and auto-regressive generation.

### Why Train a Tiny LLM?
Exploring smaller architectures (e.g. 10M to 50M parameters) on specialized domain text:
- Allows running complete execution loops on consumer GPUs.
- Highlights the critical impact of tokenization logic (e.g., character-level vs. custom BPE).
- Showcases the direct influence of learning rate scheduling on loss convergence.

### Custom Transformer Layer Outline
Here is how you can write a clean single-head attention step in PyTorch:
\`\`\`python
class SimpleAttention(nn.Module):
    def __init__(self, d_model):
        super().__init__()
        self.q = nn.Linear(d_model, d_model)
        self.k = nn.Linear(d_model, d_model)
        self.v = nn.Linear(d_model, d_model)
        
    def forward(self, x):
        queries = self.q(x)
        keys = self.k(x)
        values = self.v(x)
        # Calculate scores and apply causal mask...
        return out
\`\`\`

By training on custom, clean corpora, custom models gain specific domain strengths while keeping compute requirements extremely lightweight.`,
    summary: "A practical guide to designing, tokenizing, and pre-training custom scale auto-regressive transformer models on limited compute nodes.",
    category: "LLMs",
    tags: ["LLMs", "Python", "Transformers", "PyTorch"],
    published: true,
    publishedAt: "2026-05-15T12:00:00Z",
    authorId: "admin",
    authorName: "Arijit Chongder"
  },
  {
    id: "evaluating-rag-precision",
    title: "Evaluating RAG Precision: Mitigating Hallucinations at Scale",
    slug: "evaluating-rag-precision",
    content: `Retrieval-Augmented Generation (RAG) is the gold standard for connecting corporate datasets to AI reasoning models. However, building a RAG pipeline is easy; evaluating and securing its precision is where the real engineering begins.

### The Triad of RAG Metrics
To guarantee your system answers correctly without hallucinating, you must benchmark three key indices:
1. **Context Relevance**: Does the retrieved context actually contain information relevant to the query?
2. **Faithfulness**: Is the generated response strictly grounded *only* in the retrieved documents?
3. **Answer Relevance**: Does the output solve the user's intent clearly and directly?

Establishing automated eval pipelines with vector density algorithms and similarity comparisons prevents blind updates and ensures production readiness.`,
    summary: "How to establish automated scoring systems to verify retrieval context density, answer correctness, and grounding integrity on search datasets.",
    category: "AI",
    tags: ["RAG", "AI", "VectorSearch", "LlamaIndex"],
    published: true,
    publishedAt: "2026-05-24T09:30:00Z",
    authorId: "admin",
    authorName: "Arijit Chongder"
  },
  {
    id: "product-architecture-agentic-era",
    title: "Product Architecture: Designing Software for the Agentic Era",
    slug: "product-architecture-agentic-era",
    content: `Traditional software design revolves around reactive interfaces—where users click buttons and wait for strict reports to generate. In the AI-first agentic era, product architecture is shifting towards proactive assistants.

### Core Tenets of Agentic Product Design
To construct highly useful product flows:
- **Asynchronous Execution Logs**: Long-lived agentic tasks must stream their execution steps, allowing users to inspect what the AI is thinking.
- **Dynamic Context Injection**: Elevate UX by suggesting next-step actions based on previous user preferences.
- **Graceful Fallbacks**: When API connections bottleneck or face high demand, fallback gracefully rather than showing raw stack traces.

Designing with the user at the cooperative center turns raw terminal scripts into delightful, reliable product landmarks.`,
    summary: "Moving beyond click-and-wait SaaS boundaries to build proactive, containerized workflows centered around autonomous agent pipelines.",
    category: "Product",
    tags: ["Product", "UX/UI", "SaaS", "SystemDesign"],
    published: true,
    publishedAt: "2026-06-01T15:45:00Z",
    authorId: "admin",
    authorName: "Arijit Chongder"
  }
];

/**
 * PROJECTS SERVICE
 */
export async function getProjects(): Promise<Project[]> {
  const localProjectsStr = localStorage.getItem('portfolio_projects_v3');
  if (localProjectsStr) {
    return JSON.parse(localProjectsStr);
  }
  
  // Save initial values
  localStorage.setItem('portfolio_projects_v3', JSON.stringify(INITIAL_PROJECTS));
  return INITIAL_PROJECTS;
}

export async function addProject(project: Omit<Project, 'id'>): Promise<Project> {
  const list = await getProjects();
  const newProject: Project = {
    ...project,
    id: project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || `proj-${Date.now()}`
  };
  list.push(newProject);
  localStorage.setItem('portfolio_projects_v3', JSON.stringify(list));
  return newProject;
}

export async function deleteProject(id: string): Promise<boolean> {
  const list = await getProjects();
  const filtered = list.filter(p => p.id !== id);
  localStorage.setItem('portfolio_projects_v3', JSON.stringify(filtered));
  return true;
}

/**
 * BLOGS SERVICE
 */
export async function getBlogs(): Promise<BlogPost[]> {
  // Scenario 1: Firebase is configured
  if (isFirebaseConfigured) {
    const colPath = 'blogs';
    try {
      const q = query(collection(db, colPath), orderBy('publishedAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const list: BlogPost[] = [];
      querySnapshot.forEach((docSnap) => {
        const d = docSnap.data();
        list.push({
          id: docSnap.id,
          title: d.title,
          slug: d.slug,
          content: d.content,
          summary: d.summary,
          category: d.category,
          tags: d.tags || [],
          published: d.published,
          publishedAt: d.publishedAt?.toDate ? d.publishedAt.toDate().toISOString() : d.publishedAt,
          authorId: d.authorId,
          authorName: d.authorName
        });
      });
      return list;
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, colPath);
      return [];
    }
  }

  // Scenario 2: Offline fallback
  const localBlogsStr = localStorage.getItem('portfolio_blogs_v3');
  if (localBlogsStr) {
    return JSON.parse(localBlogsStr);
  }
  
  // Set default blogs if not present
  localStorage.setItem('portfolio_blogs_v3', JSON.stringify(INITIAL_BLOGS));
  return INITIAL_BLOGS;
}

export async function addBlog(blog: Omit<BlogPost, 'id' | 'publishedAt'>): Promise<BlogPost> {
  if (isFirebaseConfigured) {
    const colPath = 'blogs';
    try {
      const docId = blog.slug || `blog-${Date.now()}`;
      const timestamp = new Date();
      const documentPayload = {
        ...blog,
        publishedAt: timestamp
      };
      
      await setDoc(doc(db, colPath, docId), documentPayload);
      
      return {
        id: docId,
        ...blog,
        publishedAt: timestamp.toISOString()
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, colPath);
    }
  }

  // Offline edit
  const list = await getBlogs();
  const newBlog: BlogPost = {
    ...blog,
    id: blog.slug || `blog-${Date.now()}`,
    publishedAt: new Date().toISOString()
  };
  list.unshift(newBlog);
  localStorage.setItem('portfolio_blogs_v2', JSON.stringify(list));
  return newBlog;
}

export async function updateBlog(id: string, blog: Partial<BlogPost>): Promise<boolean> {
  if (isFirebaseConfigured) {
    const colPath = 'blogs';
    try {
      const docRef = doc(db, colPath, id);
      const updateData: any = { ...blog };
      if (blog.publishedAt) {
        updateData.publishedAt = new Date(blog.publishedAt);
      }
      await updateDoc(docRef, updateData);
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `${colPath}/${id}`);
    }
  }

  // Offline update
  const list = await getBlogs();
  const index = list.findIndex(b => b.id === id);
  if (index !== -1) {
    list[index] = { ...list[index], ...blog };
    localStorage.setItem('portfolio_blogs_v2', JSON.stringify(list));
    return true;
  }
  return false;
}

export async function deleteBlog(id: string): Promise<boolean> {
  if (isFirebaseConfigured) {
    const colPath = 'blogs';
    try {
      await deleteDoc(doc(db, colPath, id));
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${colPath}/${id}`);
    }
  }

  // Offline delete
  const list = await getBlogs();
  const filtered = list.filter(b => b.id !== id);
  localStorage.setItem('portfolio_blogs_v2', JSON.stringify(filtered));
  return true;
}

/**
 * SUBMISSIONS SERVICE
 */
export async function getSubmissions(): Promise<Submission[]> {
  if (isFirebaseConfigured) {
    const colPath = 'submissions';
    try {
      const q = query(collection(db, colPath), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const list: Submission[] = [];
      querySnapshot.forEach((docSnap) => {
        const d = docSnap.data();
        list.push({
          id: docSnap.id,
          name: d.name,
          email: d.email,
          subject: d.subject,
          message: d.message,
          createdAt: d.createdAt?.toDate ? d.createdAt.toDate().toISOString() : d.createdAt
        });
      });
      return list;
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, colPath);
      return [];
    }
  }

  // Local submissions
  const subsStr = localStorage.getItem('portfolio_submissions');
  return subsStr ? JSON.parse(subsStr) : [];
}

export async function addSubmission(submission: Omit<Submission, 'id' | 'createdAt'>): Promise<Submission> {
  const timestamp = new Date();
  
  if (isFirebaseConfigured) {
    const colPath = 'submissions';
    try {
      const docId = `sub-${Date.now()}`;
      const payload = {
        name: submission.name,
        email: submission.email,
        subject: submission.subject,
        message: submission.message,
        createdAt: timestamp
      };
      
      await setDoc(doc(db, colPath, docId), payload);
      
      return {
        id: docId,
        ...submission,
        createdAt: timestamp.toISOString()
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, colPath);
    }
  }

  // Local storage submission
  const submissions = await getSubmissions();
  const newSubmission: Submission = {
    id: `sub-${Date.now()}`,
    ...submission,
    createdAt: timestamp.toISOString()
  };
  submissions.unshift(newSubmission);
  localStorage.setItem('portfolio_submissions', JSON.stringify(submissions));
  return newSubmission;
}

export async function deleteSubmission(id: string): Promise<boolean> {
  if (isFirebaseConfigured) {
    const colPath = 'submissions';
    try {
      await deleteDoc(doc(db, colPath, id));
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${colPath}/${id}`);
    }
  }

  // Local storage delete
  const submissions = await getSubmissions();
  const filtered = submissions.filter(s => s.id !== id);
  localStorage.setItem('portfolio_submissions', JSON.stringify(filtered));
  return true;
}
