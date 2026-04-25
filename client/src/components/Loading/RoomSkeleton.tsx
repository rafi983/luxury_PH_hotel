const RoomSkeleton = () => {
  return (
    <div className="animate-pulse">
      {/* Image Skeleton */}
      <div className="relative h-[500px] bg-gray-200 mb-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-shimmer"></div>
      </div>

      {/* Content Skeleton */}
      <div className="space-y-4">
        {/* Title and Type */}
        <div className="flex items-center gap-4">
          <div className="h-8 bg-gray-200 rounded w-48"></div>
          <div className="h-5 bg-gray-200 rounded w-20"></div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          <div className="h-4 bg-gray-200 rounded w-4/6"></div>
        </div>

        {/* Quick Info */}
        <div className="flex gap-6">
          <div className="h-4 bg-gray-200 rounded w-16"></div>
          <div className="h-4 bg-gray-200 rounded w-20"></div>
          <div className="h-4 bg-gray-200 rounded w-24"></div>
        </div>

        {/* Highlights */}
        <div className="flex gap-2">
          <div className="h-6 bg-gray-200 rounded w-24"></div>
          <div className="h-6 bg-gray-200 rounded w-32"></div>
          <div className="h-6 bg-gray-200 rounded w-28"></div>
        </div>

        {/* Button */}
        <div className="h-12 bg-gray-200 rounded w-40"></div>
      </div>
    </div>
  );
};

export default RoomSkeleton;

