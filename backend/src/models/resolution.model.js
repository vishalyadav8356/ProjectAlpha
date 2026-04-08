const resolutionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: String,
  category: String,
  startDate: Date,
  endDate: Date,
  status: { type: String, enum: ['active', 'completed', 'failed'], default: 'active' },
}, { timestamps: true });

module.exports.Resolution = mongoose.model('Resolution', resolutionSchema);