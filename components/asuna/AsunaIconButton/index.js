import { IconButton } from "@chakra-ui/react";

export default function AsunaIconButton({ variant = "solid", icon, ...props }) {
  return (
    <IconButton variant={variant} size="sm" cursor="pointer" {...props}>
      {icon}
    </IconButton>
  );
}
