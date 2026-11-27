import React from 'react';

export const TermsContent = () => (
  <div className="space-y-8">
    <section className="space-y-4">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">1. Products & Pricing</h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        All products listed are subject to availability. We reserve the right to modify prices, descriptions, or discontinue items without notice. Due to the nature of luxury jewelry, slight variations in color, weight, or finish may occur.
      </p>
    </section>
    <section className="space-y-4">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">2. Orders & Verification</h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        We reserve the right to refuse or cancel any order. High-value acquisitions may require additional identity verification or bank-verified payment confirmation.
      </p>
    </section>
    <section className="space-y-4">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">3. Secure Payments</h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        All transactions are processed through encrypted gateways. You are responsible for providing accurate billing information and ensuring you are the authorized holder of the payment method.
      </p>
    </section>
    <section className="space-y-4">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">4. Shipping & Risk</h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        Risk of loss and title for all pieces pass to you upon delivery to the carrier. Lustrax is not liable for logistics delays caused by third parties or customs.
      </p>
    </section>
    <section className="space-y-4">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">5. Intellectual Property</h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        All designs, photography, and text are the exclusive property of Lustrax Jewelries. Unauthorized use is strictly prohibited.
      </p>
    </section>
    <section className="space-y-4">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">6. Governing Law</h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        These terms are governed by the laws of the Federal Republic of Nigeria.
      </p>
    </section>
  </div>
);

export const RefundContent = () => (
  <div className="space-y-8">
    <section className="space-y-4">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">1. Eligibility (3-Day Rule)</h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        Returns are accepted within 3 days of delivery. The item must be unused, in its original pristine condition, and with all security tags intact.
      </p>
    </section>
    <section className="space-y-4">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">2. Non-Returnable Items</h3>
      <ul className="list-disc pl-5 text-sm text-gray-500 space-y-2">
        <li>Customized or engraved jewelry.</li>
        <li>Earrings (for hygiene reasons).</li>
        <li>Items marked as "Final Sale".</li>
        <li>Resized or altered pieces.</li>
      </ul>
    </section>
    <section className="space-y-4">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">3. Inspection Protocol</h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        All returns undergo expert inspection. We reserve the right to reject returns showing signs of wear, damage, or tampering.
      </p>
    </section>
    <section className="space-y-4">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">4. Process & Timeline</h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        Once approved, refunds are processed to the original payment method within 5–10 business days.
      </p>
    </section>
    <section className="space-y-4">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">5. Damaged Items</h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        Contact us within 24 hours of delivery with photographic evidence for damaged or incorrect items.
      </p>
    </section>
  </div>
);

export const PrivacyPolicyContent = () => (
  <div className="space-y-8 text-gray-600 leading-relaxed">
    <section className="space-y-3">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">1. Overview</h3>
      <p className="text-sm">
        At Lustrax Jewelries ("we", "our", or "us"), accessible from https://lustrax-jewelries.com, protecting the privacy and personal data of our clients and visitors is of paramount importance. This Privacy Policy details the types of personal information collected, how it is used, processed, and safeguarded when you access our website or make a purchase.
      </p>
    </section>

    <section className="space-y-3">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">2. Information We Collect</h3>
      <p className="text-sm">We collect information to deliver our services, process acquisitions, and improve user experience:</p>
      <ul className="list-disc pl-5 text-sm space-y-2">
        <li><strong>Account & Contact Information:</strong> Name, email address, phone number, and delivery address provided during registration or checkout.</li>
        <li><strong>Authentication Information:</strong> If you sign in via Google OAuth or third-party providers, we receive basic authentication tokens (such as your name, email address, and profile picture) to verify your identity.</li>
        <li><strong>Payment & Transaction Information:</strong> Order references, items purchased, and transaction amounts. Payment card details are handled directly by PCI-DSS compliant processors (e.g. Paystack) and are never stored on our servers.</li>
        <li><strong>Device & Browsing Data:</strong> IP address, browser type, operating system, and interaction metrics collected automatically via cookies.</li>
      </ul>
    </section>

    <section className="space-y-3">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">3. How We Use Your Information</h3>
      <p className="text-sm">We process personal data strictly for legitimate operational purposes:</p>
      <ul className="list-disc pl-5 text-sm space-y-2">
        <li>To create and manage your customer account and authenticate your sign-in.</li>
        <li>To fulfill, verify, package, and deliver your jewelry orders.</li>
        <li>To send order confirmations, dispatch receipts, and tracking notifications.</li>
        <li>To respond to concierge inquiries, support requests, and service questions.</li>
        <li>To detect, prevent, and mitigate fraudulent transactions or unauthorized access.</li>
      </ul>
    </section>

    <section className="space-y-3">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">4. Third-Party Services & Data Sharing</h3>
      <p className="text-sm">
        We do not sell, trade, or rent your personal identification information to third parties. We share data solely with trusted service providers necessary for our operations:
      </p>
      <ul className="list-disc pl-5 text-sm space-y-2">
        <li><strong>Authentication & Database Providers:</strong> Supabase and Google OAuth for secure identity verification and data storage.</li>
        <li><strong>Payment Processors:</strong> Paystack for encrypted payment processing.</li>
        <li><strong>Email Dispatchers:</strong> Resend for delivering order confirmations, receipts, and fulfillment alerts.</li>
        <li><strong>Couriers & Logistics Partners:</strong> For safe physical transit and delivery of ordered jewelry pieces.</li>
      </ul>
    </section>

    <section className="space-y-3">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">5. Data Retention & Security</h3>
      <p className="text-sm">
        We implement industry-standard encryption, Row Level Security (RLS), and HTTPS protocols to ensure your data is safeguarded. Personal account data is retained only for as long as necessary to fulfill service commitments or comply with statutory legal requirements.
      </p>
    </section>

    <section className="space-y-3">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">6. Your Rights</h3>
      <p className="text-sm">
        Depending on your jurisdiction, you have the right to access, update, correct, or request deletion of your personal data. You may contact our data controller at any time to exercise these rights.
      </p>
    </section>

    <section className="space-y-3">
      <h3 className="text-lg font-bold text-charcoal uppercase tracking-tight">7. Contact Information</h3>
      <p className="text-sm">
        If you have questions regarding this Privacy Policy or data practices, please reach out via email at <span className="text-charcoal font-bold">concierge@lustrax-jewelries.com</span> or via our official WhatsApp concierge.
      </p>
    </section>
  </div>
);
