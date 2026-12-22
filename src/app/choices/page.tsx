import { TopicGuide, topicGuideMetadata } from "@/components/TopicGuide";

export const metadata = topicGuideMetadata("choices");

export default function Page() {
  return <TopicGuide slug="choices" />;
}
