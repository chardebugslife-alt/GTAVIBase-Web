import { TopicGuide, topicGuideMetadata } from "@/components/TopicGuide";

export const metadata = topicGuideMetadata("collectors-edition");

export default function Page() {
  return <TopicGuide slug="collectors-edition" />;
}
