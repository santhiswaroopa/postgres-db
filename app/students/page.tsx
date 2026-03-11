"use client";

import { useEffect, useState } from "react";
import styles from "./students.module.css";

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
  const [loading, setLoading] = useState(false);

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

    setLoading(true);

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
    setLoading(false);
    loadStudents();
  }

  function handleEdit(student: Student) {
    setEditId(student.id);
    setName(student.name);
    setCourse(student.course);
  }

  async function handleDelete(id: number) {
    const confirmDelete = confirm("Are you sure you want to delete this student?");
    if (!confirmDelete) {
      return;
    }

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
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.headerBox}>
          <p className={styles.badge}>Student Portal</p>
          <h1 className={styles.title}>Student Management System</h1>
          <p className={styles.subtitle}>
            Add, update, and manage student course details in a clean dashboard.
          </p>
        </div>

        <div className={styles.formCard}>
          <div className={styles.formHeader}>
            <h2>{editId === null ? "Add Student" : "Edit Student"}</h2>
            <p>
              {editId === null
                ? "Enter student details below"
                : "Update the selected student details"}
            </p>
          </div>

          <div className={styles.formRow}>
            <div className={styles.inputGroup}>
              <label>Name</label>
              <input
                type="text"
                placeholder="Enter student name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className={styles.inputGroup}>
              <label>Course</label>
              <input
                type="text"
                placeholder="Enter course name"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.buttonRow}>
            <button className={styles.primaryBtn} onClick={handleSubmit} disabled={loading}>
              {loading ? "Processing..." : editId === null ? "Add Student" : "Update Student"}
            </button>

            {editId !== null && (
              <button className={styles.secondaryBtn} onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>
        </div>

        <div className={styles.tableCard}>
          <div className={styles.tableHeader}>
            <h2>Student Records</h2>
            <span className={styles.count}>{students.length} Students</span>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Course</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {students.length > 0 ? (
                  students.map((student) => (
                    <tr key={student.id}>
                      <td>{student.id}</td>
                      <td>{student.name}</td>
                      <td>{student.course}</td>
                      <td>
                        <div className={styles.actionButtons}>
                          <button
                            className={styles.editBtn}
                            onClick={() => handleEdit(student)}
                          >
                            Edit
                          </button>
                          <button
                            className={styles.deleteBtn}
                            onClick={() => handleDelete(student.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className={styles.emptyRow}>
                      No students found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}