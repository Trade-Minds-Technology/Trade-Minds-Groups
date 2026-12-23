export const legal: Record<'privacy' | 'terms', { title: string; lede: string; sections: [string, string][] }> = {
  privacy: { title: 'Privacy', lede: 'Draft for review. The approved privacy notice will replace this page before launch.', sections: [
    ['What the preview collects', 'Nothing is stored about visitors. Tool inputs and self-review answers stay in your browser.'],
    ['Enquiry forms', 'The call planner creates a brief in your browser. When online enquiries are enabled, a separate submission sends your details to the server for validation and delivery.'],
    ['Marketing', 'Marketing consent is optional, separate from your enquiry and unticked by default.'],
    ['Still to be approved', 'Controller identity, contact address, retention periods, lawful bases and your rights.'],
  ] },
  terms: { title: 'Terms', lede: 'Draft for review. Approved terms of use will replace this page before launch.', sections: [
    ['Information on this site', 'Descriptions of services and systems are general and do not form an offer. Scope, fees and capabilities are agreed in writing.'],
    ['Tools and calculators', 'Results are scenarios based on your inputs. They are not forecasts, advice or a diagnosis.'],
    ['Still to be approved', 'Legal entity, governing law, liability and intellectual property wording.'],
  ] },
};
