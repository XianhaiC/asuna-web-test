"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import validator from "validator";
import {
  ClientOnly,
  Field,
  Flex,
  Input,
  Separator,
  Spinner,
  Text,
} from "@chakra-ui/react";
import { useColorMode } from "@/components/chakra/color-mode";

import { AsunaAuthLogo, AsunaButton, AsunaLogo } from "@/components/asuna";
import { AuthProvider } from "@/common/constants";
import { useColorModeSwitch } from "@/common/utils";
import API from "@/api";

export default function AuthPage() {
  const { colorMode } = useColorMode();
  const colorModeSwitch = useColorModeSwitch();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  async function onEmailSubmit() {
    if (loading) {
      return;
    }

    setErrorMessage(false);
    if (!email || !validator.isEmail(email)) {
      setErrorMessage("Invalid email.");
      setLoading(false);
      return;
    }

    setLoading(true);
    const { data, error } = await API.authLogin(email);

    if (error) {
      setErrorMessage(error);
      setLoading(false);
      return;
    }

    router.push("/");
  }

  return (
    <ClientOnly>
      <Flex
        flexDirection="column"
        gap="1rem"
        height="100vh"
        alignItems="center"
        justifyContent="center"
        backgroundColor={colorModeSwitch("gray.950", "gray.50")}
        paddingLeft="1rem"
        paddingRight="1rem">
        <AsunaLogo size="2rem" />
        <Flex
          flexDirection="column"
          gap="1rem"
          border="1px solid"
          borderRadius="sm"
          borderColor={colorModeSwitch("gray.800", "gray.200")}
          boxShadow={`0px 3px 15px ${colorModeSwitch(
            "rgba(255, 255, 255, 0.05)",
            "rgba(0, 0, 0, 0.05)"
          )}`}
          padding="2rem"
          width="100%"
          maxWidth="400px">
          <AsunaButton
            variant="subtle"
            size="xl"
            text="Continue with Google"
            icon={<AsunaAuthLogo variant={AuthProvider.GOOGLE} />}
            justifyContent="flex-start"
            paddingLeft="2rem"
          />
          <AsunaButton
            variant="subtle"
            size="xl"
            text="Continue with Apple"
            icon={<AsunaAuthLogo variant={AuthProvider.APPLE} />}
            justifyContent="flex-start"
            paddingLeft="2rem"
          />

          <Flex flexDirection="row" gap="1rem" alignItems="center">
            <Separator width="100%" />
            <Text
              textStyle="sm"
              fontWeight="light"
              color={colorMode === "dark" ? "gray.400" : "gray.500"}>
              OR
            </Text>
            <Separator width="100%" />
          </Flex>

          <Field.Root invalid={Boolean(errorMessage)}>
            <Field.ErrorText>{errorMessage}</Field.ErrorText>
            <Input
              variant="outline"
              size="xl"
              padding="1rem"
              placeholder="hello@example.com"
              height="50px"
              marginBottom="0.5rem"
              onChange={(e) => setEmail(e.target.value.trim())}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  onEmailSubmit();
                }
              }}
            />
            <AsunaButton
              variant="subtle"
              size="xl"
              text="Continue"
              paddingLeft="2rem"
              width="100%"
              disabled={!email || loading}
              onClick={onEmailSubmit}
              icon={loading ? <Spinner /> : null}
            />

            <Text
              textStyle="xs"
              marginTop="1rem"
              width="100%"
              textAlign="center">
              By signing up or logging in, you agree to our <br />
              <Link
                href="https://asuna.ai/terms"
                style={{ textDecoration: "underline" }}>
                Terms and Conditions
              </Link>{" "}
              and{" "}
              <Link
                href="https://asuna.ai/privacy"
                style={{ textDecoration: "underline" }}>
                Privacy Policy
              </Link>
              .
            </Text>
          </Field.Root>
        </Flex>
      </Flex>
    </ClientOnly>
  );
}
