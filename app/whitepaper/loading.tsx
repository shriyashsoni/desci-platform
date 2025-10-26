export default function WhitepaperLoading() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto space-y-8 animate-pulse">
        <div className="h-12 bg-muted rounded w-3/4 mx-auto" />
        <div className="h-6 bg-muted rounded w-1/2 mx-auto" />
        <div className="space-y-4">
          <div className="h-48 bg-muted rounded" />
          <div className="h-48 bg-muted rounded" />
          <div className="h-48 bg-muted rounded" />
        </div>
      </div>
    </div>
  )
}
