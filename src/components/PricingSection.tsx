import {
  Box,
  Container,
  SimpleGrid,
  Stack,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { pricingPlans } from "../data/site";
import { SectionHeading } from "./SectionHeading";

export function PricingSection() {
  const border = useColorModeValue("blackAlpha.100", "whiteAlpha.200");
  const featuredBg = useColorModeValue("gray.950", "blue.900");
  const cardBg = useColorModeValue("white", "whiteAlpha.100");
  const projectColor = useColorModeValue("blue.600", "blue.200");
  const budgetColor = useColorModeValue("gray.600", "gray.300");

  return (
    <Box as="section" py={{ base: "16", md: "24" }}>
      <Container maxW="7xl">
        <Stack spacing="10">
          <SectionHeading
            description="Escopo, prazo e investimento são definidos conforme o tamanho do produto e a fase do negócio."
            eyebrow="Planos"
            title="Formatos de projeto para comecar com foco."
          />
          <SimpleGrid columns={{ base: 1, md: 3 }} gap="5">
            {pricingPlans.map((plan, index) => (
              <Box
                bg={
                  index === 1
                    ? featuredBg
                    : cardBg
                }
                borderColor={index === 1 ? "transparent" : border}
                borderRadius="panel"
                borderWidth="1px"
                boxShadow={index === 1 ? "premium" : "none"}
                color={index === 1 ? "white" : "inherit"}
                key={plan}
                minH="232px"
                p={{ base: "6", md: "8" }}
              >
                <Text color={index === 1 ? "blue.100" : projectColor} fontWeight="900">
                  Projeto
                </Text>
                <Text fontSize={{ base: "2xl", md: "3xl" }} fontWeight="900" mt="8">
                  {plan}
                </Text>
                <Text color={index === 1 ? "whiteAlpha.800" : budgetColor} fontSize="xl" mt="5">
                  sob orçamento
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Stack>
      </Container>
    </Box>
  );
}
