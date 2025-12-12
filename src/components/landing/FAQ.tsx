import { HelpCircle, Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Is Grademate free to use?",
    answer: "Yes! Grademate is completely free to download and use. We offer premium features for advanced users, but the core learning experience is available to everyone at no cost.",
  },
  {
    question: "What programming languages does the Code Runner support?",
    answer: "Our built-in Code Runner supports Java, Python, JavaScript, C++, C, and more. We're constantly adding new languages based on student demand. You can write, run, and debug code directly in the app.",
  },
  {
    question: "How does the AI explanation feature work?",
    answer: "Our AI assistant uses advanced language models to break down complex concepts into simple, easy-to-understand explanations. Just tap 'AI Explain' on any post or ask a question, and you'll get instant, personalized explanations with examples.",
  },
  {
    question: "Can I use Grademate offline?",
    answer: "Yes! Many features work offline including viewing saved posts, writing code, and accessing downloaded content. AI explanations and community features require an internet connection.",
  },
  {
    question: "Is my data safe and private?",
    answer: "Absolutely. We take privacy seriously. Your personal data is encrypted and never sold to third parties. You control what you share on your profile, and you can delete your account and data at any time.",
  },
  {
    question: "How can I earn badges and maintain streaks?",
    answer: "Earn badges by completing learning milestones, helping others, sharing quality content, and consistent daily usage. Streaks are maintained by learning something new every day. Check your profile to see available achievements!",
  },
  {
    question: "Is Grademate available on iOS?",
    answer: "Currently, Grademate is available on Android via the Play Store. Our iOS version is in development and will be released soon. Sign up for our newsletter to be notified when it launches!",
  },
  {
    question: "How can I report inappropriate content?",
    answer: "We have a strong moderation system. Tap the three dots on any post to report it. Our AI moderation and human review team ensures the community stays safe, educational, and supportive.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <HelpCircle className="w-4 h-4" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
            Frequently Asked
            <span className="gradient-text"> Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions about Grademate. Can't find what you're looking for? Contact our support team.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-muted/30 transition-colors"
              >
                <span className="font-semibold font-display pr-4">{faq.question}</span>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                  openIndex === index 
                    ? "bg-primary text-primary-foreground rotate-0" 
                    : "bg-muted text-muted-foreground"
                }`}>
                  {openIndex === index ? (
                    <Minus className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </div>
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${
                openIndex === index ? "max-h-96" : "max-h-0"
              }`}>
                <div className="px-6 pb-5 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Still have questions? We're here to help!
          </p>
          <a
            href="mailto:support@grademate.com"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold transition-colors"
          >
            Contact Support
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
