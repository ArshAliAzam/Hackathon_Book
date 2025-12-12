import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import axios from 'axios'; // Import axios

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();

  const handleFullBookTranslate = async () => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      alert('Please sign in to translate the full book.');
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:8000/api/v1/translate-book',
        { target_language: 'ur-roman' }, // Specify Roman Urdu
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert(response.data.message + (response.data.download_link ? `\nDownload link: ${response.data.download_link}` : ''));
      console.log('Full book translation initiated:', response.data);
    } catch (error: any) {
      alert(`Full book translation failed: ${error.response?.data?.detail || error.message}`);
      console.error('Full book translation error:', error);
    }
  };

  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Docusaurus Tutorial - 5min ⏱️
          </Link>
          <button
            className="button button--primary button--lg"
            onClick={handleFullBookTranslate}
            style={{ marginLeft: '10px' }}
          >
            Translate Full Book to Roman Urdu
          </button>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Description will go into a meta tag in <head />">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
