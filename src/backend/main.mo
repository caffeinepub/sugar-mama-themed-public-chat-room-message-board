import Time "mo:core/Time";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Queue "mo:core/Queue";
import Principal "mo:core/Principal";

actor {
  type Message = {
    id : Nat;
    sender : Principal;
    content : Text;
    timestamp : Time.Time;
  };

  let messageQueue = Queue.empty<Message>();
  let MAX_MESSAGES = 500;
  let RATE_LIMIT_COOLDOWN = 10_000_000_000;
  var messageIdCounter = 0;

  let lastMessageTimes = Map.empty<Principal, Time.Time>();

  public shared ({ caller }) func sendMessage(content : Text) : async () {
    if (content.isEmpty()) { Runtime.trap("Cannot send empty message") };

    let now = Time.now();
    switch (lastMessageTimes.get(caller)) {
      case (?lastTime) {
        if (now - lastTime < RATE_LIMIT_COOLDOWN) {
          Runtime.trap("You are sending messages too quickly. Please wait a few seconds before sending more messages.");
        };
      };
      case (null) {};
    };

    let newId = messageIdCounter;
    let newMessage = {
      content;
      id = newId;
      sender = caller;
      timestamp = now;
    };
    messageQueue.pushBack(newMessage);
    messageIdCounter += 1;

    // Maintain max size of messageQueue
    while (messageQueue.size() > MAX_MESSAGES) {
      ignore messageQueue.popFront();
    };

    lastMessageTimes.add(caller, now);
  };

  public query ({ caller }) func getLatestMessages(limit : Nat) : async [Message] {
    if (limit == 0) { return [] };

    let messagesArray = messageQueue.toArray().reverse();
    messagesArray.sliceToArray(0, limit);
  };

  public shared ({ caller }) func clearMessages(withMagicWord : Text) : async () {
    if (withMagicWord != "ice_cream_plz") {
      Runtime.trap("Unauthorized: Magic word missing");
    };
    messageQueue.clear();
  };
};
