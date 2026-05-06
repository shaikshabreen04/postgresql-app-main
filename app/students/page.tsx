"use client";

import { useEffect, useState } from "react";

type Student = {
  id: number;
  name: string;
  course: string;
};

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  async function loadStudents() {
    const res = await fetch("/api/students");
    const data = await res.json();
    setStudents(data);
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function handleSubmit() {
    if (name.trim() === "" || course.trim() === "") {
      alert("Please enter name and course");
      return;
    }

    if (editId === null) {
      await fetch("/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          course,
        }),
      });
    } else {
      await fetch("/api/students", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: editId,
          name,
          course,
        }),
      });
    }

    setName("");
    setCourse("");
    setEditId(null);
    loadStudents();
  }

  function handleEdit(student: Student) {
    setEditId(student.id);
    setName(student.name);
    setCourse(student.course);
  }

  async function handleDelete(id: number) {
    await fetch("/api/students", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
      }),
    });

    loadStudents();
  }

  function handleCancel() {
    setEditId(null);
    setName("");
    setCourse("");
  }

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>Student Management</h1>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "20px",
          borderRadius: "8px",
          marginBottom: "30px",
        }}
      >
        <h2 style={{ marginBottom: "15px" }}>
          {editId === null ? "Add Student" : "Edit Student"}
        </h2>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              padding: "10px",
              width: "250px",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />

          <input
            type="text"
            placeholder="Enter course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            style={{
              padding: "10px",
              width: "250px",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />

          <button
            onClick={handleSubmit}
            style={{
              padding: "10px 16px",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {editId === null ? "Add" : "Update"}
          </button>

          {editId !== null && (
            <button
              onClick={handleCancel}
              style={{
                padding: "10px 16px",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th
              style={{
                border: "1px solid #ccc",
                padding: "12px",
                textAlign: "left",
              }}
            >
              ID
            </th>
            <th
              style={{
                border: "1px solid #ccc",
                padding: "12px",
                textAlign: "left",
              }}
            >
              Name
            </th>
            <th
              style={{
                border: "1px solid #ccc",
                padding: "12px",
                textAlign: "left",
              }}
            >
              Course
            </th>
            <th
              style={{
                border: "1px solid #ccc",
                padding: "12px",
                textAlign: "left",
              }}
            >
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td
                style={{
                  border: "1px solid #ccc",
                  padding: "12px",
                }}
              >
                {student.id}
              </td>
              <td
                style={{
                  border: "1px solid #ccc",
                  padding: "12px",
                }}
              >
                {student.name}
              </td>
              <td
                style={{
                  border: "1px solid #ccc",
                  padding: "12px",
                }}
              >
                {student.course}
              </td>
              <td
                style={{
                  border: "1px solid #ccc",
                  padding: "12px",
                }}
              >
                <button
                  onClick={() => handleEdit(student)}
                  style={{
                    marginRight: "10px",
                    padding: "8px 12px",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(student.id)}
                  style={{
                    padding: "8px 12px",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {students.length === 0 && (
            <tr>
              <td
                colSpan={4}
                style={{
                  border: "1px solid #ccc",
                  padding: "12px",
                  textAlign: "center",
                }}
              >
                No students found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}