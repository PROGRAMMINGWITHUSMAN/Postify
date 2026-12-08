"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import CreatePost from "./CreatePost";
import Feed from "./Feed";
import Sidebar from "./Sidebar";

function FeedSkeleton() {
  return (
    <div
      className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3"
      aria-label="Loading posts"
      role="status"
    >
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white"
        >
          <div className="aspect-[16/10] bg-slate-100" />
          <div className="space-y-3 p-5">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-slate-100" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-24 rounded bg-slate-100" />
                <div className="h-2.5 w-16 rounded bg-slate-100" />
              </div>
            </div>
            <div className="h-3 w-full rounded bg-slate-100" />
            <div className="h-3 w-2/3 rounded bg-slate-100" />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading posts...</span>
    </div>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-rose-100 bg-white px-6 py-12 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-rose-50 text-xl text-rose-500">
        !
      </div>
      <h2 className="mt-4 text-base font-semibold text-slate-900">
        Couldn&apos;t load the feed
      </h2>
      <p className="mt-1 text-sm text-slate-500">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 rounded-xl bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
      >
        Try again
      </button>
    </div>
  );
}

export default function Dashboard() {
  const [activePage, setActivePage] = useState("feed");

  const { data, isPending, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/posts`,
      );
      return response.data;
    },
  });

  const posts = data?.data ?? [];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar activePage={activePage} onPageChange={setActivePage} />

      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-5 backdrop-blur sm:px-8">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-600">
              {activePage === "feed" ? "Community" : "Share something new"}
            </p>
            <p className="hidden text-xs text-slate-400 sm:block">
              Postly / {activePage === "feed" ? "Feed" : "Create post"}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            {isFetching && !isPending && (
              <span className="hidden text-xs text-slate-400 sm:inline">
                Updating...
              </span>
            )}
            <div className="flex size-9 items-center justify-center rounded-full bg-amber-100 text-xs font-semibold text-amber-800">
              U
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-8 sm:py-10">
          {activePage === "feed" ? (
            isPending ? (
              <FeedSkeleton />
            ) : isError ? (
              <ErrorState
                message={
                  error?.response?.data?.message ||
                  "Make sure the backend is running, then try again."
                }
                onRetry={() => refetch()}
              />
            ) : (
              <Feed posts={posts} refetchPosts={refetch} />
            )
          ) : (
            <CreatePost onViewFeed={() => setActivePage("feed")} />
          )}
        </main>

        <footer className="border-t border-slate-200 px-5 py-5 text-center text-xs text-slate-400 sm:px-8">
          Postly · Made for the community
        </footer>
      </div>
    </div>
  );
}
