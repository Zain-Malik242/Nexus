
import React from "react";
import {
  Hash,
  Radio,
  ShieldCheck,
  MoreHorizontal,
} from "lucide-react";

export function ChannelItem({ channel, active, onClick }) {
  return (
    <button
      className={`channel-item ${active ? "active" : ""}`}
      onClick={onClick}
    >
      {channel.type === "secure" ? (
        <ShieldCheck size={15} />
      ) : channel.type === "radio" ? (
        <Radio size={15} />
      ) : (
        <Hash size={15} />
      )}
      <span>{channel.name}</span>
      {channel.unread > 0 && (
        <b className="unread-count">{channel.unread}</b>
      )}
    </button>
  );
}

export function ContactItem({ contact, active, onClick }) {
  return (
    <button
      className={`contact-item ${active ? "active" : ""}`}
      onClick={onClick}
    >
      <div className="contact-avatar">
        {contact.avatar}
        <span className={`presence-dot ${contact.status}`} />
      </div>
      <div className="contact-info">
        <strong>{contact.name}</strong>
        <small>{contact.role}</small>
      </div>
      {contact.unread > 0 && (
        <span className="contact-unread">{contact.unread}</span>
      )}
    </button>
  );
}

export function MessageBubble({ message, currentUser }) {
  const mine = message.sender === currentUser;

  return (
    <div className={`message-row ${mine ? "mine" : ""}`}>
      {!mine && (
        <div className="message-avatar">
          {message.avatar}
        </div>
      )}

      <div className="message-content">
        {!mine && <span className="message-sender">{message.sender}</span>}
        <div className="message-bubble">
          {message.text}
        </div>
        <span className="message-time">
          {message.time}
          {mine && <span className="message-check"> ✓✓</span>}
        </span>
      </div>
    </div>
  );
}

export function TransmissionCard({ item }) {
  return (
    <div className="transmission-card">
      <div className="transmission-icon">
        <Radio size={17} />
      </div>
      <div className="transmission-content">
        <strong>{item.title}</strong>
        <p>{item.description}</p>
        <span>{item.time}</span>
      </div>
      <MoreHorizontal size={18} />
    </div>
  );
}
