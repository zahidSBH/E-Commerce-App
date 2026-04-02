const DEFAULT_REVIEW_MODEL = Object.freeze({
  id: "",
  uid: "",
  userName: "",
  rating: 0,
  comment: "",
  createdAt: null,
});

const createReviewModel = (data = {}) => ({
  ...DEFAULT_REVIEW_MODEL,
  ...data,
});

export { DEFAULT_REVIEW_MODEL };
export default createReviewModel;
