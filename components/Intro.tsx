"use client";
import Link from "next/link";
import { useState } from "react";
import PixelArt from "./PixelArt";

const items = [
  { href: "/projects", label: "Projects", art: "projects" },
  { href: "/about", label: "About me", art: "about" },
  { href: "/contact", label: "Contact", art: "contact" },
];

export default function Intro() {
  const [open, setOpen] = useState(false);
  return (
    <div className="scene">
      <p className="say" aria-live="polite">
        {open
          ? "Welcome, traveler!"
          : "It's dangerous to go alone. Take these."}
      </p>
      {open ? (
        <div className="items">
          {items.map((i) => (
            <Link key={i.href} href={i.href}>
              <PixelArt name={i.art} size={96} />
              {i.label}
            </Link>
          ))}
        </div>
      ) : (
        <button className="pixel-btn" onClick={() => setOpen(true)}>
          Open the satchel
        </button>
      )}
    </div>
  );
}
