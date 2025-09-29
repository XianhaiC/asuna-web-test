"use client";

import { useState } from "react";

import { Box, Flex, Spinner, Text } from "@chakra-ui/react";

import {
  AsunaDynamicText,
  AsunaIcon,
  AsunaIconButton,
} from "@/components/asuna";

import styles from "./styles.module.css";
import { useAsunaLanguage } from "@/contexts/AsunaLanguage";

export default function AsunaChatBox({
  text,
  audioStop = false,
  onChat = async () => {},
  onAudioPlay = () => {},
  onAudioStop = () => {},
}) {
  const { t } = useAsunaLanguage();
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (loading) {
      return;
    }

    setLoading(true);
    await onChat(value);
    setLoading(false);
    setValue("");
  }

  return (
    <Box
      position="fixed"
      width={{ base: "100dvw", sm: "100dvw", md: "calc(100dvw - 260px)" }}
      height="100dvh"
      left={{ base: "unset", sm: "unset", md: "260px" }}
      zIndex="2">
      <Flex
        position="absolute"
        flexDirection="column"
        gap="1rem"
        width="auto"
        maxWidth="450px"
        bottom="4rem"
        left="1rem"
        right="1rem"
        margin="0 auto">
        {text && (
          <Flex flexDirection="row" gap="0.5rem">
            <AsunaIconButton
              icon={
                audioStop ? (
                  <AsunaIcon.Play color="white" onClick={onAudioPlay} />
                ) : (
                  <AsunaIcon.Stop color="white" onClick={onAudioStop} />
                )
              }
              backgroundColor="rgba(0, 0, 0, 0.5)"
              backdropFilter="blur(2px)"
            />
            <Flex
              flexDirection="row"
              padding="1rem"
              backgroundColor="rgba(0, 0, 0, 0.5)"
              backdropFilter="blur(2px)"
              borderRadius="sm">
              <Flex flexDirection="row" overflowY="scroll">
                <Text textStyle="sm" color="white">
                  <AsunaDynamicText text={text} />
                </Text>
              </Flex>
            </Flex>
          </Flex>
        )}
        <Flex
          flexDirection="row"
          alignItems="center"
          width="100%"
          borderRadius="sm"
          backgroundColor="rgba(0, 0, 0, 0.25)"
          backdropFilter="blur(2px)">
          <input
            type="text"
            className={styles.container}
            autoFocus
            disabled={loading}
            placeholder={t("message")}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSubmit();
              }
            }}
          />
          <AsunaIconButton
            variant="solid"
            margin="0.75rem 0.75rem 0.75rem 0rem"
            icon={loading ? <Spinner size="sm" /> : <AsunaIcon.SendMessage />}
            disabled={!value.trim() || loading}
            onClick={handleSubmit}
          />
        </Flex>
      </Flex>
    </Box>
  );
}
