import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';

export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>
          A perfect website, for me, is defined by how its logic works behind the scenes. I enjoy understanding how databases, user authentication, and core functionality are structured and connected.
        </p>
        <p>
          I’m eager to learn more about Laravel because of its elegant, expressive syntax, strong developer experience, and comprehensive built-in tools that simplify backend development.
        </p>
        <p>
          I’m fascinated by how APIs work in modern websites—how they handle requests, process data, and connect different systems to power dynamic functionality.
        </p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>        
      </section>
    </Layout>
  );
}