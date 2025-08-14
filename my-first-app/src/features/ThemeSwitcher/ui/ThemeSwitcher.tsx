import React from 'react';
import { useTheme } from '../../../shared/lib/theme/ThemeContext';


export const ThemeSwitcher: React.FC = () => {
  const { toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme}>
      Переключить тему
    </button>
  );
};
