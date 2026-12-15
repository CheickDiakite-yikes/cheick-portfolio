import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="page-heading">
      <p className="caption">404</p>
      <h1>Page not found</h1>
      <Link href="/" className="text-link"><ArrowLeft /> Back home</Link>
    </div>
  );
}
