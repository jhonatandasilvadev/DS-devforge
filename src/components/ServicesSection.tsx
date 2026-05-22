import {
  Box,
  Container,
  SimpleGrid,
  Stack,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { services } from "../data/site";
import { SectionHeading } from "./SectionHeading";

const MotionBox = motion(Box);

export function ServicesSection() {
  const cardBg = useColorModeValue("white", "whiteAlpha.100");
  const border = useColorModeValue("blackAlpha.100", "whiteAlpha.200");
  const hoverBorder = useColorModeValue("blue.200", "blue.300");
  const iconBg = useColorModeValue("blue.50", "whiteAlpha.100");
  const iconColor = useColorModeValue("blue.600", "blue.200");
  const bodyColor = useColorModeValue("gray.600", "gray.300");

  return (
    <Box as="section" id="servicos" py={{ base: "16", md: "24" }}>
      <Container maxW="7xl">
        <Stack spacing="10">
          <SectionHeading
            description="Do primeiro contato ao produto publicado, construímos experiências enxutas para pequenas empresas parecerem tão profissionais quanto são."
            eyebrow="Serviços"
            title="Soluções web que unem presença, operação e conversão."
          />
          <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap="5">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <MotionBox
                  _hover={{
                    borderColor: hoverBorder,
                    boxShadow: "premium",
                    transform: "translateY(-6px)",
                  }}
                  animate={{ opacity: 1, y: 0 }}
                  bg={cardBg}
                  borderColor={border}
                  borderRadius="panel"
                  borderWidth="1px"
                  initial={{ opacity: 0, y: 18 }}
                  key={service.title}
                  minH="244px"
                  p="6"
                  transition={{
                    duration: 0.3,
                    delay: index * 0.04,
                  }}
                >
                  <Box
                    bg={iconBg}
                    borderRadius="2xl"
                    color={iconColor}
                    display="grid"
                    h="50px"
                    placeItems="center"
                    w="50px"
                  >
                    <Icon size={24} />
                  </Box>
                  <Text fontSize="xl" fontWeight="900" mt="8">
                    {service.title}
                  </Text>
                  <Text color={bodyColor} mt="3">
                    {service.description}
                  </Text>
                </MotionBox>
              );
            })}
          </SimpleGrid>
        </Stack>
      </Container>
    </Box>
  );
}
