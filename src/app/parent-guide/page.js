import InfoPage from '@/components/InfoPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Parent Guide: Screen Time Tips by Age',
  description:
    'Practical screen time tips for parents of children aged 0 to 10: how to watch together, talk about videos and set gentle limits.',
  path: '/parent-guide',
});

export default function ParentGuidePage() {
  return (
    <InfoPage
      badge="👨‍👩‍👧 For Families"
      badgeStyle={{ background: '#FEF3C7', color: '#92400E' }}
      title="Parent Guide to Healthy Digital Habits"
      intro="Screen time does not have to be a source of parent guilt. Chosen with intention and watched together, a video can lead to singing, talking and play. These are practical suggestions, not medical advice."
    >
      <div className="age-guide-grid">
        <div className="age-card">
          <div className="age-badge">Ages 0 to 2</div>
          <h3>Explore &amp; Move Together</h3>
          <p className="age-rec">Recommended: 15–30 min max, with a parent</p>
          <ul className="age-tips">
            <li>Focus on high-contrast gentle melodies (e.g. Twinkle Twinkle, Skidamarink)</li>
            <li>Avoid rapid jump cuts or loud sound effects</li>
            <li>Sing and clap along so the child connects video sounds to your warm voice</li>
          </ul>
        </div>

        <div className="age-card">
          <div className="age-badge" style={{ background: '#D1FAE5', color: '#065F46' }}>Ages 2 to 5</div>
          <h3>Language &amp; Social Routines</h3>
          <p className="age-rec">Recommended: Up to 1 hour daily</p>
          <ul className="age-tips">
            <li>Choose songs that model hygiene and morning habits (e.g. Brush Your Teeth, Clean Up)</li>
            <li>Pause and ask predictive questions: &quot;What animal do you think comes next?&quot;</li>
            <li>Connect concepts to real life: count 5 real apples after watching counting videos</li>
          </ul>
        </div>

        <div className="age-card">
          <div className="age-badge" style={{ background: '#EDE9FE', color: '#5B21B6' }}>Ages 6 to 10</div>
          <h3>Curiosity &amp; World Discovery</h3>
          <p className="age-rec">Recommended: 1 to 1.5 hours daily</p>
          <ul className="age-tips">
            <li>Encourage science, biology, and solar system videos (e.g. StoryBots, SciShow Kids)</li>
            <li>Encourage children to explain what they learned in their own words</li>
            <li>Establish screen-free bedroom zones before sleep</li>
          </ul>
        </div>
      </div>

      <div className="info-content-block">
        <h2 className="info-section-heading">🌟 3 Gold Rules for Co-Viewing</h2>
        <div className="pillars-grid">
          <div className="pillar-item">
            <span className="pillar-icon">🗣️</span>
            <h3>Talk About What You See</h3>
            <p>Narrate actions, label emotions (&quot;Look, the little monkey feels sad!&quot;), and expand their vocabulary organically.</p>
          </div>

          <div className="pillar-item">
            <span className="pillar-icon">🕺</span>
            <h3>Make It Physical</h3>
            <p>When the video asks to jump like a kangaroo or freeze, jump and freeze together! Movement prevents passive trance-like viewing.</p>
          </div>

          <div className="pillar-item">
            <span className="pillar-icon">⏰</span>
            <h3>Set Clear Gentle Boundaries</h3>
            <p>Use visual countdown timers: &quot;We are going to watch 2 songs, then it&apos;s time for lunch!&quot; Children thrive on predictable transitions.</p>
          </div>
        </div>
      </div>
    </InfoPage>
  );
}
