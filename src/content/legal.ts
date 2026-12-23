export const legal: Record<'privacy' | 'terms' | 'cookies', { title: string; lede: string; sections: [string, string][] }> = {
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
  cookies: { title: 'Cookie preferences', lede: 'This preview sets no cookies and runs no analytics.', sections: [
    ['Browser storage', 'The self-review keeps your answers in this tab’s session storage so you can go back. Closing the tab removes them.'],
    ['Preferences', 'There is nothing to accept or reject today. A consent control is required before any analytics is added.'],
  ] },
};
