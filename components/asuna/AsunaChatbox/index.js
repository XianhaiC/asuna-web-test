"use client";

import { useState } from "react";

import { Flex, Spinner } from "@chakra-ui/react";

import { LayoutContent } from "@/layouts";
import { AsunaIcon, AsunaIconButton } from "@/components/asuna";

import styles from "./styles.module.css";
import delay from "delay";

export default function AsunaChatBox({ onSubmit = () => {} }) {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (loading) {
      return;
    }

    // TODO: implement this
    setLoading(true);
    await delay(1000);
    setLoading(false);
    setValue("");
  }

  return (
    <LayoutContent>
      <Flex
        position="absolute"
        flexDirection="row"
        alignItems="center"
        width="auto"
        maxWidth="450px"
        bottom="4rem"
        left="1rem"
        right="1rem"
        margin="0 auto"
        borderRadius="sm"
        backgroundColor="rgba(0, 0, 0, 0.25)"
        backdropFilter="blur(10px)">
        <input
          type="text"
          className={styles.container}
          autoFocus
          disabled={loading}
          placeholder="Message..."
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
    </LayoutContent>
  );
}
