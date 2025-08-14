export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full border-t border-black/10 dark:border-white/10 bg-background text-foreground">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-sm text-black/60 dark:text-white/60">© {year} UDSPL. All rights reserved.</div>
        <div className="flex items-center gap-4 text-sm">
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>
      </div>
    </footer>
  );
}


