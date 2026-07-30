import { Badge } from '../../common/Badge';

interface ExperienceTechStackProps {
  tech: string[];
}

export const ExperienceTechStack = ({ tech }: ExperienceTechStackProps) => {
  return (
    <div className="hidden xl:flex flex-wrap gap-5">
      {tech.map((item) => (
        <Badge key={item} variant="secondary" className="text-xs">
          {item}
        </Badge>
      ))}
    </div>
  );
};