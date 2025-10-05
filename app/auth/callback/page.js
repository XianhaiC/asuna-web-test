"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { Flex, Spinner, Text } from "@chakra-ui/react";
import { useColorModeSwitch } from "@/common/utils";
import API from "@/api";

export default function AuthCallbackPage() {
  console.log("LOG AUTH CALLBACK TOP");
  const router = useRouter();
  const colorModeSwitch = useColorModeSwitch();
  const [error, setError] = useState(null);

  useEffect(() => {
    const handleOAuthCallback = async () => {
      try {
        // Create Supabase client with implicit flow (default)
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
        );

        // Get session from URL hash fragment
        // Supabase automatically detects and parses the session from the URL
        const { data, error: getSessionError } = await supabase.auth.getSession();

        console.log("Session from URL:", data);

        if (getSessionError || !data.session) {
          console.error("Failed to get session from URL:", getSessionError);
          setError("Failed to complete authentication.");
          setTimeout(() => router.push("/auth"), 3000);
          return;
        }

        // Send session to backend to set httpOnly cookies
        const { error: cookieError } = await API.authGoogleSetSession(
          data.session.access_token,
          data.session.refresh_token
        );

        if (cookieError) {
          console.error("Session cookie error:", cookieError);
          setError("Failed to set session cookies.");
          setTimeout(() => router.push("/auth"), 3000);
          return;
        }

        // Success! Redirect to main app
        router.push("/");
      } catch (err) {
        console.error("OAuth callback error:", err);
        setError("An unexpected error occurred.");
        setTimeout(() => router.push("/auth"), 3000);
      }
    };

    handleOAuthCallback();
  }, [router]);

  return (
    <Flex
      flexDirection="column"
      gap="1rem"
      height="100vh"
      alignItems="center"
      justifyContent="center"
      backgroundColor={colorModeSwitch("gray.950", "gray.50")}>
      {error ? (
        <Text color="red.500">{error}</Text>
      ) : (
        <>
          <Spinner size="xl" />
          <Text>Completing sign in...</Text>
        </>
      )}
    </Flex>
  );
}
