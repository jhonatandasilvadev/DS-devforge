import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  SimpleGrid,
  Stack,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircleMore } from "lucide-react";
import { company } from "../data/site";

const MotionBox = motion(Box);

export function Hero() {
  const textColor = useColorModeValue("gray.600", "gray.300");
  const panelBg = useColorModeValue("whiteAlpha.800", "whiteAlpha.100");
  const panelBorder = useColorModeValue("blackAlpha.100", "whiteAlpha.200");
  const fieldBg = useColorModeValue("gray.50", "whiteAlpha.100");

  return (
    <Box
      id="inicio"
      overflow="hidden"
      pb={{ base: "16", md: "24" }}
      position="relative"
      pt={{ base: "14", md: "24" }}
    >
      <Box
        bgGradient={useColorModeValue(
          "radial(blue.100 1px, transparent 1px)",
          "radial(whiteAlpha.200 1px, transparent 1px)",
        )}
        bgSize="26px 26px"
        inset="0"
        opacity="0.7"
        pointerEvents="none"
        position="absolute"
        sx={{ maskImage: "linear-gradient(to bottom, black, transparent 78%)" }}
      />
      <Container maxW="7xl" position="relative">
        <SimpleGrid alignItems="center" columns={{ base: 1, lg: 2 }} gap={{ base: "10", lg: "16" }}>
          <Stack spacing="8">
            <MotionBox
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              <Text
                bg={useColorModeValue("blue.50", "whiteAlpha.100")}
                borderColor={panelBorder}
                borderRadius="full"
                borderWidth="1px"
                color={useColorModeValue("blue.700", "blue.100")}
                display="inline-flex"
                fontWeight="800"
                mb="6"
                px="4"
                py="2"
              >
                Web premium para negócios locais
              </Text>
              <Heading
                as="h1"
                color={useColorModeValue("gray.950", "white")}
                fontSize={{ base: "3xl", sm: "4xl", md: "6xl" }}
                lineHeight={{ base: "1.1", md: "1.03" }}
                maxW="760px"
              >
                Sites, catálogos digitais e sistemas web para negócios locais
              </Heading>
              <Text color={textColor} fontSize={{ base: "lg", md: "xl" }} maxW="640px" mt="6">
                Desenvolvemos soluções modernas, rápidas e profissionais para empresas que querem vender
                mais e ter presença digital de verdade.
              </Text>
            </MotionBox>
            <Flex direction={{ base: "column", sm: "row" }} gap="3">
              <Button
                as="a"
                colorScheme="blue"
                href="#projetos"
                rightIcon={<ArrowRight size={18} />}
                size="lg"
              >
                Ver projetos
              </Button>
              <Button
                as="a"
                bg={panelBg}
                borderColor={panelBorder}
                borderWidth="1px"
                href={company.whatsappUrl}
                leftIcon={<MessageCircleMore size={18} />}
                rel="noreferrer"
                size="lg"
                target="_blank"
                variant="outline"
              >
                Solicitar orçamento
              </Button>
            </Flex>
          </Stack>

          <MotionBox
            animate={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.96 }}
            transition={{ delay: 0.14, duration: 0.6, ease: "easeOut" }}
          >
            <Box
              bg={panelBg}
              borderColor={panelBorder}
              borderRadius="panel"
              borderWidth="1px"
              boxShadow="premium"
              overflow="hidden"
              p={{ base: "4", md: "6" }}
            >
              <HStack borderBottomWidth="1px" borderColor={panelBorder} pb="4" spacing="2">
                {["#2563eb", "#7c3aed", "#0f172a"].map((dot) => (
                  <Box bg={dot} borderRadius="full" h="10px" key={dot} w="10px" />
                ))}
                <Text color={textColor} fontSize="sm" fontWeight="700" pl="2">
                  devforge.studio
                </Text>
              </HStack>
              <Stack spacing="4" pt="6">
                <Box
                  bgGradient={useColorModeValue(
                    "linear(to-br, gray.950, blue.700, purple.600)",
                    "linear(to-br, blue.900, gray.900, purple.900)",
                  )}
                  borderRadius="2xl"
                  color="white"
                  minH={{ base: "190px", md: "236px" }}
                  p={{ base: "6", md: "8" }}
                >
                  <Text color="blue.100" fontSize="sm" fontWeight="800">
                    Projeto em producao
                  </Text>
                  <Heading fontSize={{ base: "2xl", md: "3xl" }} mt="4">
                    Interface clara para vender com confianca.
                  </Heading>
                </Box>
                <SimpleGrid columns={{ base: 1, sm: 3 }} gap="3">
                  {["UX responsiva", "Deploy agil", "Suporte real"].map((item) => (
                    <Box
                      bg={fieldBg}
                      borderColor={panelBorder}
                      borderRadius="xl"
                      borderWidth="1px"
                      key={item}
                      minH="72px"
                      p="4"
                    >
                      <Text fontSize="sm" fontWeight="800">
                        {item}
                      </Text>
                    </Box>
                  ))}
                </SimpleGrid>
              </Stack>
            </Box>
          </MotionBox>
        </SimpleGrid>
      </Container>
    </Box>
  );
}
