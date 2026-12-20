import { TopicGuide, topicGuideMetadata } from "@/components/TopicGuide";

export const metadata = topicGuideMetadata("gameplay");

export default function Page() {
  return <TopicGuide slug="gameplay" />;
}
