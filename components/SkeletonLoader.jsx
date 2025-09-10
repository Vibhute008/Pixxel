const SkeletonCard = () => (
  <div className="bg-gradient-card border border-border/50 rounded-lg p-8 animate-pulse">
    <div className="w-16 h-16 bg-primary/20 rounded-lg mb-6"></div>
    <div className="h-6 bg-primary/20 rounded mb-4 w-3/4"></div>
    <div className="space-y-2 mb-6">
      <div className="h-4 bg-muted/50 rounded w-full"></div>
      <div className="h-4 bg-muted/50 rounded w-2/3"></div>
    </div>
    <div className="h-4 bg-primary/20 rounded w-1/3"></div>
  </div>
);

const SkeletonHero = () => (
  <div className="text-center space-y-6 animate-pulse">
    <div className="h-4 bg-primary/20 rounded-full w-48 mx-auto"></div>
    <div className="space-y-4">
      <div className="h-12 bg-gradient-primary/20 rounded w-full"></div>
      <div className="h-12 bg-gradient-primary/20 rounded w-2/3 mx-auto"></div>
    </div>
    <div className="space-y-2">
      <div className="h-4 bg-muted/50 rounded w-full"></div>
      <div className="h-4 bg-muted/50 rounded w-3/4 mx-auto"></div>
    </div>
    <div className="flex gap-4 justify-center">
      <div className="h-12 bg-primary/20 rounded w-32"></div>
      <div className="h-12 bg-card/20 rounded w-32"></div>
    </div>
  </div>
);

const SkeletonLoader = ({ variant = 'card', count = 1 }) => {
  const skeletons = Array.from({ length: count }, (_, i) => {
    switch (variant) {
      case 'hero':
        return <SkeletonHero key={i} />;
      case 'card':
      default:
        return <SkeletonCard key={i} />;
    }
  });

  return (
    <div className={variant === 'card' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' : ''}>
      {skeletons}
    </div>
  );
};

export default SkeletonLoader;