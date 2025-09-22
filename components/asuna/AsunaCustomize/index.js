"use client";

import { useState, useRef } from "react";

import {
  Box,
  CloseButton,
  ColorSwatch,
  ColorSwatchMix,
  Dialog,
  Flex,
  Image,
  Text,
} from "@chakra-ui/react";
import { toaster, Toaster } from "@/components/chakra/toaster";

import {
  AsunaButton,
  AsunaFileUpload,
  AsunaFileUploadPreview,
  AsunaIcon,
} from "@/components/asuna";

import { useColorModeSwitch } from "@/common/utils";
import {
  Avatars,
  BackgroundColors,
  ColorMode,
  Gender,
} from "@/common/constants";

const CustomizePage = {
  AVATAR: "AVATAR",
  BACKGROUND: "BACKGROUND",
  LANGUAGE: "LANGUAGE",
  MODEL: "MODEL",
};

export default function AsunaCustomize({
  children,
  appSettings,
  onUpdateAppSettings = () => {},
}) {
  const colorModeSwitch = useColorModeSwitch();

  const [page, setPage] = useState(CustomizePage.AVATAR);

  function handleUpdate(key, value, message) {
    onUpdateAppSettings({
      [key]: value,
    });

    if (message) {
      toaster.create({
        description: message,
        type: "info",
      });
    }
  }

  return (
    <>
      <Dialog.Root
        placement="center"
        motionPreset="slide-in-bottom"
        size="xl"
        trapFocus={false}>
        <Dialog.Trigger asChild>{children}</Dialog.Trigger>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Flex padding="1rem 1rem 0rem 1rem">
                <Dialog.Title>Customize</Dialog.Title>
              </Flex>
            </Dialog.Header>
            <Dialog.Body>
              <Flex flexDirection="row" padding="1rem" gap="0.5rem">
                <Flex flexDirection="column" gap="0.5rem" width="200px">
                  <AsunaButton
                    variant={page === CustomizePage.AVATAR ? "solid" : "subtle"}
                    text="Avatar"
                    justifyContent="flex-start"
                    icon={<AsunaIcon.Avatar />}
                    onClick={() => setPage(CustomizePage.AVATAR)}
                  />
                  <AsunaButton
                    variant={
                      page === CustomizePage.BACKGROUND ? "solid" : "subtle"
                    }
                    text="Background"
                    justifyContent="flex-start"
                    icon={<AsunaIcon.Background />}
                    onClick={() => setPage(CustomizePage.BACKGROUND)}
                  />
                  <AsunaButton
                    variant={
                      page === CustomizePage.LANGUAGE ? "solid" : "subtle"
                    }
                    text="Language & Voice"
                    justifyContent="flex-start"
                    icon={<AsunaIcon.Language />}
                    onClick={() => setPage(CustomizePage.LANGUAGE)}
                  />
                  <AsunaButton
                    variant={page === CustomizePage.MODEL ? "solid" : "subtle"}
                    text="Model"
                    justifyContent="flex-start"
                    icon={<AsunaIcon.Model />}
                    onClick={() => setPage(CustomizePage.MODEL)}
                  />
                </Flex>
                <Flex
                  flexDirection="column"
                  padding="1rem"
                  gap="1rem"
                  backgroundColor={colorModeSwitch("gray.900", "gray.100")}
                  width="100%"
                  borderRadius="sm">
                  <AsunaCustomizePage
                    page={page}
                    settings={appSettings}
                    onUpdateAppSettings={onUpdateAppSettings}
                  />
                </Flex>
              </Flex>
            </Dialog.Body>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>
      <Toaster />
    </>
  );
}

function AsunaCustomizePage({
  page,
  settings,
  onUpdateAppSettings = () => {},
}) {
  switch (page) {
    case CustomizePage.AVATAR:
      return (
        <AsunaCustomizePageAvatar
          settings={settings}
          onUpdate={(value, message) => {
            onUpdateAppSettings(value);
            toaster.create({
              description: message,
              type: "info",
            });
          }}
        />
      );
    case CustomizePage.BACKGROUND:
      return (
        <AsunaCustomizePageBackground
          settings={settings}
          onUpdate={(value, message) => {
            onUpdateAppSettings(value);
            toaster.create({
              description: message,
              type: "info",
            });
          }}
        />
      );
    case CustomizePage.LANGUAGE:
      return null;
    case CustomizePage.MODEL:
      return null;
  }
}

function AsunaCustomizePageAvatar({ settings, onUpdate = () => {} }) {
  const colorModeSwitch = useColorModeSwitch();

  const [avatarID, setAvatarID] = useState(settings.avatar_id);

  return (
    <>
      <Flex flexDirection="row" gap="1rem">
        {Avatars.map((avatar) => (
          <Flex
            key={avatar.avatar_id}
            position="relative"
            flexDirection="column"
            flex="1"
            gap="0.5rem">
            <Image
              src={avatar.preview_url}
              width="100%"
              backgroundColor={colorModeSwitch("gray.950", "gray.50")}
              borderRadius="sm"
              opacity={avatarID === avatar.avatar_id ? "1" : "0.5"}
              cursor="pointer"
              userSelect="none"
              _hover={{
                opacity: "1",
              }}
              onClick={() => {
                if (avatarID === avatar.avatar_id) return;
                setAvatarID(avatar.avatar_id);
              }}
            />
            <Box position="absolute" top="1rem" right="1rem">
              {avatarID === avatar.avatar_id ? <AsunaIcon.Selected /> : null}
            </Box>
            <Text
              display="flex"
              flexDirection="row"
              alignItems="center"
              gap="0.25rem"
              textStyle="sm"
              justifyContent="center">
              {avatar.gender === Gender.FEMALE ? (
                <AsunaIcon.Female
                  size={16}
                  color={colorModeSwitch("lightpink", "deeppink")}
                />
              ) : (
                <AsunaIcon.Male
                  size={16}
                  color={colorModeSwitch("lightblue", "darkblue")}
                />
              )}
              {avatar.avatar_name}
            </Text>
          </Flex>
        ))}
      </Flex>

      <Flex flexDirection="row" marginTop="1rem">
        <AsunaButton
          variant="solid"
          text="Save changes"
          size="sm"
          icon={<AsunaIcon.Save />}
          disabled={avatarID === settings.avatar_id}
          onClick={() =>
            onUpdate({ avatar_id: avatarID }, "Your avatar has been updated.")
          }
        />
      </Flex>
    </>
  );
}

function AsunaCustomizePageBackground({ settings, onUpdate = () => {} }) {
  const colorModeSwitch = useColorModeSwitch();

  const [backgroundColorID, setBackgroundColorID] = useState(
    settings.background_color_id
  );
  const [backgroundFile, setBackgroundFile] = useState(
    settings.background_file
  );

  return (
    <>
      <Flex flexDirection="column" gap="1rem">
        {/* default */}
        <Flex flexDirection="column" gap="0.25rem">
          <Text textStyle="sm" fontWeight="bold">
            Default
          </Text>
          <Flex flexDirection="row" gap="0.25rem">
            <Flex flexDirection="row">
              <Flex
                flexDirection="column"
                gap="0.5rem"
                alignItems="center"
                padding="0.5rem"
                borderRadius="sm"
                cursor="pointer"
                backgroundColor={
                  backgroundColorID === "default"
                    ? colorModeSwitch("gray.950", "gray.50")
                    : "transparent"
                }
                _hover={{
                  backgroundColor: colorModeSwitch("gray.950", "gray.50"),
                }}
                onClick={() => {
                  if (backgroundColorID === "default") return;
                  setBackgroundColorID("default");
                  setBackgroundFile(null);
                }}>
                <Flex flexDirection="row" gap="0.125rem">
                  <ColorSwatchMix size="lg" items={[]} />
                </Flex>
              </Flex>
            </Flex>
          </Flex>
        </Flex>

        {/* light themes */}
        <Flex flexDirection="column" gap="0.25rem">
          <Text textStyle="sm" fontWeight="bold">
            Light themes
          </Text>
          <Flex flexDirection="row" gap="0.25rem">
            {BackgroundColors.filter(
              (item) => item.colorMode === ColorMode.LIGHT
            ).map((item) => (
              <Flex
                key={item.id}
                flexDirection="column"
                gap="0.5rem"
                alignItems="center"
                padding="0.5rem"
                borderRadius="sm"
                cursor="pointer"
                backgroundColor={
                  backgroundColorID === item.id
                    ? colorModeSwitch("gray.950", "gray.50")
                    : "transparent"
                }
                _hover={{
                  backgroundColor: colorModeSwitch("gray.950", "gray.50"),
                }}
                onClick={() => {
                  if (backgroundColorID === item.id) return;
                  setBackgroundColorID(item.id);
                  setBackgroundFile(null);
                }}>
                <Flex flexDirection="row" gap="0.125rem">
                  <ColorSwatch size="lg" value={item.value} />
                </Flex>
              </Flex>
            ))}
          </Flex>
        </Flex>

        {/* dark themes */}
        <Flex flexDirection="column" gap="0.25rem">
          <Text textStyle="sm" fontWeight="bold">
            Dark themes
          </Text>
          <Flex flexDirection="row" gap="0.25rem">
            {BackgroundColors.filter(
              (item) => item.colorMode === ColorMode.DARK
            ).map((item) => (
              <Flex
                key={item.id}
                flexDirection="column"
                gap="0.5rem"
                alignItems="center"
                padding="0.5rem"
                borderRadius="sm"
                cursor="pointer"
                backgroundColor={
                  backgroundColorID === item.id
                    ? colorModeSwitch("gray.950", "gray.50")
                    : "transparent"
                }
                _hover={{
                  backgroundColor: colorModeSwitch("gray.950", "gray.50"),
                }}
                onClick={() => {
                  if (backgroundColorID === item.id) return;
                  setBackgroundColorID(item.id);
                  setBackgroundFile(null);
                }}>
                <Flex flexDirection="row" gap="0.125rem">
                  <ColorSwatch size="lg" value={item.value} />
                </Flex>
              </Flex>
            ))}
          </Flex>
        </Flex>

        {/* custom background */}
        <Flex flexDirection="column" gap="0.25rem">
          <Text textStyle="sm" fontWeight="bold">
            Custom background
          </Text>
          <Flex flexDirection="row" gap="0.5rem" alignItems="center">
            <AsunaFileUploadPreview file={backgroundFile} />
            <AsunaFileUpload
              onFileAccept={(file) => {
                setBackgroundFile(file);
                setBackgroundColorID(null);
              }}
            />
          </Flex>
        </Flex>
      </Flex>

      <Flex flexDirection="row" marginTop="1rem">
        <AsunaButton
          variant="solid"
          text="Save changes"
          size="sm"
          icon={<AsunaIcon.Save />}
          disabled={
            backgroundColorID === settings.background_color_id &&
            !backgroundFile
          }
          onClick={() => {
            onUpdate(
              {
                background_color_id: backgroundColorID,
                background_file: backgroundFile,
              },
              "Your background has been updated."
            );
          }}
        />
      </Flex>
    </>
  );
}
