"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { CurrentSong } from "@/components/CurrentSong";
import { LinkIcon } from "@/components/LinkIcon";

const NAV_LINKS = [
  { label: "Education", href: "/education" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Awards", href: "/awards" },
];

const FAQ_TOGGLE_EVENT = "faq-toggle";

function subscribe(callback: () => void) {
  window.addEventListener(FAQ_TOGGLE_EVENT, callback);
  return () => window.removeEventListener(FAQ_TOGGLE_EVENT, callback);
}

function Item({ question, id, children }: { question: string; id: string; children: React.ReactNode }) {
  const key = `faq-${id}`;
  const open = useSyncExternalStore(
    subscribe,
    () => sessionStorage.getItem(key) === "1",
    () => false,
  );

  const toggle = () => {
    sessionStorage.setItem(key, open ? "0" : "1");
    window.dispatchEvent(new Event(FAQ_TOGGLE_EVENT));
  };

  return (
    <div className="border-b border-neutral-200 dark:border-neutral-600 last:border-b-0">
      <button
        type="button"
        onClick={toggle}
        className="flex w-full cursor-pointer items-center gap-3 py-5 text-left text-base font-medium text-neutral-900 dark:text-white transition-colors hover:text-neutral-500 dark:hover:text-neutral-300"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 text-neutral-400 dark:text-neutral-300 transition-transform duration-300"
          style={{ transform: open ? "rotate(90deg)" : "rotate(0deg)" }}
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
        {question}
      </button>

      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: open ? "600px" : "0px" }}
      >
        <div className="pb-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
          {children}
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  return (
    <div className="divide-y-0">
      <Item id="learn-more" question="Where can I learn more about you?">
        <p className="mb-4">Have a look at the different sections of the website:</p>
        <div className="flex flex-wrap gap-2">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="rounded-full bg-[#DDEAF7] dark:bg-[#1A5C9A] px-4 py-1.5 text-sm font-medium text-[#1A5C9A] dark:text-[#DDEAF7] transition-colors hover:bg-[#c8dff2] dark:hover:bg-[#1e6aad]"
            >
              {label}
            </Link>
          ))}
        </div>
      </Item>

      <Item id="working-on" question="What are you working on right now?">
        <p>
          Day to day at CEED, I contribute to MakerRepo, an open-source platform managing 3,000+ engineering projects. Outside of work, I&apos;m either studying for my five classes this term or coming up with side projects... this site being one of them.
        </p>
      </Item>

      <Item id="interests" question="What interests do you have, outside of tech?">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="flex-1">
            <p>
              I love painting using watercolour, staying active (swimming, running,
              badminton), playing board/video games, and taking photos of anything that catches my eye.
            </p>
            <Link href="/gallery" className="mt-2 inline-block text-[#1A5C9A] dark:text-[#DDEAF7] hover:underline">
              You can check out my photography work here<LinkIcon />
            </Link>
          </div>
          <Image
            src="/photographing-1280.jpg"
            alt="Me out photographing"
            width={1280}
            height={1600}
            unoptimized
            className="w-full h-auto rounded-xl sm:w-44 sm:shrink-0"
            onContextMenu={(e) => e.preventDefault()}
            draggable={false}
          />
        </div>
      </Item>

      <Item id="song" question="What song have you been playing on repeat lately?">
        <div className="mt-1">
          <CurrentSong />
        </div>
      </Item>
    </div>
  );
}
