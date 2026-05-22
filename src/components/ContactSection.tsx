import {
  Box,
  Button,
  Container,
  Flex,
  Link,
  SimpleGrid,
  Stack,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { Building2, Mail, MapPin, MessageCircleMore } from "lucide-react";
import { company } from "../data/site";
import { SectionHeading } from "./SectionHeading";

const contactItems = [
  {
    label: "WhatsApp",
    value: company.whatsapp,
    href: company.whatsappUrl,
    icon: MessageCircleMore,
  },
  {
    label: "Email",
    value: company.email,
    href: `mailto:${company.email}`,
    icon: Mail,
  },
  {
    label: "Cidade",
    value: company.city,
    icon: MapPin,
  },
  {
    label: "CNPJ",
    value: company.cnpj,
    icon: Building2,
  },
];

export function ContactSection() {
  const border = useColorModeValue("blackAlpha.100", "whiteAlpha.200");
  const hoverBorder = useColorModeValue("blue.200", "blue.300");
  const contactBg = useColorModeValue("gray.50", "whiteAlpha.100");
  const iconColor = useColorModeValue("blue.600", "blue.200");
  const labelColor = useColorModeValue("gray.500", "gray.400");

  return (
    <Box as="section" id="contato" py={{ base: "16", md: "24" }}>
      <Container maxW="7xl">
        <Box
          bg={useColorModeValue("white", "gray.900")}
          borderColor={border}
          borderRadius="panel"
          borderWidth="1px"
          boxShadow="premium"
          overflow="hidden"
          p={{ base: "6", md: "10" }}
          position="relative"
        >
          <SimpleGrid columns={{ base: 1, lg: 2 }} gap={{ base: "10", lg: "14" }}>
            <Stack align="flex-start" spacing="7">
              <SectionHeading
                eyebrow="Contato"
                title="Vamos construir uma presença digital que trabalha pelo seu negócio."
              />
              <Button
                as="a"
                colorScheme="blue"
                href={company.whatsappUrl}
                leftIcon={<MessageCircleMore size={20} />}
                rel="noreferrer"
                size="lg"
                target="_blank"
              >
                Solicitar orçamento
              </Button>
            </Stack>
            <SimpleGrid columns={{ base: 1, sm: 2 }} gap="4">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <Flex
                    _hover={item.href ? { borderColor: hoverBorder } : undefined}
                    bg={contactBg}
                    borderColor={border}
                    borderRadius="2xl"
                    borderWidth="1px"
                    direction="column"
                    h="full"
                    minH="154px"
                    p="5"
                  >
                    <Box color={iconColor}>
                      <Icon size={22} />
                    </Box>
                    <Text color={labelColor} fontSize="sm" fontWeight="900" mt="8">
                      {item.label}
                    </Text>
                    <Text fontWeight="800" mt="2" overflowWrap="anywhere">
                      {item.value}
                    </Text>
                  </Flex>
                );

                return item.href ? (
                  <Link
                    _hover={{ textDecoration: "none" }}
                    href={item.href}
                    key={item.label}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                  >
                    {content}
                  </Link>
                ) : (
                  <Box key={item.label}>{content}</Box>
                );
              })}
            </SimpleGrid>
          </SimpleGrid>
        </Box>
      </Container>
    </Box>
  );
}
