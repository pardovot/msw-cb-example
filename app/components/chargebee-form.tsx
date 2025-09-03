"use client";

import { CardComponent, Provider } from "@chargebee/chargebee-js-react-wrapper";
import { useChargebee } from "../hooks/use-chargebee";

export function ChargebeeForm() {
  const { isReady, instance } = useChargebee();

  if (!isReady || !instance) {
    return <div>Loading Chargebee...</div>;
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Payment Information
      </h2>
      <Provider cbInstance={instance}>
        <div className="space-y-4">
          <CardComponent
            className="p-4 border border-gray-300 rounded-md"
            placeholder="Enter your card details"
          />
          <button
            type="button"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
            onClick={() => {
              console.log("Process payment clicked");
            }}
          >
            Process Payment
          </button>
        </div>
      </Provider>
    </div>
  );
}
