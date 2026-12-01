
import React, { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Settings,
  ShieldCheck,
  Radio,
  Send,
  Paperclip,
  Smile,
  Phone,
  Video,
  MoreHorizontal,
  Menu,
  X,
  MessageSquare,
  Users,
  Signal,
} from "lucide-react";

import {
  ChannelItem,
  ContactItem,
  MessageBubble,
  TransmissionCard,
} from "../components/CommunicationComponents";

import "../styles/communications.css";
import usePersistentState from "../usePersistentState";

const initialChannels = [
  { id: "general", name: "general", type: "channel", unread: 0 },
  { id: "mission-control", name: "mission-control", type: "secure", unread: 3 },
  { id: "engineering", name: "engineering", type: "channel", unread: 0 },
  { id: "deep-space", name: "deep-space", type: "radio", unread: 2 },
  { id: "research", name: "research-lab", type: "channel", unread: 0 },
];

const initialContacts = [
  { id: "sarah", name: "Sarah Chen", role: "Mission Commander", avatar: "SC", status: "online", unread: 2 },
  { id: "marcus", name: "Marcus Reed", role: "Flight Engineer", avatar: "MR", status: "online", unread: 0 },
  { id: "elena", name: "Elena Vasquez", role: "Research Scientist", avatar: "EV", status: "away", unread: 1 },
  { id: "david", name: "David Kim", role: "Navigation Officer", avatar: "DK", status: "offline", unread: 0 },
  { id: "alex", name: "Alex Morgan", role: "Communications Lead", avatar: "AM", status: "online", unread: 0 },
];

const initialMessages = {
  general: [
    { id: 1, sender: "Sarah Chen", avatar: "SC", text: "Good morning, everyone. All systems are reporting nominal status.", time: "09:12" },
    { id: 2, sender: "Marcus Reed", avatar: "MR", text: "Engineering checks are complete. Propulsion and navigation are green.", time: "09:15" },
    { id: 3, sender: "Elena Vasquez", avatar: "EV", text: "Research team has uploaded the latest observation reports.", time: "09:18" },
    { id: 4, sender: "You", avatar: "YO", text: "Copy that. I'll review the reports shortly.", time: "09:20" },
  ],
  "mission-control": [
    { id: 1, sender: "Sarah Chen", avatar: "SC", text: "Mission ORION status review begins in 10 minutes.", time: "09:25" },
    { id: 2, sender: "Alex Morgan", avatar: "AM", text: "Secure communication channel is active.", time: "09:27" },
  ],
  engineering: [
    { id: 1, sender: "Marcus Reed", avatar: "MR", text: "The propulsion diagnostic report is ready for review.", time: "08:45" },
    { id: 2, sender: "You", avatar: "YO", text: "I'll check the telemetry readings.", time: "08:48" },
  ],
  "deep-space": [
    { id: 1, sender: "Alex Morgan", avatar: "AM", text: "Receiving a simulated deep-space beacon signal.", time: "08:30" },
    { id: 2, sender: "Sarah Chen", avatar: "SC", text: "Log the signal pattern for research analysis.", time: "08:33" },
  ],
  research: [
    { id: 1, sender: "Elena Vasquez", avatar: "EV", text: "The new exoplanet data set is ready.", time: "08:05" },
  ],
  sarah: [
    { id: 1, sender: "Sarah Chen", avatar: "SC", text: "Can you send me the latest mission report?", time: "09:10" },
    { id: 2, sender: "You", avatar: "YO", text: "Absolutely. I'll send it over shortly.", time: "09:13" },
  ],
  marcus: [
    { id: 1, sender: "Marcus Reed", avatar: "MR", text: "Engine diagnostics are looking good.", time: "08:50" },
  ],
  elena: [
    { id: 1, sender: "Elena Vasquez", avatar: "EV", text: "I found an interesting signal in the latest data.", time: "08:40" },
  ],
  david: [
    { id: 1, sender: "David Kim", avatar: "DK", text: "Navigation coordinates have been updated.", time: "Yesterday" },
  ],
  alex: [
    { id: 1, sender: "Alex Morgan", avatar: "AM", text: "The secure communication relay is ready.", time: "Yesterday" },
  ],
};

const transmissions = [
  {
    id: 1,
    title: "DEEP SPACE RELAY",
    description: "Signal connection established · Relay 07",
    time: "09:32 UTC",
  },
  {
    id: 2,
    title: "ORION MISSION CHANNEL",
    description: "Encrypted transmission received",
    time: "09:18 UTC",
  },
  {
    id: 3,
    title: "RESEARCH DATA LINK",
    description: "Incoming research package synchronized",
    time: "08:54 UTC",
  },
];

export default function Communications() {
  const [activeId, setActiveId] = useState("general");
  const [messages, setMessages] = usePersistentState("nexus-messages", initialMessages);
  const [channels, setChannels] = usePersistentState("nexus-channels", initialChannels);
  const [contacts, setContacts] = usePersistentState("nexus-contacts", initialContacts);
  const [messageInput, setMessageInput] = useState("");
  const [search, setSearch] = useState("");
  const [showSidebar, setShowSidebar] = useState(false);
  const [showTransmissions, setShowTransmissions] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [callStatus, setCallStatus] = useState("");
  const [attachmentName, setAttachmentName] = useState("");
  const attachmentInput = React.useRef(null);
  const [communicationSettings, setCommunicationSettings] = useState({ sound: false, desktopAlerts: true });

  const isChannel = channels.some((channel) => channel.id === activeId);
  const activeChannel = channels.find((channel) => channel.id === activeId);
  const activeContact = contacts.find((contact) => contact.id === activeId);

  const activeTitle = activeChannel?.name || activeContact?.name || "New conversation";

  const currentMessages = messages[activeId] || [];

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) =>
      `${contact.name} ${contact.role}`.toLowerCase().includes(search.toLowerCase())
    );
  }, [contacts, search]);

  const filteredChannels = useMemo(() => {
    return channels.filter((channel) =>
      channel.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [channels, search]);

  function selectConversation(id) {
    setActiveId(id);
    setChannels((items) =>
      items.map((item) => item.id === id ? { ...item, unread: 0 } : item)
    );
    setContacts((items) =>
      items.map((item) => item.id === id ? { ...item, unread: 0 } : item)
    );
    setShowSidebar(false);
  }

  function sendMessage(event) {
    event.preventDefault();
    const text = messageInput.trim();
    if (!text) return;

    const newMessage = {
      id: Date.now(),
      sender: "You",
      avatar: "YO",
      text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
    };

    setMessages((current) => ({
      ...current,
      [activeId]: [...(current[activeId] || []), {
        ...newMessage,
        text: attachmentName ? `${newMessage.text}  [Attachment: ${attachmentName}]` : newMessage.text,
      }],
    }));

    setMessageInput("");
    setAttachmentName("");
  }

  function createChannel() {
    const name = window.prompt("Enter a new channel name:");
    if (!name?.trim()) return;

    const id = name.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");

    if (channels.some((channel) => channel.id === id)) {
      window.alert("That channel already exists.");
      return;
    }

    const newChannel = {
      id,
      name: id,
      type: "channel",
      unread: 0,
    };

    setChannels((current) => [...current, newChannel]);
    setMessages((current) => ({ ...current, [id]: [] }));
    selectConversation(id);
  }

  const visibleMessages = currentMessages.filter((message) =>
    message.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="communications-page">
      <header className="communications-header">
        <div className="communications-title">
          <button
            className="mobile-menu-button"
            onClick={() => setShowSidebar(!showSidebar)}
          >
            <Menu size={19} />
          </button>

          <div className="communications-title-icon">
            <Radio size={22} />
          </div>

          <div>
            <div className="communication-eyebrow">
              NEXUS SECURE NETWORK
              <span className="network-online-dot" />
              ENCRYPTED
            </div>
            <h1>Communications <span>Center</span></h1>
          </div>
        </div>

        <div className="communications-header-right">
          <div className="network-status">
            <span className="network-online-dot" />
            NETWORK ONLINE
          </div>
          <button className="communication-icon-button" title="Settings" onClick={() => setShowSettings(true)}>
            <Settings size={18} />
          </button>
        </div>
      </header>

      <section className="communication-stats">
        <div><Users size={17} /><span>CREW ONLINE</span><strong>24 / 32</strong></div>
        <div><MessageSquare size={17} /><span>ACTIVE CHANNELS</span><strong>{channels.length}</strong></div>
        <div><ShieldCheck size={17} /><span>ENCRYPTION</span><strong>AES-256</strong></div>
        <div><Signal size={17} /><span>NETWORK SIGNAL</span><strong>98.7%</strong></div>
      </section>

      <section className="communication-workspace">
        {showSidebar && (
          <button
            className="mobile-sidebar-backdrop"
            onClick={() => setShowSidebar(false)}
            aria-label="Close sidebar"
          />
        )}

        <aside className={`communication-sidebar ${showSidebar ? "mobile-open" : ""}`}>
          <div className="sidebar-search">
            <Search size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search communications..."
            />
            {search && (
              <button onClick={() => setSearch("")}><X size={14} /></button>
            )}
          </div>

          <div className="communication-sidebar-heading">
            <span>CHANNELS</span>
            <button onClick={createChannel} title="Create channel">
              <Plus size={16} />
            </button>
          </div>

          <div className="channel-list">
            {filteredChannels.map((channel) => (
              <ChannelItem
                key={channel.id}
                channel={channel}
                active={activeId === channel.id}
                onClick={() => selectConversation(channel.id)}
              />
            ))}
          </div>

          <div className="communication-sidebar-heading contacts-heading">
            <span>CREW DIRECT MESSAGES</span>
            <span>{contacts.length}</span>
          </div>

          <div className="contact-list">
            {filteredContacts.map((contact) => (
              <ContactItem
                key={contact.id}
                contact={contact}
                active={activeId === contact.id}
                onClick={() => selectConversation(contact.id)}
              />
            ))}
          </div>

          <div className="sidebar-profile">
            <div className="profile-avatar">YO</div>
            <div><strong>Commander</strong><small>Mission Control</small></div>
            <span className="presence-dot online" />
          </div>
        </aside>

        <section className="conversation-panel">
          <div className="conversation-header">
            <div className="conversation-heading">
              <div className="conversation-channel-icon">
                {isChannel ? <Radio size={18} /> : <MessageSquare size={18} />}
              </div>
              <div>
                <h2>{isChannel ? `# ${activeTitle}` : activeTitle}</h2>
                <span>
                  {isChannel
                    ? "NEXUS DEPARTMENT CHANNEL"
                    : activeContact?.role || "DIRECT MESSAGE"}
                </span>
              </div>
            </div>

            <div className="conversation-actions">
              <button title="Voice call" onClick={() => setCallStatus(callStatus ? "" : `Voice call with ${activeTitle} is active`)}><Phone size={17} /></button>
              <button title="Video call" onClick={() => setCallStatus(callStatus ? "" : `Video call with ${activeTitle} is active`)}><Video size={17} /></button>
              <div className="conversation-more-wrap">
                <button title="More options" aria-expanded={showMore} onClick={() => setShowMore(!showMore)}><MoreHorizontal size={18} /></button>
                {showMore && <div className="conversation-more-menu">
                  <button onClick={() => {
                    if (isChannel) setChannels((items) => items.map((item) => item.id === activeId ? { ...item, unread: 1 } : item));
                    else setContacts((items) => items.map((item) => item.id === activeId ? { ...item, unread: 1 } : item));
                    setShowMore(false);
                  }}>Mark as unread</button>
                  <button onClick={() => {
                    if (window.confirm(`Clear the conversation with ${activeTitle}?`)) setMessages((items) => ({ ...items, [activeId]: [] }));
                    setShowMore(false);
                  }}>Clear conversation</button>
                </div>}
              </div>
            </div>
          </div>

          {callStatus && <div className="call-status-banner" role="status">{callStatus}<button onClick={() => setCallStatus("")}>End call</button></div>}

          <div className="message-area">
            <div className="message-date-divider">
              <span>DECEMBER 01, 2026</span>
            </div>

            {visibleMessages.length ? (
              visibleMessages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  currentUser="You"
                />
              ))
            ) : (
              <div className="no-messages">
                <MessageSquare size={27} />
                <p>No matching messages found.</p>
              </div>
            )}
          </div>

          <form className="message-composer" onSubmit={sendMessage}>
            <div className="composer-tools">
              <button type="button" title="Attachment" onClick={() => attachmentInput.current?.click()}>
                <Paperclip size={18} />
              </button>
              <button type="button" title="Add emoji" onClick={() => setMessageInput((text) => `${text} 🙂`)}>
                <Smile size={18} />
              </button>
              <input ref={attachmentInput} type="file" hidden onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) {
                  setAttachmentName(file.name);
                  setMessageInput((text) => text || `Sharing ${file.name}`);
                }
                event.target.value = "";
              }} />
            </div>

            <input
              value={messageInput}
              onChange={(event) => setMessageInput(event.target.value)}
              placeholder={`Message ${isChannel ? `#${activeTitle}` : activeTitle}...`}
            />

            <button
              type="submit"
              className="send-message-button"
              disabled={!messageInput.trim()}
              title="Send message"
            >
              <Send size={17} />
            </button>
          </form>

          {attachmentName && <div className="attachment-preview">Attached: {attachmentName}<button type="button" onClick={() => setAttachmentName("")}>Remove</button></div>}

          <div className="composer-encryption">
            <ShieldCheck size={12} />
            Messages are simulated locally · Secure network UI preview
          </div>
        </section>

        <aside className="communication-rightbar">
          <div className="rightbar-panel">
            <div className="rightbar-heading">
              <h3>Network Status</h3>
              <span className="network-online-dot" />
            </div>

            <div className="network-health">
              <div className="health-ring">
                <strong>98.7%</strong>
                <span>HEALTH</span>
              </div>
            </div>

            <div className="network-detail"><span>Signal strength</span><b>Excellent</b></div>
            <div className="network-detail"><span>Latency</span><b>24 ms</b></div>
            <div className="network-detail"><span>Encryption</span><b>Active</b></div>
          </div>

          <div className="rightbar-panel">
            <div className="rightbar-heading">
              <h3>Transmissions</h3>
              <button onClick={() => setShowTransmissions(!showTransmissions)}>
                {showTransmissions ? "Hide" : "Show"}
              </button>
            </div>

            {showTransmissions && (
              <div className="transmission-list">
                {transmissions.map((item) => (
                  <TransmissionCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>

          <div className="secure-notice">
            <ShieldCheck size={20} />
            <strong>Secure Connection</strong>
            <p>Communication interface is operating in local simulation mode.</p>
          </div>
        </aside>
      </section>

      {showSettings && <div className="communication-dialog-backdrop" onClick={() => setShowSettings(false)}>
        <section className="communication-dialog" role="dialog" aria-modal="true" aria-labelledby="communication-settings-title" onClick={(event) => event.stopPropagation()}>
          <button className="communication-dialog-close" onClick={() => setShowSettings(false)} aria-label="Close settings"><X size={18} /></button>
          <span>LOCAL PREFERENCES</span>
          <h2 id="communication-settings-title">Communications Settings</h2>
          <label><input type="checkbox" checked={communicationSettings.sound} onChange={(event) => setCommunicationSettings((value) => ({ ...value, sound: event.target.checked }))} /> Message sounds</label>
          <label><input type="checkbox" checked={communicationSettings.desktopAlerts} onChange={(event) => setCommunicationSettings((value) => ({ ...value, desktopAlerts: event.target.checked }))} /> Desktop notifications</label>
          <p>Messages, calls, and attachments are simulated locally in this preview.</p>
          <button className="communication-settings-done" onClick={() => setShowSettings(false)}>Done</button>
        </section>
      </div>}
    </main>
  );
}
