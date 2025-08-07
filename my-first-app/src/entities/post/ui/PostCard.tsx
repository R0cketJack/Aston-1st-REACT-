import React from 'react';

export interface Post {
  id: string;
  title: string;
  content: string;
}

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <article style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem' }}>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
    </article>
  );
};
