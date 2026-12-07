"use client";

import React, { useState } from "react";
import type { FeaturedProjects } from "../types/portfolio";
import { projectThumbnail } from "../data/portfolio";
import { SectionLabel } from "./ui/SectionLabel";
import { ArrowIcon, PlusIcon } from "./ui/Icons";

interface ProjectsSectionProps {
  featuredProjects: FeaturedProjects;
}

export function ProjectsSection({ featuredProjects }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAllProjects, setShowAllProjects] = useState(false);

  const filteredProjects = featuredProjects.items.filter(
    (project) => activeCategory === "All" || project.category === activeCategory,
  );

  const visibleProjects = showAllProjects
    ? filteredProjects
    : filteredProjects.slice(0, featuredProjects.initialDisplayLimit);

  return (
    <section id="projects" className="scroll-mt-20 py-14 md:py-20 lg:py-24">
      <div className="page-shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_2.2fr] lg:gap-14">
          <div>
            <SectionLabel number="06">Selected work</SectionLabel>
            <p className="mt-6 max-w-xs whitespace-pre-line text-sm leading-relaxed text-paper/55">
              {featuredProjects.intro}
            </p>
          </div>

          <div>
            <p className="eyebrow">{featuredProjects.eyebrow}</p>
            <h2 className="experience-title">
              Independent <span>Projects</span>
            </h2>

            {/* Category Filter Pills */}
            <div className="mt-8 flex flex-wrap gap-2 lg:mt-10">
              {featuredProjects.categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setShowAllProjects(false);
                  }}
                  className={`category-button ${
                    activeCategory === category ? "category-button-active" : ""
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10">
              {visibleProjects.map((project, index) => {
                const thumb = projectThumbnail(project.videoId);

                return (
                  <a
                    key={project.id}
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-card group block overflow-hidden"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#24231f]">
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={project.title}
                          className="h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                        />
                      ) : (
                        <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_30%_20%,#51452f,transparent_40%),#1b1a17] font-display text-6xl text-gold/30">
                          {String(index + 1).padStart(2, "0")}
                        </div>
                      )}

                      <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-ink/80 text-paper transition duration-300 group-hover:bg-gold group-hover:text-ink">
                        <ArrowIcon />
                      </span>
                      <span className="absolute bottom-3.5 left-4 text-[9px] font-medium uppercase tracking-[0.18em] text-white/80 drop-shadow">
                        {project.platform} · {project.year}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                        {project.type}
                      </p>
                      <h3 className="mt-2.5 font-display text-2xl leading-none text-paper transition-colors group-hover:text-gold sm:text-3xl">
                        {project.title}
                      </h3>
                      {project.bengaliTitle && (
                        <p className="mt-1.5 text-xs text-paper/40">{project.bengaliTitle}</p>
                      )}
                      <p className="mt-3.5 text-sm leading-relaxed text-paper/55">
                        {project.description}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Expand / Collapse Button */}
            {filteredProjects.length > featuredProjects.initialDisplayLimit && (
              <button
                type="button"
                onClick={() => setShowAllProjects((prev) => !prev)}
                className="mt-8 flex items-center gap-4 border border-white/20 px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-paper transition hover:border-gold hover:text-gold cursor-pointer"
              >
                <span>
                  {showAllProjects
                    ? "Show fewer projects"
                    : `View all ${filteredProjects.length} projects`}
                </span>
                <PlusIcon open={showAllProjects} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
