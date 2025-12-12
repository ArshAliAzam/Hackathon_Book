import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useLocation } from '@docusaurus/router';
import axios from 'axios';

interface PersonalizeChapterButtonProps {
  label?: string;
}

function PersonalizeChapterButton({ label = 'Personalize Chapter' }: PersonalizeChapterButtonProps): JSX.Element {
  const {
    siteConfig: { customFields },
  } = useDocusaurusContext();
  const location = useLocation();

  const handlePersonalize = async () => {
    const chapterId = location.pathname.split('/').pop(); // Extract chapter ID from URL
    if (!chapterId) {
      alert('Could not determine chapter ID.');
      return;
    }

    const token = localStorage.getItem('access_token');
    if (!token) {
      alert('Please sign in to personalize chapters.');
      return;
    }

    try {
      const response = await axios.post(
        `http://localhost:8000/api/v1/personalize/${chapterId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      // Here you would typically update the UI with the personalized content
      // For now, we'll just log it or show an alert.
      alert('Chapter personalized! Content: \n\n' + response.data.content);
    } catch (error: any) {
      alert(`Personalization failed: ${error.response?.data?.detail || error.message}`);
      console.error('Personalization error:', error);
    }
  };

  return (
    <button
      onClick={handlePersonalize}
      style={{
        backgroundColor: '#007bff',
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

export default PersonalizeChapterButton;