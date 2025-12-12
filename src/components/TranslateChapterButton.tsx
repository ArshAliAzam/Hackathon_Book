import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useLocation } from '@docusaurus/router';
import axios from 'axios';

interface TranslateChapterButtonProps {
  label?: string;
  targetLanguage: 'ur' | 'en'; // Assuming 'ur' for Urdu and 'en' for English
}

function TranslateChapterButton({ label = 'Translate to Urdu', targetLanguage = 'ur' }: TranslateChapterButtonProps): JSX.Element {
  const {
    siteConfig: { customFields },
  } = useDocusaurusContext();
  const location = useLocation();

  const handleTranslate = async () => {
    const chapterId = location.pathname.split('/').pop(); // Extract chapter ID from URL
    if (!chapterId) {
      alert('Could not determine chapter ID.');
      return;
    }

    const token = localStorage.getItem('access_token');
    if (!token) {
      alert('Please sign in to translate chapters.');
      return;
    }

    try {
      const response = await axios.post(
        `http://localhost:8000/api/v1/translate/${chapterId}`,
        { target_language: targetLanguage },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert(`Chapter translated to ${targetLanguage}! Content: 

` + response.data.content);
    } catch (error: any) {
      alert(`Translation failed: ${error.response?.data?.detail || error.message}`);
      console.error('Translation error:', error);
    }
  };

  return (
    <button
      onClick={handleTranslate}
      style={{
        backgroundColor: '#28a745', // Green color for translate button
        color: 'white',
        padding: '10px 15px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        margin: '10px 0',
      }}
    >
      {label}
    </button>
  );
}

export default TranslateChapterButton;
