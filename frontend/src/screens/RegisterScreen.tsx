import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types/navigation';
import { ErrorMessage } from '../components/ErrorMessage';
import { SuccessMessage } from '../components/SuccessMessage';
import { authService } from '../services/authService';
import { warmUpBackend } from '../services/api';
import { isValidEmail } from '../utils/validation';
import { Ionicons } from '@expo/vector-icons';

type RegisterScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Register'>;

interface Props {
  navigation: RegisterScreenNavigationProp;
}

export const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(true);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isNameFocused, setIsNameFocused] = useState(false);
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [isConfirmPasswordFocused, setIsConfirmPasswordFocused] = useState(false);

  const [loading, setLoading] = useState(false);
  const [takingLonger, setTakingLonger] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [termsModalVisible, setTermsModalVisible] = useState(false);

  useEffect(() => {
    warmUpBackend();
  }, []);

  useEffect(() => {
    let timer: any;
    if (loading) {
      timer = setTimeout(() => {
        setTakingLonger(true);
      }, 6000);
    } else {
      setTakingLonger(false);
    }
    return () => clearTimeout(timer);
  }, [loading]);

  const handleRegister = async () => {
    setError('');
    setSuccess('');

    if (!fullName) {
      setError('Full Name is required');
      return;
    }
    if (!email || !isValidEmail(email)) {
      setError('Valid email format is required');
      return;
    }
    if (!password) {
      setError('Password is required');
      return;
    }
    if (!confirmPassword) {
      setError('Confirm Password is required');
      return;
    }
    if (password !== confirmPassword) {
      setError('Password and Confirm Password must match');
      return;
    }
    if (!agreed) {
      setError('Please agree to the Terms & Conditions');
      return;
    }

    setLoading(true);
    try {
      await authService.registerUser({
        fullName,
        email,
        password,
      });

      setSuccess('Registration successful');

      setTimeout(() => {
        navigation.navigate('Login');
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar style="light" />

      <ImageBackground
        source={require('../../assets/login-teal-bg.jpg')}
        style={styles.bgImage}
        resizeMode="cover"
      >
        {/* Top Back Navigation Button (Fixed at the top) */}
        <View style={styles.topNavRow}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate('Login')}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            bounces={false}
          >
            {/* Title Header */}
            <View style={styles.headerContainer}>
              <Text style={styles.title}>Create Account</Text>
              <Text style={styles.subtitle}>Let's get you started</Text>
            </View>

            {/* Feedback Messages */}
            {error ? <ErrorMessage message={error} /> : null}
            {success ? <SuccessMessage message={success} /> : null}

            {/* Form Fields */}
            <View style={styles.formContainer}>
              {/* Full Name */}
              <View style={styles.fieldGroup}>
                <Text style={styles.inputLabel}>Full Name</Text>
                <View
                  style={[
                    styles.inputWrapper,
                    isNameFocused && styles.inputWrapperFocused,
                  ]}
                >
                  <TextInput
                    style={[styles.input, { outlineStyle: 'none' } as any]}
                    placeholder="Enter your full name"
                    placeholderTextColor="#94A3B8"
                    value={fullName}
                    onChangeText={setFullName}
                    onFocus={() => setIsNameFocused(true)}
                    onBlur={() => setIsNameFocused(false)}
                  />
                </View>
              </View>

              {/* Email Address */}
              <View style={styles.fieldGroup}>
                <Text style={styles.inputLabel}>Email Address</Text>
                <View
                  style={[
                    styles.inputWrapper,
                    isEmailFocused && styles.inputWrapperFocused,
                  ]}
                >
                  <TextInput
                    style={[styles.input, { outlineStyle: 'none' } as any]}
                    placeholder="Enter your email"
                    placeholderTextColor="#94A3B8"
                    value={email}
                    onChangeText={(text) => setEmail(text.toLowerCase())}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    onFocus={() => setIsEmailFocused(true)}
                    onBlur={() => setIsEmailFocused(false)}
                  />
                </View>
              </View>

              {/* Password */}
              <View style={styles.fieldGroup}>
                <Text style={styles.inputLabel}>Password</Text>
                <View
                  style={[
                    styles.inputWrapper,
                    isPasswordFocused && styles.inputWrapperFocused,
                  ]}
                >
                  <TextInput
                    style={[styles.input, { outlineStyle: 'none' } as any]}
                    placeholder="Create a password"
                    placeholderTextColor="#94A3B8"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    onFocus={() => setIsPasswordFocused(true)}
                    onBlur={() => setIsPasswordFocused(false)}
                  />
                  <TouchableOpacity
                    style={styles.eyeBtn}
                    onPress={() => setShowPassword(!showPassword)}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                      size={20}
                      color="#94A3B8"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Confirm Password */}
              <View style={styles.fieldGroup}>
                <Text style={styles.inputLabel}>Confirm Password</Text>
                <View
                  style={[
                    styles.inputWrapper,
                    isConfirmPasswordFocused && styles.inputWrapperFocused,
                  ]}
                >
                  <TextInput
                    style={[styles.input, { outlineStyle: 'none' } as any]}
                    placeholder="Confirm your password"
                    placeholderTextColor="#94A3B8"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry={!showConfirmPassword}
                    onFocus={() => setIsConfirmPasswordFocused(true)}
                    onBlur={() => setIsConfirmPasswordFocused(false)}
                  />
                  <TouchableOpacity
                    style={styles.eyeBtn}
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name={showConfirmPassword ? 'eye-outline' : 'eye-off-outline'}
                      size={20}
                      color="#94A3B8"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Terms and Conditions Checkbox */}
              <View style={styles.checkboxRow}>
                <TouchableOpacity
                  style={styles.checkboxToggleArea}
                  onPress={() => setAgreed(!agreed)}
                  activeOpacity={0.7}
                >
                  <View style={[styles.checkboxBox, agreed && styles.checkboxBoxChecked]}>
                    {agreed && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
                  </View>
                  <Text style={styles.checkboxText}>I agree to the </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setTermsModalVisible(true)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.termsHighlight}>Terms & Conditions</Text>
                </TouchableOpacity>
              </View>

              {/* Sign Up Button */}
              <TouchableOpacity
                style={[styles.signUpBtn, loading && styles.signUpBtnDisabled]}
                onPress={handleRegister}
                disabled={loading}
                activeOpacity={0.85}
              >
                <Text style={styles.signUpBtnText}>
                  {loading
                    ? takingLonger
                      ? 'Connecting to Server...'
                      : 'Creating Account...'
                    : 'Sign Up'}
                </Text>
              </TouchableOpacity>

              {takingLonger && (
                <Text style={styles.takingLongerHint}>
                  Waking up cloud server, please wait a moment...
                </Text>
              )}

              {/* Footer */}
              <View style={styles.footerRow}>
                <Text style={styles.footerText}>Already have an account? </Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Login')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.signInLink}>Sign In</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </ImageBackground>

      {/* Terms & Conditions Modal */}
      <Modal
        visible={termsModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setTermsModalVisible(false)}
      >
        <View style={styles.termsModalOverlay}>
          <View style={styles.termsModalCard}>
            <View style={styles.termsModalHeader}>
              <Text style={styles.termsModalTitle}>Terms & Conditions</Text>
              <TouchableOpacity
                onPress={() => setTermsModalVisible(false)}
                style={styles.termsModalCloseBtn}
                activeOpacity={0.7}
              >
                <Ionicons name="close" size={20} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.termsModalScroll}
              contentContainerStyle={styles.termsModalScrollContent}
              showsVerticalScrollIndicator={true}
            >
              <Text style={styles.termsSectionHeading}>1. Acceptance of Terms</Text>
              <Text style={styles.termsSectionBody}>
                By creating an account or using the DhanaMitra application, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use the app.
              </Text>

              <Text style={styles.termsSectionHeading}>2. Purpose of the App (Record-Keeping & Calculators Only)</Text>
              <Text style={styles.termsSectionBody}>
                DhanaMitra is a personal financial record-keeping and calculation tool designed to help you calculate Simple Interest, Compound Interest, EMI, and Interest Rates, and to track personal Lender, Borrower, and Friend & Family (interest-free) records. DhanaMitra is not a bank, NBFC, money lender, payment gateway, or financial advisor. We do not disburse loans, collect repayments, or process payments.
              </Text>

              <Text style={styles.termsSectionHeading}>3. Accuracy of Records & Calculations</Text>
              <Text style={styles.termsSectionBody}>
                Calculator results are estimates for informational purposes based on the values you enter. You are solely responsible for verifying all amounts, interest rates, dates, payment screenshots, and agreements with the other party before relying on them.
              </Text>

              <Text style={styles.termsSectionHeading}>4. Account Security & User Responsibilities</Text>
              <Text style={styles.termsSectionBody}>
                You are responsible for maintaining the confidentiality of your login credentials and OTPs. You agree not to enter false, misleading, or unlawful information, or use the app for harassment or illegal lending activities.
              </Text>

              <Text style={styles.termsSectionHeading}>5. Uploaded Screenshots & Data Privacy</Text>
              <Text style={styles.termsSectionBody}>
                Records, notes, and payment screenshots you upload are stored solely to provide your ledger and record-sharing features. Do not upload sensitive banking PINs, passwords, or unrelated confidential documents.
              </Text>

              <Text style={styles.termsSectionHeading}>6. Limitation of Liability</Text>
              <Text style={styles.termsSectionBody}>
                DhanaMitra and its developers are not liable for any financial loss, dispute, missed repayment, or damages arising from transactions recorded in the app or reliance on calculator outputs.
              </Text>

              <Text style={styles.termsSectionHeading}>7. Changes & Account Termination</Text>
              <Text style={styles.termsSectionBody}>
                We may update these Terms & Conditions from time to time. Continued use of the app after updates constitutes acceptance of the revised terms. We reserve the right to suspend accounts that violate these terms.
              </Text>
            </ScrollView>

            <TouchableOpacity
              style={styles.termsModalAcceptBtn}
              onPress={() => {
                setAgreed(true);
                setTermsModalVisible(false);
              }}
              activeOpacity={0.85}
            >
              <Text style={styles.termsModalAcceptBtnText}>I Agree</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5dbbc6',
  },
  bgImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 32,
    maxWidth: 420,
    width: '100%',
    alignSelf: 'center',
  },
  topNavRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
    maxWidth: 420,
    alignSelf: 'center',
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1E293B',
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 6,
    fontWeight: '500',
  },
  formContainer: {
    width: '100%',
  },
  fieldGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.2,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 52,
    ...Platform.select({
      web: {
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
      },
    }),
  },
  inputWrapperFocused: {
    borderColor: '#5dbbc6',
    ...Platform.select({
      web: {
        boxShadow: '0 0 0 3px rgba(93, 187, 198, 0.22)',
      },
    }),
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 15,
    color: '#1E293B',
  },
  eyeBtn: {
    padding: 6,
    marginLeft: 6,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 14,
  },
  checkboxToggleArea: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxBoxChecked: {
    backgroundColor: '#5dbbc6',
    borderColor: '#5dbbc6',
  },
  checkboxText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  termsHighlight: {
    color: '#2C8691',
    fontWeight: '700',
  },
  signUpBtn: {
    backgroundColor: '#5dbbc6',
    borderRadius: 16,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#5dbbc6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 4,
  },
  signUpBtnDisabled: {
    opacity: 0.7,
  },
  signUpBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  takingLongerHint: {
    textAlign: 'center',
    color: '#2C8691',
    fontSize: 13,
    fontWeight: '500',
    marginTop: 8,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 14,
    color: '#64748B',
  },
  signInLink: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2C8691',
  },
  termsModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 32,
  },
  termsModalCard: {
    width: '100%',
    maxWidth: 400,
    maxHeight: '82%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#abd7dc',
  },
  termsModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  termsModalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
  },
  termsModalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  termsModalScroll: {
    marginTop: 12,
    marginBottom: 14,
  },
  termsModalScrollContent: {
    paddingBottom: 6,
  },
  termsSectionHeading: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#2C8691',
    marginTop: 10,
    marginBottom: 4,
  },
  termsSectionBody: {
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 18,
  },
  termsModalAcceptBtn: {
    backgroundColor: '#5dbbc6',
    borderRadius: 14,
    height: 46,
    justifyContent: 'center',
    alignItems: 'center',
  },
  termsModalAcceptBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
