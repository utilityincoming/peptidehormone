"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { measure } from "@/lib/experiment";

export function ExperimentVisit() {
  const path = usePathname();
  useEffect(() => { measure("visit"); }, [path]);
  return null;
}
