import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../components/site-header';

const hiringHref = 'https://jeffsseafoodvt.com/jobs';
const phoneHref = 'tel:+18025246135';
const title = "Jobs at Jeff's | Saint Albans, Vermont";
const description = "Explore Line Cook and Dishwasher openings at Jeff's in downtown Saint Albans. View shifts, responsibilities, benefits, and how to apply.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website', images: ['/og.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
};

const openings = [
  {
    id: 'line-cook',
    title: 'Line Cook',
    schedule: 'AM & PM shifts · Full-time or part-time',
    experience: 'Kitchen experience preferred.',
    duties: [
      'Prepare ingredients and follow kitchen standards for quality and timely service.',
      'Set up, clean, and close stations; keep the kitchen organized.',
      'Learn multiple stations and help teammates with a positive, respectful attitude.',
    ],
    applicationHref: `${hiringHref}#c2aa7ef8-d914-44bc-a2e5-0a376d9d4bb7`,
  },
  {
    id: 'dishwasher',
    title: 'Dishwasher',
    schedule: 'PM shifts',
    experience: 'No experience required. Training available for the right person.',
    duties: [
      'Wash and put away dishes, keeping your station clean and organized.',
      'Help close the kitchen: sweep, mop, and clean equipment.',
      'Support teammates and bring a positive, respectful attitude.',
    ],
    applicationHref: `${hiringHref}#1e50ef31-1dc3-4fac-86f0-e5e714f8900e`,
  },
];

export default function Jobs() {
  return (
    <main id="main-content" className="jobs-page">
      <a className="skip-link" href="#open-positions">Skip to open positions</a>
      <SiteHeader isJobs />

      <section className="jobs-intro section-pad" aria-labelledby="jobs-title">
        <div>
          <Link className="text-link text-link-light" href="/">Back to Jeff&apos;s</Link>
          <h1 id="jobs-title">Join the team<br />at Jeff&apos;s.</h1>
          <p>We&apos;re hiring in downtown Saint Albans. Find your place in the kitchen with a fun, experienced team.</p>
          <a className="button button-light" href="#open-positions">View open positions</a>
        </div>
        <figure className="jobs-photo">
          <img src="/media/dining-room.jpg" alt="The dining room at Jeff's in downtown Saint Albans." width="1200" height="900" />
          <figcaption>65 North Main Street · Saint Albans, Vermont</figcaption>
        </figure>
      </section>

      <section className="jobs-openings section-pad" id="open-positions" aria-labelledby="openings-title">
        <div className="jobs-section-heading">
          <h2 id="openings-title">Open positions</h2>
          <p>Uniforms and paid time off are provided. The restaurant is closed Sundays and Mondays.</p>
        </div>
        {openings.map((job) => (
          <article className="job-opening" id={job.id} key={job.id} aria-labelledby={`${job.id}-title`}>
            <div className="job-summary">
              <h3 id={`${job.id}-title`}>{job.title}</h3>
              <p className="job-schedule">{job.schedule}</p>
              <p>{job.experience}</p>
            </div>
            <div className="job-details">
              <h4>What you&apos;ll do</h4>
              <ul>{job.duties.map((duty) => <li key={duty}>{duty}</li>)}</ul>
              <a className="button job-apply" href={job.applicationHref} target="_blank" rel="noreferrer">Apply for {job.title}</a>
            </div>
          </article>
        ))}
        <aside className="jobs-application" aria-labelledby="application-title">
          <h3 id="application-title">Ready to apply?</h3>
          <p>Apply buttons open the restaurant&apos;s hiring page in a new tab. Complete the form for your chosen role with your name, phone, and email. You can also attach a résumé.</p>
          <a className="text-link" href={hiringHref} target="_blank" rel="noreferrer">View the original job listings</a>
        </aside>
      </section>

      <footer className="jobs-footer">
        <Link className="wordmark" href="/" aria-label="Jeff's Maine Seafood home"><span>Jeff&apos;s</span><small>Maine Seafood</small></Link>
        <Link href="/#visit">Visit the restaurant</Link>
        <a href={phoneHref}>(802) 524-6135</a>
        <span>© {new Date().getFullYear()} Jeff&apos;s Maine Seafood</span>
      </footer>
    </main>
  );
}
