import {
  Box,
  Container,
  SimpleGrid,
  Stack,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { company } from "../data/site";
import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  const border = useColorModeValue("blackAlpha.100", "whiteAlpha.200");
  const panelBg = useColorModeValue("white", "whiteAlpha.100");
  const panelShadow = useColorModeValue("0 18px 56px rgba(15,23,42,0.08)", "none");
  const textColor = useColorModeValue("gray.700", "gray.200");
  const detailBg = useColorModeValue("gray.50", "blackAlpha.300");
  const labelColor = useColorModeValue("gray.500", "gray.400");

  return (
    <Box as="section" id="sobre" py={{ base: "16", md: "24" }}>
      <Container maxW="7xl">
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap={{ base: "8", lg: "16" }}>
          <SectionHeading eyebrow="Sobre" title="Tecnologia aplicada ao que o pequeno negócio precisa agora." />
          <Stack
            bg={panelBg}
            borderColor={border}
            borderRadius="panel"
            borderWidth="1px"
            boxShadow={panelShadow}
            p={{ base: "6", md: "8" }}
            spacing="6"
          >
            <Text color={textColor} fontSize={{ base: "lg", md: "xl" }}>
              A DS Devforge é uma empresa focada no desenvolvimento de soluções web modernas,
              responsivas e profissionais para pequenos negócios. Nosso objetivo é transformar ideias
              em sistemas reais, acessíveis e bonitos.
            </Text>
            <SimpleGrid columns={{ base: 1, sm: 2 }} gap="3">
              {[
                ["Responsavel", company.owner],
                ["Base", company.city],
              ].map(([label, value]) => (
                <Box
                  bg={detailBg}
                  borderRadius="xl"
                  key={label}
                  p="4"
                >
                  <Text color={labelColor} fontSize="sm" fontWeight="800">
                    {label}
                  </Text>
                  <Text fontWeight="900" mt="1">
                    {value}
                  </Text>
                </Box>
              ))}
            </SimpleGrid>
          </Stack>
        </SimpleGrid>
      </Container>
    </Box>
  );
}
