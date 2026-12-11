import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto grid min-h-[70vh] max-w-6xl place-items-center px-6 pt-24">
      <div className="w-full max-w-md overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-4 py-2.5 font-mono text-xs text-muted">response</div>
        <pre className="p-5 font-mono text-sm leading-6">
          <span className="text-err">HTTP/1.1 404 Not Found</span>
          {"\n"}
          <span className="text-muted">{"{ \"error\": \"route does not exist\" }"}</span>
        </pre>
        <div className="border-t border-line px-4 py-3">
          <Link href="/" className="text-sm font-medium link-underline">← Back to overview</Link>
        </div>
      </div>
    </section>
  );
}
