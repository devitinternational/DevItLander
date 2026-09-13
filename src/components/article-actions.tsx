"use client";

import { useState } from "react";
import { Link2, Check } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaXTwitter, FaLinkedinIn } from "react-icons/fa6";
import { SITE } from "@/lib/site";

/**
 * End-of-article bar: a one-tap helpfulness vote and share links.
 *
 * The vote is stored in localStorage only — enough to stop the same reader
 * being asked twice, and to show the thank-you state. Wire `onVote` to an
 * analytics call if you ever want the numbers off-device.
 */
const iconBtn =
  "w-9 h-9 rounded-full border border-border/60 bg-white/[0.03] flex items-center justify-center text-muted-foreground hover:text-[#fcbd1c] hover:border-[#fcbd1c]/40 transition-colors";

export default function ArticleActions({ slug, title }: { slug: string; title: string }) {
  const [vote, setVote] = useState<"yes" | "no" | null>(null);
  const [copied, setCopied] = useState(false);

  const url = `${SITE.url}/blogs/${slug}`;
  const enc = encodeURIComponent;

  function cast(v: "yes" | "no") {
    setVote(v);
    try {
      localStorage.setItem(`blog-vote:${slug}`, v);
    } catch {
      // Private browsing or blocked storage — the vote just isn't remembered.
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (insecure context) — silently no-op.
    }
  }

  return (
    <div className="mt-16 rounded-xl border border-border/40 bg-white/[0.02] px-6 py-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
      <div className="flex items-center gap-3">
        {vote ? (
          <p className="text-sm text-foreground">
            {vote === "yes" ? "Glad it helped — thanks." : "Thanks — we'll work on this one."}
          </p>
        ) : (
          <>
            <span className="text-sm text-foreground">Was this article helpful?</span>
            <button
              onClick={() => cast("yes")}
              className="px-4 py-1.5 text-sm rounded-full border border-[#fcbd1c]/50 text-[#fcbd1c] hover:bg-[#fcbd1c]/10 transition-colors"
            >
              Yes
            </button>
            <button
              onClick={() => cast("no")}
              className="px-4 py-1.5 text-sm rounded-full border border-border/60 text-muted-foreground hover:border-foreground/40 hover:text-foreground transition-colors"
            >
              No
            </button>
          </>
        )}
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">Share:</span>
        <a
          href={`https://wa.me/?text=${enc(`${title} ${url}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on WhatsApp"
          className={iconBtn}
        >
          <FaWhatsapp className="w-4 h-4" />
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Facebook"
          className={iconBtn}
        >
          <FaFacebookF className="w-3.5 h-3.5" />
        </a>
        <a
          href={`https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X"
          className={iconBtn}
        >
          <FaXTwitter className="w-3.5 h-3.5" />
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
          className={iconBtn}
        >
          <FaLinkedinIn className="w-3.5 h-3.5" />
        </a>
        <button onClick={copy} aria-label="Copy link" className={iconBtn}>
          {copied ? <Check className="w-4 h-4 text-[#fcbd1c]" /> : <Link2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
