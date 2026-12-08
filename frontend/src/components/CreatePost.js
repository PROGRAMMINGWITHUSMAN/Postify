"use client";

import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import NavIcon from "./NavIcon";

function formatBytes(bytes) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function CreatePost({ onViewFeed }) {
  const [preview, setPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [caption, setCaption] = useState("");
  const [success, setSuccess] = useState(false);
  const formRef = useRef(null);

  const queryClient = useQueryClient();

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const createPost = useMutation({
    mutationFn: async (formData) => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/post-create`,
        formData,
      );
      return response.data;
    },
    onSuccess: () => {
      setSuccess(true);
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    setSelectedFile(file);
    setSuccess(false);
    createPost.reset();
  };

  function resetForm() {
    formRef.current?.reset();
    setPreview(null);
    setSelectedFile(null);
    setCaption("");
    setSuccess(false);
    createPost.reset();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    createPost.mutate(formData);
  }

  const errorMessage = createPost.isError
    ? createPost.error?.response?.data?.message ||
      "The post could not be created. Check the backend and try again."
    : null;

  return (
    <section className="mx-auto w-full max-w-2xl">
      <div className="mb-6 sm:mb-8">
        <p className="text-sm font-medium text-violet-700">MAKE IT YOURS</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          Create a post
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Share a moment with your community.
        </p>
      </div>

      <form
        ref={formRef}
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/3 sm:p-8"
        onSubmit={handleSubmit}
      >
        <div>
          <label
            className="mb-2 block text-sm font-medium text-slate-800"
            htmlFor="post-image"
          >
            Image
          </label>
          <label
            className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-7 text-center transition hover:border-violet-400 hover:bg-violet-50/50 focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-500/10 sm:min-h-52"
            htmlFor="post-image"
          >
            {preview ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preview}
                  alt="Selected image preview"
                  className="max-h-48 max-w-full rounded-lg object-contain sm:max-h-64"
                />
                <span className="mt-3 text-sm font-medium text-green-600">
                  Image ready · Click to change
                </span>
                {selectedFile && (
                  <span className="mt-1 max-w-full truncate text-xs text-slate-500">
                    {selectedFile.name} · {formatBytes(selectedFile.size)}
                  </span>
                )}
              </>
            ) : (
              <>
                <span className="flex size-10 items-center justify-center rounded-full bg-violet-50 text-violet-600">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 16V4m0 0L8 8m4-4 4 4" />
                    <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                  </svg>
                </span>
                <span className="mt-3 text-sm font-medium text-slate-800">
                  Click to upload an image
                </span>
                <span className="mt-1 text-xs text-slate-500">
                  PNG, JPG or GIF
                </span>
              </>
            )}
            <input
              accept="image/*"
              className="sr-only"
              id="post-image"
              name="image"
              type="file"
              required
              onChange={handleImageChange}
            />
          </label>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <label
              className="block text-sm font-medium text-slate-800"
              htmlFor="post-caption"
            >
              Caption
            </label>
            <span
              className={`text-xs tabular-nums ${
                caption.length > 0 ? "text-slate-400" : "text-slate-300"
              }`}
            >
              {caption.length} characters
            </span>
          </div>
          <input
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
            id="post-caption"
            name="caption"
            value={caption}
            onChange={(event) => {
              setCaption(event.target.value);
              setSuccess(false);
            }}
            placeholder="Write something about your post..."
            type="text"
            required
          />
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {errorMessage}
          </div>
        )}

        {success && (
          <div
            role="status"
            className="flex flex-col gap-3 rounded-xl border border-green-100 bg-green-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="text-sm font-medium text-green-700">
              Post created successfully
            </p>
            <div className="flex flex-wrap gap-2">
              {onViewFeed && (
                <button
                  type="button"
                  onClick={onViewFeed}
                  className="rounded-lg bg-green-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-green-700"
                >
                  View feed
                </button>
              )}
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-green-200 px-3 py-1.5 text-xs font-semibold text-green-700 transition hover:bg-green-100"
              >
                Create another
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
          <button
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-violet-700 sm:w-auto sm:flex-1"
            type="submit"
            disabled={createPost.isPending}
          >
            <NavIcon type="create" />
            {createPost.isPending ? "Creating..." : "Share post"}
          </button>
          {(preview || caption || success || errorMessage) && (
            <button
              type="button"
              onClick={resetForm}
              className="w-full rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 sm:w-auto"
            >
              Clear
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
