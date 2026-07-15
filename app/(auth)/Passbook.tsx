import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import {
  Calendar,
  Download
} from "lucide-react-native";
import { MotiView } from "moti";
import React from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { Text } from '../../theme/theme';

const TRANSACTIONS = [
  {
    id: "tx-6",
    month: "June 2026",
    goldSaved: "1.25 gm",
    amount: "₹5,000",
  },
  {
    id: "tx-5",
    month: "May 2026",
    goldSaved: "2.50 gm",
    amount: "₹5,000",
  },
  {
    id: "tx-4",
    month: "April 2026",
    goldSaved: "1.00 gm",
    amount: "₹5,000",
  },
  {
    id: "tx-3",
    month: "March 2026",
    goldSaved: "1.80 gm",
    amount: "₹5,000",
  },
  {
    id: "tx-2",
    month: "February 2026",
    goldSaved: "1.50 gm",
    amount: "₹5,000",
  },
  {
    id: "tx-1",
    month: "January 2026",
    goldSaved: "2.10 gm",
    amount: "₹5,000",
  },
];
// const url = `http://10.2.0.0:3005/api/v1/statement?month=${encodeURIComponent(month)}`;

export default function PassbookScreen() {
  const downloadStatement = async (month: string) => {
    try {
      // API call to the backend. Modify the IP address to match your backend host!
      console.log('check 1')
      const response = await fetch(`http://10.0.2.2:3005/api/v1/invoice`);
      console.log('check 2')
      const data = await response.json()
      console.log('check 3')
      const presignedUrl = data.presignedUrl
      console.log('presigned url', presignedUrl)
      const fileUri = `${FileSystem.documentDirectory}statement_${month.replace(' ', '_')}.pdf`;
      console.log('check 4')
      const downloadResult = await FileSystem.downloadAsync(presignedUrl, fileUri);
      console.log('downloaded result', downloadResult)
      const fileInfo = await FileSystem.getInfoAsync(downloadResult.uri)
      console.log('file info', fileInfo)
      console.log('sharing', fileUri)
      if (downloadResult.status === 200) {
        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(downloadResult.uri);
        } else {
          Alert.alert('Download Complete', `The statement for ${month} was downloaded.`);
        }
      } else {
        Alert.alert('Download Failed', 'Could not fetch the statement from the server.');
      }
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'An error occurred while downloading the statement.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Passbook Balance Card */}
        <MotiView
          from={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "timing", duration: 700 }}
          style={styles.summaryCard}
        >
          <LinearGradient
            colors={["#5f2f3a", "#421b23"]}
            style={styles.summaryGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.balanceHeader}>
              <Text style={styles.balanceTitle}>TOTAL GOLD SAVED</Text>
              {/* <TouchableOpacity style={styles.downloadBtn} activeOpacity={0.7}>
                <Download size={14} color="#FFFDF7" />
                <Text style={styles.downloadText}>Statement</Text>
              </TouchableOpacity> */}
            </View>
            <Text style={styles.balanceValue}>10.150 <Text style={styles.balanceUnit}>gm</Text></Text>

            <View style={styles.summaryDivider} />

            <View style={styles.metricsRow}>
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>Total Invested</Text>
                <Text style={styles.metricValue}>₹30,000</Text>
              </View>
              <View style={styles.verticalDivider} />
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>Average Rate</Text>
                <Text style={styles.metricValue}>₹7,637 / g</Text>
              </View>
              <View style={styles.verticalDivider} />
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>Current Value</Text>
                <Text style={[styles.metricValue, { color: "#EFCB4D" }]}>₹1,21,282</Text>
              </View>
            </View>
          </LinearGradient>
        </MotiView>

        {/* Transaction History Section */}
        <View style={styles.sectionHeader}>
          <Text variant="statValue">Transaction History</Text>
          {/* <TouchableOpacity style={styles.filterBtn}>
            <Calendar size={14} color="#5f2f3a" />
            <Text variant="menuItemTitle">Filter</Text>
          </TouchableOpacity> */}
        </View>

        <View style={styles.transactionList}>
          {TRANSACTIONS.map((tx, idx) => (
            <MotiView
              key={tx.id}
              from={{ opacity: 0, translateY: 15 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ type: "timing", duration: 500, delay: idx * 100 }}
              style={styles.txRow}
            >
              {/* Left Side: Icon indicator */}
              <View style={[
                styles.txIconContainer,
                styles.txCreditIcon
              ]}>
                <Calendar size={18} color="#2E7D32" />
              </View>

              {/* Middle Side: Details */}
              <View style={styles.txInfo}>
                <Text variant="badge">{tx.month}</Text>
                <View style={styles.metaRow}>
                  <Text style={styles.txDate}>Gold Saved: {tx.goldSaved}</Text>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.txRate}>{tx.amount}</Text>
                </View>
              </View>

              {/* Right Side: Download Button */}
              <TouchableOpacity
                style={styles.rowDownloadBtn}
                activeOpacity={0.7}
                onPress={() => downloadStatement(tx.month)}
              >
                <Download size={18} color="#5f2f3a" />
              </TouchableOpacity>
            </MotiView>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFDF7",
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
    gap: 20,
  },
  summaryCard: {
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#5f2f3a",
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  summaryGradient: {
    padding: 20,
  },
  balanceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  balanceTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FAF6EA",
    opacity: 0.8,
    letterSpacing: 0.8,
  },
  downloadBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    gap: 6,
  },
  downloadText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFDF7",
  },
  balanceValue: {
    fontSize: 32,
    fontWeight: "900",
    color: "#FFFDF7",
    marginTop: 12,
  },
  balanceUnit: {
    fontSize: 20,
    fontWeight: "600",
    color: "#EFCB4D",
  },
  summaryDivider: {
    height: 1,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    marginVertical: 16,
  },
  metricsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  metricItem: {
    flex: 1,
    alignItems: "center",
  },
  metricLabel: {
    fontSize: 10,
    color: "#FAF6EA",
    opacity: 0.7,
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 13,
    fontWeight: "700",
    color: "#FFFDF7",
  },
  verticalDivider: {
    width: 1,
    height: 24,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#5f2f3a",
  },
  filterBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderColor: "#FAF6EA",
    backgroundColor: "#FFFFFF",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  filterText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#5f2f3a",
  },
  transactionList: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#FAF6EA",
    paddingVertical: 8,
    shadowColor: "#5f2f3a",
    shadowOpacity: 0.02,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  txRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#FFFDF7",
    gap: 12,
  },
  txIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  txCreditIcon: {
    backgroundColor: "#E8F5E9",
  },
  txBonusIcon: {
    backgroundColor: "#FFF8E1",
  },
  txInfo: {
    flex: 1,
    gap: 2,
  },
  txTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#5f2f3a",
  },
  txScheme: {
    fontSize: 11,
    color: "#8A8A8A",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 2,
  },
  txDate: {
    fontSize: 10,
    color: "#8A8A8A",
  },
  bullet: {
    fontSize: 10,
    color: "#8A8A8A",
  },
  txRate: {
    fontSize: 10,
    color: "#8A8A8A",
    fontWeight: "500",
  },
  txAmountContainer: {
    alignItems: "flex-end",
    gap: 2,
  },
  txGoldQuantity: {
    fontSize: 13,
    fontWeight: "800",
    color: "#2E7D32",
  },
  txAmountValue: {
    fontSize: 11,
    color: "#5f2f3a",
    fontWeight: "600",
  },
  txStatusText: {
    fontSize: 9,
    fontWeight: "700",
    color: "#8A8A8A",
  },
  rowDownloadBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FAF6EA",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#EAE2C6",
  },
});
