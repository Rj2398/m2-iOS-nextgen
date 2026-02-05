import React, {useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {View, Text, StyleSheet} from 'react-native';
import {RichEditor, RichToolbar, actions} from 'react-native-pell-rich-editor';

const ProductDescriptionEditor = ({value, onChange, title}) => {
  const richRef = useRef();
  const {t} = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{title}</Text>

      <RichToolbar
        editor={richRef}
        style={styles.toolbar}
        actions={[
          actions.setBold,
          actions.setItalic,
          actions.setUnderline,
          actions.insertBulletsList,
          actions.insertOrderedList,
          actions.insertLink,
        ]}
      />
      <View
        style={[
          styles.input,
          {height: 100, padding: 0, marginBottom: 5, overflow: 'hidden'},
        ]}>
        <RichEditor
          ref={richRef}
          placeholder={t('product.enter_description')}
          initialContentHTML={value || ''}
          onChange={onChange}
          scrollEnabled={true}
          useContainer={false}
          style={{
            flex: 1,
          }}
          editorStyle={{
            backgroundColor: '#fff',
            color: '#000',
            placeholderColor: '#999',
            contentCSSText: `
        font-size: 14px;
         line-height: 20px; 
        padding: 8px;
      `,
          }}
        />
      </View>
    </View>
  );
};

export default ProductDescriptionEditor;
const styles = StyleSheet.create({
  container: {
    marginTop: 0,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 6,
    color: '#6B7280',
  },
  //   editor: {
  //     minHeight: 100,
  //     marginTop:5,
  //     borderWidth: 1,
  //     borderColor: '#E5E7EB',
  //     borderTopLeftRadius: 8,
  //     borderTopRightRadius: 8,
  //     marginBottom: 5,
  //      textAlignVertical: 'top'
  //   },
  //  input: {
  //     backgroundColor: '#FFFFFF',
  //     borderWidth: 1,
  //     borderColor: '#E0E0E0',
  //     borderRadius: 6,
  //     paddingHorizontal: 12,
  //     fontWeight: 600,
  //     paddingVertical: 10,
  //     fontSize: 14,
  //     color: '#000000',
  //   },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 6,
    paddingHorizontal: 12, // wrapper me safe
    paddingVertical: 10,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  toolbar: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderTopWidth: 0,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
});
