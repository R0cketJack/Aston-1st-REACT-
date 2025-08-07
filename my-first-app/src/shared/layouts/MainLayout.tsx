import React from "react";
import { Header } from '../../widgets/LayoutHeader/Header';
import { Footer } from '../../widgets/LayoutFooter/Footer';
import { PostList } from '../../widgets/PostList/PostList';

export const MainLayout: React.FC = () => {
    return (
        <div>
            <Header />
            <main>
                <PostList />
            </main>
            <Footer />
        </div>
    );
};