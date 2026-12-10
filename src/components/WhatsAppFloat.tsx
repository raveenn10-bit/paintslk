"use client";

import { useEffect, useState } from "react";
import { waLink } from "@/lib/site";

export function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.location.pathname !== "/" || window.scrollY > window.innerHeight * 0.9);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <a
      href={waLink("Hi Paints.lk, I have a question.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Paints.lk on WhatsApp"
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-5 left-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-[transform,opacity] duration-300 hover:scale-105 ${show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden>
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.8h-.01a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.72.98 1-3.63-.24-.37a9.82 9.82 0 0 1 15.27-12.13 9.75 9.75 0 0 1 2.87 6.94c0 5.42-4.41 9.8-9.82 9.8m8.36-18.17A11.75 11.75 0 0 0 12.05.17C5.53.17.23 5.47.22 11.98c0 2.08.54 4.11 1.58 5.9L.12 24l6.27-1.64a11.8 11.8 0 0 0 5.65 1.44h.01c6.52 0 11.82-5.3 11.83-11.81 0-3.16-1.23-6.12-3.46-8.36" />
      </svg>
    </a>
  );
}
