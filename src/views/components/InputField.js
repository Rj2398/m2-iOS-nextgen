// src/components/common/InputField.js
import React, {useState} from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import normalize from '../../utils/normalize';
import {colors, typography} from '../../theme';
import Ionicons from 'react-native-vector-icons/Ionicons';

const InputField = ({
  label,
  value,
  onChangeText,
  type,
  error,
  showError,
  placeholder,
  containerStyle,
}) => {
  const isPassword = type === 'password';
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>{label}</Text>
      <View style={isPassword ? styles.passwordRow : null}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder || label}
          secureTextEntry={isPassword && !isPasswordVisible}
          keyboardType={type === 'email' ? 'email-address' : 'default'}
          autoCapitalize="none"
          placeholderTextColor={colors.gray}
          style={[
            styles.input,
            isPassword && styles.passwordInput,
            showError && error ? styles.errorBorder : {},
          ]}
        />
        {/* Eye icon only for password */}
        {isPassword && (
          <TouchableOpacity
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
            style={styles.eyeIcon}>
            <Ionicons
              name={!isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
              size={22}
              color="#666"
            />
          </TouchableOpacity>
        )}
      </View>

      {showError && error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  label: {
    fontWeight: '400',
    marginBottom: normalize(8),
    fontSize: normalize(12),
    fontFamily: typography.fontFamily.regular,
    color: colors.gray,
    lineHeight: normalize(18),
  },
  input: {
    height: normalize(44),
    borderWidth: 1,
    borderColor: colors.borderGrey,
    borderRadius: normalize(8),
    paddingHorizontal: normalize(12),
    fontFamily: typography.fontFamily.medium,
    fontSize: normalize(14),
    color: colors.black,
    backgroundColor: colors.white,
    lineHeight: normalize(20),
  },
  errorBorder: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    marginTop: 4,
    fontSize: 12,
  },
  passwordRow: {
    position: 'relative',
    justifyContent: 'center',
  },
  passwordInput: {
    paddingRight: 40, // eye icon ke liye space
  },

  eyeIcon: {
    position: 'absolute',
    right: 10,
  },
});

export default InputField;
