import { redirect } from "next/navigation";
import { getExamples } from "@/components/CodeExamples";

export default function CodeShowcase() {
  redirect(getExamples().length ? "/#code" : "/#portfolio");
}
