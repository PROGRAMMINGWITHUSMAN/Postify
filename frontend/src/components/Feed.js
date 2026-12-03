import Image from "next/image";

function formatDate(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: date.getFullYear() === new Date().getFullYear() ? undefined : "numeric",
  });
}

function PostCard({ post }) {
  const author = post.name?.trim() || "Community member";
  const initials = post.name
    ? post.name.slice(0, 2).toUpperCase()
    : "CM";
  const date = formatDate(post.createdAt || post.time);
  const handle = post.username ? `@${post.username}` : "Postly member";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-950/3 transition duration-300 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md">
      {post.imageUrl && (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
          <Image
            src={post.imageUrl}
            alt={post.caption || "Post image"}
            fill
            unoptimized
            sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-700">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-900">
              {author}
            </p>
            <p className="truncate text-xs text-slate-500">
              {handle}
              {date && <span aria-hidden="true"> · {date}</span>}
            </p>
          </div>
          {post.likes != null && (
            <span
              aria-label={`${post.likes} likes`}
              className="flex shrink-0 items-center gap-1 text-sm text-slate-500"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-4 text-rose-500"
                fill="currentColor"
              >
                <path d="M12 20.3 4.2 12.9a4.6 4.6 0 0 1 6.5-6.5l1.3 1.3 1.3-1.3a4.6 4.6 0 0 1 6.5 6.5L12 20.3Z" />
              </svg>
              {post.likes}
            </span>
          )}
        </div>

        {post.caption && (
          <p className="mt-4 whitespace-pre-line break-words text-sm leading-6 text-slate-700">
            {post.caption}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-400 sm:pt-3">
          <span>Shared with the community</span>
          {post.publicId && (
            <span className="max-w-32 truncate font-mono" title={post.publicId}>
              #{post.publicId.slice(-6)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function EmptyState() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-violet-50 text-violet-600">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="m3 15 5-5 4 4 3-3 6 6" />
          <circle cx="8.5" cy="8.5" r="1.5" />
        </svg>
      </div>
      <h2 className="mt-4 text-base font-semibold text-slate-900">
        No posts yet
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Be the first to share a moment with the community.
      </p>
    </div>
  );
}

export default function Feed({ posts = [], refetchPosts }) {
  return (
    <>
      <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-violet-700">YOUR COMMUNITY</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Feed
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            A little inspiration from around your community.
          </p>
        </div>
        <span className="inline-flex w-fit items-center rounded-full bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-700">
          {posts.length} {posts.length === 1 ? "post" : "posts"}
        </span>
      </div>

      {posts.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post._id || post.publicId} post={post} />
          ))}
        </div>
      )}
    </>
  );
}
