import { TopicGuide, topicGuideMetadata } from "@/components/TopicGuide";

export const metadata = topicGuideMetadata("real-life-locations");

export default function Page() {
  return <TopicGuide slug="real-life-locations" />;
}
