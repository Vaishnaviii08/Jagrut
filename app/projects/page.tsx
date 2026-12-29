
"use client";

import Image from "next/image";
import { useRef } from "react";

type Project = {
  image: string;
  capacity?: string;
  company?: string;
  location: string;
};

const projectRows: Project[][] = [
  [
    {
      image: "Solex.png",
      company: "Solex energy private limted",
      location: "waghodia, Vadodara, Gujarat",
    },
    {
      image: "cleanmax-amravati.png",
      capacity: "225 MW",
      company: "CleanMax",
      location: "Tiosa, Amravati, Maharashtra",
    },
    {
      image: "AP-unguturu.png",
      company: "MLA Office",
      location: "Unguturu, Andhra Pradesh",
    },
    {
      image: "Diyodar-Ahemdabad.png",
      capacity: "80 MW",
      company: "Repowering India",
      location: "Diyodar, Ahmedabad, Gujarat",
    },

  ],
  [
    {
      image: "higanghat.png",
      capacity: "2 MW",
      company: "Hinganghat Integrated Textile Park, Gimatex",
      location: " Mouza Wani, Hinganghat, Maharashtra",
    },
    {
      image: "Jalgao-Hyderabad.png",
      capacity: "2 MW",
      location: "Jangaon, hyderabad, telangana",
    },
    {
      image: "Kalwan-nashik.png",
      company: "Enrich Solar, Torrent Power",
      location: "Kalwan, Nashik, Maharashtra",
    },
    {
      image: "Shivdham.png",
      company: "Shivdham board private limited",
      location: "borkhedi, Nagpur, Maharashtra",
    },
  ],
  [
    {
      image: "Morbi.png",
      company: "Brownia Paper LLP",
      location: "Panchasiya, Morbi, Gujarat",
    },
    {
      image: "Newasa-Ahilyanagar.png",
      company: "Ambade Enterprises",
      location: "Newasa, Ahilyanagar, Maharashtra",
    },
    {
      image: "SASTUR-DHARASHIV.png",
      company: "Tata Power",
      location: "Sastur, Dharashiv, Maharashtra",
    },
    {
      image: "beed.png",
      location: "Beed, Maharashtra",
    },

  ],
];

function ProjectSlider({ projects }: { projects: Project[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (trackRef.current) {
      trackRef.current.scrollBy({
        left:
          direction === "left"
            ? -trackRef.current.clientWidth
            : trackRef.current.clientWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="mb-10">
      <div className="flex items-center gap-3">
        <button
          onClick={() => scroll("left")}
          aria-label="Previous projects"
          className="shrink-0 rounded-full border border-gray-300 p-3 text-[#124B9B] transition hover:bg-[#124B9B] hover:text-white"
        >
          &#8592;
        </button>

        <div ref={trackRef} className="project-slider flex-1 overflow-x-auto">
          <div className="project-track flex">
            {projects.map((project) => (
              <div key={project.image} className="project-slide">
                <div className="overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-56 w-full">
                    <Image
                      src={`/projects/${project.image}`}
                      alt={project.company || project.location || "Solar project"}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      loading="lazy"
                      quality={60}
                    />
                  </div>

                  <div className="p-5">
                    {project.capacity && (
                      <p className="mb-2 text-sm font-bold text-[#F58220]">
                        Capacity: {project.capacity}
                      </p>
                    )}

                    <h2 className="text-lg font-semibold text-[#124B9B]">
                      {project.company}
                    </h2>

                    <p className="mt-2 text-sm text-gray-600">
                      Location: {project.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => scroll("right")}
          aria-label="Next projects"
          className="shrink-0 rounded-full border border-gray-300 p-3 text-[#124B9B] transition hover:bg-[#124B9B] hover:text-white"
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white px-4 pb-16 pt-32 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-[#124B9B] md:text-5xl">
            Our Projects
          </h1>
          <p className="mt-4 text-gray-600">
            Explore our solar cleaning installations and projects.
          </p>
        </div>

        {projectRows.map((projects, index) => (
          <ProjectSlider key={index} projects={projects} />
        ))}
      </div>
    </main>
  );
}
