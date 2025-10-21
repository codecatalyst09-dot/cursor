import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme';

export type FileUploaderProps = {
  onUploaded: (fileUrl: string) => void;
};

export const FileUploader: React.FC<FileUploaderProps> = ({ onUploaded }) => {
  const { colors } = useTheme().theme;
  const [uploading, setUploading] = useState(false);

  const pickAndUpload = async () => {
    setUploading(true);
    try {
      // Stub: use DocumentPicker + upload to storage in real app
      await new Promise((r) => setTimeout(r, 800));
      onUploaded('https://example.com/uploaded-file.pdf');
    } finally {
      setUploading(false);
    }
  };

  return (
    <View>
      <TouchableOpacity onPress={pickAndUpload} disabled={uploading} style={{ backgroundColor: colors.primary, padding: 12, borderRadius: 10, alignItems: 'center' }}>
        <Text style={{ color: 'white', fontWeight: '600' }}>{uploading ? 'Uploading...' : 'Upload File (stub)'}</Text>
      </TouchableOpacity>
    </View>
  );
};
