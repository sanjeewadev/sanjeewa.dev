import "@/styles/404.css";

export const metadata = {
  title: "Page not found | Sanjeewa.dev",
  description: "The requested page could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="error-page">
      <div className="container">
        <h1>404 — Page not found.</h1>
        <p>The page you&apos;re looking for may have been moved or removed.</p>
        <a href="/">Return to homepage <span aria-hidden="true">↗</span></a>
      </div>
    </main>
  );
}
