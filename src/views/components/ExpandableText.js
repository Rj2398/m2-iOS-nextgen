import React, {useState} from 'react';
import {View, Text, StyleSheet, useWindowDimensions} from 'react-native';
import RenderHTML from 'react-native-render-html';

const ExpandableText = ({text, maxWords = 20}) => {
  const [expanded, setExpanded] = useState(false);
  const {width} = useWindowDimensions();

  if (!text) return null;

  console.log(text, 'dsdslgk');

  // 🔹 HTML ko text me convert (sirf word count ke liye)
  const plainText = text.replace(/<[^>]*>/g, '');
  const words = plainText.split(/\s+/);
  const shouldTruncate = words.length > maxWords;

  const truncatedText = words.slice(0, maxWords).join(' ');

  // 🔹 HTML show karna
  const htmlToShow = expanded
    ? text
    : text.substring(0, text.indexOf(truncatedText) + truncatedText.length);

  return (
    <View>
      <RenderHTML
        contentWidth={width}
        source={{html: text}}
        baseStyle={styles.postContent}
        tagsStyles={htmlTagStyles}
        defaultTextProps={{
          numberOfLines: expanded ? undefined : 2,
          ellipsizeMode: 'tail',
        }}
      />

      {shouldTruncate && (
        <Text style={styles.seeMoreText} onPress={() => setExpanded(!expanded)}>
          {expanded ? t('common.seeLess') : t('common.seeMore')}
        </Text>
      )}
    </View>
  );
};

export default ExpandableText;
const styles = StyleSheet.create({
  postContent: {
    fontSize: 14,
    color: '#1F2937',
    lineHeight: 20,
    marginBottom: 10,
  },
  seeMoreText: {
    color: '#FF7A00',
    fontWeight: '500',
  },
});

const htmlTagStyles = {
  a: {
    color: '#007AFF',
    textDecorationLine: 'underline',
  },
  ul: {
    paddingLeft: 16,
  },
  li: {
    marginBottom: 6,
  },
  b: {
    fontWeight: '700',
  },
  u: {
    textDecorationLine: 'underline',
    color: '#007AFF',
  },
};
