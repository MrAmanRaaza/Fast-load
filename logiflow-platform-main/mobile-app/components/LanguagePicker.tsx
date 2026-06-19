import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage, LANGUAGES, LanguageCode } from '../context/LanguageContext';
import { useAppTheme } from '../context/ThemeContext';

export default function LanguagePicker() {
  const { locale, setLocale } = useLanguage();
  const { theme } = useAppTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const currentLanguage = LANGUAGES.find((l) => l.code === locale) || LANGUAGES[0];

  const handleSelect = (code: LanguageCode) => {
    setLocale(code);
    setModalVisible(false);
  };

  return (
    <View>
      <TouchableOpacity
        style={[
          styles.button,
          {
            backgroundColor: theme.headerBtnBg,
            borderColor: theme.headerBtnBorder,
          },
        ]}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.8}
      >
        <Ionicons name="earth-outline" size={20} color={theme.isDark ? '#00D4AA' : '#1E3EF0'} />
        <Text style={[styles.btnText, { color: theme.text }]}>
          {currentLanguage.nativeName}
        </Text>
      </TouchableOpacity>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}
        >
          <View
            style={[
              styles.modalContent,
              {
                backgroundColor: theme.isDark ? '#0D112B' : '#FFFFFF',
                borderColor: theme.cardBorder,
              },
            ]}
          >
            <View style={[styles.modalHeader, { borderBottomColor: theme.cardBorder }]}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>
                Select Language / भाषा चुनें
              </Text>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={styles.closeBtn}
              >
                <Ionicons name="close" size={24} color={theme.text} />
              </TouchableOpacity>
            </View>

            <ScrollView
              contentContainerStyle={styles.scrollList}
              showsVerticalScrollIndicator={false}
            >
              {LANGUAGES.map((lang) => {
                const isSelected = lang.code === locale;
                return (
                  <TouchableOpacity
                    key={lang.code}
                    style={[
                      styles.langItem,
                      {
                        borderBottomColor: theme.cardBorder,
                        backgroundColor: isSelected
                          ? theme.isDark
                            ? 'rgba(0, 212, 170, 0.1)'
                            : 'rgba(30, 62, 240, 0.05)'
                          : 'transparent',
                      },
                    ]}
                    onPress={() => handleSelect(lang.code)}
                  >
                    <View style={styles.langItemLeft}>
                      <Text
                        style={[
                          styles.langNativeName,
                          {
                            color: isSelected
                              ? theme.isDark
                                ? '#00D4AA'
                                : '#1E3EF0'
                              : theme.text,
                            fontWeight: isSelected ? 'bold' : 'normal',
                          },
                        ]}
                      >
                        {lang.nativeName}
                      </Text>
                      <Text style={[styles.langName, { color: theme.textSecondary }]}>
                        ({lang.name})
                      </Text>
                    </View>
                    {isSelected && (
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color={theme.isDark ? '#00D4AA' : '#1E3EF0'}
                      />
                    )}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    gap: 6,
  },
  btnText: {
    fontSize: 13,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxWidth: 380,
    maxHeight: '80%',
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  closeBtn: {
    padding: 4,
  },
  scrollList: {
    paddingVertical: 8,
  },
  langItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  langItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  langNativeName: {
    fontSize: 15,
  },
  langName: {
    fontSize: 13,
  },
});
