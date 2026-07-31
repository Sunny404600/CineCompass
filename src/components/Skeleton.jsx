import React from 'react'

export function MovieCardSkeleton() {
  return (
    <div className="card-gb bg-white rounded-gb overflow-hidden">
      <div className="aspect-[2/3] shimmer rounded-t-gb" />
      <div className="p-4 space-y-3">
        <div className="h-5 shimmer rounded w-3/4" />
        <div className="h-3 shimmer rounded w-1/2" />
        <div className="h-3 shimmer rounded w-full" />
        <div className="flex gap-2">
          <div className="h-6 w-16 shimmer rounded-full" />
          <div className="h-6 w-12 shimmer rounded-full" />
        </div>
      </div>
    </div>
  )
}

export function HeroSkeleton() {
  return (
    <div className="relative h-[70vh] min-h-[500px] overflow-hidden">
      <div className="absolute inset-0 shimmer" />
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="h-12 shimmer rounded w-96 mx-auto" />
          <div className="h-6 shimmer rounded w-72 mx-auto" />
          <div className="h-12 shimmer rounded w-40 mx-auto" />
        </div>
      </div>
    </div>
  )
}

export function TheaterCardSkeleton() {
  return (
    <div className="card-gb bg-white rounded-gb p-5 space-y-4">
      <div className="flex items-start gap-4">
        <div className="w-20 h-20 shimmer rounded-gb flex-shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="h-5 shimmer rounded w-3/4" />
          <div className="h-3 shimmer rounded w-1/2" />
          <div className="h-3 shimmer rounded w-full" />
        </div>
      </div>
      <div className="h-8 shimmer rounded w-24" />
    </div>
  )
}

export function PostCardSkeleton() {
  return (
    <div className="card-gb bg-white rounded-gb p-5 space-y-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 shimmer rounded-full" />
        <div className="space-y-2 flex-1">
          <div className="h-4 shimmer rounded w-32" />
          <div className="h-3 shimmer rounded w-20" />
        </div>
      </div>
      <div className="h-4 shimmer rounded w-full" />
      <div className="h-4 shimmer rounded w-4/5" />
    </div>
  )
}

export function DetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="aspect-[16/9] shimmer rounded-gb-lg" />
      <div className="space-y-4">
        <div className="h-8 shimmer rounded w-2/3" />
        <div className="h-4 shimmer rounded w-1/3" />
        <div className="space-y-2">
          <div className="h-4 shimmer rounded w-full" />
          <div className="h-4 shimmer rounded w-full" />
          <div className="h-4 shimmer rounded w-4/5" />
        </div>
      </div>
    </div>
  )
}
