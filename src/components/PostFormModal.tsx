import { X } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Post, PostStatus, PostType } from '../types/Post';

interface PostFormModalProps {
  visible: boolean;
  post?: Post | null;
  authorId: number;
  onClose: () => void;
  onSave: (data: {
    title: string;
    content: string;
    type: PostType;
    status: PostStatus;
    authorId: number;
  }) => void;
  isLoading?: boolean;
}

export default function PostFormModal({
  visible,
  post,
  authorId,
  onClose,
  onSave,
  isLoading,
}: PostFormModalProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [type, setType] = useState<PostType>('PUBLIC');
  const [status, setStatus] = useState<PostStatus>('ACTIVE');

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setContent(post.content);
      setType(post.type);
      setStatus(post.status);
    } else {
      setTitle('');
      setContent('');
      setType('PUBLIC');
      setStatus('ACTIVE');
    }
  }, [post, visible]);

  const canSave = title.trim().length > 0 && content.trim().length > 0;

  const handleSave = () => {
    if (!canSave) return;
    onSave({ title: title.trim(), content: content.trim(), type, status, authorId });
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={styles.overlay}>
          <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.headerTitle}>{post ? 'Editar Post' : 'Novo Post'}</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                <X size={20} color="#808080" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.label}>Título</Text>
              <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Título do post"
                placeholderTextColor="#4A4A4A"
                maxLength={100}
              />

              <Text style={styles.label}>Conteúdo</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={content}
                onChangeText={setContent}
                placeholder="Escreva o conteúdo..."
                placeholderTextColor="#4A4A4A"
                multiline
                numberOfLines={6}
                textAlignVertical="top"
              />

              <Text style={styles.label}>Visibilidade</Text>
              <View style={styles.segmented}>
                {(['PUBLIC', 'PRIVATE'] as PostType[]).map((t) => (
                  <TouchableOpacity
                    key={t}
                    onPress={() => setType(t)}
                    style={[styles.segmentBtn, type === t && styles.segmentBtnActive]}
                  >
                    <Text style={[styles.segmentText, type === t && styles.segmentTextActive]}>
                      {t === 'PUBLIC' ? 'Público' : 'Privado'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.label}>Status</Text>
              <View style={styles.segmented}>
                {(['ACTIVE', 'INACTIVE'] as PostStatus[]).map((s) => (
                  <TouchableOpacity
                    key={s}
                    onPress={() => setStatus(s)}
                    style={[styles.segmentBtn, status === s && styles.segmentBtnActive]}
                  >
                    <Text style={[styles.segmentText, status === s && styles.segmentTextActive]}>
                      {s === 'ACTIVE' ? 'Ativo' : 'Inativo'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.actions}>
                <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                  <Text style={styles.cancelText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.saveBtn, (!canSave || isLoading) && styles.saveBtnDisabled]}
                  onPress={handleSave}
                  disabled={!canSave || isLoading}
                >
                  {isLoading ? (
                    <ActivityIndicator size="small" color="#0A0A0A" />
                  ) : (
                    <Text style={styles.saveText}>{post ? 'Salvar' : 'Publicar'}</Text>
                  )}
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#1A1A1A',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    maxHeight: '92%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  closeBtn: { padding: 4 },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: '#808080',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  input: {
    backgroundColor: '#262626',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#FFFFFF',
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#333',
    marginBottom: 16,
  },
  textArea: {
    height: 130,
    paddingTop: 12,
  },
  segmented: {
    flexDirection: 'row',
    backgroundColor: '#262626',
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
    gap: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderRadius: 8,
  },
  segmentBtnActive: { backgroundColor: '#1DD1B0' },
  segmentText: { fontSize: 13, color: '#808080', fontWeight: '600' },
  segmentTextActive: { color: '#0A0A0A' },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#262626',
  },
  cancelText: { color: '#808080', fontWeight: '600', fontSize: 14 },
  saveBtn: {
    flex: 2,
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#1DD1B0',
  },
  saveBtnDisabled: { opacity: 0.45 },
  saveText: { color: '#0A0A0A', fontWeight: '700', fontSize: 14 },
});
