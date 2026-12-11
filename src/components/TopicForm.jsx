import { useState } from "react";

function TopicForm({ onAddTopic }) {
    const [form, setForm] = useState({
        title: "",
        summary: "",
    });

    function handleChange(e) {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value,
        });
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!form.title.trim() || !form.summary.trim()) return;

        onAddTopic({
            title: form.title.trim(),
            summary: form.summary.trim(),
        });

        setForm({ title: "", summary: "" });
    }

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: "24px" }}>
            <div style={{ marginBottom: "8px" }}>
                <input
                    type="text"
                    name="title"
                    placeholder="Topic title (e.g. useEffect)"
                    value={form.title}
                    onChange={handleChange}
                />
            </div>
            <div style={{ marginBottom: "8px" }}>
                <input
                    type="text"
                    name="summary"
                    placeholder="Short summary"
                    value={form.summary}
                    onChange={handleChange}
                />
            </div>
            <button type="submit">Add Topic</button>
        </form>
    );
}

export default TopicForm;
