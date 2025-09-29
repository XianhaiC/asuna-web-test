"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  CloseButton,
  Dialog,
  Editable,
  Flex,
  Spinner,
  Switch,
  Table,
  Text,
  useBreakpointValue,
} from "@chakra-ui/react";
import { toaster, Toaster } from "@/components/chakra/toaster";

import {
  AsunaAuthLogo,
  AsunaButton,
  AsunaIcon,
  AsunaIconButton,
} from "@/components/asuna";

import { AuthProvider } from "@/common/constants";
import { MOCK_BILLING } from "@/common/mock";
import { useColorModeSwitch } from "@/common/utils";
import API from "@/api";
import { useAsunaLanguage } from "@/contexts/AsunaLanguage";

const SettingsPage = {
  BASIC_INFO: "BASIC_INFO",
  SUBSCRIPTION: "SUBSCRIPTION",
};

// need this for smooth transitions
const SettingsPageHeight = {
  [SettingsPage.BASIC_INFO]: { base: "auto", sm: "auto", md: "393px" },
  [SettingsPage.SUBSCRIPTION]: { base: "auto", sm: "auto", md: "561px" },
};

export default function AsunaSettings({
  children,
  userSettings,
  onUpdateUserSettings = () => {},
}) {
  const colorModeSwitch = useColorModeSwitch();
  const [page, _setPage] = useState(SettingsPage.BASIC_INFO);
  const { t } = useAsunaLanguage();

  return (
    <>
      <Dialog.Root
        placement="center"
        motionPreset="slide-in-bottom"
        size={useBreakpointValue({
          base: "full",
          sm: "full",
          md: "lg",
        })}
        trapFocus={false}>
        <Dialog.Trigger asChild>{children}</Dialog.Trigger>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Flex padding="1rem 1rem 0rem 1rem">
                <Dialog.Title>{t("settings")}</Dialog.Title>
              </Flex>
            </Dialog.Header>
            <Dialog.Body>
              <Flex
                flexDirection={{ base: "column", sm: "column", md: "row" }}
                padding="1rem"
                gap="0.5rem">
                {/* <Flex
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
                </Flex> */}
                <Flex
                  flexDirection="column"
                  padding="1rem"
                  gap="1rem"
                  backgroundColor={colorModeSwitch("gray.900", "gray.100")}
                  width="100%"
                  height={SettingsPageHeight[page]}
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
  function handleUpdate(value, message, onFinish = () => {}) {
    onUpdateUserSettings(value, message, onFinish);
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
      return <AsunaSettingsPageSubscription />;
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
  const [loading, setLoading] = useState(false);
  const [loadingLogOut, setLoadingLogOut] = useState(false);

  const router = useRouter();
  const { t } = useAsunaLanguage();

  async function handleLogOut() {
    setLoadingLogOut(true);

    const { data, error } = await API.authLogOut();

    if (error) {
      setLoadingLogOut(false);
      return;
    }

    router.push("/auth");
  }

  return (
    <Flex flexDirection="column" gap="2rem">
      <Flex flexDirection="column" gap="0.5rem">
        <Text textStyle="sm" fontWeight="bold">
          {t("email")}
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
          {t("display_name")}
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
          {t("notifications")}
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
              {t("notifications_updates")}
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
              {t("notifications_promotions")}
            </Text>
          </Switch.Label>
        </Switch.Root>
      </Flex>

      <Flex flexDirection="row" marginTop="auto" gap="1rem">
        <AsunaButton
          variant="solid"
          text={t("save_changes")}
          size="sm"
          icon={loading ? <Spinner /> : <AsunaIcon.Save />}
          disabled={
            loading ||
            loadingLogOut ||
            !displayName ||
            !displayName.trim().length ||
            (displayName.trim() === settings.display_name &&
              notificationsUpdates === settings["notifications.updates"] &&
              notificationsPromotions === settings["notifications.promotions"])
          }
          onClick={() => {
            setLoading(true);
            onUpdate(
              {
                display_name: displayName,
                "notifications.updates": notificationsUpdates,
                "notifications.promotions": notificationsPromotions,
              },
              t("toast_information_update"),
              () => setLoading(false)
            );
          }}
        />
        <AsunaButton
          variant="subtle"
          text={t("log_out")}
          size="sm"
          icon={loadingLogOut ? <Spinner /> : null}
          disabled={loadingLogOut}
          onClick={handleLogOut}
        />
      </Flex>
    </Flex>
  );
}

// TODO: not internationalized yet
function AsunaSettingsPageSubscription({ settings, onUpdate = () => {} }) {
  const colorModeSwitch = useColorModeSwitch();

  const billing = MOCK_BILLING;

  // this is an index
  const [billingCursor, setBillingCursor] = useState(0);

  return (
    <Flex flexDirection="column" gap="2rem">
      <Flex
        flexDirection="row"
        padding="1rem"
        backgroundColor={colorModeSwitch("gray.800", "gray.200")}
        borderRadius="sm">
        <Flex flexDirection="column" gap="0.5rem">
          <Text textStyle="lg" fontWeight="bold">
            Pro
          </Text>
          <Text textStyle="sm">
            Your subscription renews on October 1, 2025.
          </Text>
          <Flex flexDirection="row" marginTop="0.5rem">
            <AsunaButton variant="solid" text="Manage billing" />
          </Flex>
        </Flex>
      </Flex>

      <Flex flexDirection="column" gap="0.5rem">
        <Flex
          flexDirection="row"
          justifyContent="space-between"
          alignItems="center">
          <Text textStyle="sm" fontWeight="bold">
            Billing history
          </Text>
          <Flex flexDirection="row" gap="0.25rem">
            <AsunaIconButton
              variant="subtle"
              size="xs"
              icon={<AsunaIcon.Back />}
              disabled={billingCursor - 5 < 0}
              onClick={() => setBillingCursor(billingCursor - 5)}
            />
            <AsunaIconButton
              variant="subtle"
              size="xs"
              icon={<AsunaIcon.Next />}
              disabled={billingCursor + 5 >= billing.length}
              onClick={() => setBillingCursor(billingCursor + 5)}
            />
          </Flex>
        </Flex>
        <Table.Root size="sm" variant="outline" borderRadius="sm">
          <Table.Header>
            <Table.Row
              backgroundColor={colorModeSwitch("gray.800", "gray.200")}>
              <Table.ColumnHeader padding="1rem" fontWeight="bold">
                Date
              </Table.ColumnHeader>
              <Table.ColumnHeader padding="1rem" fontWeight="bold">
                Item
              </Table.ColumnHeader>
              <Table.ColumnHeader
                padding="1rem"
                fontWeight="bold"
                textAlign="end">
                Price
              </Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {billing.slice(billingCursor, billingCursor + 5).map((item) => (
              <Table.Row key={item.id}>
                <Table.Cell padding="1rem" width="225px">
                  {item.date}
                </Table.Cell>
                <Table.Cell padding="1rem">{item.item}</Table.Cell>
                <Table.Cell padding="1rem" textAlign="end">
                  {item.price}
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Flex>
    </Flex>
  );
}
