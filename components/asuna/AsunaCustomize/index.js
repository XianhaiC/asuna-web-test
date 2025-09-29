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
  Spinner,
  Text,
  useBreakpointValue,
} from "@chakra-ui/react";
import { Toaster } from "@/components/chakra/toaster";

import {
  AsunaButton,
  AsunaFileUpload,
  AsunaFileUploadPreview,
  AsunaIcon,
} from "@/components/asuna";

import { getModel, getVoiceID, useColorModeSwitch } from "@/common/utils";
import {
  Avatars,
  BackgroundColors,
  ColorMode,
  Gender,
  Languages,
  ModelFamily,
  ModelFamilyName,
  Models,
  SubscriptionTier,
} from "@/common/constants";
import { useAsunaLanguage } from "@/contexts/AsunaLanguage";

const CustomizePage = {
  AVATAR: "AVATAR",
  BACKGROUND: "BACKGROUND",
  LANGUAGE: "LANGUAGE",
  MODEL: "MODEL",
};

// need this for smooth transitions
const CustomizePageHeight = {
  [CustomizePage.AVATAR]: { base: "auto", sm: "auto", md: "480px" },
  [CustomizePage.BACKGROUND]: { base: "auto", sm: "auto", md: "428px" },
  [CustomizePage.LANGUAGE]: { base: "auto", sm: "auto", md: "336px" },
  [CustomizePage.MODEL]: { base: "auto", sm: "auto", md: "576px" },
};

export default function AsunaCustomize({
  children,
  appSettings,
  onUpdateAppSettings = () => {},
}) {
  const colorModeSwitch = useColorModeSwitch();
  const { t } = useAsunaLanguage();

  const [page, setPage] = useState(CustomizePage.AVATAR);

  return (
    <>
      <Dialog.Root
        placement="center"
        motionPreset="slide-in-bottom"
        size={useBreakpointValue({
          base: "full",
          sm: "full",
          md: "xl",
        })}
        trapFocus={false}>
        <Dialog.Trigger asChild>{children}</Dialog.Trigger>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Flex padding="1rem 1rem 0rem 1rem">
                <Dialog.Title>{t("customize")}</Dialog.Title>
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
                    text={t("avatar")}
                    justifyContent="flex-start"
                    icon={<AsunaIcon.Avatar />}
                    onClick={() => setPage(CustomizePage.AVATAR)}
                  />
                  <AsunaButton
                    variant={
                      page === CustomizePage.BACKGROUND ? "solid" : "subtle"
                    }
                    text={t("background")}
                    justifyContent="flex-start"
                    icon={<AsunaIcon.Background />}
                    onClick={() => setPage(CustomizePage.BACKGROUND)}
                  />
                  <AsunaButton
                    variant={
                      page === CustomizePage.LANGUAGE ? "solid" : "subtle"
                    }
                    text={t("language")}
                    justifyContent="flex-start"
                    icon={<AsunaIcon.Language />}
                    onClick={() => setPage(CustomizePage.LANGUAGE)}
                  />
                  <AsunaButton
                    variant={page === CustomizePage.MODEL ? "solid" : "subtle"}
                    text={t("model")}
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
  function handleUpdate(value, message, onFinish = () => {}) {
    onUpdateAppSettings(value, message, onFinish);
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
    case CustomizePage.LANGUAGE:
      return (
        <AsunaCustomizePageLanguage
          settings={settings}
          onUpdate={handleUpdate}
        />
      );
    case CustomizePage.MODEL:
      return (
        <AsunaCustomizePageModel settings={settings} onUpdate={handleUpdate} />
      );
  }
}

function AsunaCustomizePageAvatar({ settings, onUpdate = () => {} }) {
  const colorModeSwitch = useColorModeSwitch();
  const { t } = useAsunaLanguage();
  const [loading, setLoading] = useState(false);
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
                if (loading || avatarID === avatar.avatar_id) return;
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
              {t(`avatar_${avatar.avatar_id}`)}
            </Text>
            <Flex flexDirection="row" justifyContent="center">
              <AsunaButton
                variant="subtle"
                icon={<AsunaIcon.Play />}
                text={t("preview")}
                onClick={() => {
                  const audio = new Audio(avatar.audio_preview_url);
                  audio.play();
                }}
              />
            </Flex>
          </Flex>
        ))}
      </Flex>

      <Flex flexDirection="row" marginTop="auto">
        <AsunaButton
          variant="solid"
          text={t("save_changes")}
          size="sm"
          icon={loading ? <Spinner /> : <AsunaIcon.Save />}
          disabled={loading || avatarID === settings.avatar_id}
          onClick={() => {
            setLoading(true);
            onUpdate(
              { avatar_id: avatarID, voice_id: getVoiceID(avatarID) },
              t("toast_avatar_update"),
              () => setLoading(false)
            );
          }}
        />
      </Flex>
    </>
  );
}

function AsunaCustomizePageBackground({ settings, onUpdate = () => {} }) {
  const colorModeSwitch = useColorModeSwitch();
  const { t } = useAsunaLanguage();

  const [loading, setLoading] = useState(false);
  const [backgroundColor, setBackgroundColor] = useState(
    settings.background_color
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
            {t("default")}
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
                  backgroundColor === "default"
                    ? colorModeSwitch("gray.950", "gray.50")
                    : "transparent"
                }
                _hover={{
                  backgroundColor: colorModeSwitch("gray.950", "gray.50"),
                }}
                onClick={() => {
                  if (backgroundColor === "default") return;
                  setBackgroundColor("default");
                  setBackgroundFile(null);
                }}>
                <Flex flexDirection="row" gap="0.125rem">
                  <ColorSwatchMix size="lg" items={[]} />
                </Flex>
              </Flex>
            </Flex>
          </Flex>
        </Flex>

        {/* colors */}
        <Flex flexDirection="row" gap="1rem">
          <Flex flexDirection="column" gap="0.25rem">
            <Text textStyle="sm" fontWeight="bold">
              {t("light_palette")}
            </Text>
            <Box display="grid" gridTemplateColumns="repeat(3, 40px)">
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
                    backgroundColor === item.id
                      ? colorModeSwitch("gray.950", "gray.50")
                      : "transparent"
                  }
                  _hover={{
                    backgroundColor: colorModeSwitch("gray.950", "gray.50"),
                  }}
                  onClick={() => {
                    if (backgroundColor === item.id) return;
                    setBackgroundColor(item.id);
                    setBackgroundFile(null);
                  }}>
                  <Flex flexDirection="row" gap="0.125rem">
                    <ColorSwatch size="lg" value={item.value} />
                  </Flex>
                </Flex>
              ))}
            </Box>
          </Flex>

          <Flex flexDirection="column" gap="0.25rem">
            <Text textStyle="sm" fontWeight="bold">
              {t("dark_palette")}
            </Text>
            <Box display="grid" gridTemplateColumns="repeat(3, 40px)">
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
                  width="40px"
                  backgroundColor={
                    backgroundColor === item.id
                      ? colorModeSwitch("gray.950", "gray.50")
                      : "transparent"
                  }
                  _hover={{
                    backgroundColor: colorModeSwitch("gray.950", "gray.50"),
                  }}
                  onClick={() => {
                    if (backgroundColor === item.id) return;
                    setBackgroundColor(item.id);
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
            {t("custom_background")}
          </Text>
          <Flex flexDirection="row" gap="0.5rem" alignItems="center">
            <AsunaFileUploadPreview
              file={backgroundFile}
              url={settings.custom_background_url}
            />
            <AsunaFileUpload
              text={t("upload_file")}
              onFileAccept={(file) => {
                setBackgroundFile(file);
                setBackgroundColor(null);
              }}
            />
          </Flex>
        </Flex>
      </Flex>

      <Flex flexDirection="row" marginTop="auto">
        <AsunaButton
          variant="solid"
          text={t("save_changes")}
          size="sm"
          icon={loading ? <Spinner /> : <AsunaIcon.Save />}
          disabled={
            loading ||
            (backgroundColor === settings.background_color && !backgroundFile)
          }
          onClick={() => {
            setLoading(true);
            onUpdate(
              {
                background_color: backgroundColor,
                background_file: backgroundFile,
              },
              t("toast_background_update"),
              () => setLoading(false)
            );
          }}
        />
      </Flex>
    </>
  );
}

function AsunaCustomizePageLanguage({ settings, onUpdate = () => {} }) {
  const colorModeSwitch = useColorModeSwitch();
  const { t, language: languageGlobal } = useAsunaLanguage();

  const [loading, setLoading] = useState(false);
  const [languageLocal, setLanguageLocal] = useState(settings.language);

  return (
    <>
      <Flex flexDirection="column" gap="1rem">
        <Text textStyle="sm" fontWeight="bold">
          {t("selected_language")}
        </Text>
        <Flex flexDirection="row" gap="1rem" flexWrap="wrap">
          {Languages.map((language) => (
            <Flex
              key={language.id}
              position="relative"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              padding="0.75rem"
              width="97px"
              height="100px"
              backgroundColor={colorModeSwitch("white", "black")}
              color={colorModeSwitch("black", "white")}
              opacity={language.id === languageLocal ? "1" : "0.5"}
              borderRadius="sm"
              _hover={{ opacity: "1" }}
              cursor="pointer"
              userSelect="none"
              onClick={() => setLanguageLocal(language.id)}>
              {language.name}
            </Flex>
          ))}
        </Flex>
      </Flex>

      <Flex flexDirection="row" marginTop="auto">
        <AsunaButton
          variant="solid"
          text={t("save_changes")}
          size="sm"
          icon={loading ? <Spinner /> : <AsunaIcon.Save />}
          disabled={loading || languageLocal === languageGlobal}
          onClick={() => {
            setLoading(true);
            onUpdate(
              {
                language: languageLocal,
              },
              t("toast_language_update", languageLocal),
              () => setLoading(false)
            );
          }}
        />
      </Flex>
    </>
  );
}

function AsunaCustomizePageModel({ settings, onUpdate = () => {} }) {
  const colorModeSwitch = useColorModeSwitch();
  const { t } = useAsunaLanguage();

  const [loading, setLoading] = useState(false);
  const [modelID, setModelID] = useState(settings.model_id);
  const [query, setQuery] = useState("");

  const model = getModel(modelID);

  return (
    <>
      <Flex flexDirection="column" gap="1rem">
        <Flex flexDirection="column" gap="0.5rem">
          <Text textStyle="sm" fontWeight="bold">
            {t("selected_model")}
          </Text>
          {Boolean(model) && (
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
                <Text textStyle="xs">
                  {ModelFamilyName[model.model_family]}
                </Text>
              </Flex>
              {/* <Flex marginLeft="auto" alignSelf="center">
                {getModelSubscriptionTierBadge(model.subscription_tier)}
              </Flex> */}
            </Flex>
          )}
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
              placeholder={t("search_for_models")}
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
                  alignItems="center"
                  backgroundColor={colorModeSwitch("gray.950", "gray.50")}
                  borderRadius="sm"
                  cursor="pointer"
                  opacity={modelID === model.model_id ? "1" : "0.8"}
                  _hover={{
                    opacity: "1",
                  }}
                  onClick={() => {
                    if (loading) return;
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
                  {/* <Flex marginTop="0.25rem">
                    {getModelSubscriptionTierBadge(model.subscription_tier)}
                  </Flex> */}
                </Flex>
              ))}
          </Flex>
        </Flex>
      </Flex>

      <Flex flexDirection="row" marginTop="auto">
        <AsunaButton
          variant="solid"
          text={t("save_changes")}
          size="sm"
          icon={loading ? <Spinner /> : <AsunaIcon.Save />}
          disabled={loading || modelID === settings.model_id}
          onClick={() => {
            setLoading(true);
            onUpdate(
              {
                model_id: modelID,
              },
              t("toast_model_update"),
              () => setLoading(false)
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
