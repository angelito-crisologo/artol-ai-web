import { useState } from 'react';
import Link from 'next/link';
import { MdCheck } from 'react-icons/md';
import { FaChevronDown } from 'react-icons/fa';

// Helper: Pricing Card
function PricingCard({ title, price, target, features, isMostPopular = false }) {
  const cardClasses = isMostPopular
    ? 'bg-primary-600 text-white border-4 border-secondary-500'
    : 'bg-white text-gray-900 shadow-lg';
  const priceColor = isMostPopular ? 'text-white' : 'text-primary-600';
  const buttonClasses = isMostPopular
    ? 'bg-secondary-500 text-primary-900 hover:bg-secondary-400'
    : 'bg-primary-600 text-white hover:bg-primary-700';

  return (
    <div
      className={`rounded-xl p-8 w-full max-w-sm flex flex-col ${cardClasses} transform transition-transform hover:scale-105`}
    >
      {isMostPopular && (
        <span className="bg-secondary-500 text-primary-900 text-xs font-bold px-4 py-1 rounded-full self-start mb-4">
          MOST POPULAR
        </span>
      )}
      <h3 className="text-2xl font-bold">{title}</h3>
      <div className="mt-2">
        <span className={`text-5xl font-extrabold ${priceColor}`}>{price}</span>
        {price !== 'Contact Us' && (
          <span className="text-lg opacity-70">/ month</span>
        )}
      </div>
      <p className="mt-4 text-lg opacity-90">{target}</p>
      <hr className="my-6 opacity-30" />
      <ul className="space-y-3 flex-grow">
        {features.map((feature) => (
          <li key={feature} className="flex items-center">
            <MdCheck className="text-secondary-500 h-5 w-5 mr-3" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <a
        href="#"
        className={`block w-full text-center mt-8 px-6 py-3 rounded-lg font-semibold text-lg ${buttonClasses} transition-colors`}
      >
        {price === 'Contact Us' ? 'Contact Sales' : 'Get Started'}
      </a>
    </div>
  );
}

// Helper: Feature Row
function FeatureRow({ feature, freelancer, business, enterprise }) {
  return (
    <tr className="border-b border-gray-200">
      <td className="py-4 px-2 font-semibold text-gray-800">{feature}</td>
      <td className="py-4 px-2 text-center text-gray-600">{freelancer}</td>
      <td className="py-4 px-2 text-center text-gray-600">{business}</td>
      <td className="py-4 px-2 text-center text-gray-600">{enterprise}</td>
    </tr>
  );
}

// Helper: FAQ Item
function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-5"
      >
        <span className="text-xl font-semibold text-left text-gray-800">{question}</span>
        <FaChevronDown
          className={`h-5 w-5 text-primary-600 transform transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="pb-5 pr-10 text-gray-600 text-lg">
          {answer}
        </div>
      )}
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      {/* 1. Headline */}
      <section className="py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary-900">
          Simple, Transparent Pricing.
        </h1>
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary-900">
          No Surprises.
        </h1>
      </section>

      {/* 2. Pricing Tiers */}
      <section className="bg-gray-100 py-20 px-6">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center items-stretch gap-8">
            <PricingCard
              title="Freelancer"
              price="₱5,000"
              target="Individual architects or project managers."
              features={[
                'Up to 2 active projects',
                'Includes Agent/req',
                'Includes Agent/des',
              ]}
            />
            <PricingCard
              title="Business"
              price="₱15,000"
              target="Small construction companies."
              features={[
                'Up to 10 active projects',
                'All Agents included',
                'Team collaboration features',
              ]}
              isMostPopular={true}
            />
            <PricingCard
              title="Enterprise"
              price="Contact Us"
              target="Larger firms with custom needs."
              features={[
                'Unlimited projects',
                'Dedicated support',
                'Custom integrations',
              ]}
            />
          </div>
        </div>
      </section>

      {/* 3. Feature Comparison */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-800 text-center mb-10">
            Feature Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="border-b-2 border-gray-300">
                <tr>
                  <th className="py-3 px-2 text-left text-lg font-bold text-primary-900">Feature</th>
                  <th className="py-3 px-2 text-center text-lg font-bold text-primary-900">Freelancer</th>
                  <th className="py-3 px-2 text-center text-lg font-bold text-primary-900">Business</th>
                  <th className="py-3 px-2 text-center text-lg font-bold text-primary-900">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                <FeatureRow feature="Active Projects" freelancer="2" business="10" enterprise="Unlimited" />
                <FeatureRow feature="Agent/req" freelancer="✓" business="✓" enterprise="✓" />
                <FeatureRow feature="Agent/des" freelancer="✓" business="✓" enterprise="✓" />
                <FeatureRow feature="Agent/est" freelancer="—" business="✓" enterprise="✓" />
                <FeatureRow feature="Agent/sched" freelancer="—" business="✓" enterprise="✓" />
                <FeatureRow feature="Agent/mon" freelancer="—" business="✓" enterprise="✓" />
                <FeatureRow feature="Agent/wrap" freelancer="—" business="✓" enterprise="✓" />
                <FeatureRow feature="Team Collaboration" freelancer="—" business="✓" enterprise="✓" />
                <FeatureRow feature="Dedicated Support" freelancer="—" business="—" enterprise="✓" />
                <FeatureRow feature="Custom Integrations" freelancer="—" business="—" enterprise="✓" />
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. FAQ Section */}
      <section className="bg-gray-100 py-20 px-6">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-800 text-center mb-10">
            Frequently Asked Questions
          </h2>
          <FaqItem
            question="Can I cancel anytime?"
            answer="Yes, you can cancel your subscription at any time. You will retain access to your plan's features until the end of your billing cycle."
          />
          <FaqItem
            question="What happens if I go over my project limit?"
            answer="If you need more active projects than your current plan allows, you can easily upgrade to a higher tier at any time. Your billing will be prorated."
          />
          <FaqItem
            question="Do you offer a free trial?"
            answer="Yes! We offer a 14-day free trial on our Business plan so you can experience the full power of ArTol.AI. No credit card required."
          />
        </div>
      </section>

      {/* 5. Final CTA */}
      <section className="bg-primary-600 text-white py-20 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Get Started?
        </h2>
        <Link
          href="/signup"
          className="mt-8 inline-block bg-secondary-500 text-primary-900 font-bold text-lg px-8 py-3 rounded-lg shadow-xl hover:bg-secondary-400 transition-colors"
        >
          Start Your 14-Day Free Trial
        </Link>
      </section>
    </>
  );
}