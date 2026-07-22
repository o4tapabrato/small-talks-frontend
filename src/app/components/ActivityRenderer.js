import MessageCard from "./message_card/MessageCard";
import AnonymousPollCard from "./poll_card/AnonymousPollCard";

export default function ActivityRenderer({ activity }) {
  switch (activity.type) {
    case "anonymous_message":
      return <MessageCard activity={activity} />;
    case "anonymous_poll":
      return <AnonymousPollCard activity={activity} />;
    default:
      return <MessageCard activity={activity} />;
  }
}
