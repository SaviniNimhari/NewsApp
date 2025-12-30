export function SkeletonCard() {
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden animate-pulse">
      {/* Image Skeleton */}
      <div className="h-48 bg-muted" />
      
      {/* Content Skeleton */}
      <div className="p-5 space-y-3">
        {/* Source & Date */}
        <div className="flex items-center justify-between">
          <div className="h-3 w-24 bg-muted rounded" />
          <div className="h-3 w-20 bg-muted rounded" />
        </div>

        {/* Title */}
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded w-full" />
          <div className="h-4 bg-muted rounded w-4/5" />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <div className="h-3 bg-muted rounded w-full" />
          <div className="h-3 bg-muted rounded w-full" />
          <div className="h-3 bg-muted rounded w-3/5" />
        </div>

        {/* Button */}
        <div className="h-4 w-28 bg-muted rounded" />
      </div>
    </div>
  );
}
