export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-content px-6 py-8 text-center text-sm text-muted">
        <p>
          &copy; {new Date().getFullYear()} Jay Lieow. Built with Next.js,
          TypeScript &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
