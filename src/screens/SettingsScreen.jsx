import React, { useState } from "react";
import {
  View,
  Text,
  Switch,
  Pressable,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";
import BrandHeader from "../components/BrandHeader";
import GlassCard from "../components/GlassCard";
import StyledHeader from "../components/StyledHeader";
import ConfirmationModal from "../components/ConfirmationModal";
import theme from "../theme/colors";

export default function SettingsScreen({ navigation }) {
  const [language, setLanguage] = useState("id");
  const [logoutOpen, setLogoutOpen] = useState(false);
  const styles = getStyles(theme);

  const isIndo = language === "id";
  const toggleLanguage = () => setLanguage(isIndo ? "en" : "id");

  function handleLogout() {
    setLogoutOpen(false);
    signOut(auth).then(() => {
      navigation.reset({ index: 0, routes: [{ name: "Login" }] });
    });
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <BrandHeader navigation={navigation} title="PENGATURAN" />

        <StyledHeader eyebrow="AKUN & APLIKASI" title="Pengaturan" />

        <GlassCard style={styles.card}>
          <Text style={styles.eyebrow}>PREFERENSI APLIKASI</Text>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>
                {isIndo ? "Bahasa Aplikasi" : "App Language"}
              </Text>
              <Text style={styles.settingDesc}>
                {isIndo
                  ? "Gunakan Bahasa Inggris (EN)."
                  : "Use English Language (EN)."}
              </Text>
            </View>
            <Switch
              value={!isIndo}
              onValueChange={toggleLanguage}
              trackColor={{ false: theme.line, true: theme.gold }}
              thumbColor={theme.white}
            />
          </View>
        </GlassCard>

        <GlassCard style={styles.card}>
          <Text style={styles.eyebrow}>AKUN</Text>
          <Text style={styles.settingTitle}>
            {auth.currentUser ? auth.currentUser.email : "-"}
          </Text>
          <Text style={styles.settingDesc}>
            Sesi login tersimpan di perangkat ini.
          </Text>
          <Pressable
            style={styles.logoutButton}
            onPress={() => setLogoutOpen(true)}
          >
            <Text style={styles.logoutText}>Keluar</Text>
          </Pressable>
        </GlassCard>
      </ScrollView>

      <ConfirmationModal
        visible={logoutOpen}
        title="Keluar dari akun?"
        message="Anda perlu masuk lagi untuk memesan perjalanan."
        confirmLabel="Ya, keluar"
        onPressConfirm={handleLogout}
        onPressCancel={() => setLogoutOpen(false)}
      />
    </SafeAreaView>
  );
}

const getStyles = (theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.paper },
    content: { padding: 16, paddingBottom: 110 },
    card: { padding: 24, marginTop: 12 },
    eyebrow: {
      color: theme.gold,
      fontSize: 10,
      letterSpacing: 1.2,
      fontWeight: "700",
      marginBottom: 20,
    },
    settingRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: 12,
    },
    settingInfo: { flex: 1, paddingRight: 16 },
    settingTitle: {
      color: theme.text,
      fontSize: 16,
      fontWeight: "800",
      marginBottom: 4,
    },
    settingDesc: { color: theme.muted, fontSize: 12, lineHeight: 18 },
    logoutButton: {
      backgroundColor: theme.danger,
      paddingVertical: 13,
      paddingHorizontal: 18,
      alignSelf: "flex-start",
      marginTop: 16,
    },
    logoutText: { color: theme.white, fontSize: 13, fontWeight: "800" },
  });
