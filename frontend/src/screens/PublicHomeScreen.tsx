import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
  Platform,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types/navigation';
import { useLanguage } from '../contexts/LanguageContext';
import { warmUpBackend } from '../services/api';

type PublicHomeScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'PublicHome'>;

interface Props {
  navigation: PublicHomeScreenNavigationProp;
}

export const PublicHomeScreen: React.FC<Props> = ({ navigation }) => {
  const { language, setLanguage, t } = useLanguage();
  const [langModalVisible, setLangModalVisible] = useState(false);

  useEffect(() => {
    warmUpBackend();
  }, []);

  return (
    <SafeAreaView style={styles.safeContainer} edges={['top', 'left', 'right']}>
      <StatusBar style="light" />

      <ImageBackground
        source={require('../../assets/login-teal-bg.jpg')}
        style={styles.bgImage}
        resizeMode="cover"
      >
        {/* 1. TOP APP BAR */}
        <View style={styles.topAppBar}>
          {/* Brand Logo & Title */}
          <View style={styles.brandRow}>
            <View style={styles.brandLogoCircle}>
              <Text style={styles.brandRupeeText}>₹</Text>
              <Ionicons name="leaf" size={11} color="#5dbbc6" style={styles.brandLeafIcon} />
            </View>
            <View style={styles.brandTextCol}>
              <Text style={styles.brandTitleText}>DhanaMitra</Text>
            </View>
          </View>

          {/* Right Actions: Language Selector + Profile Login Icon */}
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.languagePill}
              onPress={() => setLangModalVisible(true)}
              activeOpacity={0.7}
            >
              <Ionicons name="globe-outline" size={14} color="#FFFFFF" style={{ marginRight: 4 }} />
              <Text style={styles.languagePillText}>
                {language === 'en' ? 'English' : language === 'te' ? 'తెలుగు' : 'हिंदी'}
              </Text>
              <Ionicons name="chevron-down" size={12} color="#FFFFFF" style={{ marginLeft: 3 }} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.profileCircleBtn}
              onPress={() => navigation.navigate('Login')}
              activeOpacity={0.7}
            >
              <Ionicons name="person" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* 2. MAIN SCROLLABLE CONTENT */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* HERO BANNER */}
          <View style={styles.heroCard}>
            <View style={styles.heroTextCol}>
              <Text style={styles.heroTitle}>
                {language === 'en' ? (
                  <>
                    {'Smart Interest\n'}
                    <Text style={styles.heroTitleHighlight}>Management</Text>
                  </>
                ) : (
                  t('dashboard.smartInterest')
                )}
              </Text>
              <View style={styles.heroAccentBar} />
              <Text style={styles.heroSubtitle}>
                {t('dashboard.trackLoans')}
              </Text>
            </View>

            <Image
              source={require('../../assets/hero-rupee-pot-nobg.png')}
              style={styles.heroImage}
              resizeMode="contain"
            />
          </View>

          {/* 3. QUICK TOOLS CARD (2x2 GRID) */}
          <View style={styles.toolsCard}>
            <View style={styles.toolsGrid}>
              {/* Row 1 */}
              <View style={styles.toolsGridRow}>
                {/* Tool 1: Simple Interest */}
                <TouchableOpacity
                  style={[styles.toolPillCard, styles.toolPillOrange]}
                  onPress={() => navigation.navigate('InterestCalculator')}
                  activeOpacity={0.75}
                >
                  <View style={[styles.toolIconSquare, { backgroundColor: '#F97316' }]}>
                    <Ionicons name="sunny" size={19} color="#FFFFFF" />
                  </View>
                  <Text style={styles.toolPillLabel} numberOfLines={2}>
                    {t('tools.simpleInterest').replace(/\n/g, ' ')}
                  </Text>
                  <Ionicons name="chevron-forward" size={14} color="#64748B" />
                </TouchableOpacity>

                {/* Tool 2: Compound Interest */}
                <TouchableOpacity
                  style={[styles.toolPillCard, styles.toolPillGreen]}
                  onPress={() => navigation.navigate('CompoundInterest')}
                  activeOpacity={0.75}
                >
                  <View style={[styles.toolIconSquare, { backgroundColor: '#16A34A' }]}>
                    <Ionicons name="trending-up" size={20} color="#FFFFFF" />
                  </View>
                  <Text style={styles.toolPillLabel} numberOfLines={2}>
                    {t('tools.compoundInterest')}
                  </Text>
                  <Ionicons name="chevron-forward" size={14} color="#64748B" />
                </TouchableOpacity>
              </View>

              {/* Row 2 */}
              <View style={styles.toolsGridRow}>
                {/* Tool 3: EMI Calculator */}
                <TouchableOpacity
                  style={[styles.toolPillCard, styles.toolPillBlue]}
                  onPress={() => navigation.navigate('EMICalculator')}
                  activeOpacity={0.75}
                >
                  <View style={[styles.toolIconSquare, { backgroundColor: '#2563EB' }]}>
                    <Ionicons name="calculator" size={20} color="#FFFFFF" />
                  </View>
                  <Text style={styles.toolPillLabel} numberOfLines={2}>
                    {t('tools.emiCalculator')}
                  </Text>
                  <Ionicons name="chevron-forward" size={14} color="#64748B" />
                </TouchableOpacity>

                {/* Tool 4: Rate Calculator */}
                <TouchableOpacity
                  style={[styles.toolPillCard, styles.toolPillPurple]}
                  onPress={() => navigation.navigate('RateCalculator')}
                  activeOpacity={0.75}
                >
                  <View style={[styles.toolIconSquare, { backgroundColor: '#7C3AED' }]}>
                    <Ionicons name="pie-chart" size={20} color="#FFFFFF" />
                  </View>
                  <Text style={styles.toolPillLabel} numberOfLines={2}>
                    {t('tools.rateCalculator')}
                  </Text>
                  <Ionicons name="chevron-forward" size={14} color="#64748B" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* 4. WANT TO MANAGE YOUR RECORDS CARD */}
          <View style={styles.manageCard}>
            {/* Floating Top Lock Badge */}
            <View style={styles.floatingLockBadge}>
              <Ionicons name="lock-closed" size={24} color="#FFFFFF" />
            </View>

            {/* Card Title & Subtitle */}
            <Text style={styles.manageTitle}>{t('home.wantToManage')}</Text>
            <Text style={styles.manageSubtitle}>{t('home.wantToManageSubtitle')}</Text>

            {/* Mini Cards Row (Side by Side) */}
            <View style={styles.miniCardsRow}>
              {/* Lender Records */}
              <TouchableOpacity
                style={styles.miniCardLender}
                onPress={() => navigation.navigate('Login')}
                activeOpacity={0.7}
              >
                <View style={styles.miniIconCircleBlue}>
                  <Ionicons name="person" size={19} color="#FFFFFF" />
                </View>
                <Text style={styles.miniCardText} numberOfLines={2}>
                  {t('home.lenderRecords')}
                </Text>
                <Ionicons name="chevron-forward" size={15} color="#94A3B8" style={{ marginLeft: 'auto' }} />
              </TouchableOpacity>

              {/* Borrower Records */}
              <TouchableOpacity
                style={styles.miniCardBorrower}
                onPress={() => navigation.navigate('Login')}
                activeOpacity={0.7}
              >
                <View style={styles.miniIconCircleGreen}>
                  <Ionicons name="people" size={19} color="#FFFFFF" />
                </View>
                <Text style={styles.miniCardText} numberOfLines={2}>
                  {t('home.borrowerRecords')}
                </Text>
                <Ionicons name="chevron-forward" size={15} color="#94A3B8" style={{ marginLeft: 'auto' }} />
              </TouchableOpacity>
            </View>

            {/* Primary Action Button */}
            <TouchableOpacity
              style={styles.signInButton}
              onPress={() => navigation.navigate('Login')}
              activeOpacity={0.85}
            >
              <Ionicons name="log-in-outline" size={22} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.signInButtonText}>{t('home.signInOrCreate')}</Text>
            </TouchableOpacity>
          </View>

          {/* 5. SUBTLE FOOTER TRUST BADGE */}
          <View style={styles.footerNote}>
            <Ionicons name="shield-checkmark-outline" size={14} color="#2C8691" />
            <Text style={styles.footerText}>{t('home.trustedPlatform')}</Text>
          </View>
        </ScrollView>
      </ImageBackground>

      {/* LANGUAGE DROPDOWN MODAL */}
      <Modal
        visible={langModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setLangModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.langModalOverlay}
          activeOpacity={1}
          onPress={() => setLangModalVisible(false)}
        >
          <View style={styles.langDropdownCard}>
            <Text style={styles.langDropdownTitle}>Select Language</Text>
            {[
              { code: 'en' as const, label: 'English' },
              { code: 'te' as const, label: 'తెలుగు (Telugu)' },
              { code: 'hi' as const, label: 'हिंदी (Hindi)' },
            ].map((opt, idx) => {
              const isSelected = language === opt.code;
              return (
                <TouchableOpacity
                  key={opt.code}
                  style={[
                    styles.langOptionRow,
                    isSelected && styles.langOptionRowSelected,
                    idx === 2 && { borderBottomWidth: 0 },
                  ]}
                  onPress={() => {
                    setLanguage(opt.code);
                    setLangModalVisible(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.langOptionText,
                      isSelected && styles.langOptionTextSelected,
                    ]}
                  >
                    {opt.label}
                  </Text>
                  {isSelected && (
                    <Ionicons name="checkmark-circle" size={18} color="#2C8691" />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#5dbbc6',
  },
  bgImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  topAppBar: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandLogoCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    position: 'relative',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)',
      },
    }),
  },
  brandRupeeText: {
    color: '#2C8691',
    fontSize: 22,
    fontWeight: '800',
  },
  brandLeafIcon: {
    position: 'absolute',
    bottom: 5,
    right: 5,
  },
  brandTextCol: {
    alignItems: 'flex-start',
  },
  brandTitleText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  brandTeluguText: {
    color: '#A7F3D0',
    fontSize: 12.5,
    fontWeight: '600',
    marginTop: 1,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  languagePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  languagePillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  profileCircleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 28,
  },
  heroCard: {
    backgroundColor: 'transparent',
    paddingVertical: 8,
    paddingHorizontal: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    marginBottom: 14,
  },
  heroImage: {
    width: 126,
    height: 145,
    marginRight: -2,
  },
  heroTextCol: {
    flex: 1,
    paddingRight: 8,
  },
  heroTitle: {
    color: '#0F172A',
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 25,
    textAlign: 'left',
  },
  heroTitleHighlight: {
    color: '#2C8691',
  },
  heroAccentBar: {
    width: 38,
    height: 3.5,
    borderRadius: 2,
    backgroundColor: '#F59E0B',
    marginTop: 8,
    marginBottom: 8,
  },
  heroSubtitle: {
    color: '#334155',
    fontSize: 12.2,
    lineHeight: 17,
    textAlign: 'left',
  },
  toolsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 15,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)',
      },
    }),
  },
  toolsGrid: {
    gap: 11,
  },
  toolsGridRow: {
    flexDirection: 'row',
    gap: 11,
  },
  toolPillCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 9,
    borderWidth: 1,
  },
  toolPillOrange: {
    backgroundColor: '#FFF7ED',
    borderColor: '#FFEDD5',
  },
  toolPillGreen: {
    backgroundColor: '#ECFDF5',
    borderColor: '#D1FAE5',
  },
  toolPillBlue: {
    backgroundColor: '#EFF6FF',
    borderColor: '#DBEAFE',
  },
  toolPillPurple: {
    backgroundColor: '#F5F3FF',
    borderColor: '#EDE9FE',
  },
  toolIconSquare: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 7,
  },
  toolPillLabel: {
    flex: 1,
    fontSize: 11.8,
    fontWeight: '700',
    color: '#1E293B',
    lineHeight: 15.5,
    marginRight: 2,
  },
  manageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    padding: 20,
    paddingTop: 40,
    paddingBottom: 24,
    marginTop: 32,
    marginBottom: 20,
    position: 'relative',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0 4px 14px rgba(0, 0, 0, 0.08)',
      },
    }),
  },
  floatingLockBadge: {
    position: 'absolute',
    top: -27,
    alignSelf: 'center',
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#5dbbc6',
    borderWidth: 3.5,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
      },
      android: {
        elevation: 5,
      },
      web: {
        boxShadow: '0 3px 8px rgba(0, 0, 0, 0.16)',
      },
    }),
  },
  manageTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    letterSpacing: 0.1,
  },
  manageSubtitle: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 18,
    lineHeight: 18,
    paddingHorizontal: 8,
  },
  miniCardsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  miniCardLender: {
    flex: 1,
    backgroundColor: '#EFF6FF',
    borderRadius: 16,
    paddingVertical: 13,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  miniCardBorrower: {
    flex: 1,
    backgroundColor: '#ECFDF5',
    borderRadius: 16,
    paddingVertical: 13,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1FAE5',
  },
  miniIconCircleBlue: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 9,
  },
  miniIconCircleGreen: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 9,
  },
  miniCardText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
    flexShrink: 1,
    lineHeight: 17,
  },
  signInButton: {
    backgroundColor: '#5dbbc6',
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#5dbbc6',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.28,
        shadowRadius: 6,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0 3px 10px rgba(93, 187, 198, 0.28)',
      },
    }),
  },
  signInButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  footerNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  footerText: {
    color: '#2C8691',
    fontSize: 12,
    fontWeight: '600',
  },
  langModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  langDropdownCard: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    ...Platform.select({
      web: { boxShadow: '0 8px 30px rgba(0,0,0,0.16)' },
    }),
  },
  langDropdownTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  langOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    borderRadius: 10,
  },
  langOptionRowSelected: {
    backgroundColor: '#E6F4F6',
  },
  langOptionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
  langOptionTextSelected: {
    color: '#2C8691',
    fontWeight: '700',
  },
});
