"use client";

import { useState } from "react";

import {
  Badge,
  Box,
  CloseButton,
  ColorSwatch,
  ColorSwatchMix,
  Dialog,
  Flex,
  Image,
  Input,
  InputGroup,
  Text,
} from "@chakra-ui/react";
import { toaster, Toaster } from "@/components/chakra/toaster";

import {
  AsunaButton,
  AsunaFileUpload,
  AsunaFileUploadPreview,
  AsunaIcon,
} from "@/components/asuna";

import { getModel, useColorModeSwitch } from "@/common/utils";
import {
  Avatars,
  BackgroundColors,
  ColorMode,
  Gender,
  ModelFamily,
  ModelFamilyName,
  Models,
  SubscriptionTier,
} from "@/common/constants";

const CustomizePage = {
  AVATAR: "AVATAR",
  BACKGROUND: "BACKGROUND",
  MODEL: "MODEL",
  VOICE: "VOICE",
};

// need this for smooth transitions
const CustomizePageHeight = {
  [CustomizePage.AVATAR]: { base: "471px", sm: "471px", md: "453px" },
  [CustomizePage.BACKGROUND]: { base: "452px", sm: "452px", md: "408px" },
  [CustomizePage.MODEL]: "576px",
};

export default function AsunaCustomize({
  children,
  appSettings,
  onUpdateAppSettings = () => {},
}) {
  const colorModeSwitch = useColorModeSwitch();

  const [page, setPage] = useState(CustomizePage.AVATAR);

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
              <Flex
                flexDirection={{ base: "column", sm: "column", md: "row" }}
                padding="1rem"
                gap="0.5rem">
                <Flex
                  flexDirection={{ base: "row", sm: "row", md: "column" }}
                  gap="0.5rem"
                  width={{ base: "100%", sm: "100%", md: "200px" }}
                  overflowX="scroll">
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
                    variant={page === CustomizePage.MODEL ? "solid" : "subtle"}
                    text="Model"
                    justifyContent="flex-start"
                    icon={<AsunaIcon.Model />}
                    onClick={() => setPage(CustomizePage.MODEL)}
                  />
                  {/* TODO: voice */}
                  {/* <AsunaButton
                    variant={page === CustomizePage.VOICE ? "solid" : "subtle"}
                    text="Voice"
                    justifyContent="flex-start"
                    icon={<AsunaIcon.Voice />}
                    onClick={() => setPage(CustomizePage.VOICE)}
                  /> */}
                </Flex>
                <Flex
                  flexDirection="column"
                  padding="1rem"
                  gap="1rem"
                  backgroundColor={colorModeSwitch("gray.900", "gray.100")}
                  width="100%"
                  height={CustomizePageHeight[page]}
                  transition="height 0.25s ease"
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
  function handleUpdate(value, message) {
    onUpdateAppSettings(value);
    if (message) {
      toaster.create({
        description: message,
        type: "info",
      });
    }
  }

  switch (page) {
    case CustomizePage.AVATAR:
      return (
        <AsunaCustomizePageAvatar settings={settings} onUpdate={handleUpdate} />
      );
    case CustomizePage.BACKGROUND:
      return (
        <AsunaCustomizePageBackground
          settings={settings}
          onUpdate={handleUpdate}
        />
      );
    case CustomizePage.MODEL:
      return (
        <AsunaCustomizePageModel settings={settings} onUpdate={handleUpdate} />
      );
    case CustomizePage.VOICE:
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

      <Flex flexDirection="row" marginTop="auto">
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

        {/* solid colors */}
        <Flex flexDirection="column" gap="0.25rem">
          <Text textStyle="sm" fontWeight="bold">
            Solid colors
          </Text>
          <Flex
            flexDirection={{
              base: "row",
              sm: "row",
              md: "column",
            }}>
            <Box
              display={{
                base: "grid",
                sm: "grid",
                md: "flex",
              }}
              gridTemplateColumns={{
                base: "repeat(3, 40px)",
                sm: "repeat(3, 40px)",
                md: null,
              }}
              flexDirection="row"
              gap="0.25rem"
              flexWrap="wrap">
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
                  width="40px"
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
            </Box>
            <Box
              display={{
                base: "grid",
                sm: "grid",
                md: "flex",
              }}
              gridTemplateColumns={{
                base: "repeat(3, 40px)",
                sm: "repeat(3, 40px)",
                md: null,
              }}
              flexDirection="row"
              gap="0.25rem"
              flexWrap="wrap">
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
            </Box>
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

      <Flex flexDirection="row" marginTop="auto">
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

function AsunaCustomizePageModel({ settings, onUpdate = () => {} }) {
  const colorModeSwitch = useColorModeSwitch();

  const [modelID, setModelID] = useState(settings.model_id);
  const [query, setQuery] = useState("");

  const model = getModel(modelID);

  return (
    <>
      <Flex flexDirection="column" gap="1rem">
        <Flex flexDirection="column" gap="0.5rem">
          <Text textStyle="sm" fontWeight="bold">
            Selected model
          </Text>
          <Flex
            flexDirection="row"
            gap="1rem"
            padding="1rem"
            backgroundColor={colorModeSwitch("gray.950", "gray.50")}
            borderRadius="sm"
            maxWidth="400px">
            <Image
              src={getModelIconURL(model.model_family)}
              width="36px"
              height="36px"
            />
            <Flex flexDirection="column" gap="0.25rem">
              <Text textStyle="sm" fontWeight="bold">
                {model.model_name}
              </Text>
              <Text textStyle="xs">{ModelFamilyName[model.model_family]}</Text>
            </Flex>
            <Flex marginLeft="auto" alignSelf="center">
              {getModelSubscriptionTierBadge(model.subscription_tier)}
            </Flex>
          </Flex>
        </Flex>

        <Flex flexDirection="column" gap="0.5rem">
          <InputGroup
            flex="1"
            startElement={<AsunaIcon.Search />}
            startElementProps={{
              paddingLeft: "0.75rem",
            }}>
            <Input
              size="sm"
              padding="0.75rem"
              placeholder="Search for models..."
              value={query}
              onChange={(e) => setQuery(e.target.value.toLowerCase())}
            />
          </InputGroup>
          <Flex
            flexDirection="row"
            gap="0.5rem"
            flexWrap="wrap"
            height="300px"
            overflowY="scroll"
            marginTop="1rem">
            {Models.filter(
              (model) =>
                model.model_id.includes(query) ||
                model.model_name.toLowerCase().includes(query) ||
                model.tags.includes(query)
            )
              .filter(
                // TODO: include ultra later on
                (model) => model.subscription_tier !== SubscriptionTier.ULTRA
              )
              .map((model) => (
                <Flex
                  key={model.model_id}
                  position="relative"
                  flexDirection="column"
                  gap="0.25rem"
                  padding="1rem"
                  width={{ base: "100%", sm: "100%", md: "210px" }}
                  height="145px"
                  alignItems="center"
                  backgroundColor={colorModeSwitch("gray.950", "gray.50")}
                  borderRadius="sm"
                  cursor="pointer"
                  opacity={modelID === model.model_id ? "1" : "0.8"}
                  _hover={{
                    opacity: "1",
                  }}
                  onClick={() => {
                    setModelID(model.model_id);
                  }}>
                  <Box position="absolute" top="1rem" right="1rem">
                    {modelID === model.model_id ? <AsunaIcon.Selected /> : null}
                  </Box>
                  <Image
                    src={getModelIconURL(model.model_family)}
                    width="36px"
                    height="36px"
                  />
                  <Text textStyle="sm" fontWeight="bold" textAlign="center">
                    {model.model_name}
                  </Text>
                  <Text textStyle="xs">
                    {ModelFamilyName[model.model_family]}
                  </Text>
                  <Flex marginTop="0.25rem">
                    {getModelSubscriptionTierBadge(model.subscription_tier)}
                  </Flex>
                </Flex>
              ))}
          </Flex>
        </Flex>
      </Flex>

      <Flex flexDirection="row" marginTop="auto">
        <AsunaButton
          variant="solid"
          text="Save changes"
          size="sm"
          icon={<AsunaIcon.Save />}
          disabled={modelID === settings.model_id}
          onClick={() => {
            onUpdate(
              {
                model_id: modelID,
              },
              "Your model has been updated."
            );
          }}
        />
      </Flex>
    </>
  );
}

export function getModelIconURL(modelFamily) {
  const colorModeSwitch = useColorModeSwitch();

  switch (modelFamily) {
    case ModelFamily.ANTHROPIC:
      return colorModeSwitch(
        "/img/anthropic_dark.png",
        "/img/anthropic_light.png"
      );
    case ModelFamily.DEEPSEEK:
      return "/img/deepseek.png";
    case ModelFamily.GEMINI:
      return "/img/gemini.png";
    case ModelFamily.META:
      return "/img/meta.png";
    case ModelFamily.OPENAI:
      return colorModeSwitch("/img/openai_dark.png", "/img/openai_light.png");
    case ModelFamily.QWEN:
      return "/img/qwen.png";
  }
}

export function getModelSubscriptionTierBadge(subscriptionTier) {
  switch (subscriptionTier) {
    case SubscriptionTier.FREE:
      return (
        <Badge
          colorPalette="green"
          padding="0.25rem 0.5rem"
          borderRadius="xl"
          justifyContent="center">
          Free Tier
        </Badge>
      );
    case SubscriptionTier.PRO:
      return (
        <Badge
          colorPalette="purple"
          padding="0.25rem 0.5rem"
          borderRadius="xl"
          justifyContent="center">
          Pro Tier
        </Badge>
      );
    case SubscriptionTier.ULTRA:
      return (
        <Badge
          colorPalette="yellow"
          padding="0.25rem 0.5rem"
          borderRadius="xl"
          justifyContent="center">
          Ultra Tier
        </Badge>
      );
  }
}
