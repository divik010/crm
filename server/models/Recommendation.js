import mongoose from 'mongoose';

const recommendationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    dateOfBirth: { type: String, required: true },
    timeOfBirth: { type: String, required: true },
    placeOfBirth: { type: String, required: true },
    chart: { type: Object, required: true },
    recommendations: { type: Array, required: true },
    summary: { type: String, required: true },
  },
  { timestamps: true }
);

const Recommendation = mongoose.model('Recommendation', recommendationSchema);

export default Recommendation;
