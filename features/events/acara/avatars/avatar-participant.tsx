import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

const AvatarParticipant = ({
  participant = [],
  avatarClassName,
  fallbackClassName,
}: {
  participant: { image: string }[];
  avatarClassName?: string;
  fallbackClassName?: string;
}) => {
  const showParticipant = 2;
  const filteredParticipant = participant.slice(0, showParticipant);

  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-3">
        {filteredParticipant.map((user, idx) => (
          <Avatar key={idx + user.image} className={avatarClassName}>
            <AvatarImage
              src={user.image}
              alt="@reui"
            />
            <AvatarFallback
              className={cn("hover:z-10 text-foreground", fallbackClassName)}
            >
              CN
            </AvatarFallback>
          </Avatar>
        ))}
        {participant.length > showParticipant && (
          <Avatar className={avatarClassName}>
            <AvatarFallback
              className={cn("hover:z-10 font-mono text-foreground", fallbackClassName)}
            >
              +{participant.length - showParticipant}
            </AvatarFallback>
          </Avatar>
        )}
      </div>
    </div>
  );
};

export default AvatarParticipant;
