import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = mongoose.Schema(
  {
    user_name: {
      type: String,
      required: true,
      min: 3,
      trim: true,
    },
    user_email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    user_password: {
      type: String,
      required: true,
      select: false,
    },
    verified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: function (doc, ret) {
        delete ret.__v;
        delete ret.user_password;
        return ret;
      },
    },
  },
);

// MONGOOSE MIDDLEWARE HOOK | PRE-SAVE MIDDLEWARE HOOK
userSchema.pre("save", async function () {
  if (!this.isModified("user_password")) return;

  this.user_password = await bcrypt.hash(this.user_password, 10);
});

// METHOD TO COMPARE USER_PASSWORD
userSchema.methods.comparePassword = async function (plain_password) {
  return bcrypt.compare(plain_password, this.user_password);
};

const userModel = mongoose.model("User", userSchema);

export default userModel;
