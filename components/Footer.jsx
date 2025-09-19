export default function Footer() {
  return (
    <footer className="flex flex-col items-center justify-center text-center text-sm font-normal h-auto py-4 bg-[#42D374] text-[#0E2E28]">
      <div className="px-6 md:px-[60px] w-full max-w-full">
        2025 Valentin Ruiz - All rights reserved,
      </div>
      <div className="mt-2">
        <a
          href="https://www.privacypolicies.com/live/268b4550-1825-4c6c-8246-ee22c916f2e5"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-[#0A1E1A]"
        >
          Privacy Policy
        </a>
      </div>
    </footer>
  );
}
