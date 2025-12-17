"use client";

import { useEffect, useState } from "react";
import { auth, db } from "../../lib/firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  onSnapshot,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";

// ...existing code...
import CourseForm from "../../components/courseForm";
import CourseCard from "../../components/courseCard";
// ...existing code...

export default function CoursesPage() {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [editingCourse, setEditingCourse] = useState(null);

  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push("/auth/login");
      } else {
        setUser(currentUser);

        const coursesRef = collection(
          db,
          "users",
          currentUser.uid,
          "courses"
        );

        onSnapshot(coursesRef, (snapshot) => {
          const list = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          setCourses(list);
        });
      }
    });

    return () => unsubscribe();
  }, [router]);

  const addCourse = async (course) => {
    const ref = collection(db, "users", user.uid, "courses");
    await addDoc(ref, course);
  };

  const updateCourse = async (updatedCourse) => {
    const ref = doc(
      db,
      "users",
      user.uid,
      "courses",
      editingCourse.id
    );

    await updateDoc(ref, updatedCourse);
    setEditingCourse(null);
  };

  const deleteCourse = async (id) => {
    const ref = doc(db, "users", user.uid, "courses", id);
    await deleteDoc(ref);
  };

  if (!user) return null;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Courses</h1>

      <CourseForm
        onSubmit={editingCourse ? updateCourse : addCourse}
        initialData={editingCourse}
        isEditing={Boolean(editingCourse)}
        onCancel={() => setEditingCourse(null)}
      />

      <div className="space-y-4">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onDelete={deleteCourse}
            onEdit={setEditingCourse}
          />
        ))}
      </div>
    </div>
  );
}
