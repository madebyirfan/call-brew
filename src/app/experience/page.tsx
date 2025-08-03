'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function ExperiencePage() {
  return (
    <div className="bg-white text-gray-900">
      {/* Header */}
      <header className="bg-[#141414] text-white px-6 py-4 flex justify-between items-center shadow-md sticky top-0 z-50">
        <h1 className="font-bold text-lg">CallBrew – Your Coffee Experience</h1>
        <nav className="hidden md:flex space-x-6">
          <Link href="#" className="hover:underline">Home</Link>
          <Link href="#" className="hover:underline">Features</Link>
          <Link href="#" className="hover:underline">Pricing</Link>
          <Link href="#" className="hover:underline">Download App</Link>
        </nav>
        <Link href="#" className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded">Get Started Now</Link>
      </header>

      {/* Hero Section */}
      <section className="bg-[#141414] text-white px-6 py-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Brew Your Perfect Cup with Ease!</h2>
        <p className="max-w-xl mx-auto text-lg mb-6">Discover the ultimate coffee ordering app that seamlessly connects you to your favorite local cafés.</p>
        <div className="flex justify-center space-x-4">
          <Link href="#" className="bg-white text-black px-5 py-2 rounded hover:bg-gray-100">Learn More</Link>
          <Link href="#" className="bg-orange-500 text-white px-5 py-2 rounded hover:bg-orange-600">Get Started Now</Link>
        </div>
      </section>

      {/* Coffee Mug Image Section */}
      <section className="bg-white text-center py-12 px-6">
        <Image src="/images/coffee-cup.png" alt="Coffee Cup" width={300} height={300} className="mx-auto rounded-md shadow" />
        <h3 className="text-xl font-semibold mt-6">Welcome to the Future of Coffee Ordering</h3>
        <p className="mt-2 text-gray-700 max-w-lg mx-auto">Experience the convenience of ordering your favorite coffee with just a scan and a tap.</p>
        <Link href="#" className="inline-block mt-4 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded">Start Ordering Now!</Link>
      </section>

      {/* Features Grid */}
      <section className="bg-[#f9f9f9] py-16 px-6">
        <div className="text-center mb-10">
          <h4 className="text-xl font-bold mb-2">Discover the Ultimate Coffee App</h4>
        </div>
        <div className="grid md:grid-cols-4 gap-6 text-center">
          {[
            { title: 'Scan & Order', desc: 'Quickly place your coffee order by scanning QR codes.' },
            { title: 'Customize & Enjoy', desc: 'Choose your favorite type of coffee and customize it to perfection.' },
            { title: 'Convenient & Quick', desc: 'Order from your nearest café with no need for payment upfront.' },
            { title: 'Affordable Pricing', desc: 'Explore our flexible pricing for every type of coffee lover.' },
          ].map((f, i) => (
            <div key={i} className="p-6 bg-white rounded shadow hover:shadow-lg transition-shadow">
              <h5 className="font-bold mb-2">{f.title}</h5>
              <p className="text-sm text-gray-700">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16 px-6 text-center">
        <h4 className="text-2xl font-bold mb-6">Sip & Save with Our Plans</h4>
        <div className="flex justify-center space-x-4 mb-8">
          <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100">Monthly</button>
          <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100">Yearly</button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: 'Free Plan',
              price: '$0',
              desc: 'For Personal Use Only',
              features: [
                'QR Code Ordering',
                'Customization Options',
                'Exclusive Offers',
                'No Payment Required',
              ],
              button: 'Get Started for Free',
            },
            {
              name: 'Pro Plan',
              price: '$12',
              desc: 'For Teams & Groups',
              features: [
                'Priority Support',
                'Advanced Features',
                'Team Collaboration',
                'Enhanced Security',
              ],
              button: 'Upgrade to Pro',
            },
            {
              name: 'Enterprise Plan',
              price: 'Custom',
              desc: 'For Organizations & Businesses',
              features: [
                'Dedicated Account Manager',
                'Tailored Solutions',
                'Integration Support',
                '24/7 Support',
              ],
              button: 'Contact Us to Begin',
            },
          ].map((plan, idx) => (
            <div key={idx} className="bg-white p-6 rounded shadow hover:shadow-xl transition-shadow">
              <h5 className="text-xl font-bold">{plan.name}</h5>
              <p className="text-2xl font-semibold my-2">{plan.price}</p>
              <p className="text-sm text-gray-600 mb-4">{plan.desc}</p>
              <ul className="text-sm text-left space-y-1 mb-4">
                {plan.features.map((f, i) => (
                  <li key={i}>✔ {f}</li>
                ))}
              </ul>
              <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600">
                {plan.button}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#f9f9f9] text-center py-16 px-6">
        <h4 className="text-xl font-bold mb-6">What Our Users Are Saying</h4>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded shadow">
            <p className="mb-2">⭐⭐⭐⭐⭐</p>
            <p className="text-sm text-gray-700">I absolutely love the convenience of this coffee app! The coffee quality is exceptional.</p>
            <p className="text-xs text-gray-500 mt-2">– slack</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <p className="mb-2">⭐⭐⭐⭐⭐</p>
            <p className="text-sm text-gray-700">This app has transformed how I enjoy coffee. No upfront payment – perfect for busy mornings.</p>
            <p className="text-xs text-gray-500 mt-2">– stripe</p>
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-16 text-center px-6">
        <h4 className="text-xl font-bold mb-2">Get Started With CallBrew Today!</h4>
        <p className="mb-4 text-gray-700">Download the app to explore coffee shops and order coffee effortlessly.</p>
        <div className="flex justify-center space-x-4">
          <Image src="/images/apple-download-app.png" alt="App Store" width={120} height={40} />
          <Image src="/images/google-play.png" alt="Google Play" width={120} height={40} />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#f9f9f9] py-16 px-6">
        <h4 className="text-xl font-bold text-center mb-8">Frequently Asked Questions</h4>
        <div className="max-w-3xl mx-auto space-y-4">
          {[
            {
              q: 'How does the coffee ordering process work?',
              a: 'You scan a QR code, select your drink, and confirm. Its that simple.',
            },
            {
              q: 'Can I place an order without payment?',
              a: 'Yes. Simply select your drink and confirm your order. You pay at the café.',
            },
            {
              q: 'What types of coffee can I order?',
              a: 'Espressos, lattes, cappuccinos, and seasonal specials.',
            },
            {
              q: 'What are the pricing plans?',
              a: 'Monthly and yearly subscriptions with access to exclusive features.',
            },
            {
              q: 'How can I download the app?',
              a: 'From the App Store or Google Play. Just search "CallBrew".',
            },
            {
              q: 'Is there a trial or demo available?',
              a: 'Yes. We offer a free trial period for new users.',
            },
          ].map((faq, i) => (
            <details key={i} className="bg-white p-4 rounded shadow cursor-pointer">
              <summary className="font-medium">{faq.q}</summary>
              <p className="text-sm text-gray-700 mt-2">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#141414] text-white text-center text-sm py-6 px-6">
        <p className="mb-2">CallBrew – Brewed to Perfection &copy; 2025. All rights reserved.</p>
        <div className="space-x-4">
          <Link href="#" className="hover:underline">Contact Us</Link>
          <Link href="#" className="hover:underline">FAQ</Link>
          <Link href="#" className="hover:underline">Terms & Demo</Link>
        </div>
      </footer>
    </div>
  );
}
