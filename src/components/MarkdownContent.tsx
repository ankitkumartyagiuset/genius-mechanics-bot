import { BlockMath, InlineMath } from "react-katex";

interface MarkdownContentProps {
  content: string;
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  // Parse markdown content and render with LaTeX support
  const renderContent = (text: string) => {
    const parts: (string | JSX.Element)[] = [];
    let lastIndex = 0;
    
    // Match block math: $$...$$
    const blockMathRegex = /\$\$([\s\S]+?)\$\$/g;
    // Match inline math: $...$
    const inlineMathRegex = /\$([^\$]+?)\$/g;
    // Match code blocks: ```...```
    const codeBlockRegex = /```(\w+)?\n([\s\S]+?)```/g;
    
    // First handle code blocks
    let match;
    let workingText = text;
    const codeBlocks: { index: number; element: JSX.Element }[] = [];
    
    while ((match = codeBlockRegex.exec(text)) !== null) {
      const language = match[1] || 'python';
      const code = match[2];
      codeBlocks.push({
        index: match.index,
        element: (
          <pre key={match.index} className="bg-code-bg text-code-text p-4 rounded-lg overflow-x-auto text-xs font-mono my-3">
            <code>{code}</code>
          </pre>
        )
      });
    }
    
    // Process text with math expressions
    const processTextWithMath = (textSegment: string, startIdx: number) => {
      const segmentParts: (string | JSX.Element)[] = [];
      let segmentLastIndex = 0;
      
      // Handle block math
      while ((match = blockMathRegex.exec(textSegment)) !== null) {
        if (match.index > segmentLastIndex) {
          // Process any inline math before this block math
          const beforeText = textSegment.substring(segmentLastIndex, match.index);
          processInlineMath(beforeText, startIdx + segmentLastIndex, segmentParts);
        }
        
        segmentParts.push(
          <div key={`block-${startIdx + match.index}`} className="my-4">
            <BlockMath math={match[1]} />
          </div>
        );
        segmentLastIndex = match.index + match[0].length;
      }
      
      // Process remaining text with inline math
      if (segmentLastIndex < textSegment.length) {
        processInlineMath(textSegment.substring(segmentLastIndex), startIdx + segmentLastIndex, segmentParts);
      }
      
      return segmentParts;
    };
    
    // Process inline math
    const processInlineMath = (textSegment: string, startIdx: number, targetArray: (string | JSX.Element)[]) => {
      let inlineLastIndex = 0;
      let inlineMatch;
      
      while ((inlineMatch = inlineMathRegex.exec(textSegment)) !== null) {
        if (inlineMatch.index > inlineLastIndex) {
          targetArray.push(formatText(textSegment.substring(inlineLastIndex, inlineMatch.index)));
        }
        
        targetArray.push(
          <InlineMath key={`inline-${startIdx + inlineMatch.index}`} math={inlineMatch[1]} />
        );
        inlineLastIndex = inlineMatch.index + inlineMatch[0].length;
      }
      
      if (inlineLastIndex < textSegment.length) {
        targetArray.push(formatText(textSegment.substring(inlineLastIndex)));
      }
    };
    
    // Handle basic markdown formatting
    const formatText = (text: string) => {
      // Bold
      text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      // Italic
      text = text.replace(/\*(.+?)\*/g, '<em>$1</em>');
      // Lists
      text = text.replace(/^[\-\*]\s+(.+)$/gm, '<li>$1</li>');
      
      return <span dangerouslySetInnerHTML={{ __html: text }} />;
    };
    
    // Split by code blocks and process each section
    let currentIndex = 0;
    codeBlocks.forEach(({ index, element }) => {
      if (index > currentIndex) {
        const textSegment = text.substring(currentIndex, index);
        parts.push(...processTextWithMath(textSegment, currentIndex));
      }
      parts.push(element);
      currentIndex = index + text.substring(index).match(/```[\s\S]+?```/)![0].length;
    });
    
    // Process remaining text
    if (currentIndex < text.length) {
      parts.push(...processTextWithMath(text.substring(currentIndex), currentIndex));
    }
    
    return parts.length > 0 ? parts : [formatText(text)];
  };

  return <div className="space-y-2">{renderContent(content)}</div>;
}
