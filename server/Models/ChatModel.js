
import mongoose from "mongoose";

const ChatSchema = mongoose.Schema(
  {
    Msg: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    teamId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "teams",
      required: true,
    },
    likes: {
      count: {
        type: Number,
        default: 0,
      },
      users: {
        type: [String],
        default: [],
      },
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  }
);

const ChatModel = mongoose.model("chats", ChatSchema);

export default ChatModel;
