import { profileContent } from '@/content/profile';
import { oktaRecognition, resumeData, resumeSkillGroups } from '@/data/resume';
import { decodeEmailHref } from '@/lib/email';
import styles from './print.module.css';

const { contact, summary, experience, education } = resumeData;
const [identity, strategy, building] = resumeSkillGroups;

export function PrintResume() {
  return (
    <article className={styles.sheet} data-resume-print>
      <header>
        <div className={styles.masthead}>
          <h1>{profileContent.name}</h1>
          <p>{profileContent.role}</p>
        </div>
        <div className={styles.contact}>
          <span>{profileContent.location}</span>
          <a href={decodeEmailHref(contact.email)}>{contact.email}</a>
          <a href={contact.linkedin}>{contact.linkedin.replace('https://www.', '')}</a>
          <a href={contact.website}>{new URL(contact.website).hostname}</a>
        </div>
        <p className={styles.summary}>{summary}</p>
      </header>
      <section>
        <h2>Experience</h2>
        {experience.slice(0, 3).map(({ company, roles, bullets }) => (
          <section key={company} className={styles.job}>
            {roles.map(({ title, startDate, endDate }, index) => (
              <div key={startDate} className={styles.role}>
                {index === 0 && <h3>{company}</h3>}
                <strong>{title}</strong>
                <span>{startDate} - {endDate}</span>
              </div>
            ))}
            <ul>
              {company === 'Okta' && (
                <li><strong>{oktaRecognition.award}</strong> · {`${oktaRecognition.club} ${oktaRecognition.years.join(' and ')}`}</li>
              )}
              {bullets.slice(company === 'Okta' ? 1 : 0).map(bullet => <li key={bullet}>{bullet}</li>)}
            </ul>
          </section>
        ))}
      </section>
      <section>
        <h2>Technical skills</h2>
        <dl className={styles.skills}>
          <dt>Identity</dt>
          <dd>{identity.skills.slice(2, 5).join(' · ')}<br />{identity.skills.slice(5, 7).join(' · ')}</dd>
          <dt>Presales</dt>
          <dd>{strategy.skills[2]} · {building.skills[0]}<br />{building.skills.slice(1, 3).join(' · ')}</dd>
          <dt>Development</dt><dd>{building.skills.slice(4).join(' · ')}</dd>
        </dl>
      </section>
      <section>
        <h2>Education</h2>
        {education.map(({ institution, degree, field, dates }) => (
          <div key={institution} className={styles.role}>
            <strong>{institution.split(',')[0]}</strong>
            <p>{degree} in {field}</p>
            <span>{dates}</span>
          </div>
        ))}
      </section>
    </article>
  );
}
