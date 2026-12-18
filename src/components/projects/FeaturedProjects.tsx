"use client";

import { useEffect, useState } from "react";
import { projects, type Project } from "@/data/projects";
import Reveal from "../Reveal";
import ProjectGrid from "./ProjectGrid";
import { shuffled } from "./utils";

const COUNT = 4;

export default function FeaturedProjects() {
  const [picked, setPicked] = useState<Project[] | null>(null);

  useEffect(() => {
    setPicked(shuffled(projects).slice(0, COUNT));
  }, []);

  return (
    <Reveal>
      <ProjectGrid projects={picked ?? []} variant="home" loading={!picked} placeholders={COUNT} />
    </Reveal>
  );
}
