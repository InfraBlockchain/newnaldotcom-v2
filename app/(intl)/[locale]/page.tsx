import { notFound } from "next/navigation";
import { Landing } from "@/components/dots/landing";

export default async function LocalizedHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "ko" && locale !== "zh") notFound();
  return <Landing locale={locale} />;
}
