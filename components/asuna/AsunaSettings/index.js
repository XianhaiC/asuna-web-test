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

// function AsunaCustomizePageAvatar({ settings, onUpdate = () => {} }) {
//   const colorModeSwitch = useColorModeSwitch();

//   const [avatarID, setAvatarID] = useState(settings.avatar_id);

//   return (
//     <>
//       <Flex flexDirection="row" gap="1rem">
//         {Avatars.map((avatar) => (
//           <Flex
//             key={avatar.avatar_id}
//             position="relative"
//             flexDirection="column"
//             flex="1"
//             gap="0.5rem">
//             <Image
//               src={avatar.preview_url}
//               width="100%"
//               backgroundColor={colorModeSwitch("gray.950", "gray.50")}
//               borderRadius="sm"
//               opacity={avatarID === avatar.avatar_id ? "1" : "0.5"}
//               cursor="pointer"
//               userSelect="none"
//               _hover={{
//                 opacity: "1",
//               }}
//               onClick={() => {
//                 if (avatarID === avatar.avatar_id) return;
//                 setAvatarID(avatar.avatar_id);
//               }}
//             />
//             <Box position="absolute" top="1rem" right="1rem">
//               {avatarID === avatar.avatar_id ? <AsunaIcon.Selected /> : null}
//             </Box>
//             <Text
//               display="flex"
//               flexDirection="row"
//               alignItems="center"
//               gap="0.25rem"
//               textStyle="sm"
//               justifyContent="center">
//               {avatar.gender === Gender.FEMALE ? (
//                 <AsunaIcon.Female
//                   size={16}
//                   color={colorModeSwitch("lightpink", "deeppink")}
//                 />
//               ) : (
//                 <AsunaIcon.Male
//                   size={16}
//                   color={colorModeSwitch("lightblue", "darkblue")}
//                 />
//               )}
//               {avatar.avatar_name}
//             </Text>
//           </Flex>
//         ))}
//       </Flex>

//       <Flex flexDirection="row" marginTop="auto">
//         <AsunaButton
//           variant="solid"
//           text="Save changes"
//           size="sm"
//           icon={<AsunaIcon.Save />}
//           disabled={avatarID === settings.avatar_id}
//           onClick={() =>
//             onUpdate({ avatar_id: avatarID }, "Your avatar has been updated.")
//           }
//         />
//       </Flex>
//     </>
//   );
// }

// function AsunaCustomizePageBackground({ settings, onUpdate = () => {} }) {
//   const colorModeSwitch = useColorModeSwitch();

//   const [backgroundColorID, setBackgroundColorID] = useState(
//     settings.background_color_id
//   );
//   const [backgroundFile, setBackgroundFile] = useState(
//     settings.background_file
//   );

//   return (
//     <>
//       <Flex flexDirection="column" gap="1rem">
//         {/* default */}
//         <Flex flexDirection="column" gap="0.25rem">
//           <Text textStyle="sm" fontWeight="bold">
//             Default
//           </Text>
//           <Flex flexDirection="row" gap="0.25rem">
//             <Flex flexDirection="row">
//               <Flex
//                 flexDirection="column"
//                 gap="0.5rem"
//                 alignItems="center"
//                 padding="0.5rem"
//                 borderRadius="sm"
//                 cursor="pointer"
//                 backgroundColor={
//                   backgroundColorID === "default"
//                     ? colorModeSwitch("gray.950", "gray.50")
//                     : "transparent"
//                 }
//                 _hover={{
//                   backgroundColor: colorModeSwitch("gray.950", "gray.50"),
//                 }}
//                 onClick={() => {
//                   if (backgroundColorID === "default") return;
//                   setBackgroundColorID("default");
//                   setBackgroundFile(null);
//                 }}>
//                 <Flex flexDirection="row" gap="0.125rem">
//                   <ColorSwatchMix size="lg" items={[]} />
//                 </Flex>
//               </Flex>
//             </Flex>
//           </Flex>
//         </Flex>

//         {/* colors */}
//         <Flex flexDirection="row" gap="1rem">
//           <Flex flexDirection="column" gap="0.25rem">
//             <Text textStyle="sm" fontWeight="bold">
//               Light palette
//             </Text>
//             <Box display="grid" gridTemplateColumns="repeat(3, 40px)">
//               {BackgroundColors.filter(
//                 (item) => item.colorMode === ColorMode.LIGHT
//               ).map((item) => (
//                 <Flex
//                   key={item.id}
//                   flexDirection="column"
//                   gap="0.5rem"
//                   alignItems="center"
//                   padding="0.5rem"
//                   borderRadius="sm"
//                   cursor="pointer"
//                   width="40px"
//                   backgroundColor={
//                     backgroundColorID === item.id
//                       ? colorModeSwitch("gray.950", "gray.50")
//                       : "transparent"
//                   }
//                   _hover={{
//                     backgroundColor: colorModeSwitch("gray.950", "gray.50"),
//                   }}
//                   onClick={() => {
//                     if (backgroundColorID === item.id) return;
//                     setBackgroundColorID(item.id);
//                     setBackgroundFile(null);
//                   }}>
//                   <Flex flexDirection="row" gap="0.125rem">
//                     <ColorSwatch size="lg" value={item.value} />
//                   </Flex>
//                 </Flex>
//               ))}
//             </Box>
//           </Flex>

//           <Flex flexDirection="column" gap="0.25rem">
//             <Text textStyle="sm" fontWeight="bold">
//               Dark palette
//             </Text>
//             <Box display="grid" gridTemplateColumns="repeat(3, 40px)">
//               {BackgroundColors.filter(
//                 (item) => item.colorMode === ColorMode.DARK
//               ).map((item) => (
//                 <Flex
//                   key={item.id}
//                   flexDirection="column"
//                   gap="0.5rem"
//                   alignItems="center"
//                   padding="0.5rem"
//                   borderRadius="sm"
//                   cursor="pointer"
//                   width="40px"
//                   backgroundColor={
//                     backgroundColorID === item.id
//                       ? colorModeSwitch("gray.950", "gray.50")
//                       : "transparent"
//                   }
//                   _hover={{
//                     backgroundColor: colorModeSwitch("gray.950", "gray.50"),
//                   }}
//                   onClick={() => {
//                     if (backgroundColorID === item.id) return;
//                     setBackgroundColorID(item.id);
//                     setBackgroundFile(null);
//                   }}>
//                   <Flex flexDirection="row" gap="0.125rem">
//                     <ColorSwatch size="lg" value={item.value} />
//                   </Flex>
//                 </Flex>
//               ))}
//             </Box>
//           </Flex>
//         </Flex>

//         {/* custom background */}
//         <Flex flexDirection="column" gap="0.25rem">
//           <Text textStyle="sm" fontWeight="bold">
//             Custom background
//           </Text>
//           <Flex flexDirection="row" gap="0.5rem" alignItems="center">
//             <AsunaFileUploadPreview file={backgroundFile} />
//             <AsunaFileUpload
//               onFileAccept={(file) => {
//                 setBackgroundFile(file);
//                 setBackgroundColorID(null);
//               }}
//             />
//           </Flex>
//         </Flex>
//       </Flex>

//       <Flex flexDirection="row" marginTop="auto">
//         <AsunaButton
//           variant="solid"
//           text="Save changes"
//           size="sm"
//           icon={<AsunaIcon.Save />}
//           disabled={
//             backgroundColorID === settings.background_color_id &&
//             !backgroundFile
//           }
//           onClick={() => {
//             onUpdate(
//               {
//                 background_color_id: backgroundColorID,
//                 background_file: backgroundFile,
//               },
//               "Your background has been updated."
//             );
//           }}
//         />
//       </Flex>
//     </>
//   );
// }

// function AsunaCustomizePageModel({ settings, onUpdate = () => {} }) {
//   const colorModeSwitch = useColorModeSwitch();

//   const [modelID, setModelID] = useState(settings.model_id);
//   const [query, setQuery] = useState("");

//   const model = getModel(modelID);

//   return (
//     <>
//       <Flex flexDirection="column" gap="1rem">
//         <Flex flexDirection="column" gap="0.5rem">
//           <Text textStyle="sm" fontWeight="bold">
//             Selected model
//           </Text>
//           <Flex
//             flexDirection="row"
//             gap="1rem"
//             padding="1rem"
//             backgroundColor={colorModeSwitch("gray.950", "gray.50")}
//             borderRadius="sm"
//             maxWidth="400px">
//             <Image
//               src={getModelIconURL(model.model_family)}
//               width="36px"
//               height="36px"
//             />
//             <Flex flexDirection="column" gap="0.25rem">
//               <Text textStyle="sm" fontWeight="bold">
//                 {model.model_name}
//               </Text>
//               <Text textStyle="xs">{ModelFamilyName[model.model_family]}</Text>
//             </Flex>
//             <Flex marginLeft="auto" alignSelf="center">
//               {getModelSubscriptionTierBadge(model.subscription_tier)}
//             </Flex>
//           </Flex>
//         </Flex>

//         <Flex flexDirection="column" gap="0.5rem">
//           <InputGroup
//             flex="1"
//             startElement={<AsunaIcon.Search />}
//             startElementProps={{
//               paddingLeft: "0.75rem",
//             }}>
//             <Input
//               size="sm"
//               padding="0.75rem"
//               placeholder="Search for models..."
//               value={query}
//               onChange={(e) => setQuery(e.target.value.toLowerCase())}
//             />
//           </InputGroup>
//           <Flex
//             flexDirection="row"
//             gap="0.5rem"
//             flexWrap="wrap"
//             height="300px"
//             overflowY="scroll"
//             marginTop="1rem">
//             {Models.filter(
//               (model) =>
//                 model.model_id.includes(query) ||
//                 model.model_name.toLowerCase().includes(query) ||
//                 model.tags.includes(query)
//             )
//               .filter(
//                 // TODO: include ultra later on
//                 (model) => model.subscription_tier !== SubscriptionTier.ULTRA
//               )
//               .map((model) => (
//                 <Flex
//                   key={model.model_id}
//                   position="relative"
//                   flexDirection="column"
//                   gap="0.25rem"
//                   padding="1rem"
//                   width={{ base: "100%", sm: "100%", md: "210px" }}
//                   height="145px"
//                   alignItems="center"
//                   backgroundColor={colorModeSwitch("gray.950", "gray.50")}
//                   borderRadius="sm"
//                   cursor="pointer"
//                   opacity={modelID === model.model_id ? "1" : "0.8"}
//                   _hover={{
//                     opacity: "1",
//                   }}
//                   onClick={() => {
//                     setModelID(model.model_id);
//                   }}>
//                   <Box position="absolute" top="1rem" right="1rem">
//                     {modelID === model.model_id ? <AsunaIcon.Selected /> : null}
//                   </Box>
//                   <Image
//                     src={getModelIconURL(model.model_family)}
//                     width="36px"
//                     height="36px"
//                   />
//                   <Text textStyle="sm" fontWeight="bold" textAlign="center">
//                     {model.model_name}
//                   </Text>
//                   <Text textStyle="xs">
//                     {ModelFamilyName[model.model_family]}
//                   </Text>
//                   <Flex marginTop="0.25rem">
//                     {getModelSubscriptionTierBadge(model.subscription_tier)}
//                   </Flex>
//                 </Flex>
//               ))}
//           </Flex>
//         </Flex>
//       </Flex>

//       <Flex flexDirection="row" marginTop="auto">
//         <AsunaButton
//           variant="solid"
//           text="Save changes"
//           size="sm"
//           icon={<AsunaIcon.Save />}
//           disabled={modelID === settings.model_id}
//           onClick={() => {
//             onUpdate(
//               {
//                 model_id: modelID,
//               },
//               "Your model has been updated."
//             );
//           }}
//         />
//       </Flex>
//     </>
//   );
// }

// export function getModelIconURL(modelFamily) {
//   const colorModeSwitch = useColorModeSwitch();

//   switch (modelFamily) {
//     case ModelFamily.ANTHROPIC:
//       return colorModeSwitch(
//         "/img/anthropic_dark.png",
//         "/img/anthropic_light.png"
//       );
//     case ModelFamily.DEEPSEEK:
//       return "/img/deepseek.png";
//     case ModelFamily.GEMINI:
//       return "/img/gemini.png";
//     case ModelFamily.META:
//       return "/img/meta.png";
//     case ModelFamily.OPENAI:
//       return colorModeSwitch("/img/openai_dark.png", "/img/openai_light.png");
//     case ModelFamily.QWEN:
//       return "/img/qwen.png";
//   }
// }

// export function getModelSubscriptionTierBadge(subscriptionTier) {
//   switch (subscriptionTier) {
//     case SubscriptionTier.FREE:
//       return (
//         <Badge
//           colorPalette="green"
//           padding="0.25rem 0.5rem"
//           borderRadius="xl"
//           justifyContent="center">
//           Free Tier
//         </Badge>
//       );
//     case SubscriptionTier.PRO:
//       return (
//         <Badge
//           colorPalette="purple"
//           padding="0.25rem 0.5rem"
//           borderRadius="xl"
//           justifyContent="center">
//           Pro Tier
//         </Badge>
//       );
//     case SubscriptionTier.ULTRA:
//       return (
//         <Badge
//           colorPalette="yellow"
//           padding="0.25rem 0.5rem"
//           borderRadius="xl"
//           justifyContent="center">
//           Ultra Tier
//         </Badge>
//       );
//   }
// }
