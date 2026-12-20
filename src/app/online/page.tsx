import { TopicGuide, topicGuideMetadata } from "@/components/TopicGuide";

export const metadata = topicGuideMetadata("online");

export default function Page() {
  return <TopicGuide slug="online" />;
}
