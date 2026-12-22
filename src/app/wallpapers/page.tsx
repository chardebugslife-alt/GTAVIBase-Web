import { TopicGuide, topicGuideMetadata } from "@/components/TopicGuide";

export const metadata = topicGuideMetadata("wallpapers");

export default function Page() {
  return <TopicGuide slug="wallpapers" />;
}
