import { BookOpen, LogOut, Plus, Search, X } from 'lucide-react-native';
import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PostCard from '../../components/PostCard';
import PostFormModal from '../../components/PostFormModal';
import { useAuth } from '../../contexts/AuthContext';
import {
  useAllPosts,
  useCreatePost,
  useDeletePost,
  usePublicPosts,
  useSearchPosts,
  useUpdatePost,
} from '../../hooks/usePosts';
import { Post } from '../../types/Post';
import { formatDateOnly } from '../../utils/dateFormatter';

export default function PostsPage() {
  const { user, logout, authState } = useAuth();
  const isProfessor = authState.authenticated;

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [formVisible, setFormVisible] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [detailPost, setDetailPost] = useState<Post | null>(null);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  const publicQuery = usePublicPosts();
  const allQuery = useAllPosts(isProfessor); // só busca quando autenticado
  const searchQuery = useSearchPosts(debouncedSearch);

  const createMutation = useCreatePost();
  const updateMutation = useUpdatePost();
  const deleteMutation = useDeletePost();

  const posts: Post[] = useMemo(() => {
    if (debouncedSearch.trim()) return searchQuery.data ?? [];
    if (isProfessor) return allQuery.data ?? [];
    return publicQuery.data ?? [];
  }, [debouncedSearch, isProfessor, searchQuery.data, allQuery.data, publicQuery.data]);

  const isLoading = debouncedSearch.trim()
    ? searchQuery.isLoading
    : isProfessor
    ? allQuery.isLoading
    : publicQuery.isLoading;

  const isMutating = createMutation.isPending || updateMutation.isPending || deleteMutation.isPending;

  const handleLongPress = (post: Post) => {
    Alert.alert(post.title, 'O que deseja fazer?', [
      {
        text: 'Editar',
        onPress: () => {
          setSelectedPost(post);
          setFormVisible(true);
        },
      },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => confirmDelete(post),
      },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  };

  const confirmDelete = (post: Post) => {
    Alert.alert('Excluir post', 'Tem certeza? Esta ação não pode ser desfeita.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            // API only allows deleting INACTIVE posts
            if (post.status === 'ACTIVE') {
              await updateMutation.mutateAsync({ id: post.id, data: { status: 'INACTIVE' } });
            }
            await deleteMutation.mutateAsync(post.id);
          } catch {
            Alert.alert('Erro', 'Não foi possível excluir o post.');
          }
        },
      },
    ]);
  };

  const handleSave = async (data: any) => {
    try {
      if (selectedPost) {
        await updateMutation.mutateAsync({ id: selectedPost.id, data });
      } else {
        await createMutation.mutateAsync({ ...data, authorId: user!.id });
      }
      setFormVisible(false);
      setSelectedPost(null);
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar o post.');
    }
  };

  const handleLogout = () => {
    Alert.alert('Sair', 'Você deseja Sair?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <BookOpen size={22} color="#1DD1B0" />
          <View>
            <Text style={styles.headerTitle}>Blog</Text>
            <Text style={styles.headerSub}>
              {user ? `Olá, ${user.name.split(' ')[0]}` : 'Visitante'}
            </Text>
          </View>
        </View>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <LogOut size={18} color="#EF4444" />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <Search size={16} color="#4A4A4A" />
        <TextInput
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
          placeholder="Pesquisar posts..."
          placeholderTextColor="#4A4A4A"
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <X size={16} color="#4A4A4A" />
          </TouchableOpacity>
        )}
      </View>

      {/* List */}
      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator color="#1DD1B0" size="large" />
        </View>
      ) : posts.length === 0 ? (
        <View style={styles.center}>
          <BookOpen size={52} color="#262626" />
          <Text style={styles.emptyText}>
            {debouncedSearch ? 'Nenhum post encontrado.' : 'Nenhum post ainda.'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <PostCard
              post={item}
              onPress={() => setDetailPost(item)}
              onLongPress={isProfessor ? () => handleLongPress(item) : undefined}
              isProfessor={isProfessor}
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* FAB — professor only */}
      {isProfessor && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => {
            setSelectedPost(null);
            setFormVisible(true);
          }}
          activeOpacity={0.85}
        >
          <Plus size={26} color="#0A0A0A" />
        </TouchableOpacity>
      )}

      {/* Post Form Modal */}
      <PostFormModal
        visible={formVisible}
        post={selectedPost}
        authorId={user?.id ?? 0}
        onClose={() => {
          setFormVisible(false);
          setSelectedPost(null);
        }}
        onSave={handleSave}
        isLoading={isMutating}
      />

      {/* Post Detail Modal */}
      <Modal
        visible={!!detailPost}
        transparent
        animationType="slide"
        onRequestClose={() => setDetailPost(null)}
      >
        <View style={styles.detailOverlay}>
          <View style={styles.detailContainer}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {detailPost && (
                <>
                  <View style={styles.detailBadgeRow}>
                    <View
                      style={[
                        styles.detailBadge,
                        detailPost.type === 'PRIVATE'
                          ? { backgroundColor: '#2D1F3D' }
                          : { backgroundColor: '#0F2D2A' },
                      ]}
                    >
                      <Text
                        style={[
                          styles.detailBadgeText,
                          { color: detailPost.type === 'PRIVATE' ? '#A78BFA' : '#1DD1B0' },
                        ]}
                      >
                        {detailPost.type === 'PRIVATE' ? 'Privado' : 'Público'}
                      </Text>
                    </View>
                    {detailPost.status === 'INACTIVE' && (
                      <View style={[styles.detailBadge, { backgroundColor: '#2D2000' }]}>
                        <Text style={[styles.detailBadgeText, { color: '#FBBF24' }]}>Inativo</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.detailTitle}>{detailPost.title}</Text>
                  <Text style={styles.detailDate}>
                    {formatDateOnly(detailPost.createdAt)}
                  </Text>
                  <Text style={styles.detailContent}>{detailPost.content}</Text>
                </>
              )}
            </ScrollView>
            <TouchableOpacity
              style={styles.detailCloseBtn}
              onPress={() => setDetailPost(null)}
            >
              <X size={16} color="#808080" />
              <Text style={styles.detailCloseText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0A0A0A' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: '#1A1A1A',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#FFFFFF' },
  headerSub: { fontSize: 12, color: '#808080' },
  logoutBtn: {
    padding: 9,
    backgroundColor: '#1A1A1A',
    borderRadius: 10,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    paddingHorizontal: 14,
    margin: 16,
    height: 44,
    gap: 10,
    borderWidth: 1,
    borderColor: '#262626',
  },
  searchInput: { flex: 1, color: '#FFFFFF', fontSize: 14 },
  list: { paddingHorizontal: 16, paddingBottom: 110 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  emptyText: { color: '#4A4A4A', fontSize: 14 },
  fab: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#1DD1B0',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1DD1B0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  // Detail Modal
  detailOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'flex-end',
  },
  detailContainer: {
    backgroundColor: '#1A1A1A',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    maxHeight: '88%',
  },
  detailBadgeRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  detailBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  detailBadgeText: { fontSize: 12, fontWeight: '600' },
  detailTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
    lineHeight: 30,
  },
  detailDate: { fontSize: 12, color: '#4A4A4A', marginBottom: 16 },
  detailContent: {
    fontSize: 15,
    color: '#C0C0C0',
    lineHeight: 25,
    marginBottom: 24,
  },
  detailCloseBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 8,
    borderTopWidth: 1,
    borderColor: '#262626',
  },
  detailCloseText: { color: '#808080', fontWeight: '600', fontSize: 14 },
});
