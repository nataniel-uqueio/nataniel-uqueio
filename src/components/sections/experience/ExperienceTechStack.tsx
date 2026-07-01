import { Badge } from '../../common/Badge';

interface ExperienceTechStackProps {
  tech: string[];
}

export const ExperienceTechStack = ({ tech }: ExperienceTechStackProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {tech.map((item) => (
        <Badge key={item} variant="secondary" className="text-xs">
          {item}
        </Badge>
      ))}
    </div>
  );
};