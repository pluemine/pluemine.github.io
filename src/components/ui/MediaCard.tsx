import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { ContentBlock, ContentBody } from "@/components/ui/ContentBlock";
import { Tag } from "@/components/ui/Tag";
import { VisualImage, type VisualImageMeta } from "@/components/ui/VisualImage";
import { cn } from "@/lib/utils";

interface MediaCardProps {
  readonly title: string;
  readonly description: string;
  readonly image: VisualImageMeta;
  readonly meta: string;
  readonly href?: string | null;
  readonly tags?: readonly string[];
  readonly tagLimit?: number;
  readonly icon?: LucideIcon;
  readonly disabledLabel?: string;
  readonly imageClassName?: string;
  readonly imageContentClassName?: string;
  readonly imageSizes?: string;
  readonly priority?: boolean;
  readonly className?: string;
}

const CardContent = ({
  title,
  description,
  image,
  meta,
  href,
  tags = [],
  tagLimit = 4,
  icon: Icon = ArrowUpRight,
  disabledLabel,
  imageClassName = "aspect-square",
  imageContentClassName,
  imageSizes,
  priority,
  className,
}: MediaCardProps) => {
  const visibleTags = tags.slice(0, tagLimit);
  const isLinked = Boolean(href);

  return (
    <ContentBlock className={cn("h-full", className)}>
      <VisualImage
        image={image}
        className={imageClassName}
        imageClassName={imageContentClassName}
        sizes={imageSizes}
        priority={priority}
      />
      <ContentBody className="gap-5 pt-5 pb-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-caption text-ink-muted">{meta}</span>
          <Icon
            size={16}
            className={cn(
              isLinked
                ? "link-arrow-icon text-ink-muted group-hover:text-accent"
                : "text-ink-disabled",
            )}
          />
        </div>

        <div className="flex-grow">
          <h3 className="text-h3 line-clamp-2">{title}</h3>
          <p className="text-body-sm mt-3 line-clamp-3">{description}</p>
        </div>

        {visibleTags.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2">
            {visibleTags.map((tag) => (
              <Tag key={tag} variant="outline" size="xs">
                {tag}
              </Tag>
            ))}
          </div>
        )}

        {!isLinked && disabledLabel && (
          <span className="text-caption text-ink-muted">{disabledLabel}</span>
        )}
      </ContentBody>
    </ContentBlock>
  );
};

export const MediaCard = (props: MediaCardProps) => {
  if (!props.href) {
    return <CardContent {...props} />;
  }

  return (
    <Link
      href={props.href}
      target={props.href.startsWith("/") ? undefined : "_blank"}
      rel={props.href.startsWith("/") ? undefined : "noopener noreferrer"}
      className="group block h-full cursor-pointer"
    >
      <CardContent {...props} />
    </Link>
  );
};
