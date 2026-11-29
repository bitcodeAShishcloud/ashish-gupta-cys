import type { Metadata } from "next";
import { ChatPanel } from "@/components/chat-panel";

export const metadata: Metadata = {
  /* absolute: ignores the root "%s | Ashish Gupta" template, which produced
     the duplicated "Ask Ashish, Ashish Gupta | Ashish Gupta" title. */
  title: { absolute: "Ask Ashish — AI Security Assistant | Ashish Gupta" },
  description:
    "Ask about Ashish's projects, skills and certifications — streaming replies, image and video generation. See the privacy page for how chat data is handled.",
  alternates: { canonical: "/chat" },
};

export default function ChatPage() {
  return <ChatPanel />;
}
