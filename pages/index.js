import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
import { getSortedPostsData } from '../lib/post';
import Link from 'next/link';
import Date from '../components/date';

export default function Home({ allPostsData }) {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>
          Hi, I'm <strong>Brian Noel M. Mendoza</strong>. I am a web development student who is just starting to learn how to build websites and web apps. I enjoy solving problems and turning ideas into something real on the screen.
        </p>
        <p>
          This is a sample website - you'll be building a site like this on our Next.js tutorial.
        </p>
      </section>

      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h2 className={utilStyles.headingLg}>Q&A</h2>
        <div style={{ marginBottom: '2rem' }}>
          <h3>When you think about a "perfect" website, are you more drawn to how it looks or how it works?</h3>
          <p>
            I am more drawn to how it looks. When I visit a website, the first thing I notice is the design, the colors, and how easy it is to move around. If a website looks good and feels smooth to use, I enjoy using it more. I think good design makes people want to stay and come back.
          </p>
        </div>
        <div style={{ marginBottom: '2rem' }}>
          <h3>Are there specific technologies or frameworks you are eager to learn?</h3>
          <p>
            I really want to learn React and Next.js because they help build fast and modern websites. I also want to learn Tailwind CSS because it makes styling pages easier and faster. These tools seem to be used a lot by real developers, so I want to get good at them.
          </p>
        </div>
        <div style={{ marginBottom: '2rem' }}>
          <h3>What is one specific feature you've seen on a modern website that you've always wondered how to build?</h3>
          <p>
            I always wondered how websites show a smooth loading animation between pages. When you click a link and the page transitions with a nice fade or slide effect instead of just snapping to a new page, it feels very professional. I want to learn how to build that.
          </p>
        </div>
      </section>

      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h2 className={utilStyles.headingLg}>Blog</h2>
        <ul className={utilStyles.list}>
          {allPostsData.map(({ id, date, title }) => (
            <li className={utilStyles.listItem} key={id}>
              <Link href={`/posts/${id}`}>{title}</Link>
              <br />
              <small className={utilStyles.lightText}>
                <Date dateString={date} />
              </small>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
}