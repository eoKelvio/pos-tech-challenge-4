import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import api from '../api/api';
import { CreatePostDto, Post, UpdatePostDto } from '../types/Post';

export const usePublicPosts = () =>
  useQuery<Post[]>({
    queryKey: ['posts', 'public'],
    queryFn: async () => (await api.get('/posts')).data,
  });

export const useAllPosts = (enabled = true) =>
  useQuery<Post[]>({
    queryKey: ['posts', 'all'],
    queryFn: async () => (await api.get('/posts/all')).data,
    enabled,
  });

export const useSearchPosts = (title: string) =>
  useQuery<Post[]>({
    queryKey: ['posts', 'search', title],
    queryFn: async () => (await api.get('/posts/search', { params: { title } })).data,
    enabled: title.trim().length > 0,
  });

export const useCreatePost = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreatePostDto) => api.post<Post>('/posts', data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['posts'] }),
  });
};

export const useUpdatePost = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdatePostDto }) =>
      api.put<Post>(`/posts/${id}`, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['posts'] }),
  });
};

export const useDeletePost = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api.delete(`/posts/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['posts'] }),
  });
};
