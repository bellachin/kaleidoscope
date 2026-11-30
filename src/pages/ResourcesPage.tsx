import lockupB from '@/assets/resources/kaleidoscope-logo-lockup2b.png';
import lockupC from '@/assets/resources/kaleidoscope-logo-lockup2c.png';
import lockupD from '@/assets/resources/kaleidoscope-logo-lockup2d.png';
import logoMark from '@/assets/resources/kaleidoscope-logo.png';
import { CALENDAR_HREF, EVENTS_FUND_REQUEST_FORM_URL } from '@/lib/links';
import AboutHero from '@/components/about/AboutHero';
import ResourcesAccordion, {
  type ResourceSection,
} from '@/components/resources/ResourcesAccordion';
import {
  BulletList,
  Callout,
  CalloutLine,
  DetailList,
  InlineLink,
  Disclosure,
  LogoShowcase,
  NumberedList,
  CtaBar,
  Paragraph,
  Reminder,
  TagList,
  Topic,
} from '@/components/resources/ResourceBlocks';

// Placeholder content. Replace with Sanity query results.
// All hrefs are '#' until the real destinations are provided.
const hero = {
  heading: 'Resources',
  subtitle:
    'Explore our collection of guides, forms, and helpful materials designed to support Khoury student organizations. From funding applications and event planning guidelines to software resources, promotional opportunities, and important club information, find everything you need to navigate club operations and bring your ideas to life.',
};

const sections: readonly ResourceSection[] = [
  {
    id: 'start',
    title: 'Getting Started',
    subtitle: 'New to Kaleidoscope? Start here',
    icon: 'arrow',
    subsections: [
      { id: 'what-is', label: 'What is Kaleidoscope?' },
      { id: 'join', label: 'How can my club join?' },
      { id: 'now-what', label: 'My club is in! Now what?' },
    ],
    content: (
      <>
        <Topic id="sub-what-is" title="What is Kaleidoscope?">
          <Paragraph>
            Kaleidoscope is Khoury College’s Club Council. We are a student-run Khoury Dean’s Office
            program that helps bridge the gap between the clubs and the university. As the first
            contact for clubs looking for support and resources from Khoury, we provide funds, make
            connections, and promote clubs and club events to students. As Khoury College’s first
            contact when looking to connect with students, we market opportunities to club leaders,
            provide contacts, disseminate important updates, and advise on event planning.
          </Paragraph>
          <Paragraph>
            Kaleidoscope is advised by Dr. Mark Fontenot, Khoury’s Assistant Dean of Student
            Experience.
          </Paragraph>
        </Topic>

        <Topic id="sub-join" title="How can my club join?">
          <Paragraph>
            <strong>Fill out the recognition form!</strong> Recognition Form: responses are closed.
          </Paragraph>
          <Paragraph>
            Please make sure all club leadership is on the Slack and our mailing list! If they are
            not, email{' '}
            <a href="mailto:kaleidoscope@northeastern.edu">kaleidoscope@northeastern.edu</a> and we
            will get you set up.
          </Paragraph>
        </Topic>

        <Topic id="sub-now-what" title="My club is in Kaleidoscope! Now what?">
          <Topic title="Step 1: Club Contacts" level="step">
            <Paragraph>Make sure the whole e-board is in the Slack and mailing list.</Paragraph>
            <Reminder label="Important">
              keep your club’s contacts up to date. If the e-board changes in the middle of the
              year, please fill out the <a href="#">Club Contacts Form</a> to update us.
            </Reminder>
          </Topic>

          <Topic title="Step 2: What is your Kaleidoscope classification?" level="step">
            <Topic title="Khoury Clubs & Organizations" level="minor">
              <Paragraph>
                Organizations started in Khoury or who have a faculty / staff advisor in Khoury are
                considered Khoury orgs. Khoury orgs are eligible for all resources available through
                Kaleidoscope, including the Kaleidoscope Annual Grant.
              </Paragraph>
            </Topic>
            <Topic title="Khoury-Affiliated Clubs & Organizations" level="minor">
              <Paragraph>
                Organizations with a large share of membership being Khoury students or providing an
                explicit benefit to the Khoury student community are considered Khoury-Affiliated
                orgs. Khoury-Affiliated orgs are eligible for all resources including the
                Collaborative Events Fund but not the Annual Grant.
              </Paragraph>
            </Topic>
          </Topic>

          <Topic title="Step 3: All set!" level="step">
            <Paragraph>
              Benefits include a Khoury webpage, the Kaleidoscope Events Fund, the Khoury Club Fair
              and Newsletter, and Employer Connections.
            </Paragraph>
          </Topic>

          <Topic title="Maintaining Good Standing" level="step">
            <BulletList>
              <li>Attending every club council meeting.</li>
              <li>Participating in Fall and Spring Khoury Club Fairs.</li>
              <li>Submitting Events Fund Impact Summary for every event.</li>
              <li>Completing Impact Summary at the end of the year</li>
            </BulletList>
          </Topic>
        </Topic>
      </>
    ),
  },
  {
    id: 'council',
    title: 'Club Council',
    subtitle: 'Meeting format and attendance requirements',
    icon: 'calendar',
    content: (
      <>
        <Paragraph>
          Important info about the Kaleidoscope Club Council! Club council meetings are typically
          held 3 times each semester to bring together representatives from all
          Kaleidoscope-recognized organizations.
        </Paragraph>
        <Paragraph>
          We have catered dinner, a fun activity, share important updates and info from Kaleidoscope
          leadership, and have any discussion-oriented conversations among student leaders. This is
          an opportunity for your club’s representative to meet other club leaders and be a part of
          the Khoury club leaders community.
        </Paragraph>
        <Paragraph>
          Having <strong>at least 1 representative at all club council meetings is required</strong>{' '}
          to be in good standing with Kaleidoscope and be eligible for consideration to receive the
          Khoury annual grant.
        </Paragraph>
        <Reminder>
          at least one representative from each club must be present — it can be a general member!
        </Reminder>
        <InlineLink href={CALENDAR_HREF}>Check out our Calendar</InlineLink>
      </>
    ),
  },
  {
    id: 'funding',
    title: 'Funding & Sponsorship',
    navLabel: 'Funding & Sponsorship',
    subtitle: 'Grants, event funds, and how to request money',
    icon: 'wallet',
    subsections: [
      { id: 'events-fund', label: 'Collaborative Events Fund' },
      { id: 'annual-grant', label: 'Annual Grant' },
    ],
    content: (
      <>
        <Topic id="sub-events-fund" title="Collaborative Events Fund">
          <Paragraph>
            The Kaleidoscope Events Fund supports Kaleidoscope-recognized organizations putting on
            events to benefit the Khoury student community. Its goals:
          </Paragraph>
          <BulletList>
            <li>
              Support many organizations hosting a wide variety of events for the Khoury community
            </li>
            <li>
              Foster collaborations among Kaleidoscope-recognized organizations and with other
              Northeastern student organizations
            </li>
          </BulletList>

          <Topic title="Making a Request" level="card">
            <CtaBar
              text="Submit a response to our Events Fund Request Form."
              label="Request form"
              href={EVENTS_FUND_REQUEST_FORM_URL}
            />
            <Disclosure title="Timeline & Required Information" variant="plain">
              <DetailList
                title="Timeline:"
                items={[
                  { label: 'Goal', text: 'Submit 2 weeks ahead of the event.' },
                  {
                    label: 'Late requests',
                    text: 'Handled case by case, but typically still considered.',
                  },
                  {
                    label: 'Review time',
                    text: 'Allow at least 72 hours for the Kaleidoscope team to review.',
                  },
                ]}
              />
              <DetailList
                title="Required Information:"
                description="Answer these as best you can, and note where your org needs suggestions or guidance."
                items={[
                  { label: 'When and where', text: 'Full date, time, and location.' },
                  {
                    label: 'Orgs involved',
                    text: 'Which org is running point? Collaborations are highly encouraged!',
                  },
                  {
                    label: 'Expenses',
                    text: 'A breakdown of anticipated costs and the cost per anticipated attendee.',
                  },
                  {
                    label: 'Attendance',
                    text: 'How many students you expect, and how you estimated it.',
                  },
                  {
                    label: 'Advertising',
                    text: 'Platforms, content, and timeline. Submitting to the Khoury Website Event Calendar is required, and mention Kaleidoscope if you’re funded!',
                  },
                  {
                    label: 'Purpose and goals',
                    text: 'The impact you hope to have on the Khoury community.',
                  },
                  {
                    label: 'Worktag',
                    text: 'For clubs with an index. Transfers take time, so submit early or make sure your club can cover costs in the meantime.',
                  },
                ]}
              />
            </Disclosure>
          </Topic>

          <Topic title="Processing the Request" level="card">
            <Paragraph>
              Requests are reviewed in the order they are received. Decisions may consider:
            </Paragraph>
            <TagList
              items={[
                'Positive impact on the Khoury community',
                'Efficiency of proposed spending',
                'Availability of funds',
                'Your org’s history with Khoury funding',
                'Adherence to Events Fund guidelines',
              ]}
            />
            <Topic title="Deposit of funds" level="minor">
              <Paragraph>
                Funds are deposited into your org’s cash index, which every org recognized through
                the Center for Student Involvement (CSI) has through the Student Activities Business
                Office (SABO).
              </Paragraph>
              <Callout label="Heads up:">
                transfers typically take <strong>1–3 weeks</strong> to process.
              </Callout>
            </Topic>
            <Topic title="Reimbursements (orgs without a cash index)" level="minor">
              <Paragraph>
                Email{' '}
                <a href="mailto:kaleidoscope@northeastern.edu">kaleidoscope@northeastern.edu</a>{' '}
                with questions about your situation.
              </Paragraph>
              <NumberedList>
                <li>
                  <strong>Get approval first.</strong> Purchases must be approved by Kaleidoscope
                  before you buy. Tax is only reimbursable on travel and food.
                </li>
                <li>
                  <strong>Keep documentation:</strong> your full name, NU ID, email, home address,
                  and itemized receipts (required for purchases of $75 or more) that show the
                  payment method.
                </li>
                <li>
                  <strong>Request the form.</strong> After purchasing, email Kaleidoscope for a
                  reimbursement form, then fill it out and return it.
                </li>
              </NumberedList>
            </Topic>
          </Topic>

          <Topic title="Mentioning Kaleidoscope" level="card">
            <LogoShowcase
              note={
                <>
                  <CalloutLine>
                    Every funded event must acknowledge Kaleidoscope as a sponsor, in advertising
                    and at the event. A logo lockup is preferred; use the logo alone only in special
                    circumstances. Keep text clearly legible and at least as large as your other
                    text.
                  </CalloutLine>
                  <CalloutLine>
                    Choose one of the three. Feel free to use one that best fits with your event’s
                    advertising materials from a graphic design perspective. Include “Sponsored by”
                    where context is appropriate.
                  </CalloutLine>
                </>
              }
              reminder="(Ensure you also include text somewhere in your materials and mention at your event “Sponsored by Kaleidoscope”)"
              logos={[
                {
                  src: lockupB,
                  filename: 'kaleidoscope-logo-lockup-1.png',
                  alt: 'Kaleidoscope, Khoury College’s Club Council logo lockup, option 1',
                },
                {
                  src: lockupC,
                  filename: 'kaleidoscope-logo-lockup-2.png',
                  alt: 'Kaleidoscope, Khoury College’s Club Council logo lockup, option 2',
                },
                {
                  src: lockupD,
                  filename: 'kaleidoscope-logo-lockup-3.png',
                  alt: 'Kaleidoscope, Khoury College’s Club Council logo lockup, option 3',
                },
                {
                  src: logoMark,
                  filename: 'kaleidoscope-logo.png',
                  alt: 'Kaleidoscope logo',
                  small: true,
                },
              ]}
            />
            <Callout label="Tag us:">
              <strong>@nu.kaleidoscope</strong> and <strong>@khourycollege</strong> on Instagram,
              and Khoury College’s account on all other platforms.
            </Callout>
          </Topic>

          <Topic title="After the Event" level="card">
            <DetailList
              items={[
                {
                  label: 'Deadline',
                  text: (
                    <>
                      Submit the Impact Summary and pictures{' '}
                      <strong>within 21 days of the event</strong>, or your Events Fund eligibility
                      may be affected.
                    </>
                  ),
                },
                {
                  label: 'Impact Summary',
                  text: 'Actual attendance, actual expenses with receipts, and a reflection on how well your goals were achieved.',
                },
                {
                  label: 'Pictures',
                  text: 'At least 3–5 pictures showing what Kaleidoscope funding went into, attendees engaging with activities, and the overall event size. Use high-quality JPEG, JPG, or PNG files (no HEIC) and share them by email, Google Drive, or similar. Get verbal consent before photographing attendees.',
                },
              ]}
            />
            <Paragraph>
              You may be asked for more details if Khoury News wants to cover your event.
            </Paragraph>
          </Topic>
        </Topic>

        <Topic id="sub-annual-grant" title="Kaleidoscope Annual Grant">
          <Paragraph>
            All Kaleidoscope-recognized clubs are eligible for the Khoury Annual Grant. This year
            (26-27), the Annual Grant is <strong>$500</strong>.
          </Paragraph>

          <Topic title="How to use the annual grant" level="card">
            <Paragraph>
              $500 will be sent to the club’s cash index and can be used at their discretion.
            </Paragraph>
            <Paragraph>
              If a club is not CSI-recognized and does not yet have a cash index, a club member can
              be reimbursed up to $500 for the club. You can learn more about the reimbursement
              process on our Sponsored by Kaleidoscope page.
            </Paragraph>
          </Topic>

          <Topic title="How clubs are selected for the annual grant" level="card">
            <Paragraph>
              We judge clubs based on their participation in Kaleidoscope initiatives, including
              club councils, club fairs, and the Collaborative Events Fund. Along with active
              participation, we also take Khoury student community impact into account.
            </Paragraph>
          </Topic>
        </Topic>
      </>
    ),
  },
  {
    id: 'computing',
    title: 'Computing Resources',
    subtitle: 'Funding and access to tools like AWS for student-built software',
    icon: 'server',
    subsections: [
      { id: 'about', label: 'About' },
      { id: 'goals', label: 'Goals' },
      { id: 'requirements', label: 'Requirements' },
      { id: 'applicants', label: 'New Applicants' },
      { id: 'existing', label: 'Existing Projects' },
    ],
    content: (
      <>
        <Topic id="sub-about" title="About">
          <Paragraph>
            The computing resources fund aims to facilitate access and provide funding for computing
            resources, such as AWS, from Khoury for student-built software.
          </Paragraph>
        </Topic>

        <Topic id="sub-goals" title="Goals">
          <NumberedList>
            <li>Allow fair access to computing resources and industry standard tools.</li>
            <li>
              A more streamlined process of requesting and gaining approval for computing resources.
            </li>
            <li>Promote positive impacts from community projects.</li>
            <li>Provide infrastructure support to community projects.</li>
          </NumberedList>
        </Topic>

        <Topic id="sub-requirements" title="Requirements">
          <DetailList
            items={[
              {
                label: 'Mentioning Kaleidoscope',
                text: 'We request that Kaleidoscope be recognized as the sponsor. Please refer to Sponsored by Kaleidoscope for instructions and downloadable logos. Placing the logo lockup in the footer of both applications would suffice.',
              },
            ]}
          />
          <Reminder label="Documentation">
            Kaleidoscope reserves the right to request detailed financial, technical, or other
            documentation on the project to ensure responsible management and use of funds.
          </Reminder>
        </Topic>

        <Topic id="sub-applicants" title="New Applicants">
          <Paragraph>
            To apply to join the Kaleidoscope Computing Resources Fund, please send an email to{' '}
            <a href="mailto:kaleidoscope@northeastern.edu">kaleidoscope@northeastern.edu</a> with
            the answers to the following questions.
          </Paragraph>

          <Disclosure title="Logistics">
            <NumberedList>
              <li>What is your full name and Northeastern email address?</li>
              <li>What student organization is your project housed within? (n/a if independent)</li>
            </NumberedList>
          </Disclosure>

          <Disclosure title="Users">
            <NumberedList>
              <li>Who are the project’s users? Please clearly specify all major types of users.</li>
              <li>
                How many users does the application have? Please include a total for a given time
                period (daily / weekly / monthly / semesterly / yearly) and breakdowns by type.
              </li>
              <li>By what means is the user count determined? (user analytics, etc.)</li>
              <li>How does the project benefit these users?</li>
            </NumberedList>
          </Disclosure>

          <Disclosure title="Northeastern">
            <NumberedList>
              <li>
                How does it benefit the (Khoury) student community? What are the app’s goals for the
                year?
              </li>
              <li>How does this project benefit the students building the project?</li>
              <li>What is the makeup of the students building the project?</li>
              <li>
                What are the current costs of running the application? How much do you receive in
                funds per semester/year?
              </li>
              <li>What are the impacts of the funds received?</li>
              <li>
                How are you ensuring the app meets minimum standards for user accessibility? You may
                take reference from Northeastern’s resources on digital accessibility and web design
                accessibility.
              </li>
            </NumberedList>
          </Disclosure>
        </Topic>

        <Topic id="sub-existing" title="Existing Projects">
          <Topic title="Impact Summary" level="card">
            <Paragraph>
              We would like to give the earliest possible notice that we need the team to draft and
              submit a 1-2 page report detailing the impact the application has had on the Khoury
              community over the past academic year by <strong>April 27th</strong>.
            </Paragraph>
            <Paragraph>
              Please use the{' '}
              <a
                href="https://docs.google.com/document/d/1wwIS0W-r8lmMnEY73ljnblZ-V0oYz8_VYf780YnwXDY/edit"
                target="_blank"
                rel="noopener noreferrer"
              >
                Husker project impact summary
              </a>{' '}
              as an example. The impact report should include an overview of the project, technical
              components, impacts, and a breakdown of costs.
            </Paragraph>
          </Topic>
        </Topic>
      </>
    ),
  },
  {
    id: 'promote',
    title: 'Promote Your Events',
    subtitle: 'Get the word out on Instagram and Khoury channels',
    icon: 'camera',
    content: (
      <BulletList>
        <li>
          Follow us on Instagram <strong>@nu.kaleidoscope</strong> — we’ll repost your event!
        </li>
        <li>
          Advertise any event through the <a href="#">Khoury Website Event Calendar Form</a>.
        </li>
        <li>
          Want to update your club info on the <a href="#">Khoury Club Webpage</a>? Contact Khoury
          Website Editor Liz Leaver (
          <a href="mailto:e.leaver@northeastern.edu">e.leaver@northeastern.edu</a>).
        </li>
      </BulletList>
    ),
  },
  {
    id: 'careers',
    title: 'Employer Connections',
    subtitle: 'Working with companies and recruiters',
    icon: 'briefcase',
    content: (
      <>
        <Paragraph>
          Are you a club looking to bring in industry speakers? Do you want to establish connections
          with a company? Want to bring employment opportunities to your club members?
        </Paragraph>
        <Paragraph>
          Contact{' '}
          <a href="mailto:Khoury-partners@northeastern.edu">Khoury-partners@northeastern.edu</a> and{' '}
          <a href="mailto:kaleidoscope@northeastern.edu">kaleidoscope@northeastern.edu</a> for all
          that and more!
        </Paragraph>
      </>
    ),
  },
  {
    id: 'contact',
    title: 'Contact & Feedback',
    subtitle: 'Reach the Kaleidoscope team or tell us how we’re doing',
    icon: 'chat',
    content: (
      <DetailList
        items={[
          { label: 'Slack', text: <a href="#">Khoury Community Slack</a> },
          {
            label: 'Email',
            text: <a href="mailto:kaleidoscope@northeastern.edu">kaleidoscope@northeastern.edu</a>,
          },
          { label: 'Mailing list', text: 'Slack or email us to join.' },
          {
            label: 'Feedback',
            text: (
              <>
                <a href="#">Anonymous Feedback Form</a>. Let us know how we’re doing and what you
                want to see!
              </>
            ),
          },
        ]}
      />
    ),
  },
];

export default function ResourcesPage() {
  return (
    <main className="resources-page">
      <AboutHero {...hero} wide />
      <ResourcesAccordion sections={sections} />
    </main>
  );
}
