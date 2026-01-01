import mongoose, { Schema, model, models } from 'mongoose';

const OtpSchema = new Schema({
    mobile: {
        type: String,
        required: true,
    },
    otp: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 300, // Documents expire after 5 minutes (300 seconds)
    },
});

const Otp = models.Otp || model('Otp', OtpSchema);

export default Otp;
