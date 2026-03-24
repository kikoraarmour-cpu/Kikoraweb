// Mock data for contact form submissions
export const mockContactSubmission = async (formData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Contact Form Submission (MOCK):', formData);
      resolve({
        success: true,
        message: 'Form submitted successfully',
        data: {
          ...formData,
          submittedAt: new Date().toISOString(),
        },
      });
    }, 1000);
  });
};
