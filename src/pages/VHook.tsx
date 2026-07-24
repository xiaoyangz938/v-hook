import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeRaw from 'rehype-raw';
import { ChevronsLeft, Download, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const extractHeadings = (md: string) => {
  const regex = /^(#{1,4})\s+(.*)/gm;
  const headings: Array<{ level: number; text: string; id: string }> = [];
  let match: RegExpExecArray | null;

  while ((match = regex.exec(md)) !== null) {
    const text = match[2].trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    headings.push({
      level: match[1].length,
      text,
      id,
    });
  }

  return headings;
};

const ResizableImage = ({ src, alt, fullWidth = false }: { src: string; alt: string; fullWidth?: boolean }) => {
  const [width, setWidth] = useState(fullWidth ? 960 : 720);

  const handleDragStart = (e: React.MouseEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = width;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const newWidth = startWidth + (moveEvent.clientX - startX);
      setWidth(Math.max(320, Math.min(newWidth, fullWidth ? 1200 : 900)));
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  if (fullWidth) {
    return (
      <figure className="not-prose my-12 w-full">
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-gray-50 shadow-sm">
          <img src={src} alt={alt} className="w-full h-auto object-contain" />
        </div>
        {alt && <figcaption className="mx-auto mt-3 max-w-3xl text-center text-sm leading-6 text-gray-500">{alt}</figcaption>}
      </figure>
    );
  }

  return (
    <figure
      style={{ maxWidth: `${width}px` }}
      className="not-prose group relative mx-auto my-10 w-full"
    >
      <div className="relative overflow-hidden rounded-lg border border-gray-200 bg-gray-50 shadow-sm">
        <img src={src} alt={alt} className="h-auto w-full object-contain pointer-events-none select-none" />
      </div>
      {alt && <figcaption className="mx-auto mt-3 max-w-2xl text-center text-sm leading-6 text-gray-500">{alt}</figcaption>}

      <div
        onMouseDown={handleDragStart}
        className="absolute -bottom-3 right-3 z-10 flex h-7 w-7 cursor-ew-resize items-center justify-center rounded-full border border-gray-300 bg-white shadow-lg opacity-0 transition-all hover:scale-110 hover:border-blue-400 hover:bg-blue-50 group-hover:opacity-100"
        title="Drag to resize"
      >
        <div className="h-2 w-2 rounded-full bg-gray-400" />
      </div>
    </figure>
  );
};

export default function VHook() {
  const [markdownContent, setMarkdownContent] = useState('# V-Hook\n\nLoading documentation...');
  const [activeId, setActiveId] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [mainWidth, setMainWidth] = useState(1080);
  const isClickScrolling = useRef(false);
  const headings = extractHeadings(markdownContent);
  const activeHeadingIndex = Math.max(
    headings.findIndex((heading) => heading.id === activeId),
    0
  );
  const activeSectionIndex = headings
    .slice(0, activeHeadingIndex + 1)
    .map((heading, index) => ({ heading, index }))
    .reverse()
    .find(({ heading }) => heading.level <= 2)?.index ?? 0;

  useEffect(() => {
    fetch('/api/docs/v-hook')
      .then((response) => response.json())
      .then((data: { markdown?: string }) => {
        if (data.markdown) {
          setMarkdownContent(data.markdown);
        }
      })
      .catch(() => {
        setMarkdownContent('# V-Hook\n\nFailed to load documentation from the backend.');
      });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;

        const intersecting = entries.filter((entry) => entry.isIntersecting);
        if (intersecting.length > 0) {
          intersecting.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActiveId(intersecting[0].target.id);
        }
      },
      { rootMargin: '-10% 0px -60% 0px', threshold: 0 }
    );

    headings.forEach((heading) => {
      const element = document.getElementById(heading.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [headings]);

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row font-sans text-gray-900 selection:bg-blue-100 selection:text-blue-900 pt-14">
      {!isSidebarOpen && (
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="fixed top-20 left-6 z-50 p-2.5 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 text-gray-600 transition-colors"
          title="Open Sidebar"
        >
          <PanelLeftOpen className="w-5 h-5" />
        </button>
      )}

      <aside
        className={cn(
          'bg-[#f8f9fa] border-r border-gray-200 h-[calc(100vh-3.5rem)] sticky top-14 overflow-y-auto shrink-0 transition-all duration-300 z-40 group/sidebar',
          isSidebarOpen ? 'w-64 opacity-100' : 'w-0 opacity-0 overflow-hidden border-r-0'
        )}
      >
        <div className="p-6 pb-4 flex items-center justify-between w-64">
          <Link to="/" className="text-gray-400 hover:text-gray-600 transition-colors inline-block" title="Back to Home">
            <ChevronsLeft className="w-6 h-6" />
          </Link>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-md hover:bg-gray-200/50 opacity-0 group-hover/sidebar:opacity-100 focus:opacity-100"
            title="Close Sidebar"
          >
            <PanelLeftClose className="w-5 h-5" />
          </button>
        </div>

        <nav className="px-4 pb-6 flex-1 w-64">
          <ul className="space-y-1.5">
            {headings.map((heading, idx) => {
              const isActive = activeId === heading.id;
              const isRoot = heading.level === 1;
              const parentSectionIndex = headings
                .slice(0, idx + 1)
                .map((entry, index) => ({ entry, index }))
                .reverse()
                .find(({ entry }) => entry.level <= 2)?.index ?? idx;
              const isVisible = heading.level <= 2 || parentSectionIndex === activeSectionIndex;

              if (!isVisible) return null;

              return (
                <li key={idx} style={{ paddingLeft: `${(heading.level - 1) * 1}rem` }}>
                  <a
                    href={`#${heading.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      isClickScrolling.current = true;
                      setActiveId(heading.id);

                      const element = document.getElementById(heading.id);
                      if (element) {
                        const y = element.getBoundingClientRect().top + window.scrollY - 40;
                        window.scrollTo({ top: y, behavior: 'smooth' });
                      }

                      setTimeout(() => {
                        isClickScrolling.current = false;
                      }, 800);
                    }}
                    className={cn(
                      'flex items-center gap-2.5 py-2.5 px-2.5 rounded-md text-[17px] leading-snug transition-colors',
                      isRoot ? 'font-bold text-gray-800 text-lg mb-2' : 'font-normal',
                      isActive ? 'text-blue-600 bg-blue-50/60' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/50'
                    )}
                  >
                    {!isRoot && (
                      <div
                        className={cn(
                          'w-0 h-0 border-y-[5px] border-y-transparent border-l-[6px] transition-colors',
                          isActive ? 'border-l-blue-600' : 'border-l-gray-300'
                        )}
                      />
                    )}
                    <span className={cn(isActive && !isRoot && 'font-medium')}>{heading.text}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      <main
        style={{ maxWidth: `${mainWidth}px` }}
        className="relative mx-auto w-full flex-1 px-6 py-10 transition-[max-width] duration-300 md:px-12 md:py-14 lg:px-20 lg:py-16"
      >
        <div
          onMouseDown={(e) => {
            e.preventDefault();
            const startX = e.clientX;
            const startWidth = mainWidth;

            const handleMouseMove = (moveEvent: MouseEvent) => {
              const deltaX = startX - moveEvent.clientX;
              setMainWidth(Math.max(760, Math.min(startWidth + deltaX * 2, 1320)));
            };

            const handleMouseUp = () => {
              document.removeEventListener('mousemove', handleMouseMove);
              document.removeEventListener('mouseup', handleMouseUp);
            };

            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
          }}
          className="absolute left-0 top-0 z-10 hidden h-full w-4 cursor-col-resize items-center justify-center transition-colors hover:bg-blue-500/10 md:flex group"
          title="Drag to resize text area"
        >
          <div className="w-1 h-12 bg-gray-300 rounded-full group-hover:bg-blue-400 transition-colors" />
        </div>

        <div
          onMouseDown={(e) => {
            e.preventDefault();
            const startX = e.clientX;
            const startWidth = mainWidth;

            const handleMouseMove = (moveEvent: MouseEvent) => {
              const deltaX = moveEvent.clientX - startX;
              setMainWidth(Math.max(760, Math.min(startWidth + deltaX * 2, 1320)));
            };

            const handleMouseUp = () => {
              document.removeEventListener('mousemove', handleMouseMove);
              document.removeEventListener('mouseup', handleMouseUp);
            };

            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
          }}
          className="absolute right-0 top-0 z-10 hidden h-full w-4 cursor-col-resize items-center justify-center transition-colors hover:bg-blue-500/10 md:flex group"
          title="Drag to resize text area"
        >
          <div className="w-1 h-12 bg-gray-300 rounded-full group-hover:bg-blue-400 transition-colors" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="prose prose-slate mx-auto max-w-[900px] prose-a:text-blue-600 hover:prose-a:text-blue-500 prose-headings:scroll-mt-24 prose-headings:font-serif prose-headings:font-bold prose-headings:tracking-normal prose-h1:mb-16 prose-h1:text-6xl prose-h1:leading-none prose-h1:text-black md:prose-h1:text-7xl lg:prose-h1:text-8xl prose-h2:mt-20 prose-h2:border-0 prose-h2:pb-0 prose-h2:text-5xl prose-h2:leading-tight prose-h2:text-black prose-h3:mt-12 prose-h3:text-3xl prose-h3:leading-snug prose-h3:text-black prose-h4:mt-8 prose-h4:text-2xl prose-p:my-6 prose-p:text-[24px] prose-p:font-light prose-p:leading-[1.45] prose-p:text-gray-800 prose-li:text-[21px] prose-li:font-light prose-li:leading-8 prose-li:my-1.5 prose-ul:my-7 prose-ol:my-7 prose-strong:font-bold prose-strong:text-black prose-em:text-gray-600 prose-em:not-italic prose-blockquote:border-l-blue-500 prose-blockquote:bg-blue-50/60 prose-blockquote:px-5 prose-blockquote:py-3 prose-blockquote:not-italic"
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeSlug, rehypeRaw]}
            components={{
              p({ node, children, ...props }: any) {
                const hasImage = node?.children?.some((child: any) => child.tagName === 'img');
                if (hasImage) {
                  return <div className="clear-both" {...props}>{children}</div>;
                }
                return <p {...props}>{children}</p>;
              },
              table({ children, ...props }: any) {
                return (
                  <div className="not-prose my-8 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-[20px] leading-7 [&_td:last-child]:whitespace-nowrap [&_th:last-child]:whitespace-nowrap" {...props}>
                        {children}
                      </table>
                    </div>
                  </div>
                );
              },
              th({ children, ...props }: any) {
                return (
                  <th className="border-b border-gray-200 bg-gray-50 px-4 py-3 font-semibold text-gray-900" {...props}>
                    {children}
                  </th>
                );
              },
              td({ children, ...props }: any) {
                return (
                  <td className="border-b border-gray-100 px-4 py-3 align-top text-gray-600 last:border-b-0" {...props}>
                    {children}
                  </td>
                );
              },
              a({ children, href, ...props }: any) {
                if (href?.startsWith('#pending-download-')) {
                  return (
                    <span
                      className="not-prose mr-2 inline-flex cursor-not-allowed items-center gap-1.5 rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-[15px] font-semibold leading-none text-gray-400"
                      title="Download file will be available after the model file is added"
                      aria-disabled="true"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {children}
                    </span>
                  );
                }

                if (href?.startsWith('/media/downloads/docs/')) {
                  return (
                    <a
                      href={href}
                      download
                      className="not-prose mr-2 inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-[15px] font-semibold leading-none text-blue-700 no-underline transition-colors hover:border-blue-300 hover:bg-blue-100 hover:text-blue-800"
                      {...props}
                    >
                      <Download className="h-3.5 w-3.5" />
                      {children}
                    </a>
                  );
                }

                return <a href={href} {...props}>{children}</a>;
              },
              img({ alt, src }: any) {
                const imageSrc = src || '';
                const isWideFigure =
                  imageSrc.includes('figure-01-overview') ||
                  imageSrc.includes('figure-09-design-space') ||
                  imageSrc.includes('figure-12-design-tool') ||
                  imageSrc.includes('figure-13-online-platform') ||
                  imageSrc.includes('figure-18-v-robot');
                return <ResizableImage src={imageSrc} alt={alt || ''} fullWidth={isWideFigure} />;
              },
            }}
          >
            {markdownContent}
          </ReactMarkdown>
        </motion.div>
      </main>
    </div>
  );
}
