import mongoose from "mongoose";

const PrivateMessageSchema = mongoose.Schema(
  {
    participants: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "users",
          required: true,
        },
      ],
      required: true,
    },
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
    Msg: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  }
);

const PrivateMessageModel = mongoose.model(
  "privateMessages",
  PrivateMessageSchema
);

export default PrivateMessageModel;
