"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import validator from "validator";
import { createClient } from "@supabase/supabase-js";
import {
  ClientOnly,
  Field,
  Flex,
  Input,
  Separator,
  Span,
  Spinner,
  Text,
} from "@chakra-ui/react";
import { useColorMode } from "@/components/chakra/color-mode";

import { AsunaAuthLogo, AsunaButton, AsunaLogo } from "@/components/asuna";
import { AuthProvider } from "@/common/constants";
import { useColorModeSwitch } from "@/common/utils";
import API from "@/api";

const Page = {
  LOGIN: "LOGIN",
  SIGNUP: "SIGNUP",
};

export default function AuthPage() {
  const [page, setPage] = useState(Page.LOGIN);

  switch (page) {
    case Page.LOGIN:
      return <AuthPageLogin onSignUp={() => setPage(Page.SIGNUP)} />;
    case Page.SIGNUP:
      return <AuthPageSignUp onBack={() => setPage(Page.LOGIN)} />;
  }
}

function AuthPageLogin({ onSignUp = () => {} }) {
  const { colorMode } = useColorMode();
  const colorModeSwitch = useColorModeSwitch();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
    const { data, error } = await API.authLogIn(email, password);

    if (error) {
      setErrorMessage(error);
      setLoading(false);
      return;
    }

    if (data) {
      router.push("/");
      return;
    }
  }

  async function onGoogleSignIn() {
    if (loading) {
      return;
    }

    setLoading(true);

    try {
      // Create Supabase client with implicit flow (default)
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      );

      // Initiate OAuth flow with Google
      // Will redirect back with tokens in hash fragment (#access_token=...)
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });

      if (error) {
        setErrorMessage(error.message || 'Failed to initiate Google sign-in');
        setLoading(false);
        return;
      }

      // Browser will automatically redirect to data.url (Google OAuth)
    } catch (err) {
      setErrorMessage('Failed to initiate Google sign-in');
      setLoading(false);
    }
  }

  async function onAppleSignIn() {
    // TODO: Enable once Apple Developer credentials are configured
    // See docs/apple-signin-setup.md for setup instructions
    setErrorMessage('Apple Sign in coming soon!');
    return;

    // Implementation ready - uncomment below when credentials are added to Supabase
    /*
    if (loading) {
      return;
    }

    setLoading(true);

    try {
      // Create Supabase client with implicit flow (default)
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      );

      // Initiate OAuth flow with Apple
      // Will redirect back with tokens in hash fragment (#access_token=...)
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'apple',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        setErrorMessage(error.message || 'Failed to initiate Apple sign-in');
        setLoading(false);
        return;
      }

      // Browser will automatically redirect to data.url (Apple OAuth)
    } catch (err) {
      setErrorMessage('Failed to initiate Apple sign-in');
      setLoading(false);
    }
    */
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
            onClick={onGoogleSignIn}
            disabled={loading}
          />
          <AsunaButton
            variant="subtle"
            size="xl"
            text="Continue with Apple"
            icon={<AsunaAuthLogo variant={AuthProvider.APPLE} />}
            justifyContent="flex-start"
            paddingLeft="2rem"
            onClick={onAppleSignIn}
            disabled={loading}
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

          <Flex flexDirection="column" gap="0.25rem">
            <Field.Root invalid={Boolean(errorMessage)}>
              <Field.ErrorText>{errorMessage}</Field.ErrorText>
              <Input
                variant="outline"
                size="xl"
                padding="1rem"
                placeholder="Email"
                height="50px"
                marginBottom="0.5rem"
                onChange={(e) => setEmail(e.target.value.trim())}
              />
            </Field.Root>
            <Field.Root invalid={Boolean(errorMessage)}>
              <Input
                variant="outline"
                size="xl"
                padding="1rem"
                placeholder="Password"
                type="password"
                height="50px"
                marginBottom="0.5rem"
                onChange={(e) => setPassword(e.target.value.trim())}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    onEmailSubmit();
                  }
                }}
              />
            </Field.Root>
            <AsunaButton
              variant="subtle"
              size="xl"
              text="Continue"
              paddingLeft="2rem"
              width="100%"
              disabled={!email || !password || loading}
              onClick={onEmailSubmit}
              icon={loading ? <Spinner /> : null}
            />
          </Flex>

          <Text textStyle="xs" width="100%" textAlign="center">
            Don't have an account?{" "}
            <Span
              cursor="pointer"
              _hover={{ textDecoration: "underline" }}
              onClick={onSignUp}>
              Sign up
            </Span>
          </Text>

          <Text textStyle="xs" width="100%" textAlign="center">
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
        </Flex>
      </Flex>
    </ClientOnly>
  );
}

function AuthPageSignUp({ onBack = () => {} }) {
  const colorModeSwitch = useColorModeSwitch();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [magicLinkSent, setMagicLinkSent] = useState(false);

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

    if (!password || password.length < 6) {
      setErrorMessage("Password must be at least 6 chracters.");
      setLoading(false);
      return;
    }

    setLoading(true);

    const { data, error } = await API.authSignUp(email, password);

    if (error) {
      setErrorMessage(error);
      setLoading(false);
      return;
    }

    if (data) {
      setMagicLinkSent(true);
      setLoading(false);
      return;
    }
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
          {magicLinkSent ? (
            <Flex
              flexDirection="column"
              height="175px"
              alignItems="center"
              justifyContent="center"
              gap="1rem">
              <Text textStyle="xs">We sent you an email confirmation to:</Text>
              <Text textStyle="sm" fontWeight="bold">
                {email}
              </Text>
              <Text textStyle="xs">You must confirm before logging in.</Text>
            </Flex>
          ) : (
            <Flex flexDirection="column" gap="0.25rem" minHeight="175px">
              <Field.Root invalid={Boolean(errorMessage)}>
                <Field.ErrorText>{errorMessage}</Field.ErrorText>
                <Input
                  variant="outline"
                  size="xl"
                  padding="1rem"
                  placeholder="Email"
                  height="50px"
                  marginBottom="0.5rem"
                  onChange={(e) => setEmail(e.target.value.trim())}
                />
              </Field.Root>
              <Field.Root invalid={Boolean(errorMessage)}>
                <Input
                  variant="outline"
                  size="xl"
                  padding="1rem"
                  placeholder="Password"
                  type="password"
                  height="50px"
                  marginBottom="0.5rem"
                  onChange={(e) => setPassword(e.target.value.trim())}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      onEmailSubmit();
                    }
                  }}
                />
              </Field.Root>
              <AsunaButton
                variant="subtle"
                size="xl"
                text="Continue"
                paddingLeft="2rem"
                width="100%"
                disabled={!email || !password || loading}
                onClick={onEmailSubmit}
                icon={loading ? <Spinner /> : null}
              />
            </Flex>
          )}

          <Text textStyle="xs" width="100%" textAlign="center">
            <Span
              cursor="pointer"
              _hover={{ textDecoration: "underline" }}
              onClick={onBack}>
              Go back to login
            </Span>
          </Text>
        </Flex>
      </Flex>
    </ClientOnly>
  );
}
