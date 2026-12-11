import { useState } from "react";

function TopicCard({ title, summary, level = "Beginner", isDone, onToggleDone, onDelete }) {

    return (
        <article
            style={{
                border: isDone ? "1px solid seagreen" : "1px solid #444",
                borderRadius: "8px",
                padding: "12px 16px",
                marginBottom: "12px",
            }}
        >
            <h3>
                {title} {isDone && "✅"}
            </h3>
            <p>{summary}</p>
            <small>Level: {level}</small>

            <div style={{ marginTop: "10px", display: "flex", gap: "8px" }}>
                <button type="button" onClick={onToggleDone}>
                    {isDone ? "Mark as Unread" : "Mark as Done"}
                </button>

                <button type="button" onClick={onDelete}>
                    Delete
                </button>
            </div>
        </article>
    );
}

export default TopicCard;   