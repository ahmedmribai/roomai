import Link from "next/link";

export default function Footer() {
  return (
    <footer className="text-center h-20 w-full pt-6 border-t mt-8 flex sm:flex-row flex-col justify-between items-center px-6 space-y-3 sm:mb-0 mb-3 border-gray-700/50 bg-gray-900/50 backdrop-blur-sm">
      <div className="text-gray-400 text-sm">
        Powered by{" "}
        <a
          href="https://replicate.com/"
          target="_blank"
          rel="noreferrer"
          className="font-semibold hover:text-blue-400 transition-colors duration-200 underline-offset-2"
        >
          Replicate
        </a>
        ,{" "}
        <a
          href="https://www.bytescale.com/"
          target="_blank"
          rel="noreferrer"
          className="font-semibold hover:text-green-400 transition-colors duration-200 underline-offset-2"
        >
          Bytescale
        </a>
        , and{" "}
        <a
          href="https://vercel.com/"
          target="_blank"
          rel="noreferrer"
          className="font-semibold hover:text-purple-400 transition-colors duration-200 underline-offset-2"
        >
          Vercel
        </a>
      </div>
      <div className="flex items-center space-x-6 pb-4 sm:pb-0">
        <Link
          href="https://github.com/ahmedmribai"
          className="group flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-200"
          aria-label="View source on GitHub"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5 fill-current group-hover:scale-110 transition-transform duration-200"
          >
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
          </svg>
          <span className="text-xs font-medium hidden sm:inline">GitHub</span>
        </Link>
      </div>
    </footer>
  );
}
