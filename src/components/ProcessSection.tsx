import {
  Box,
  Container,
  SimpleGrid,
  Stack,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { processSteps } from "../data/site";
import { SectionHeading } from "./SectionHeading";

export function ProcessSection() {
  const border = useColorModeValue("blackAlpha.100", "whiteAlpha.200");
  const cardBg = useColorModeValue("white", "whiteAlpha.100");
  const numberColor = useColorModeValue("blue.600", "blue.200");

  return (
    <Box as="section" py={{ base: "16", md: "24" }}>
      <Container maxW="7xl">
        <Stack spacing="10">
          <SectionHeading
            eyebrow="Como trabalhamos"
            title="Um processo claro para sair da ideia e chegar ao ar."
          />
          <SimpleGrid columns={{ base: 1, sm: 2, lg: 5 }} gap="4">
            {processSteps.map((step, index) => (
              <Box
                bg={cardBg}
                borderColor={border}
                borderRadius="2xl"
                borderWidth="1px"
                key={step}
                minH="164px"
                p="6"
                position="relative"
              >
                <Text color={numberColor} fontSize="sm" fontWeight="900">
                  0{index + 1}
                </Text>
                <Text fontSize="xl" fontWeight="900" mt="10">
                  {step}
                </Text>
                {index < processSteps.length - 1 ? (
                  <Box
                    bgGradient="linear(to-r, blue.400, purple.400)"
                    bottom={{ base: "-1px", lg: "auto" }}
                    display={{ base: "none", lg: "block" }}
                    h="2px"
                    position="absolute"
                    right="-18px"
                    top="52px"
                    w="32px"
                  />
                ) : null}
              </Box>
            ))}
          </SimpleGrid>
        </Stack>
      </Container>
    </Box>
  );
}
