export default function PublicFooter() {
  return (
      <footer className="bg-gray-950 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div
            className="flex flex-col md:flex-row
                       items-center justify-between gap-4"
          >
            <div>
              <p className="text-white font-bold text-lg">EPMS</p>

              <p className="text-sm mt-1">Employee Profile Management System</p>
            </div>

            <p className="text-sm">
              © {new Date().getFullYear()} EPMS. All rights reserved.
            </p>
            <a href="https://kelechiannabellenwankwo.com/" className="inline-flex min-h-11 items-center gap-2 rounded px-1 text-xs text-green-200 underline-offset-4 hover:underline focus-visible:outline-2">
              <span aria-hidden="true" className="h-4 w-4 shrink-0 bg-current" style={{ mask: "url('/kanegraffiti-mark.png') center / contain no-repeat" }} />
              Website by Kanegraffiti
            </a>
          </div>
        </div>
      </footer>
  );
}
