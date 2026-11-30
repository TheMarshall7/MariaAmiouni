import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/Common";

export const NotFoundPage: React.FC = () => (
  <section className="bg-forest text-cream min-h-[80vh] flex items-center justify-center px-8 pt-40 pb-24 text-center">
    <div className="space-y-10">
      <h1 className="text-5xl md:text-7xl font-semibold uppercase">Page not found</h1>
      <p className="text-lg font-light text-cream/70">The page you are looking for does not exist or has moved.</p>
      <Link to="/" className="contents">
        <Button variant="sage">Return home</Button>
      </Link>
    </div>
  </section>
);
