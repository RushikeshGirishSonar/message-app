import { useState } from "react";
import "./App.css";

// 🔑 Replace this with your own free access key from https://web3forms.com
const WEB3FORMS_ACCESS_KEY = "779cbf54-8332-481f-bbb9-f84fe40691ea";

function App() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.target);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();

      if (result.success) {
        setStatus("sent");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <div className="page">
      <div className="card">
        <h1>Send me a message</h1>
        <p className="subtitle">Fill the form below and hit send.</p>

        <form onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" name="name" required placeholder="Your name" />
          </label>

          <label>
            Email
            <input type="email" name="email" required placeholder="you@example.com" />
          </label>

          <label>
            Message
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Write your message here..."
            />
          </label>

          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {status === "sent" && (
            <p className="success">✅ Message sent! Thank you.</p>
          )}
          {status === "error" && (
            <p className="error">❌ Something went wrong. Try again.</p>
          )}
        </form>
      </div>
    </div>
  );
}

export default App;