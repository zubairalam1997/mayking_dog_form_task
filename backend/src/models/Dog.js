const mongoose = require("mongoose");

const dogColorOptions = ["black", "white", "brown", "gray"];

const dogSchema = new mongoose.Schema(
  {
    dogName: {
      type: String,
      required: [true, "Dog name is required"],
      trim: true,
      minlength: [3, "Dog name must be at least 3 characters"],
    },
    dogBreed: {
      type: String,
      required: [true, "Dog breed is required"],
      trim: true,
    },
    primaryColor: {
      type: String,
      required: [true, "Primary color is required"],
      trim: true,
      lowercase: true,
      enum: {
        values: dogColorOptions,
        message: "Primary color must be black, white, brown, or gray",
      },
    },
    secondaryColor: {
      type: String,
      trim: true,
      lowercase: true,
      enum: {
        values: ["", ...dogColorOptions],
        message: "Secondary color must be black, white, brown, or gray",
      },
      default: "",
    },
    dogDOB: {
      type: Date,
      required: [true, "Dog date of birth is required"],
      max: [Date.now, "Dog date of birth cannot be in the future"],
    },
    dogGender: {
      type: String,
      required: [true, "Dog gender is required"],
      enum: ["male", "female"],
    },
    Neutered: {
      type: Boolean,
      default: false,
    },
    spayed: {
      type: Boolean,
      default: false,
    },
    dogOwnerName: {
      type: String,
      required: [true, "Owner name is required"],
      trim: true,
    },
    dogOwnerEmail: {
      type: String,
      required: [true, "Owner email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    dogOwnerAddress: {
      type: String,
      required: [true, "Owner address is required"],
      trim: true,
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },
    state: {
      type: String,
      required: [true, "State is required"],
      trim: true,
    },
    postalCode: {
      type: String,
      required: [true, "Postal code is required"],
      trim: true,
      match: [/^\d+$/, "Postal code must contain numbers only"],
    },
    phoneNum: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [/^\d{10}$/, "Phone number must be exactly 10 digits"],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Dog", dogSchema);
