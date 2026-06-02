/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// @ts-nocheck
import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // Let's implement a robust rendering engine for standard layout markdown tags.
  const blocks = content.split('\n\n');

  return (
    <div className="space-y-4 font-sans text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
      {blocks.map((block, bIdx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        // Code Block handler
        if (trimmed.startsWith('```')) {
          const lines = trimmed.split('\n');
          const firstLine = lines[0];
          const lang = firstLine.replace('```', '').trim() || 'typescript';
          const codeLines = lines.slice(1, lines.length - 1).join('\n');
          return (
            <div key={bIdx} className="my-4 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-900 shadow-sm text-left">
              <div className="flex items-center justify-between bg-slate-950 px-4 py-1.5 border-b border-slate-800 text-[10px] font-mono text-slate-400">
                <span>{lang}</span>
                <span className="select-none">Read Only</span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[11px] text-emerald-400 leading-snug custom-scrollbar">
                <code>{codeLines}</code>
              </pre>
            </div>
          );
        }

        // Heading 1 handler
        if (trimmed.startsWith('# ')) {
          return (
            <h1 key={bIdx} className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50 mt-6 mb-2 tracking-tight">
              {trimmed.substring(2)}
            </h1>
          );
        }

        // Heading 2 handler
        if (trimmed.startsWith('## ')) {
          return (
            <h2 key={bIdx} className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 mt-5 mb-2 tracking-tight">
              {trimmed.substring(3)}
            </h2>
          );
        }

        // Heading 3 handler
        if (trimmed.startsWith('### ')) {
          return (
            <h3 key={bIdx} className="font-display text-base font-bold text-slate-900 dark:text-slate-50 mt-4 mb-2">
              {trimmed.substring(4)}
            </h3>
          );
        }

        // Unordered List block handler
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          const listItems = trimmed.split('\n').map(line => line.replace(/^[-*]\s+/, '').trim());
          return (
            <ul key={bIdx} className="list-disc pl-5 my-3 space-y-1">
              {listItems.map((item, itemIdx) => (
                <li key={itemIdx} className="text-slate-600 dark:text-slate-400">
                  {parseInlineFormatting(item)}
                </li>
              ))}
            </ul>
          );
        }

        // Standard Paragraph or custom line structures
        return (
          <p key={bIdx} className="paragraph-body">
            {parseInlineFormatting(trimmed)}
          </p>
        );
      })}
    </div>
  );
}

/**
 * Parses basic inline markers: `code`, **bold**, *italics*, and plain text safely.
 */
function parseInlineFormatting(text: string): React.ReactNode {
  // Simple token regex matching bold/code/normal text blocks
  const inlineRegex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(inlineRegex);

  if (parts.length === 1) return text;

  return parts.map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={index} className="font-mono text-[11px] bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-purple-600 dark:text-purple-400 px-1.5 py-0.5 rounded">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-bold text-slate-900 dark:text-slate-50">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={index} className="italic text-slate-800 dark:text-slate-300">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}
