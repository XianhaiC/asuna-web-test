import { Button } from "@chakra-ui/react";

export default function AsunaButton({
  variant = "solid",
  size = "sm",
  text,
  icon,
  ...props
}) {
  const padding = getButtonPadding(size);
  return (
    <Button
      variant={variant}
      padding={padding}
      size={size}
      cursor="pointer"
      {...props}>
      {icon}
      {text}
    </Button>
  );
}

function getButtonPadding(size) {
  switch (size) {
    case "xs":
      return "0.5rem";
    case "sm":
      return "0.75rem";
    case "md":
      return "1rem";
    case "lg":
      return "1.25rem";
    case "xl":
      return "1.5rem";
    case "2xl":
      return "2rem";
  }
}
