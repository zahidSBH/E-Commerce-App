export const checkoutValidation = {
  fullName: {
    required: "Full name is required",
    minLength: {
      value: 2,
      message: "Name must be at least 2 characters",
    },
    pattern: {
      value: /^[a-zA-Z\u0980-\u09FF\s]+$/,
      message: "Name can only contain letters",
    },
  }, 
  phone: {
    required: "Phone number is required",
    pattern: {
      value: /^(?:\+88)?01[3-9]\d{8}$/,
      message: "Enter a valid Bangladeshi phone number (e.g. 01XXXXXXXXX)",
    },
  },

  street: {
    required: "Street address is required",
    minLength: {
      value: 5,
      message: "Enter a complete street address",
    },
  },

  city: {
    required: "City is required",
    minLength: {
      value: 2,
      message: "Enter a valid city name",
    },
  },
 
  zip: {
    required: "Postal code is required",
    pattern: {
      value: /^[1-9]\d{3}$/,
      message: "Enter a valid Bangladeshi postal code (4 digits, e.g. 1216)",
    },
  },

  transactionId: {
    required: "Transaction ID is required for online payment",
    minLength: {
      value: 6,
      message: "Transaction ID must be at least 6 characters",
    },
  },
};