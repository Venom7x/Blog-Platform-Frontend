import { Facebook, Twitter, Linkedin, Link as LinkIcon } from 'lucide-react';
import { toast } from 'react-toastify';

export default function ShareButtons({ url, title }) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const copyLink = async () => {
    await navigator.clipboard.writeText(url);
    toast.success('Link copied to clipboard');
  };

  return (
    <div className="flex items-center gap-2">
      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on Twitter"
        className="rounded-full bg-gray-100 p-2.5 text-gray-500 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"
      >
        <Twitter className="h-4 w-4" />
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on Facebook"
        className="rounded-full bg-gray-100 p-2.5 text-gray-500 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"
      >
        <Facebook className="h-4 w-4" />
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        className="rounded-full bg-gray-100 p-2.5 text-gray-500 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"
      >
        <Linkedin className="h-4 w-4" />
      </a>
      <button
        onClick={copyLink}
        aria-label="Copy link"
        className="rounded-full bg-gray-100 p-2.5 text-gray-500 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"
      >
        <LinkIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
