"use client";

import { useQuery } from "@tanstack/react-query";

import { apiFetch } from "@/lib/api";
import type { MainInfos } from "@/types/api";

export function useInfos() {
  return useQuery({
    queryKey: ["infos"],
    queryFn: () => apiFetch<MainInfos>("/"),
    select: ({ project_name, author }) => ({ title: project_name, author }),
    staleTime: Infinity,
  });
}
