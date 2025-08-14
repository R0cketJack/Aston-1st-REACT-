import React, { useState } from 'react';
import { ThemeProvider } from '../shared/lib/theme/ThemeContext';
import { ThemeSwitcher } from '../features/ThemeSwitcher/ui/ThemeSwitcher';
import { Modal } from '../shared/ui/Modal/Modal';
import { Button } from '../shared/ui/Button/Button';

export const App: React.FC = () => {
  const [isModalOpen, setModalOpen] = useState(false);

  return (
    <ThemeProvider>
      <header>
        <ThemeSwitcher />
        <Button onClick={() => setModalOpen(true)}>О проекте</Button>
      </header>
      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)}>
        <h1>Информация о проекте</h1>
        <p>Здесь вы можете добавить информацию о вашем проекте.</p>
      </Modal>
    </ThemeProvider>
  );
};
