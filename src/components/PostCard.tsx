import { Calendar, Globe, Lock } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatDateOnly } from '../utils/dateFormatter';
import { Post } from '../types/Post';

interface PostCardProps {
  post: Post;
  onPress: () => void;
  onLongPress?: () => void;
  isProfessor?: boolean;
}

export default function PostCard({ post, onPress, onLongPress, isProfessor }: PostCardProps) {
  const isPrivate = post.type === 'PRIVATE';
  const isInactive = post.status === 'INACTIVE';

  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.75}
      style={[styles.card, isInactive && styles.cardInactive]}
    >
      {/* Badges */}
      <View style={styles.badgeRow}>
        <View style={[styles.badge, isPrivate ? styles.badgePrivate : styles.badgePublic]}>
          {isPrivate ? (
            <Lock size={11} color="#A78BFA" />
          ) : (
            <Globe size={11} color="#1DD1B0" />
          )}
          <Text style={[styles.badgeText, isPrivate ? styles.badgeTextPrivate : styles.badgeTextPublic]}>
            {isPrivate ? 'Privado' : 'Público'}
          </Text>
        </View>
        {isInactive && (
          <View style={[styles.badge, styles.badgeInactive]}>
            <Text style={[styles.badgeText, styles.badgeTextInactive]}>Inativo</Text>
          </View>
        )}
      </View>

      {/* Title */}
      <Text numberOfLines={2} style={styles.title}>
        {post.title}
      </Text>

      {/* Preview */}
      <Text numberOfLines={3} style={styles.preview}>
        {post.content}
      </Text>

      {/* Footer */}
      <View style={styles.footer}>
        <Calendar size={12} color="#4A4A4A" />
        <Text style={styles.date}>{formatDateOnly(post.createdAt)}</Text>
        {isProfessor && (
          <Text style={styles.hint}>Segure para editar</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(29, 209, 176, 0.12)',
  },
  cardInactive: {
    opacity: 0.55,
    borderColor: '#333',
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    gap: 4,
  },
  badgePublic: { backgroundColor: '#0F2D2A' },
  badgePrivate: { backgroundColor: '#2D1F3D' },
  badgeInactive: { backgroundColor: '#2D2000' },
  badgeText: { fontSize: 11, fontWeight: '600' },
  badgeTextPublic: { color: '#1DD1B0' },
  badgeTextPrivate: { color: '#A78BFA' },
  badgeTextInactive: { color: '#FBBF24' },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
    lineHeight: 22,
  },
  preview: {
    fontSize: 13,
    color: '#808080',
    lineHeight: 19,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  date: {
    fontSize: 11,
    color: '#4A4A4A',
  },
  hint: {
    fontSize: 11,
    color: '#333',
    marginLeft: 'auto',
  },
});
