import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "./button";

interface ReadMoreProps {
  text: string;
  maxLength?: number;
  className?: string;
}

export const ReadMore = ({ text, maxLength = 200, className = "" }: ReadMoreProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  if (text.length <= maxLength) {
    return <p className={className}>{text}</p>;
  }

  const truncatedText = text.slice(0, maxLength);
  const displayText = isExpanded ? text : truncatedText;

  return (
    <div>
      <p className={className}>
        {displayText}
        {!isExpanded && "..."}
      </p>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-2 text-primary hover:text-primary/80 p-0 h-auto font-medium flex items-center gap-1 transition-colors"
      >
        {isExpanded ? (
          <>
            Read Less
            <ChevronUp className="w-4 h-4" />
          </>
        ) : (
          <>
            Read More
            <ChevronDown className="w-4 h-4" />
          </>
        )}
      </Button>
    </div>
  );
};

