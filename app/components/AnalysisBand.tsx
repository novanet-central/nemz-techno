import Link from "next/link";
import { TitleText } from "@/app/components/TitleText";
import {
  formatCategories,
  formatShortPostDate,
  getBlogPostPath,
  type BlogPostPreview,
} from "@/app/lib/blog-shared";

const VISIBLE_CATEGORIES = 3;

type AnalysisBandProps = {
  analysis: BlogPostPreview;
  heading?: "h2" | "h3";
  showYear?: boolean;
};

export function AnalysisBand({
  analysis,
  heading: Heading = "h2",
  showYear = true,
}: AnalysisBandProps) {
  const { day, year } = formatShortPostDate(analysis.created_at);
  const categories = formatCategories(analysis.categories.slice(0, VISIBLE_CATEGORIES));

  return (
    <li className="band">
      <Link href={getBlogPostPath(analysis)}>
        <time className="band-date" dateTime={analysis.created_at}>
          {day} {showYear && <small>{year}</small>}
        </time>
        <Heading><TitleText>{analysis.title}</TitleText></Heading>
        <div className="band-body">
          <p className="band-intro">{analysis.intro}</p>
          {categories && <p className="band-topics">{categories}</p>}
        </div>
      </Link>
    </li>
  );
}
