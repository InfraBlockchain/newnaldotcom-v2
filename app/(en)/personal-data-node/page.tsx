import { NodePage } from "@/components/dots/node-page";
import { nodeMetadata } from "@/components/dots/site-document";

export const metadata = nodeMetadata("en");

export default function PersonalDataNode() {
  return <NodePage locale="en" />;
}
