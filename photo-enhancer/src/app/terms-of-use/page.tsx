import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use - PhotoEnhancer AI',
  description: 'Please read our Terms of Use carefully before using the PhotoEnhancer AI website and services.',
};

export default function TermsOfUsePage() {
  return (
    <div className="max-w-4xl mx-auto prose lg:prose-xl">
      <h1>Terms of Use</h1>
      <p>Last updated: {new Date().toLocaleDateString()}</p>

      <h2>1. Agreement to Terms</h2>
      <p>
        By using our website and services, you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our services.
      </p>

      <h2>2. User Representations</h2>
      <p>
        By using the Site, you represent and warrant that: (1) all registration information you submit will be true, accurate, current, and complete; (2) you will maintain the accuracy of such information and promptly update such registration information as necessary; (3) you have the legal capacity and you agree to comply with these Terms of Use; (4) you are not a minor in the jurisdiction in which you reside; (5) you will not access the Site through automated or non-human means, whether through a bot, script or otherwise; (6) you will not use the Site for any illegal or unauthorized purpose; and (7) your use of the Site will not violate any applicable law or regulation.
      </p>

      <h2>3. User-Generated Content</h2>
      <p>
        You are solely responsible for the images you upload. You warrant that you own the rights to the images or have the necessary permissions to use and upload them. You agree not to upload any content that is illegal, defamatory, or infringes on the rights of any third party, including copyright, trademark, privacy, or other personal or proprietary rights.
      </p>

      <h2>4. Prohibited Activities</h2>
      <p>
        You may not access or use the Site for any purpose other than that for which we make the Site available. The Site may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.
      </p>

      <h2>5. Termination</h2>
      <p>
        We may suspend or terminate your account and refuse any and all current or future use of the Site for any reason at any time.
      </p>

      <h2>6. Governing Law</h2>
      <p>
        These Terms of Use and your use of the Site are governed by and construed in accordance with the laws of the jurisdiction in which our company is established, without regard to its conflict of law principles.
      </p>

      <h2>7. Contact Us</h2>
      <p>
        To resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at: support@photoenhancer.ai
      </p>
    </div>
  );
}
