import React from 'react';
import { PostCard } from '../../entities/post/ui/PostCard';

interface Post {
  id: string;
  title: string;
  content: string;
}

const posts: Post[] = [
  {
    id: '1',
    title: 'Первый пост',
    content: 'Это содержимое первого поста',
  },
  {
    id: '2',
    title: 'Второй пост',
    content: 'Это содержимое второго поста',
  },
  {
    id: '3',
    title: 'Третий пост',
    content: 'Это содержимое третьего поста ',
  },
];

export const PostList: React.FC = () => {
  return (
    <section style={{ padding: '1rem' }}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </section>
  );
};
