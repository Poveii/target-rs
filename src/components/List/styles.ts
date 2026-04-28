import { StyleSheet } from "react-native";

import { colors, fontFamily } from "@/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    gap: 16,
    paddingTop: 16,
    paddingBottom: 72,
  },
  title: {
    fontSize: 18,
    fontFamily: fontFamily.medium,
    color: colors.black,
    paddingBottom: 16,
    marginTop: 24,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  empty: {
    fontSize: 14,
    fontFamily: fontFamily.regular,
    color: colors.gray[600],
  },
});
