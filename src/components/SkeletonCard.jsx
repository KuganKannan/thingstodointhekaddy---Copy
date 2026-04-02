function SkeletonCard() {
  return (
    <div className="glass-card animate-pulse p-4">
      <div className="h-3 w-24 rounded bg-white/10" />
      <div className="mt-3 h-4 w-2/3 rounded bg-white/15" />
      <div className="mt-2 h-3 w-full rounded bg-white/10" />
      <div className="mt-2 h-3 w-5/6 rounded bg-white/10" />
    </div>
  )
}

export default SkeletonCard
