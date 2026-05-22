import { Box, Heading, Text, useColorModeValue } from "@chakra-ui/react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  const eyebrowColor = useColorModeValue("blue.600", "blue.200");
  const bodyColor = useColorModeValue("gray.600", "gray.300");

  return (
    <Box maxW="760px">
      <Text
        color={eyebrowColor}
        fontSize="sm"
        fontWeight="800"
        letterSpacing="0"
        mb="3"
        textTransform="uppercase"
      >
        {eyebrow}
      </Text>
      <Heading
        as="h2"
        color={useColorModeValue("gray.950", "white")}
        fontSize={{ base: "2xl", md: "4xl" }}
        lineHeight="1.1"
      >
        {title}
      </Heading>
      {description ? (
        <Text color={bodyColor} fontSize={{ base: "md", md: "lg" }} mt="4">
          {description}
        </Text>
      ) : null}
    </Box>
  );
}

