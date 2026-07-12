export interface ChatMessage {
  sender: "bot" | "user";
  text: string;
}

export interface PresetQuestion {
  id: string;
  question: string;
}

export const presetQuestions: PresetQuestion[] = [
  { id: "q1", question: "What is PUC" },
  { id: "q2", question: "How to register a PUC Center" },
];

export const getAnswerForQuestion = (question: string): string => {
  switch (question.trim()) {
    case "What is PUC":
      return "A Pollution Under Control (PUC) center is a government-authorized facility equipped to test and certify that a vehicle’s exhaust emissions comply with the permissible legal limits prescribed under environmental protection laws.Core Legal and Technical ComponentsStatutory Authority: Operating under Section 190(2) of the Motor Vehicles Act, 1988 (in India), these centers are licensed to enforce national emission standards.Objective Analysis: They measure the concentration of hazardous tailpipe emissions, primarily carbon monoxide (CO), hydrocarbons (HC), and smoke density.Compliance Certification: If the vehicle's emissions fall below the maximum allowable threshold, the center issues a legally binding PUC Certificate. This certificate serves as mandatory proof of roadworthiness regarding environmental compliance.";
    case "How to register a PUC Center":
      return "First go to register PUC Center menu in the navigation bar\nthen fill the necessary form\nafter filling the form you would get a application ID, remember that ID\nthen go to upload document menu in the navigation bar\nthere using the application ID as reference upload all necessary documents\nThen perfom the necessary center registration payment physically at the RTO counter\nAfter that your side of work is complete, after every level of verification you would recieve an Email regarding whether the level passed or failed\nyou could also go to Online Services => Application tracker in the navbar and enter your application ID to track your PUCC application\nafter Admin approves the center you would get your permanent PUCC Center ID";
    default:
      return "I'm sorry, I don't have an answer to that question yet. Please try asking something else or choose from our FAQs.";
  }
};
