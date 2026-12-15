import type { ResourceState } from '@/app/lib/hooks'

const PortfolioStatus = ({ status, empty }: { status: ResourceState<unknown>['status']; empty: boolean }) => {
  if (status === 'loading') {
    return (
      <div aria-busy="true" className="grid grid-cols-2 gap-6 md:gap-10 lg:grid-cols-3 lg:gap-14">
        {Array.from({ length: 3 }, (_, i) => (
          <div
            key={i}
            className={`aspect-[9/16] w-full animate-pulse rounded-2xl bg-foreground/[0.06] md:rounded-3xl ${
              i === 2 ? 'hidden lg:block' : ''
            }`}
          />
        ))}
      </div>
    )
  }

  if (status === 'error' || empty) {
    return (
      <p className="py-16 text-center text-foreground/60">
        {status === 'error'
          ? 'Projects could not be loaded right now. Please refresh the page.'
          : 'New projects are on the way. Check back soon.'}
      </p>
    )
  }

  return null
}

export default PortfolioStatus
