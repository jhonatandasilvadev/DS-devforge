import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Image,
  SimpleGrid,
  Stack,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { projects } from "../data/site";
import { SectionHeading } from "./SectionHeading";

const MotionBox = motion(Box);

export function ProjectsSection() {
  const cardBg = useColorModeValue("white", "gray.900");
  const border = useColorModeValue("blackAlpha.100", "whiteAlpha.200");
  const mediaBg = useColorModeValue("gray.100", "gray.800");
  const bodyColor = useColorModeValue("gray.600", "gray.300");

  return (
    <Box
      as="section"
      bg={useColorModeValue("gray.50", "blackAlpha.300")}
      borderColor={border}
      borderBottomWidth="1px"
      borderTopWidth="1px"
      id="projetos"
      py={{ base: "16", md: "28" }}
    >
      <Container maxW="7xl">
        <Stack spacing={{ base: "10", md: "14" }}>
          <SectionHeading
            description="Projetos reais com visual forte, fluxos práticos e publicação pronta para o negócio usar."
            eyebrow="Projetos"
            title="Experiencias digitais ja entregues pela DS Devforge."
          />
          <SimpleGrid columns={{ base: 1, lg: 2 }} gap={{ base: "6", md: "8" }}>
            {projects.map((project) => (
              <MotionBox
                _hover={{ boxShadow: "premium", transform: "translateY(-8px)" }}
                bg={cardBg}
                borderColor={border}
                borderRadius={{ base: "2xl", md: "panel" }}
                borderWidth="1px"
                key={project.name}
                overflow="hidden"
                transition={{ duration: 0.3 }}
                whileHover="hover"
              >
                <Box aspectRatio="16 / 10" bg={mediaBg} overflow="hidden">
                  <MotionBox
                    h="full"
                    variants={{ hover: { scale: 1.045 } }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    w="full"
                  >
                    <Image
                      alt={`Preview do projeto ${project.name}`}
                      h="full"
                      objectFit="cover"
                      src={project.image}
                      w="full"
                    />
                  </MotionBox>
                </Box>
                <Stack p={{ base: "6", md: "8" }} spacing="5">
                  <Flex align={{ base: "flex-start", sm: "center" }} direction={{ base: "column", sm: "row" }} gap="3" justify="space-between">
                    <Heading as="h3" fontSize={{ base: "2xl", md: "3xl" }}>
                      {project.name}
                    </Heading>
                    <Flex flexWrap="wrap" gap="2">
                      {project.tags.map((tag) => (
                        <Badge
                          borderRadius="full"
                          colorScheme={tag === "Vercel" ? "purple" : "blue"}
                          key={tag}
                          px="3"
                          py="1"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </Flex>
                  </Flex>
                  <Text color={bodyColor} fontSize={{ base: "md", md: "lg" }}>
                    {project.description}
                  </Text>
                  <Button
                    alignSelf="flex-start"
                    as="a"
                    href={project.link}
                    rel="noreferrer"
                    rightIcon={<ExternalLink size={18} />}
                    target="_blank"
                    variant="outline"
                  >
                    Ver projeto
                  </Button>
                </Stack>
              </MotionBox>
            ))}
          </SimpleGrid>
        </Stack>
      </Container>
    </Box>
  );
}
