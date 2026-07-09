import Image from "next/image";
import { aboutConfig } from "@/config/about";

export default function AboutContent() {
  return (
    <section className="relative z-20 max-w-4xl mx-auto mt-32 mb-12 px-7 lg:px-0">
      <div className="relative z-20 w-full mx-auto lg:mx-0">
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-3xl lg:text-4xl">
          {aboutConfig.title}
        </h2>
        <div className="flex flex-col md:flex-row gap-8 mt-6">
          {/* Left: Description + Skills */}
          <div className="w-full md:w-1/2 flex flex-col">
            <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-400 sm:leading-7 lg:leading-8 sm:text-base lg:text-lg">
              {aboutConfig.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {aboutConfig.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-sm bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-200 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Profile Photo */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <div className="relative w-[320px] h-[360px] rounded-2xl overflow-hidden shadow-xl border border-neutral-200 dark:border-neutral-700">
              <Image
                src="/assets/images/about/girl_coding.jpg"
                alt="Developer at work"
                fill
                sizes="(max-width: 768px) 100vw, 320px"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Connect section */}
      <div className="mt-16 border-t border-neutral-200 dark:border-neutral-700 pt-10">
        <h2 className="text-2xl font-bold dark:text-neutral-200 mb-4">
          {aboutConfig.connect.title}
        </h2>
        <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-400 sm:text-base sm:leading-7 lg:leading-8">
          {aboutConfig.connect.description.split("LinkedIn").map((part, index, array) => {
            if (index < array.length - 1) {
              return (
                <>
                  {part}
                  <a
                    href={aboutConfig.connect.links.twitter.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 underline"
                  >
                    LinkedIn
                  </a>
                </>
              );
            }
            return (
              <>
                {part.split("email").map((p, i, arr) => {
                  if (i < arr.length - 1) {
                    return (
                      <>
                        {p}
                        <a href={aboutConfig.connect.links.email.url} className="text-indigo-600 underline">
                          email
                        </a>
                      </>
                    );
                  }
                  return p;
                })}
              </>
            );
          })}
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href={aboutConfig.connect.links.twitter.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-all duration-200 hover:scale-105"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </a>
          <a
            href={aboutConfig.connect.links.email.url}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-neutral-800 dark:text-neutral-100 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg transition-all duration-200 hover:scale-105"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Email Me
          </a>
        </div>
      </div>
    </section>
  );
}