import mongoose, { Schema, model, models } from 'mongoose';

const UserSchema = new Schema({
    name: {
        type: String,
        required: false, // Can be updated after initial OTP login
    },
    mobile: {
        type: String,
        required: [true, 'Please provide a mobile number'],
        unique: true,
    },
    role: {
        type: String,
        enum: ['farmer', 'investor'],
        required: [true, 'Please specify a role'],
    },
    email: {
        type: String,
        required: false,
    },
    profileImage: {
        type: String, // URL
        required: false,
    },
    bio: {
        type: String,
        required: false,
    },
    // Farmer Specific Fields
    farmDetails: {
        size: String,
        location: String,
        cropImages: [String], // Array of URLs
        report: String, // Text summary or analysis
    },
    courses: [{
        courseId: String,
        title: String,
        progress: Number, // 0-100
        status: { type: String, enum: ['enrolled', 'completed'], default: 'enrolled' }
    }],
    techRequirements: [{
        name: String,
        status: { type: String, enum: ['pending', 'fulfilled'], default: 'pending' },
        cost: Number
    }],
    income: {
        current: { type: Number, default: 0 },
        history: [{ month: String, amount: Number }]
    },
    // Investor Specific Fields
    investments: [{
        farmerId: { type: Schema.Types.ObjectId, ref: 'User' },
        farmerName: String,
        crop: String,
        amount: Number,
        date: { type: Date, default: Date.now },
        expectedReturn: Number
    }],
    totalInvested: {
        type: Number,
        default: 0,
    },
    otp: {
        type: String,
        select: false, // Don't return OTP in queries by default
    },
    otpExpires: {
        type: Date,
        select: false,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const User = models.User || model('User', UserSchema);

export default User;
