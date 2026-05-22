import {
  Box,
  Button,
  Container,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerOverlay,
  Flex,
  HStack,
  IconButton,
  Link,
  Stack,
  Text,
  useColorModeValue,
  useDisclosure,
} from "@chakra-ui/react";
import { Menu, MessageCircleMore, X } from "lucide-react";
import { company, navLinks } from "../data/site";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const mobileMenu = useDisclosure();
  const shellBg = useColorModeValue("rgba(255,255,255,0.82)", "rgba(9,14,28,0.82)");
  const border = useColorModeValue("blackAlpha.100", "whiteAlpha.200");
  const navColor = useColorModeValue("gray.600", "gray.200");
  const navHoverColor = useColorModeValue("blue.600", "blue.200");
  const drawerBg = useColorModeValue("white", "gray.950");

  return (
    <Box
      as="header"
      backdropFilter="blur(18px)"
      bg={shellBg}
      borderBottomWidth="1px"
      borderColor={border}
      position="sticky"
      top="0"
      zIndex="banner"
    >
      <Container maxW="7xl">
        <Flex align="center" h={{ base: "72px", md: "82px" }} justify="space-between">
          <Link
            _hover={{ textDecoration: "none" }}
            aria-label="DS Devforge, voltar ao inicio"
            href="#inicio"
          >
            <HStack spacing="3">
              <Box
                bgGradient="linear(to-br, gray.950, blue.600, purple.500)"
                borderRadius="xl"
                color="white"
                display="grid"
                fontSize="sm"
                fontWeight="900"
                h="38px"
                placeItems="center"
                w="38px"
              >
                DS
              </Box>
              <Text fontSize={{ base: "lg", md: "xl" }} fontWeight="900">
                DS Devforge
              </Text>
            </HStack>
          </Link>

          <HStack display={{ base: "none", lg: "flex" }} spacing="7">
            {navLinks.map((link) => (
              <Link
                _hover={{ color: navHoverColor }}
                color={navColor}
                fontWeight="700"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </Link>
            ))}
          </HStack>

          <HStack spacing="2">
            <ThemeToggle />
            <Button
              as="a"
              colorScheme="blue"
              display={{ base: "none", sm: "inline-flex" }}
              href={company.whatsappUrl}
              leftIcon={<MessageCircleMore size={18} />}
              rel="noreferrer"
              target="_blank"
            >
              WhatsApp
            </Button>
            <IconButton
              aria-label="Abrir menu"
              display={{ base: "inline-flex", lg: "none" }}
              icon={<Menu size={20} />}
              onClick={mobileMenu.onOpen}
              variant="ghost"
            />
          </HStack>
        </Flex>
      </Container>

      <Drawer isOpen={mobileMenu.isOpen} onClose={mobileMenu.onClose} placement="right">
        <DrawerOverlay />
        <DrawerContent bg={drawerBg}>
          <DrawerBody px="6" py="6">
            <Flex align="center" justify="space-between" mb="12">
              <Text fontSize="xl" fontWeight="900">
                DS Devforge
              </Text>
              <IconButton
                aria-label="Fechar menu"
                icon={<X size={20} />}
                onClick={mobileMenu.onClose}
                variant="ghost"
              />
            </Flex>
            <Stack spacing="2">
              {navLinks.map((link) => (
                <Button
                  as="a"
                  href={link.href}
                  justifyContent="flex-start"
                  key={link.href}
                  onClick={mobileMenu.onClose}
                  size="lg"
                  variant="ghost"
                >
                  {link.label}
                </Button>
              ))}
            </Stack>
            <Button
              as="a"
              colorScheme="blue"
              href={company.whatsappUrl}
              leftIcon={<MessageCircleMore size={18} />}
              mt="10"
              rel="noreferrer"
              size="lg"
              target="_blank"
              w="full"
            >
              Solicitar orçamento
            </Button>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
}
