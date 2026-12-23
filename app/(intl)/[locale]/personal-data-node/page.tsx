import { notFound } from "next/navigation";
import { NodePage } from "@/components/dots/node-page";
import { nodeMetadata } from "@/components/dots/site-document";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return locale === "ko" || locale === "zh" ? nodeMetadata(locale) : {};
}

export default async function LocalizedPersonalDataNode({ params }: Props) {
  const { locale } = await params;
  if (locale !== "ko" && locale !== "zh") notFound();
  return <NodePage locale={locale} />;
}
