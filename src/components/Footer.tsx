export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8 sm:px-10 md:px-16">
      <p className="text-sm text-muted">
        © {new Date().getFullYear()} Muhammad Haider Shahab · Islamabad
      </p>
    </footer>
  );
}
