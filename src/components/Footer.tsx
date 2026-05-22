import {
  Box,
  Container,
  Flex,
  Link,
  Stack,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { company } from "../data/site";

export function Footer() {
  return (
    <Box
      as="footer"
      borderColor={useColorModeValue("blackAlpha.100", "whiteAlpha.200")}
      borderTopWidth="1px"
      py="10"
    >
      <Container maxW="7xl">
        <Flex direction={{ base: "column", md: "row" }} gap="6" justify="space-between">
          <Stack spacing="2">
            <Text fontSize="xl" fontWeight="900">
              {company.name}
            </Text>
            <Text color={useColorModeValue("gray.600", "gray.300")}>CNPJ {company.cnpj}</Text>
            <Text color={useColorModeValue("gray.500", "gray.400")} fontSize="sm">
              Desenvolvido por DS Devforge
            </Text>
          </Stack>
          <Stack align={{ base: "flex-start", md: "flex-end" }} spacing="2">
            <Link href={`mailto:${company.email}`}>{company.email}</Link>
            <Link href={company.whatsappUrl} rel="noreferrer" target="_blank">
              {company.whatsapp}
            </Link>
          </Stack>
        </Flex>
      </Container>
    </Box>
  );
}

