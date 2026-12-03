export interface Enquiry {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  deadline: string;
  message: string;
}

// Keep qualification details in the existing message field so the current
// Apps Script receiver can deliver them without a separate backend change.
export function buildEnquiryPayload(enquiry: Enquiry) {
  return {
    name: enquiry.name,
    email: enquiry.email,
    phone: enquiry.phone,
    message: [
      enquiry.message,
      '',
      `Company: ${enquiry.company || 'Not provided'}`,
      `Service: ${enquiry.service}`,
      `Budget: ${enquiry.budget || 'Not decided'}`,
      `Target launch date: ${enquiry.deadline || 'Not provided'}`,
    ].join('\n'),
  };
}
