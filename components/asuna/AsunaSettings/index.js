"use client";

import { useState } from "react";

import {
  Badge,
  Box,
  CloseButton,
  ColorSwatch,
  ColorSwatchMix,
  Dialog,
  Editable,
  Flex,
  Image,
  Input,
  InputGroup,
  Switch,
  Text,
  useBreakpointValue,
} from "@chakra-ui/react";
import { toaster, Toaster } from "@/components/chakra/toaster";

import {
  AsunaAuthLogo,
  AsunaButton,
  AsunaFileUpload,
  AsunaFileUploadPreview,
  AsunaIcon,
} from "@/components/asuna";

import { getModel, useColorModeSwitch } from "@/common/utils";
import {
  AuthProvider,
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
};

const SettingsPage = {
  BASIC_INFO: "BASIC_INFO",
  SUBSCRIPTION: "SUBSCRIPTION",
};

// need this for smooth transitions
const CustomizePageHeight = {
  [CustomizePage.AVATAR]: { base: "auto", sm: "auto", md: "453px" },
  [CustomizePage.BACKGROUND]: { base: "auto", sm: "auto", md: "428px" },
  [CustomizePage.MODEL]: { base: "auto", sm: "auto", md: "576px" },
};

export default function AsunaSettings({
  children,
  userSettings,
  onUpdateUserSettings = () => {},
}) {
  const colorModeSwitch = useColorModeSwitch();

  const [page, setPage] = useState(SettingsPage.BASIC_INFO);

  return (
    <>
      <Dialog.Root
        placement="center"
        motionPreset="slide-in-bottom"
        size="lg"
        trapFocus={false}>
        <Dialog.Trigger asChild>{children}</Dialog.Trigger>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Flex padding="1rem 1rem 0rem 1rem">
                <Dialog.Title>Settings</Dialog.Title>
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
                    variant={
                      page === SettingsPage.BASIC_INFO ? "solid" : "subtle"
                    }
                    text="Basic info"
                    justifyContent="flex-start"
                    icon={<AsunaIcon.BasicInfo />}
                    onClick={() => setPage(SettingsPage.BASIC_INFO)}
                  />
                  <AsunaButton
                    variant={
                      page === SettingsPage.SUBSCRIPTION ? "solid" : "subtle"
                    }
                    text="Subscription"
                    justifyContent="flex-start"
                    icon={<AsunaIcon.Subscription />}
                    onClick={() => setPage(SettingsPage.SUBSCRIPTION)}
                  />
                </Flex>
                <Flex
                  flexDirection="column"
                  padding="1rem"
                  gap="1rem"
                  backgroundColor={colorModeSwitch("gray.900", "gray.100")}
                  width="100%"
                  // height={CustomizePageHeight[page]}
                  transition="height 0.25s ease"
                  borderRadius="sm">
                  <AsunaSettingsPage
                    page={page}
                    userSettings={userSettings}
                    onUpdateUserSettings={onUpdateUserSettings}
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

function AsunaSettingsPage({
  page,
  userSettings,
  onUpdateUserSettings = () => {},
}) {
  function handleUpdate(value, message) {
    onUpdateUserSettings(value);
    if (message) {
      toaster.create({
        description: message,
        type: "info",
      });
    }
  }

  switch (page) {
    case SettingsPage.BASIC_INFO:
      return (
        <AsunaSettingsPageBasicInfo
          settings={userSettings}
          onUpdate={handleUpdate}
        />
      );
    case SettingsPage.SUBSCRIPTION:
      return null;
  }
}

function AsunaSettingsPageBasicInfo({ settings, onUpdate = () => {} }) {
  const colorModeSwitch = useColorModeSwitch();

  const [displayName, setDisplayName] = useState(settings.display_name);
  const [notificationsUpdates, setNotificationsUpdates] = useState(
    settings["notifications.updates"]
  );
  const [notificationsPromotions, setNotificationsPromotions] = useState(
    settings["notifications.promotions"]
  );

  return (
    <Flex flexDirection="column" gap="2rem">
      <Flex flexDirection="column" gap="0.5rem">
        <Text textStyle="sm" fontWeight="bold">
          Email
        </Text>
        <Flex
          flexDirection="row"
          alignItems="center"
          gap="1rem"
          padding="1rem"
          backgroundColor={colorModeSwitch("gray.800", "gray.200")}
          borderRadius="sm">
          <AsunaAuthLogo variant={AuthProvider.GOOGLE} />
          <Text textStyle="sm" fontWeight="medium">
            {settings.email}
          </Text>
        </Flex>
      </Flex>

      <Flex flexDirection="column" gap="0.5rem">
        <Text textStyle="sm" fontWeight="bold">
          Display name
        </Text>
        <Editable.Root
          textAlign="start"
          defaultValue={displayName}
          size="sm"
          backgroundColor={colorModeSwitch("gray.800", "gray.200")}
          borderRadius="sm"
          onChange={(e) => setDisplayName(e.target.value)}>
          <Editable.Preview
            padding="0.75rem"
            width="100%"
            height="45px"
            _hover={{
              backgroundColor: "transparent",
            }}
          />
          <Editable.Input padding="0.75rem" width="100%" height="45px" />
        </Editable.Root>
      </Flex>

      <Flex flexDirection="column" gap="0.5rem">
        <Text textStyle="sm" fontWeight="bold">
          Notifications
        </Text>
        <Switch.Root
          checked={notificationsUpdates}
          onCheckedChange={() => setNotificationsUpdates(!notificationsUpdates)}
          size="sm">
          <Switch.HiddenInput />
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          <Switch.Label>
            <Text textStyle="sm" fontWeight="normal">
              Email me updates about the Asuna platform.
            </Text>
          </Switch.Label>
        </Switch.Root>
        <Switch.Root
          checked={notificationsPromotions}
          onCheckedChange={() =>
            setNotificationsPromotions(!notificationsPromotions)
          }
          size="sm">
          <Switch.HiddenInput />
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          <Switch.Label>
            <Text textStyle="sm" fontWeight="normal">
              Email me promotions about the Asuna platform.
            </Text>
          </Switch.Label>
        </Switch.Root>
      </Flex>

      <Flex flexDirection="row" marginTop="auto">
        <AsunaButton
          variant="solid"
          text="Save changes"
          size="sm"
          icon={<AsunaIcon.Save />}
          disabled={
            (displayName.trim() === settings.display_name &&
              notificationsUpdates === settings["notifications.updates"] &&
              notificationsPromotions ===
                settings["notifications.promotions"]) ||
            !displayName.trim().length
          }
          onClick={() =>
            onUpdate(
              {
                display_name: displayName,
                "notifications.updates": notificationsUpdates,
                "notifications.promotions": notificationsPromotions,
              },
              "Your information has been updated."
            )
          }
        />
      </Flex>
    </Flex>
  );
}
