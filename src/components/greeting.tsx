import { motion } from "framer-motion";
import Image from 'next/image';
import { HideInDemo } from './demo-wrapper';

// Use the t360-ai-agent.png as the Tower 360 logo
const Tower360Logo = () => (
  <Image src="/t360-ai-agent.png" alt="Tower 360 Logo" width={32} height={32} />
);

// Define props for the Greeting component
interface GreetingProps {
  setInput: (value: string) => void;
}

export const Greeting = ({ setInput }: GreetingProps) => {
  const examples = [
    "Give me a report on my portfolio, no of assets, Total Lettable Area, total vacant parking, top 5 leases based on net rent and donwload the report as pdf.",
    "List our biggest 5 assets based on total area and the tenants paying the most rent for them. How much of the pie do these tenants occupy, visualize with charts",
    "Analyse and compare proposals between the tenants who opt for options and those who dont, is there a correlation with regards to net cold rent. Compare in a table",
    "Generate a detailed report of our top performing assets by rent and total area and the biggest tenants who are paying the most rent in all our contracts. Add comparison charts, bubble charts and more and donwload the report.",
  ];

  return (
    <motion.div
      key="welcome"
      className="max-w-3xl mx-auto my-6 md:my-12"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ delay: 0.3 }}
    >
      <div className="rounded-xl p-6 flex flex-col gap-6 leading-relaxed text-center">
        <div className="flex justify-center">
          <Tower360Logo />
        </div>
        <h1 className="text-4xl font-bold">Welcome to t360 Agent!</h1>

        <div className="text-muted-foreground text-xs">
          <p className="mb-3">
            I can help you with various tasks using powerful AI tools. Ask me about ongoing proposals, tenants, reports, and more.
          </p>

          <p>
            Ask me about ongoing proposals, tenants, reports, and more.
          </p>
        </div>

        {/* Add Example Queries Section */}
        <HideInDemo>
          <div className="mt-4 text-left">
             <h2 className="text-sm font-semibold mb-2 text-muted-foreground">Try asking:</h2>
             <div className="flex flex-col gap-2">
              {examples.map((example, index) => (
                <button
                  key={index}
                  onClick={() => setInput(example)}
                  className="text-sm p-2 rounded-md bg-muted/40 hover:bg-muted/80 text-left transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </HideInDemo>
      </div>
    </motion.div>
  );
};
