import { Avatar } from "@chakra-ui/react";

export default function AsunaAvatar({ fallback, url }) {
  return (
    <Avatar.Root colorPalette="gray" variant="solid" size="xs">
      <Avatar.Fallback name={fallback} />
      <Avatar.Image src={url} />
    </Avatar.Root>
  );
}
